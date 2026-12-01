import { NgOptimizedImage } from '@angular/common';
import { Component } from '@angular/core';

import { CtaAtendimento } from '../shared/cta-atendimento';
import { Eyebrow } from '../shared/eyebrow';
import { Marquee } from '../shared/marquee';
import { PageHero } from '../shared/page-hero';
import { Reveal } from '../shared/reveal';

@Component({
  selector: 'app-historia-page',
  imports: [CtaAtendimento, Eyebrow, Marquee, NgOptimizedImage, PageHero, Reveal],
  template: `
    <app-page-hero eyebrow="Nossa história" titulo="Da bancada de conserto ao PC Gamer">
      <p>
        Cada serviço da DG Computer surgiu de uma necessidade dos clientes. Esta é a ordem em que eles foram chegando.
      </p>
    </app-page-hero>

    <section class="py-20 md:py-28">
      <div class="container-site">
        <ol class="relative grid gap-16 md:gap-24">
          <li
            aria-hidden="true"
            class="absolute top-2 bottom-2 left-[5px] w-0.5 bg-border md:left-1/2 md:-translate-x-1/2"
          ></li>
          @for (c of capitulos; track c.marco; let impar = $odd) {
            <li class="relative grid gap-6 pl-10 md:grid-cols-2 md:gap-16 md:pl-0">
              <span
                aria-hidden="true"
                class="led absolute top-1 left-0 h-6 w-3 md:left-1/2 md:-translate-x-1/2"
              ></span>
              <div appReveal [class]="impar ? 'md:order-2 md:pl-4' : 'md:pr-4 md:text-right'">
                <p class="font-mono text-xs tracking-[0.18em] text-dg-orange-deep uppercase">{{ c.marco }}</p>
                <h2 class="mt-3 text-2xl leading-tight font-medium tracking-tight sm:text-4xl">{{ c.titulo }}</h2>
                <p class="mt-4 text-lg text-muted-foreground">{{ c.texto }}</p>
              </div>
              <div appReveal="100" [class.md:order-1]="impar">
                <div class="relative aspect-[4/3] overflow-hidden rounded-2xl">
                  <img [ngSrc]="c.imagem" alt="" fill class="object-cover" />
                </div>
              </div>
            </li>
          }
        </ol>
      </div>
    </section>

    <section class="dark overflow-hidden bg-background py-20 text-foreground">
      <div class="container-site">
        <app-eyebrow>Montagens da DG</app-eyebrow>
        <h2 class="mt-4 text-3xl leading-tight font-medium tracking-tight sm:text-4xl">
          Algumas configurações que já saíram da bancada
        </h2>
      </div>
      <app-marquee pauseOnHover class="mt-10 [--duration:45s] [--gap:1.25rem]">
        <ng-template>
          @for (n of flyers; track n) {
            <div class="relative size-64 overflow-hidden rounded-xl sm:size-80">
              <img
                [ngSrc]="'/images/pc-gamer/flyer-' + n + '.webp'"
                alt="Flyer de PC Gamer montado pela DG Computer"
                fill
                class="object-cover"
              />
            </div>
          }
        </ng-template>
      </app-marquee>
    </section>

    <app-cta-atendimento />
  `,
})
export class HistoriaPage {
  protected readonly flyers = [1, 3, 4, 5];

  // Os capítulos seguem a ordem em que os serviços foram surgindo.
  // TODO(DG): confirmar com a empresa o ano de cada etapa para exibir no marcador.
  protected readonly capitulos = [
    {
      marco: 'O começo',
      titulo: 'Uma bancada em Manaus',
      texto:
        'A DG Computer nasceu consertando computadores. Manutenção preventiva e corretiva, upgrades e regravação de BIOS, com atendimento também na casa do cliente.',
      imagem: '/images/manutencao/corretiva.webp',
    },
    {
      marco: 'Empresas',
      titulo: 'Do conserto ao suporte de TI',
      texto:
        'Computador parado custa caro para quem depende dele. Por isso a DG passou a cuidar da infraestrutura de empresas: suporte, redes ethernet e wireless e consultoria para planejar a TI.',
      imagem: '/images/servicos/suporte-ti.webp',
    },
    {
      marco: 'Design e sites',
      titulo: 'A identidade dos clientes também',
      texto:
        'Vieram logomarcas, flyers, banners e sites, como os da Larifo Transportes, de Caibi-SC, da Amazon Soccer e da Oficina do Berg, em Manaus.',
      imagem: '/images/portfolio/larifo.webp',
    },
    {
      marco: 'PC Gamer',
      titulo: 'Máquinas montadas sob medida',
      texto:
        'Com a experiência de bancada, a DG passou a montar PCs Gamer em várias configurações e gerações, testados antes de sair da loja.',
      imagem: '/images/servicos/pc-gamer.webp',
    },
  ];
}
