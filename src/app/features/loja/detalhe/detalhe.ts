import { CurrencyPipe, formatCurrency } from '@angular/common';
import { Component, computed, effect, inject, input, LOCALE_ID, linkedSignal } from '@angular/core';
import { RouterLink } from '@angular/router';

import { contato } from '../../../core/empresa';
import { Seo } from '../../../core/seo';
import { whatsappLink } from '../../../core/whatsapp';
import { Icon } from '../../../shared/ui/icon/icon';
import { Catalogo } from '../data/catalogo';
import { TipoItem } from '../data/item';
import { linkCompra } from '../data/operis-api';
import { ItemCard } from '../ui/item-card/item-card';
import { ItemFoto } from '../ui/item-foto/item-foto';

@Component({
  selector: 'app-detalhe',
  imports: [CurrencyPipe, Icon, ItemCard, ItemFoto, RouterLink],
  templateUrl: './detalhe.html',
})
export class Detalhe {
  /** Preenchidos pela rota. */
  readonly tipo = input.required<TipoItem>();
  readonly id = input.required<string>();

  protected readonly catalogo = inject(Catalogo);
  protected readonly contato = contato;

  protected readonly item = computed(() =>
    this.catalogo.itens().find((i) => i.tipo === this.tipo() && String(i.id) === this.id()),
  );
  protected readonly foto = linkedSignal({
    source: () => `${this.tipo()}${this.id()}`,
    computation: () => 0,
  });

  protected readonly compra = computed(() => {
    const item = this.item();
    return item ? linkCompra(item) : '';
  });
  protected readonly duvida = computed(() => {
    const item = this.item();
    const codigo = item?.codigo ? ` (código ${item.codigo})` : '';
    return whatsappLink(`Olá! Tenho uma dúvida sobre ${item?.nome}${codigo}, que vi no site.`);
  });
  protected readonly relacionados = computed(() => {
    const item = this.item();
    return this.catalogo
      .itens()
      .filter((i) => i !== item && i.tipo === item?.tipo && i.categoria === item.categoria)
      .slice(0, 4);
  });

  constructor() {
    const seo = inject(Seo);
    const locale = inject(LOCALE_ID);
    effect(() => {
      const item = this.item();
      if (item) {
        const preco = formatCurrency(item.preco, locale, 'R$', 'BRL');
        const resumo = item.descricao?.replace(/\s+/g, ' ').slice(0, 120);
        seo.aplicar({
          titulo: item.nome,
          descricao: `${item.nome} por ${preco} na DG Computer, em Manaus.${resumo ? ` ${resumo}` : ''}`,
          imagem: item.fotos[0]?.url,
        });
      } else if (this.catalogo.estado() === 'pronto') {
        seo.aplicar({ titulo: 'Item não encontrado', indexar: false });
      }
    });
  }
}
