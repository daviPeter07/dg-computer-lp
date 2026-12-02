import { Component, ElementRef, inject, viewChild } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationStart, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { filter } from 'rxjs';

import { whatsappLink } from '../../core/whatsapp';
import { DgLogo } from '../../shared/ui/dg-logo/dg-logo';
import { Icon } from '../../shared/ui/icon/icon';
import { navegacao } from '../navegacao';

@Component({
  selector: 'app-header',
  imports: [DgLogo, Icon, RouterLink, RouterLinkActive],
  templateUrl: './header.html',
})
export class Header {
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
}
