import { Component } from '@angular/core';

/** Rótulo de seção com o LED laranja da marca. */
@Component({
  selector: 'app-eyebrow',
  host: {
    class:
      'flex items-center gap-2.5 font-mono text-xs tracking-[0.18em] text-muted-foreground uppercase',
  },
  templateUrl: './eyebrow.html',
})
export class Eyebrow {}
