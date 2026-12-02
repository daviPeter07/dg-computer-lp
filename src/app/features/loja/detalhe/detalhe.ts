import { formatCurrency } from '@angular/common';
import { Component, computed, effect, inject, input, LOCALE_ID } from '@angular/core';
import { RouterLink } from '@angular/router';

import { Seo } from '../../../core/seo';
import { TEXTO } from '../data/constantes';
import { DadosLoja } from '../data/dados-loja';
import { TipoItem } from '../data/modelos';
import { EstruturaLoja } from '../ui/estrutura/estrutura';
import { BarraCompra } from './barra-compra/barra-compra';
import { CaixaCompra } from './caixa-compra/caixa-compra';
import { Galeria } from './galeria/galeria';
import { Relacionados } from './relacionados/relacionados';
import { Trilha } from './trilha/trilha';

/** Página de um produto ou serviço: /loja/produto/:id e /loja/servico/:id. */
@Component({
  selector: 'app-detalhe',
  imports: [BarraCompra, CaixaCompra, EstruturaLoja, Galeria, Relacionados, RouterLink, Trilha],
  templateUrl: './detalhe.html',
})
export class Detalhe {
  /** Preenchidos pela rota. */
  readonly tipo = input.required<TipoItem>();
  readonly id = input.required<string>();

  protected readonly dados = inject(DadosLoja);
  protected readonly texto = TEXTO;

  protected readonly item = computed(() =>
    this.dados.itens().find((i) => i.kind === this.tipo() && String(i.id) === this.id()),
  );
  protected readonly descricao = computed(() => this.item()?.description?.trim() ?? '');

  constructor() {
    const seo = inject(Seo);
    const locale = inject(LOCALE_ID);
    effect(() => {
      const item = this.item();
      if (item) {
        const preco = formatCurrency(item.price, locale, 'R$', 'BRL');
        const resumo = this.descricao().replace(/\s+/g, ' ').slice(0, 120);
        seo.aplicar({
          titulo: item.name,
          descricao: `${item.name} por ${preco} na ${this.dados.nome()}, em Manaus.${resumo ? ` ${resumo}` : ''}`,
          imagem: item.image_url ?? undefined,
        });
      } else if (this.dados.estado() === 'pronto') {
        seo.aplicar({ titulo: 'Item não encontrado', indexar: false });
      }
    });
  }
}
