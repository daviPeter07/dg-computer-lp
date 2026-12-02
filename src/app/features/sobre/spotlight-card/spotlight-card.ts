import { Component, signal } from '@angular/core';

/** Cartão escuro com um foco laranja que segue o ponteiro. */
@Component({
  selector: 'app-spotlight-card',
  host: {
    class:
      'group relative isolate block overflow-hidden rounded-3xl border border-white/10 bg-[#111] p-7',
    '(pointermove)': 'mover($event)',
  },
  templateUrl: './spotlight-card.html',
})
export class SpotlightCard {
  protected readonly x = signal(0);
  protected readonly y = signal(0);

  protected mover(event: PointerEvent) {
    const caixa = (event.currentTarget as HTMLElement).getBoundingClientRect();
    this.x.set(event.clientX - caixa.left);
    this.y.set(event.clientY - caixa.top);
  }
}
