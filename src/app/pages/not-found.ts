import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { DgMark } from '../shared/dg-mark';

@Component({
  selector: 'app-not-found-page',
  imports: [DgMark, RouterLink],
  template: `
    <section class="dark bg-background text-foreground">
      <div class="container-site flex min-h-[60vh] flex-col items-start justify-center gap-6 py-20">
        <app-dg-mark class="h-24 text-white/30" />
        <h1 class="text-4xl font-medium tracking-tight sm:text-6xl">Página não encontrada</h1>
        <p class="max-w-md text-lg text-muted-foreground">O endereço pode ter mudado ou a página não existe mais.</p>
        <a routerLink="/" class="btn btn-laranja h-11 px-5">Voltar ao início</a>
      </div>
    </section>
  `,
})
export class NotFoundPage {}
