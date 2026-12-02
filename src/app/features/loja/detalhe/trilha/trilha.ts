import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { Icon } from '../../../../shared/ui/icon/icon';
import { PARAMS_URL, TEXTO, TIPOS } from '../../data/constantes';
import { ItemLoja } from '../../data/modelos';

/** Início › categoria (ou Serviços) › item. */
@Component({
  selector: 'app-trilha',
  imports: [Icon, RouterLink],
  templateUrl: './trilha.html',
})
export class Trilha {
  readonly item = input.required<ItemLoja>();
  protected readonly texto = TEXTO;

  protected readonly meio = computed(() => {
    const item = this.item();
    if (item.kind === 'service') {
      return { rotulo: TIPOS.service.plural, query: { [PARAMS_URL.kinds]: 'servico' } };
    }
    if (item.category && item.category_id) {
      return { rotulo: item.category, query: { [PARAMS_URL.categories]: item.category_id } };
    }
    return null;
  });
}
