import { Component } from '@angular/core';

import { PageHero } from '../shared/page-hero';

// Página propositalmente em branco: só o título, até a loja ser definida.
@Component({
  selector: 'app-loja-page',
  imports: [PageHero],
  template: `
    <app-page-hero eyebrow="DG Computer" titulo="Loja" />
    <section class="min-h-[50vh]"></section>
  `,
})
export class LojaPage {}
