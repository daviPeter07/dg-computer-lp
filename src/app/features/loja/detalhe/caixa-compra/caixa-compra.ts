import { CurrencyPipe } from '@angular/common';
import { Component, inject, input } from '@angular/core';

import { Icon } from '../../../../shared/ui/icon/icon';
import { TEXTO } from '../../data/constantes';
import { DadosLoja } from '../../data/dados-loja';
import { ItemLoja } from '../../data/modelos';
import { FitaMaisVendido } from '../../ui/fita-mais-vendido/fita-mais-vendido';
import { SeloTipo } from '../../ui/selo-tipo/selo-tipo';
import { BotaoAdicionar } from '../botao-adicionar/botao-adicionar';
import { BotaoComprar } from '../botao-comprar/botao-comprar';

/** Id do bloco de botões: a barra do celular aparece quando ele sai da tela. */
export const ID_BOTOES_COMPRA = 'pedir-produto';

/** Marca, nome, código e preço, com "Adicionar ao carrinho" e "Comprar agora". */
@Component({
  selector: 'app-caixa-compra',
  imports: [BotaoAdicionar, BotaoComprar, CurrencyPipe, FitaMaisVendido, Icon, SeloTipo],
  host: { class: 'block lg:sticky lg:top-36' },
  templateUrl: './caixa-compra.html',
})
export class CaixaCompra {
  readonly item = input.required<ItemLoja>();
  protected readonly dados = inject(DadosLoja);
  protected readonly texto = TEXTO;
  protected readonly idBotoes = ID_BOTOES_COMPRA;
}
