import { Component, signal } from '@angular/core';

/** Cartão escuro com um foco laranja que segue o ponteiro. */
@Component({
  selector: 'app-spotlight-card',
  host: {
    class: 'group relative isolate block overflow-hidden rounded-3xl border border-white/10 bg-[#111] p-7',
    '(pointermove)': 'mover($event)',
  },
  template: `
    <span
      aria-hidden="true"
      class="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-35"
      [style.background]="
        'radial-gradient(circle 240px at ' + x() + 'px ' + y() + 'px, var(--dg-orange), transparent)'
      "
    ></span>
    <ng-content />
  `,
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
