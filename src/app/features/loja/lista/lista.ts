import { Location } from '@angular/common';
import { afterNextRender, Component, computed, effect, inject, signal } from '@angular/core';

import { PageHero } from '../../../shared/ui/page-hero/page-hero';
import { Catalogo } from '../data/catalogo';
import { TipoItem } from '../data/item';
import { ItemCard } from '../ui/item-card/item-card';

type Ordem = 'destaques' | 'menor-preco' | 'maior-preco' | 'nome';

const PASSO = 24;

/** Para a busca ignorar acentos e maiúsculas. */
function normalizar(texto: string) {
  return texto.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
}

@Component({
  selector: 'app-lista',
  imports: [ItemCard, PageHero],
  templateUrl: './lista.html',
})
export class Lista {
  protected readonly catalogo = inject(Catalogo);
  private readonly location = inject(Location);

  protected readonly tipos: { valor: TipoItem | ''; rotulo: string }[] = [
    { valor: '', rotulo: 'Todos' },
    { valor: 'produto', rotulo: 'Produtos' },
    { valor: 'servico', rotulo: 'Serviços' },
  ];
  protected readonly ordens: { valor: Ordem; rotulo: string }[] = [
    { valor: 'destaques', rotulo: 'Mais vendidos primeiro' },
    { valor: 'menor-preco', rotulo: 'Menor preço' },
    { valor: 'maior-preco', rotulo: 'Maior preço' },
    { valor: 'nome', rotulo: 'Nome (A–Z)' },
  ];

  protected readonly busca = signal('');
  protected readonly categoria = signal('');
  protected readonly tipo = signal<TipoItem | ''>('');
  protected readonly ordem = signal<Ordem>('destaques');
  protected readonly limite = signal(PASSO);
  private readonly urlLida = signal(false);

  protected readonly categorias = computed(() =>
    [...new Set(this.catalogo.itens().map((i) => i.categoria))]
      .filter((c) => c !== null)
      .sort((a, b) => a.localeCompare(b, 'pt-BR')),
  );

  protected readonly filtrados = computed(() => {
    const termo = normalizar(this.busca().trim());
    const lista = this.catalogo.itens().filter((i) => {
      if (this.tipo() && i.tipo !== this.tipo()) return false;
      if (this.categoria() && i.categoria !== this.categoria()) return false;
      return !termo || normalizar(`${i.nome} ${i.marca ?? ''} ${i.codigo ?? ''}`).includes(termo);
    });

    const porNome = (a: (typeof lista)[0], b: (typeof lista)[0]) =>
      a.nome.localeCompare(b.nome, 'pt-BR');
    switch (this.ordem()) {
      case 'menor-preco':
        return lista.sort((a, b) => a.preco - b.preco || porNome(a, b));
      case 'maior-preco':
        return lista.sort((a, b) => b.preco - a.preco || porNome(a, b));
      case 'nome':
        return lista.sort(porNome);
      default:
        return lista.sort((a, b) => Number(b.maisVendido) - Number(a.maisVendido) || porNome(a, b));
    }
  });

  protected readonly visiveis = computed(() => this.filtrados().slice(0, this.limite()));

  constructor() {
    // Os filtros da URL só entram depois da hidratação, para bater com o HTML pré-renderizado.
    afterNextRender(() => {
      const params = new URLSearchParams(window.location.search);
      this.busca.set(params.get('q') ?? '');
      this.categoria.set(params.get('categoria') ?? '');
      const tipo = params.get('tipo');
      if (tipo === 'produto' || tipo === 'servico') this.tipo.set(tipo);
      this.mudarOrdem(params.get('ordem') ?? '');
      this.urlLida.set(true);
    });

    // Guarda os filtros na URL, para o botão voltar e links compartilhados.
    effect(() => {
      const params = new URLSearchParams();
      if (this.busca().trim()) params.set('q', this.busca().trim());
      if (this.categoria()) params.set('categoria', this.categoria());
      if (this.tipo()) params.set('tipo', this.tipo());
      if (this.ordem() !== 'destaques') params.set('ordem', this.ordem());
      if (this.urlLida()) this.location.replaceState('/loja', params.toString());
    });
  }

  protected mudarOrdem(valor: string) {
    const ordem = this.ordens.find((o) => o.valor === valor);
    if (ordem) this.ordem.set(ordem.valor);
  }

  protected verMais() {
    this.limite.update((n) => n + PASSO);
  }

  protected limpar() {
    this.busca.set('');
    this.categoria.set('');
    this.tipo.set('');
  }
}
