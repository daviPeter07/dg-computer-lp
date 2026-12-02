import { booleanAttribute, Component, input } from '@angular/core';

/**
 * Símbolo da DG Computer em vetor. Com `animated`, o traço do g se desenha
 * e a cápsula laranja "liga", como um LED de energia.
 */
@Component({
  selector: 'app-dg-mark',
  host: { class: 'inline-block', 'aria-hidden': 'true' },
  templateUrl: './dg-mark.html',
})
export class DgMark {
  readonly animated = input(false, { transform: booleanAttribute });
}
