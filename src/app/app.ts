import { ViewportScroller } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { SiteFooter } from './layout/site-footer';
import { SiteHeader } from './layout/site-header';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, SiteFooter, SiteHeader],
  host: { class: 'flex min-h-dvh flex-col' },
  template: `
    <app-site-header class="sticky top-0 z-50 block" />
    <main id="conteudo" class="flex-1">
      <router-outlet />
    </main>
    <app-site-footer />
  `,
})
export class App {
  constructor() {
    // Âncoras param abaixo do cabeçalho fixo (4rem).
    inject(ViewportScroller).setOffset([0, 64]);
  }
}
