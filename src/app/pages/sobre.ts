import { NgOptimizedImage } from '@angular/common';
import { Component } from '@angular/core';

import { diferenciais, portfolio } from '../core/site';
import { CtaAtendimento } from '../shared/cta-atendimento';
import { Eyebrow } from '../shared/eyebrow';
import { Icon } from '../shared/icon';
import { PageHero } from '../shared/page-hero';
import { Reveal } from '../shared/reveal';
import { SpotlightCard } from '../shared/spotlight-card';

@Component({
  selector: 'app-sobre-page',
  imports: [CtaAtendimento, Eyebrow, Icon, NgOptimizedImage, PageHero, Reveal, SpotlightCard],
  template: `
    <app-page-hero
      eyebrow="Sobre a DG Computer"
      titulo="A tecnologia mudou o trabalho. A gente mantém ela funcionando."
    >
      <p>
        O computador se tornou essencial para produzir, reduzir custos e se comunicar. Quando ele para, a empresa perde
        produtividade e pode perder clientes.
      </p>
    </app-page-hero>

    <section class="py-20 md:py-28">
      <div class="container-site grid items-start gap-12 lg:grid-cols-2">
        <div class="flex flex-col gap-6 text-lg">
          <app-eyebrow>Quem somos</app-eyebrow>
          <p>
            A <strong class="font-semibold">DG Computer</strong> é uma empresa de informática do Coroado, em Manaus, que
            reúne, num só lugar, os serviços que mantêm casas e empresas conectadas.
          </p>
          <p class="text-muted-foreground">
            Fazemos consultoria, suporte e manutenção de hardware e software, instalação de redes ethernet e wireless e,
            ainda, toda a gama de design gráfico: logomarcas, flyers, banners e identidade visual.
          </p>
          <p class="text-muted-foreground">
            Atendemos no balcão da Rua Paulo Lopes e também a domicílio, de segunda a sábado.
          </p>
        </div>
        <div class="relative aspect-[4/3] overflow-hidden rounded-2xl">
          <img
            ngSrc="/images/manutencao/upgrade.webp"
            alt="Técnico instalando memória na placa-mãe de um computador"
            fill
            class="object-cover"
          />
        </div>
      </div>
    </section>

    <section class="bg-dg-paper py-20 md:py-28">
      <div class="container-site">
        <app-eyebrow>O que fazemos</app-eyebrow>
        <h2 class="mt-4 max-w-3xl text-3xl leading-tight font-medium tracking-tight sm:text-5xl">
          Uma plataforma de serviços de informática
        </h2>
        <ul class="mt-12 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          @for (a of areas; track a.titulo) {
            <li class="border-t-2 border-dg-ink pt-5">
              <h3 class="text-lg font-medium">{{ a.titulo }}</h3>
              <p class="mt-2 text-muted-foreground">{{ a.texto }}</p>
            </li>
          }
        </ul>
      </div>
    </section>

    <section class="dark bg-background py-20 text-foreground md:py-28">
      <div class="container-site">
        <app-eyebrow>Diferenciais</app-eyebrow>
        <h2 class="mt-4 max-w-3xl text-3xl leading-tight font-medium tracking-tight sm:text-5xl">
          Por que contratar uma equipe de TI
        </h2>
        <div class="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          @for (d of diferenciais; track d.titulo) {
            <app-spotlight-card [appReveal]="$index * 80">
              <span aria-hidden="true" class="led h-6 w-2"></span>
              <h3 class="mt-6 text-xl font-medium text-white">{{ d.titulo }}</h3>
              <p class="mt-3 text-sm text-white/65">{{ d.texto }}</p>
            </app-spotlight-card>
          }
        </div>
      </div>
    </section>

    <section class="py-20 md:py-28">
      <div class="container-site">
        <app-eyebrow>Portfólio de sites</app-eyebrow>
        <h2 class="mt-4 max-w-3xl text-3xl leading-tight font-medium tracking-tight sm:text-5xl">
          Sites que desenvolvemos
        </h2>
        <div class="mt-12 grid gap-6 md:grid-cols-3">
          @for (p of portfolio; track p.nome) {
            <a
              [href]="p.url"
              target="_blank"
              rel="noopener noreferrer"
              class="group flex flex-col overflow-hidden rounded-2xl border border-border transition-colors hover:border-dg-orange focus-visible:ring-3 focus-visible:ring-ring/60 focus-visible:outline-none"
            >
              <div class="relative aspect-[619/403] overflow-hidden border-b border-border">
                <img
                  [ngSrc]="p.imagem"
                  [alt]="'Página inicial do site ' + p.nome"
                  fill
                  class="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div class="flex flex-1 flex-col gap-2 p-5">
                <h3 class="flex items-center justify-between text-lg font-medium">
                  {{ p.nome }}
                  <app-icon
                    name="arrow-up-right"
                    class="size-5! text-muted-foreground transition-colors group-hover:text-dg-orange"
                  />
                </h3>
                <p class="text-sm text-muted-foreground">{{ p.texto }}</p>
              </div>
            </a>
          }
        </div>
      </div>
    </section>

    <app-cta-atendimento
      titulo="Vamos conversar?"
      texto="Conte o que você precisa: conserto, suporte para a empresa, um PC novo ou um site."
    />
  `,
})
export class SobrePage {
  protected readonly diferenciais = diferenciais;
  protected readonly portfolio = portfolio;
  protected readonly areas = [
    { titulo: 'Consultoria', texto: 'Planejamento de TI para a sua empresa gastar menos e parar menos.' },
    {
      titulo: 'Suporte e manutenção',
      texto: 'Hardware e software, preventiva e corretiva, na loja ou a domicílio.',
    },
    { titulo: 'Redes', texto: 'Instalação e configuração de redes ethernet e wireless.' },
    { titulo: 'Design gráfico', texto: 'Logomarcas, flyers, banners e identidade visual.' },
    { titulo: 'Sites', texto: 'Desenvolvimento de sites institucionais para pequenas e médias empresas.' },
    { titulo: 'PC Gamer', texto: 'Montagem de máquinas em várias configurações e gerações.' },
  ];
}
