import { Component, inject } from '@angular/core';

import { TEXTO } from '../../data/constantes';
import { DadosLoja } from '../../data/dados-loja';

/** A faixa "Mais vendido", na cor da loja. Posicione com classes de quem usa. */
@Component({
  selector: 'app-fita-mais-vendido',
  host: {
    class: 'text-[11px] leading-none font-bold shadow-sm',
    '[style.background-color]': 'dados.cor().solida',
    '[style.color]': 'dados.cor().sobre',
  },
  templateUrl: './fita-mais-vendido.html',
})
export class FitaMaisVendido {
  protected readonly dados = inject(DadosLoja);
  protected readonly texto = TEXTO.maisVendido;
}
