import { NgOptimizedImage } from '@angular/common';
import { Component, signal } from '@angular/core';

import { manutencoes } from '../home.data';

/** Abas com os tipos de manutenção e a foto de cada um. */
@Component({
  selector: 'app-manutencao',
  imports: [NgOptimizedImage],
  host: { class: 'grid gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] md:gap-12' },
  templateUrl: './manutencao.html',
})
export class Manutencao {
  protected readonly manutencoes = manutencoes;
  protected readonly aba = signal(0);

  protected navegarAbas(event: KeyboardEvent) {
    const total = this.manutencoes.length;
    const destino = {
      ArrowDown: (this.aba() + 1) % total,
      ArrowUp: (this.aba() - 1 + total) % total,
      Home: 0,
      End: total - 1,
    }[event.key];
    if (destino === undefined) return;

    event.preventDefault();
    this.aba.set(destino);
    const abas = (event.currentTarget as HTMLElement).parentElement?.children;
    (abas?.[destino] as HTMLElement | undefined)?.focus();
  }
}
