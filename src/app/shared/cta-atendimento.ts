import { Component, input } from '@angular/core';

import { contato, whatsappLink } from '../core/site';
import { Icon } from './icon';

@Component({
  selector: 'app-cta-atendimento',
  imports: [Icon],
  host: { class: 'block bg-dg-orange text-dg-ink' },
  template: `
    <section
      class="container-site flex flex-col items-start gap-8 py-16 md:flex-row md:items-end md:justify-between md:py-20"
    >
      <div class="max-w-2xl">
        <h2 class="text-3xl leading-[1.05] font-medium tracking-tight sm:text-5xl">{{ titulo() }}</h2>
        <p class="mt-4 text-lg text-dg-ink/80">{{ texto() }}</p>
      </div>
      <div class="flex flex-col gap-3 sm:flex-row md:flex-col lg:flex-row">
        <a
          [href]="whatsapp"
          target="_blank"
          rel="noopener noreferrer"
          class="group relative z-0 flex h-12 transform-gpu items-center justify-center overflow-hidden rounded-full border border-white/10 bg-dg-ink px-6 text-base font-medium whitespace-nowrap text-white transition-transform duration-300 ease-in-out [--cut:0.05em] [--speed:3s] focus-visible:ring-3 focus-visible:ring-dg-ink focus-visible:ring-offset-2 focus-visible:ring-offset-dg-orange focus-visible:outline-none active:translate-y-px"
        >
          <span aria-hidden="true" class="@container-[size] absolute inset-0 -z-30 overflow-visible blur-[2px]">
            <span class="absolute inset-0 block aspect-square h-[100cqh] animate-shimmer-slide">
              <span
                class="absolute -inset-full block w-auto animate-spin-around [background:conic-gradient(from_225deg,transparent_0,var(--dg-orange)_90deg,transparent_90deg)]"
              ></span>
            </span>
          </span>
          <app-icon name="whatsapp" class="mr-2 size-5!" />
          Chamar no WhatsApp
          <span
            aria-hidden="true"
            class="absolute inset-0 rounded-2xl shadow-[inset_0_-8px_10px_#ffffff1f] transition-all duration-300 ease-in-out group-hover:shadow-[inset_0_-6px_10px_#ffffff3f]"
          ></span>
          <span aria-hidden="true" class="absolute inset-(--cut) -z-20 rounded-full bg-dg-ink"></span>
        </a>
        <a
          [href]="contato.telefoneHref"
          class="inline-flex h-12 items-center justify-center gap-2 rounded-full border-2 border-dg-ink px-6 font-medium transition-colors hover:bg-dg-ink hover:text-white focus-visible:ring-3 focus-visible:ring-dg-ink focus-visible:outline-none"
        >
          <app-icon name="phone" />
          {{ contato.telefone }}
        </a>
      </div>
    </section>
  `,
})
export class CtaAtendimento {
  readonly titulo = input('Seu computador deu problema?');
  readonly texto = input(
    'Fale com a gente e agende uma visita. Atendemos na loja, no Coroado, em Manaus, ou na sua casa ou empresa.',
  );
  protected readonly contato = contato;
  protected readonly whatsapp = whatsappLink();
}
