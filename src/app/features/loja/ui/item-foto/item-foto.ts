import { booleanAttribute, Component, computed, input, numberAttribute } from '@angular/core';

import { DgMark } from '../../../../shared/ui/dg-mark/dg-mark';
import { Item } from '../../data/item';

/** Foto do item ou, quando não há, um quadro com o símbolo da DG. */
@Component({
  selector: 'app-item-foto',
  imports: [DgMark],
  host: { class: 'relative block aspect-square overflow-hidden' },
  templateUrl: './item-foto.html',
})
export class ItemFoto {
  readonly item = input.required<Item>();
  readonly indice = input(0, { transform: numberAttribute });
  readonly grande = input(false, { transform: booleanAttribute });
  readonly prioridade = input(false, { transform: booleanAttribute });
  readonly alt = input('');

  protected readonly src = computed(() => {
    const foto = this.item().fotos[this.indice()];
    return this.grande() ? foto?.url : foto?.miniatura;
  });
}
