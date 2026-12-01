import { Component, ElementRef, inject, viewChild } from '@angular/core';
import { NavigationStart, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { filter } from 'rxjs';

import { navegacao, whatsappLink } from '../core/site';
import { DgLogo } from '../shared/dg-mark';
import { Icon } from '../shared/icon';

@Component({
  selector: 'app-site-header',
  imports: [DgLogo, Icon, RouterLink, RouterLinkActive],
  template: `
    <header class="dark border-b border-border bg-background/85 text-foreground backdrop-blur-md">
      <div class="container-site flex h-16 items-center justify-between gap-6">
        <a
          routerLink="/"
          aria-label="DG Computer, página inicial"
          class="rounded-md focus-visible:ring-3 focus-visible:ring-ring/60 focus-visible:outline-none"
        >
          <app-dg-logo />
        </a>

        <nav aria-label="Principal" class="hidden lg:block">
          <ul class="flex items-center gap-1">
            @for (item of navegacao; track item.href) {
              <li>
                <a
                  [routerLink]="item.href"
                  routerLinkActive
                  #link="routerLinkActive"
                  ariaCurrentWhenActive="page"
                  [routerLinkActiveOptions]="{ exact: item.href === '/' }"
                  class="relative flex items-center gap-2 rounded-md px-3 py-2 text-sm transition-colors focus-visible:ring-3 focus-visible:ring-ring/60 focus-visible:outline-none"
                  [class]="link.isActive ? 'text-foreground' : 'text-muted-foreground hover:text-foreground'"
                >
                  @if (link.isActive) {
                    <span class="led h-3.5 w-1.5" aria-hidden="true"></span>
                  }
                  {{ item.label }}
                </a>
              </li>
            }
          </ul>
        </nav>

        <div class="flex items-center gap-2">
          <a
            [href]="whatsapp"
            target="_blank"
            rel="noopener noreferrer"
            class="btn btn-laranja hidden h-9 px-4 text-sm sm:inline-flex"
          >
            <app-icon name="whatsapp" />
            Chamar no WhatsApp
          </a>
          <button
            type="button"
            aria-label="Abrir menu"
            class="btn size-10 hover:bg-muted lg:hidden"
            (click)="menu.showModal()"
          >
            <app-icon name="menu" class="size-5!" />
          </button>
        </div>
      </div>
    </header>

    <dialog
      #menu
      aria-label="Menu"
      class="menu-lateral dark border-l border-border bg-background text-foreground"
      (click)="fecharSeFora($event)"
    >
      <div class="flex min-h-full flex-col gap-8 p-6">
        <div class="flex items-center justify-between">
          <app-dg-logo />
          <button type="button" aria-label="Fechar menu" class="btn size-10 hover:bg-muted" (click)="fechar()">
            <app-icon name="x" class="size-5!" />
          </button>
        </div>
        <nav aria-label="Principal (celular)">
          <ul class="flex flex-col">
            @for (item of navegacao; track item.href) {
              <li class="border-b border-border">
                <a
                  [routerLink]="item.href"
                  routerLinkActive
                  #link="routerLinkActive"
                  ariaCurrentWhenActive="page"
                  [routerLinkActiveOptions]="{ exact: item.href === '/' }"
                  class="flex items-center gap-3 py-4 font-display text-lg"
                  (click)="fechar()"
                >
                  <span class="led h-4 w-1.5" [class.opacity-0]="!link.isActive" aria-hidden="true"></span>
                  {{ item.label }}
                </a>
              </li>
            }
          </ul>
        </nav>
        <a
          [href]="whatsapp"
          target="_blank"
          rel="noopener noreferrer"
          class="btn btn-laranja mt-auto h-12 text-base"
        >
          <app-icon name="whatsapp" />
          Chamar no WhatsApp
        </a>
      </div>
    </dialog>
  `,
})
export class SiteHeader {
  protected readonly navegacao = navegacao;
  protected readonly whatsapp = whatsappLink();
  protected readonly menu = viewChild.required<ElementRef<HTMLDialogElement>>('menu');

  constructor() {
    // Também fecha ao usar o botão voltar do navegador.
    inject(Router)
      .events.pipe(
        filter((e) => e instanceof NavigationStart),
        takeUntilDestroyed(),
      )
      .subscribe(() => this.fechar());
  }

  protected fechar() {
    const menu = this.menu().nativeElement;
    if (menu.open) menu.close();
  }

  protected fecharSeFora(event: MouseEvent) {
    if (event.target === this.menu().nativeElement) this.fechar();
  }
}
