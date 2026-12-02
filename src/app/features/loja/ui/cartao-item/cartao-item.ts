import { CurrencyPipe } from '@angular/common';
import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { DadosLoja } from '../../data/dados-loja';
import { rotaDoItem } from '../../data/filtros';
import { ItemLoja } from '../../data/modelos';
import { FitaMaisVendido } from '../fita-mais-vendido/fita-mais-vendido';
import { FotoVazia } from '../foto-vazia/foto-vazia';
import { SeloTipo } from '../selo-tipo/selo-tipo';

/** Um produto ou serviço na vitrine, com link para a página dele. */
@Component({
  selector: 'app-cartao-item',
  imports: [CurrencyPipe, FitaMaisVendido, FotoVazia, RouterLink, SeloTipo],
  host: { class: 'block h-full' },
  templateUrl: './cartao-item.html',
})
export class CartaoItem {
  readonly item = input.required<ItemLoja>();
  /** Mostra o selo de tipo (só numa loja que vende serviços). */
  readonly comTipo = input(false);

  protected readonly dados = inject(DadosLoja);
  protected readonly rota = computed(() => rotaDoItem(this.item()));
}
