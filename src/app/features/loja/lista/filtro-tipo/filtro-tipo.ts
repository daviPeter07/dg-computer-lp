import { Component, input, output } from '@angular/core';

import { Icon } from '../../../../shared/ui/icon/icon';
import { TEXTO, TIPOS } from '../../data/constantes';
import { CorLoja } from '../../data/cor';
import { TipoItem } from '../../data/modelos';

/** Produtos e serviços como caixas de seleção, com quantos de cada (sem nenhum, fica desativado). */
@Component({
  selector: 'app-filtro-tipo',
  imports: [Icon],
  host: { class: 'block' },
  templateUrl: './filtro-tipo.html',
})
export class FiltroTipo {
  readonly opcoes = input.required<{ kind: TipoItem; count: number }[]>();
  readonly selecionados = input.required<TipoItem[]>();
  readonly cor = input.required<CorLoja>();
  readonly alternou = output<TipoItem>();

  protected readonly texto = TEXTO;
  protected readonly tipos = TIPOS;
}
