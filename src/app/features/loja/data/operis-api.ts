import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { firstValueFrom, forkJoin, map, Observable, of, switchMap, timeout } from 'rxjs';

import { Facetas, ItemLoja, Loja, PaginaItens } from './modelos';

const BASE = 'https://www.dgcomputer.com.br/operis/api/public/stores/dg-computer';
/** Maior página aceita pela API. */
const MAIOR_PAGINA = 48;
const ESPERA_MAXIMA = 15_000;

type Params = Record<string, string | number>;

interface Opcoes {
  /** Reaproveita a resposta do build na hidratação (só para o que foi pré-renderizado). */
  doBuild?: boolean;
}

/**
 * O build pré-renderiza dezenas de páginas e a API limita as requisições:
 * a loja e o catálogo são lidos uma vez por processo.
 */
let lojaDoBuild: Promise<Loja | null> | undefined;
let catalogoDoBuild: Promise<ItemLoja[]> | undefined;

/** API pública da loja da DG no Operis (sem login, só leitura). */
@Injectable({ providedIn: 'root' })
export class OperisApi {
  private readonly http = inject(HttpClient);

  loja(): Observable<Loja> {
    return this.get<{ data: Loja }>('', {}).pipe(map((r) => r.data));
  }

  /** Tipos, categorias, marcas e faixas de preço, contados com os filtros atuais. */
  facetas(params: Params, opcoes: Opcoes = {}): Observable<Facetas> {
    return this.get<{ data: Facetas }>('/filters', params, opcoes).pipe(map((r) => r.data));
  }

  /** Produtos e serviços numa lista só, ou os itens de uma sacola (`product_ids`, `service_ids`). */
  itens(params: Params, opcoes: Opcoes = {}): Observable<PaginaItens> {
    return this.get<PaginaItens>('/items', { per_page: 24, ...params }, opcoes).pipe(
      map((pagina) => ({
        data: pagina.data.map((item) => ({ ...item, price: Number(item.price) })),
        meta: pagina.meta,
      })),
    );
  }

  /** Todos os itens, página a página. */
  catalogo(): Observable<ItemLoja[]> {
    const pagina = (page: number) => this.itens({ sort: 'name', per_page: MAIOR_PAGINA, page });
    return pagina(1).pipe(
      switchMap((primeira) =>
        primeira.meta.last_page > 1
          ? forkJoin([
              of(primeira),
              ...Array.from({ length: primeira.meta.last_page - 1 }, (_, i) => pagina(i + 2)),
            ])
          : of([primeira]),
      ),
      map((paginas) => paginas.flatMap((p) => p.data)),
    );
  }

  /** Se o Operis falhar no build, o site é publicado mesmo assim e a loja carrega no navegador. */
  lojaDoBuild(): Promise<Loja | null> {
    return (lojaDoBuild ??= firstValueFrom(this.loja()).catch((erro: unknown) => {
      console.warn('Loja não pré-renderizada: não foi possível ler a loja no Operis.', erro);
      return null;
    }));
  }

  catalogoDoBuild(): Promise<ItemLoja[]> {
    return (catalogoDoBuild ??= firstValueFrom(this.catalogo()).catch((erro: unknown) => {
      console.warn('Loja não pré-renderizada: não foi possível ler o catálogo do Operis.', erro);
      return [];
    }));
  }

  private get<T>(caminho: string, params: Params, { doBuild = false }: Opcoes = {}) {
    return this.http
      .get<T>(`${BASE}${caminho}`, { params, transferCache: doBuild })
      .pipe(timeout(ESPERA_MAXIMA));
  }
}
