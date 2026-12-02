import { Component, input } from '@angular/core';

import { Eyebrow } from '../eyebrow/eyebrow';

/** Cabeçalho das páginas internas. */
@Component({
  selector: 'app-page-hero',
  imports: [Eyebrow],
  host: { class: 'dark relative block overflow-hidden bg-background text-foreground' },
  templateUrl: './page-hero.html',
})
export class PageHero {
  readonly eyebrow = input.required<string>();
  readonly titulo = input.required<string>();
}
