import { Component, computed, input } from '@angular/core';

import { Icon } from '../../../../shared/ui/icon/icon';
import { TIPOS } from '../../data/constantes';
import { TipoItem } from '../../data/modelos';

/** "Produto" ou "Serviço", numa loja que vende os dois. */
@Component({
  selector: 'app-selo-tipo',
  imports: [Icon],
  host: {
    class:
      'inline-flex w-fit items-center gap-1 rounded-md bg-neutral-100 px-1.5 py-0.5 text-[11px] font-medium text-neutral-700',
  },
  templateUrl: './selo-tipo.html',
})
export class SeloTipo {
  readonly tipo = input.required<TipoItem>();
  protected readonly info = computed(() => TIPOS[this.tipo()]);
}
