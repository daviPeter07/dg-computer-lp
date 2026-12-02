import { Component } from '@angular/core';

import { DgMark } from '../dg-mark/dg-mark';

/** Símbolo e nome da DG, como aparecem no cabeçalho. */
@Component({
  selector: 'app-dg-logo',
  imports: [DgMark],
  host: { class: 'inline-flex items-center gap-2' },
  templateUrl: './dg-logo.html',
})
export class DgLogo {}
