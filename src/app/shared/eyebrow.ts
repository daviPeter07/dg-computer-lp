import { Component } from '@angular/core';

/** Rótulo de seção com o LED laranja da marca. */
@Component({
  selector: 'app-eyebrow',
  host: {
    class: 'flex items-center gap-2.5 font-mono text-xs tracking-[0.18em] text-muted-foreground uppercase',
  },
  template: `<span class="led h-3.5 w-1.5" aria-hidden="true"></span><ng-content />`,
})
export class Eyebrow {}
