import { afterNextRender, Component, ElementRef, inject, signal } from '@angular/core';

import { prefereMenosMovimento } from '../../../shared/util/movimento';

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
  templateUrl: './grid-pattern.html',
})
export class GridPattern {
  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  protected readonly celulas = signal<Celula[]>([]);

  constructor() {
    // Posições aleatórias só no navegador, para não divergir do HTML pré-renderizado.
    afterNextRender(() => {
      if (prefereMenosMovimento()) return;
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
