import { Component, inject } from '@angular/core';

import { Icon } from '../../../../shared/ui/icon/icon';
import { TEXTO_SACOLA } from '../../data/constantes';
import { DadosLoja } from '../../data/dados-loja';
import { Sacola } from '../sacola';

/** Ícone da sacola com a quantidade de itens, no cabeçalho da loja. */
@Component({
  selector: 'app-botao-sacola',
  imports: [Icon],
  templateUrl: './botao.html',
})
export class BotaoSacola {
  protected readonly sacola = inject(Sacola);
  protected readonly dados = inject(DadosLoja);
  protected readonly texto = TEXTO_SACOLA;
}
