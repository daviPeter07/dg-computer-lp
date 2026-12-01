import { Component, input } from '@angular/core';

import { Eyebrow } from './eyebrow';

/** Cabeçalho das páginas internas. */
@Component({
  selector: 'app-page-hero',
  imports: [Eyebrow],
  host: { class: 'dark relative block overflow-hidden bg-background text-foreground' },
  template: `
    <div
      aria-hidden="true"
      class="pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent)] bg-[radial-gradient(rgb(255_255_255/0.07)_1px,transparent_1px)] [background-size:22px_22px]"
    ></div>
    <div class="container-site relative flex flex-col gap-6 pt-20 pb-16 md:pt-28 md:pb-20">
      <app-eyebrow>{{ eyebrow() }}</app-eyebrow>
      <h1 class="max-w-4xl text-4xl leading-[1.05] font-medium tracking-tight sm:text-5xl md:text-6xl">
        {{ titulo() }}
      </h1>
      <div class="max-w-2xl text-lg text-muted-foreground empty:hidden"><ng-content /></div>
    </div>
  `,
})
export class PageHero {
  readonly eyebrow = input.required<string>();
  readonly titulo = input.required<string>();
}
