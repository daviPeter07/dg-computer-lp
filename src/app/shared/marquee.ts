import { NgTemplateOutlet } from '@angular/common';
import { booleanAttribute, Component, computed, contentChild, input, numberAttribute, TemplateRef } from '@angular/core';

/** Faixa rolante: repete o ng-template recebido. As cópias ficam fora da leitura de tela. */
@Component({
  selector: 'app-marquee',
  imports: [NgTemplateOutlet],
  host: { class: 'group flex gap-(--gap) overflow-hidden' },
  template: `
    @for (i of copias(); track i) {
      <div
        class="flex shrink-0 animate-marquee flex-row justify-around gap-(--gap)"
        [class.group-hover:[animation-play-state:paused]]="pauseOnHover()"
        [attr.aria-hidden]="i > 0 ? 'true' : null"
      >
        <ng-container [ngTemplateOutlet]="conteudo()" />
      </div>
    }
  `,
})
export class Marquee {
  readonly repeat = input(4, { transform: numberAttribute });
  readonly pauseOnHover = input(false, { transform: booleanAttribute });
  protected readonly conteudo = contentChild.required(TemplateRef);
  protected readonly copias = computed(() => Array.from({ length: this.repeat() }, (_, i) => i));
}
