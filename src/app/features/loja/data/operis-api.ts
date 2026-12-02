import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { firstValueFrom, forkJoin, map, Observable, of, switchMap, timeout } from 'rxjs';

import { Item } from './item';

const BASE = 'https://www.dgcomputer.com.br/operis';
const LOJA = 'dg-computer';
/** Maior página aceita pela API. */
const POR_PAGINA = 48;

/** Campos da API pública do Operis usados pelo site. */
interface ItemOperis {
  kind: 'product' | 'service';
  id: number;
  name: string;
  ref: string | null;
  description: string | null;
  price: number;
  category: string | null;
  brand: string | null;
  images: { url: string; thumb_url: string }[];
  best_seller: boolean;
}

interface PaginaOperis {
  data: ItemOperis[];
  meta: { last_page: number };
}

function paraItem(item: ItemOperis): Item {
  return {
    tipo: item.kind === 'service' ? 'servico' : 'produto',
    id: item.id,
    nome: item.name,
    codigo: item.ref,
    descricao: item.description?.trim() || null,
    preco: Number(item.price),
    categoria: item.category,
    marca: item.brand,
    fotos: item.images.map((f) => ({ url: f.url, miniatura: f.thumb_url })),
    maisVendido: item.best_seller,
  };
}

/** Página do item no Operis, onde ficam a sacola e o fechamento do pedido. */
export function linkCompra(item: Pick<Item, 'tipo' | 'id'>) {
  return `${BASE}/loja/${LOJA}/${item.tipo}/${item.id}`;
}

/**
 * Pré-renderizar dezenas de páginas pediria o catálogo dezenas de vezes, e a
 * API limita as requisições. No build, o catálogo é lido uma vez por processo.
 */
let catalogoDoBuild: Promise<Item[]> | undefined;

/** Leitura do catálogo público da DG no Operis. A API é pública e só de leitura. */
@Injectable({ providedIn: 'root' })
export class OperisApi {
  private readonly http = inject(HttpClient);

  /** Catálogo completo, sempre atual (não reaproveita a resposta do build). */
  catalogo(): Observable<Item[]> {
    return this.pagina(1).pipe(
      switchMap((primeira) =>
        primeira.meta.last_page > 1
          ? forkJoin([
              of(primeira),
              ...Array.from({ length: primeira.meta.last_page - 1 }, (_, i) => this.pagina(i + 2)),
            ])
          : of([primeira]),
      ),
      map((paginas) => paginas.flatMap((p) => p.data.map(paraItem))),
    );
  }

  /**
   * Catálogo usado na pré-renderização. Se o Operis falhar, o site é publicado
   * mesmo assim e a loja carrega no navegador.
   */
  catalogoDoBuild(): Promise<Item[]> {
    return (catalogoDoBuild ??= firstValueFrom(this.catalogo()).catch((erro: unknown) => {
      console.warn('Loja não pré-renderizada: não foi possível ler o catálogo do Operis.', erro);
      return [];
    }));
  }

  private pagina(numero: number) {
    return this.http
      .get<PaginaOperis>(`${BASE}/api/public/stores/${LOJA}/items`, {
        params: { sort: 'name', per_page: POR_PAGINA, page: numero },
        transferCache: false,
      })
      .pipe(timeout(15_000));
  }
}
