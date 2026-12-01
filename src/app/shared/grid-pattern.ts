import { afterNextRender, Component, ElementRef, inject, signal } from '@angular/core';

const LADO = 40;
const TOTAL = 24;

interface Celula {
  id: number;
  x: number;
  y: number;
}

/** Grade de fundo do hero com células que acendem e mudam de lugar. */
@Component({
  selector: 'app-grid-pattern',
  host: { class: 'pointer-events-none absolute inset-0 block', 'aria-hidden': 'true' },
  template: `
    <svg class="size-full fill-dg-orange/30 stroke-white/[0.06]">
      <defs>
        <pattern id="grade-hero" width="40" height="40" patternUnits="userSpaceOnUse" x="-1" y="-1">
          <path d="M.5 40V.5H40" fill="none" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#grade-hero)" />
      @for (c of celulas(); track c.id) {
        <rect
          width="39"
          height="39"
          fill="currentColor"
          stroke-width="0"
          class="opacity-0 [animation:cell-blink_8s_ease-in-out_infinite]"
          [style.animation-delay]="c.id * 0.1 + 's'"
          [attr.x]="c.x"
          [attr.y]="c.y"
          (animationiteration)="reposicionar(c.id)"
        />
      }
    </svg>
  `,
})
export class GridPattern {
  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  protected readonly celulas = signal<Celula[]>([]);

  constructor() {
    // Posições aleatórias só no navegador, para não divergir do HTML pré-renderizado.
    afterNextRender(() => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      this.celulas.set(Array.from({ length: TOTAL }, (_, id) => this.sortear(id)));
    });
  }

  protected reposicionar(id: number) {
    this.celulas.update((lista) => lista.map((c) => (c.id === id ? this.sortear(id) : c)));
  }

  private sortear(id: number): Celula {
    return {
      id,
      x: Math.floor((Math.random() * this.el.clientWidth) / LADO) * LADO,
      y: Math.floor((Math.random() * this.el.clientHeight) / LADO) * LADO,
    };
  }
}
