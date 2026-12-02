import { Location } from '@angular/common';
import {
  afterNextRender,
  Component,
  computed,
  effect,
  ElementRef,
  inject,
  signal,
  untracked,
  viewChild,
} from '@angular/core';
import { takeUntilDestroyed, toObservable } from '@angular/core/rxjs-interop';
import { catchError, debounceTime, map, of, switchMap } from 'rxjs';

import { Folha } from '../../../shared/ui/folha/folha';
import { prefereMenosMovimento } from '../../../shared/util/movimento';
import { ESPERA_BUSCA, TEXTO, TIPOS } from '../data/constantes';
import { DadosLoja } from '../data/dados-loja';
import { contarFiltros, FILTROS_VAZIOS, lerDaUrl, paraParams, queryDaLista } from '../data/filtros';
import { Facetas, Filtros, ItemLoja, Ordem } from '../data/modelos';
import { OperisApi } from '../data/operis-api';
import { EstruturaLoja } from '../ui/estrutura/estrutura';
import { BarraLista } from './barra/barra';
import { FiltrosAtivos } from './filtros-ativos/filtros-ativos';
import { EstadoGrade, Grade } from './grade/grade';
import { PainelFiltros } from './painel-filtros/painel-filtros';

/** A lista de itens da loja, com os filtros à esquerda (num painel no celular). */
@Component({
  selector: 'app-lista',
  imports: [BarraLista, EstruturaLoja, FiltrosAtivos, Folha, Grade, PainelFiltros],
  templateUrl: './lista.html',
})
export class Lista {
  private readonly api = inject(OperisApi);
  private readonly location = inject(Location);
  protected readonly dados = inject(DadosLoja);
  protected readonly texto = TEXTO;

  protected readonly filtros = signal<Filtros>(FILTROS_VAZIOS);
  /** O que está digitado na busca; vira filtro depois de uma pausa. */
  protected readonly rascunho = signal('');
  protected readonly ordem = signal<Ordem>('name');
  protected readonly filtrosAbertos = signal(false);

  protected readonly facetas = signal<Facetas | undefined>(undefined);
  protected readonly itens = signal<ItemLoja[]>([]);
  protected readonly total = signal<number | undefined>(undefined);
  protected readonly estado = signal<EstadoGrade>('carregando');
  protected readonly atualizando = signal(false);
  protected readonly carregandoMais = signal(false);
  private readonly pagina = signal({ atual: 1, ultima: 1 });

  /** 0 enquanto mostra o que veio no build; depois da hidratação, busca tudo de novo. */
  private readonly versao = signal(0);
  private readonly urlLida = signal(false);
  private readonly resultados = viewChild.required<ElementRef<HTMLElement>>('resultados');

  protected readonly filtrosAtivos = computed(() => contarFiltros(this.filtros()));
  protected readonly temMais = computed(() => this.pagina().atual < this.pagina().ultima);
  protected readonly podeLimpar = computed(
    () => this.filtrosAtivos() > 0 || !!this.filtros().search,
  );
  protected readonly titulo = computed(() => {
    const f = this.filtros();
    if (f.search) return TEXTO.resultados(f.search);
    if (f.categories.length === 1) {
      const categoria = this.facetas()?.categories.find((c) => c.id === f.categories[0]);
      if (categoria) return categoria.name;
    }
    if (f.kinds.length === 1) return TIPOS[f.kinds[0]].plural;
    return this.dados.comServicos() ? TEXTO.todosItens : TEXTO.todosProdutos;
  });

  constructor() {
    toObservable(this.rascunho)
      .pipe(
        debounceTime(ESPERA_BUSCA),
        map((texto) => texto.trim()),
        takeUntilDestroyed(),
      )
      .subscribe((search) => {
        if (search !== this.filtros().search) this.filtros.update((f) => ({ ...f, search }));
      });

    const consulta = computed(() => ({
      filtros: this.filtros(),
      ordem: this.ordem(),
      versao: this.versao(),
    }));
    toObservable(consulta)
      .pipe(
        switchMap(({ filtros, ordem, versao }) => {
          this.atualizando.set(true);
          return this.api
            .itens({ ...paraParams(filtros), sort: ordem, page: 1 }, { doBuild: versao === 0 })
            .pipe(catchError(() => of(null)));
        }),
        takeUntilDestroyed(),
      )
      .subscribe((pagina) => {
        this.atualizando.set(false);
        if (!pagina) {
          if (!this.itens().length) this.estado.set('erro');
          return;
        }
        this.itens.set(pagina.data);
        this.total.set(pagina.meta.total);
        this.pagina.set({ atual: 1, ultima: pagina.meta.last_page });
        this.estado.set('pronto');
      });

    const consultaFacetas = computed(() => ({ filtros: this.filtros(), versao: this.versao() }));
    toObservable(consultaFacetas)
      .pipe(
        switchMap(({ filtros, versao }) =>
          this.api
            .facetas(paraParams(filtros), { doBuild: versao === 0 })
            .pipe(catchError(() => of(undefined))),
        ),
        takeUntilDestroyed(),
      )
      .subscribe((facetas) => {
        if (facetas) this.facetas.set(facetas);
      });

    // Os filtros da URL só entram depois da hidratação, para bater com o HTML pré-renderizado.
    afterNextRender(() => {
      const { filtros, ordem } = lerDaUrl(window.location.search);
      this.filtros.set(filtros);
      this.rascunho.set(filtros.search);
      this.ordem.set(ordem);
      this.versao.set(1);
      this.urlLida.set(true);
    });

    // Guarda filtros e ordem na URL, para compartilhar e para o botão voltar.
    effect(() => {
      const query = queryDaLista(this.filtros(), this.ordem());
      if (this.urlLida()) this.location.replaceState('/loja', query);
    });

    // Ao mudar os filtros com os itens rolados para fora da tela, volta ao topo deles.
    effect(() => {
      this.filtros();
      this.ordem();
      if (!untracked(this.urlLida)) return;
      const resultados = this.resultados().nativeElement;
      if (resultados.getBoundingClientRect().top < 0) {
        resultados.scrollIntoView({
          block: 'start',
          behavior: prefereMenosMovimento() ? 'auto' : 'smooth',
        });
      }
    });
  }

  protected mudarFiltros(filtros: Filtros) {
    this.filtros.set(filtros);
    this.rascunho.set(filtros.search);
  }

  protected limparFiltros() {
    this.mudarFiltros({ ...FILTROS_VAZIOS, search: this.filtros().search });
  }

  protected limparTudo() {
    this.mudarFiltros(FILTROS_VAZIOS);
  }

  protected carregarMais() {
    const proxima = this.pagina().atual + 1;
    this.carregandoMais.set(true);
    this.api.itens({ ...paraParams(this.filtros()), sort: this.ordem(), page: proxima }).subscribe({
      next: (pagina) => {
        this.itens.update((atuais) => [...atuais, ...pagina.data]);
        this.pagina.set({ atual: proxima, ultima: pagina.meta.last_page });
        this.carregandoMais.set(false);
      },
      error: () => this.carregandoMais.set(false),
    });
  }
}
