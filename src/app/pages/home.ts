import { NgOptimizedImage } from '@angular/common';
import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import { contato, diferenciais, manutencoes, servicos } from '../core/site';
import { CtaAtendimento } from '../shared/cta-atendimento';
import { DgMark } from '../shared/dg-mark';
import { Eyebrow } from '../shared/eyebrow';
import { GridPattern } from '../shared/grid-pattern';
import { Icon } from '../shared/icon';
import { Marquee } from '../shared/marquee';
import { Reveal } from '../shared/reveal';

@Component({
  selector: 'app-home-page',
  imports: [CtaAtendimento, DgMark, Eyebrow, GridPattern, Icon, Marquee, NgOptimizedImage, Reveal, RouterLink],
  template: `
    <section class="dark relative isolate overflow-hidden bg-background text-foreground">
      <app-grid-pattern
        class="-z-10 [mask-image:radial-gradient(900px_circle_at_75%_40%,white,transparent)]"
      />
      <div
        class="container-site grid items-center gap-14 pt-16 pb-20 md:pt-24 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:pb-28"
      >
        <div class="flex flex-col gap-7">
          <app-eyebrow>Assistência técnica em Manaus</app-eyebrow>
          <h1
            aria-label="Computador parado é prejuízo."
            class="text-[2.1rem] leading-[1.02] font-medium tracking-tight min-[400px]:text-[2.6rem] sm:text-6xl xl:text-7xl"
          >
            @for (palavra of titulo; track $index) {
              <span
                aria-hidden="true"
                class="inline-block [animation:word-in_900ms_cubic-bezier(.22,1,.36,1)_both]"
                [style.animation-delay]="$index * 70 + 'ms'"
                >{{ palavra }}</span
              >{{ ' ' }}
            }
          </h1>
          <p class="max-w-xl text-lg text-muted-foreground">
            Manutenção de PCs e notebooks, suporte de TI para empresas, redes e PC Gamer montado na bancada. A DG
            Computer coloca a sua máquina de volta ao trabalho.
          </p>
          <div class="flex flex-wrap gap-3">
            <a routerLink="/contato" class="btn btn-laranja h-12 px-5 text-base">
              Falar com a DG
              <app-icon name="arrow-right" />
            </a>
            <a routerLink="/" fragment="servicos" class="btn btn-contorno h-12 px-5 text-base">Conhecer os serviços</a>
          </div>
        </div>

        <div class="relative mx-auto flex w-full max-w-sm flex-col items-center gap-8 lg:max-w-none">
          <app-dg-mark animated class="h-56 text-white sm:h-72 lg:h-80" />
          <dl
            class="w-full max-w-sm divide-y divide-border rounded-xl border border-border bg-card/70 font-mono text-xs backdrop-blur"
          >
            @for (item of status; track item.rotulo) {
              <div class="flex items-center justify-between gap-4 px-4 py-3">
                <dt class="text-muted-foreground">{{ item.rotulo }}</dt>
                <dd class="text-right">{{ item.valor }}</dd>
              </div>
            }
            <div class="flex items-center justify-between gap-4 px-4 py-3">
              <dt class="text-muted-foreground">Telefone</dt>
              <dd>
                <a [href]="contato.telefoneHref" class="text-dg-orange hover:underline">{{ contato.telefone }}</a>
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>

    <div class="overflow-hidden border-y border-dg-ink bg-dg-orange py-3 text-dg-ink">
      <app-marquee [repeat]="3" class="[--duration:38s] [--gap:2.5rem]">
        <ng-template>
          @for (item of faixa; track item) {
            <span class="flex items-center gap-10 font-display text-sm font-medium sm:text-base">
              {{ item }}
              <span aria-hidden="true" class="h-4 w-1.5 rounded-full bg-dg-ink"></span>
            </span>
          }
        </ng-template>
      </app-marquee>
    </div>

    <section id="servicos" class="scroll-mt-20 py-20 md:py-28">
      <div class="container-site">
        <div class="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div class="max-w-2xl">
            <app-eyebrow>Principais serviços</app-eyebrow>
            <h2 class="mt-4 text-3xl leading-tight font-medium tracking-tight sm:text-5xl">
              Do conserto à consultoria
            </h2>
          </div>
          <p class="max-w-sm text-muted-foreground">
            Uma só equipe para cuidar do computador da sua casa e da infraestrutura da sua empresa.
          </p>
        </div>

        <div class="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          @for (s of servicos; track s.titulo) {
            <article
              [appReveal]="$index * 80"
              class="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card"
            >
              <div class="relative aspect-[4/3] overflow-hidden">
                <img
                  [ngSrc]="s.imagem"
                  alt=""
                  fill
                  class="object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              <div class="flex flex-1 flex-col gap-2 p-5">
                <h3 class="text-lg font-medium">{{ s.titulo }}</h3>
                <p class="text-sm text-muted-foreground">{{ s.resumo }}</p>
              </div>
            </article>
          }
        </div>
      </div>
    </section>

    <section class="bg-dg-paper py-20 md:py-28">
      <div class="container-site">
        <app-eyebrow>Manutenção</app-eyebrow>
        <h2 class="mt-4 mb-12 max-w-3xl text-3xl leading-tight font-medium tracking-tight sm:text-5xl">
          O que acontece na bancada
        </h2>

        <div class="grid gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] md:gap-12">
          <div role="tablist" aria-label="Tipos de manutenção" aria-orientation="vertical" class="flex flex-col">
            @for (m of manutencoes; track m.titulo) {
              <button
                type="button"
                role="tab"
                [id]="'aba-' + $index"
                aria-controls="painel-manutencao"
                [attr.aria-selected]="aba() === $index"
                [tabindex]="aba() === $index ? 0 : -1"
                class="flex cursor-pointer flex-col items-start gap-2 border-b border-border py-5 text-left transition-colors outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
                [class]="aba() === $index ? 'text-foreground' : 'text-foreground/60'"
                (click)="aba.set($index)"
                (keydown)="navegarAbas($event)"
              >
                <span class="flex items-center gap-3 font-display text-xl font-medium sm:text-2xl">
                  <span
                    aria-hidden="true"
                    class="h-5 w-1.5 shrink-0 rounded-full transition-colors"
                    [class]="aba() === $index ? 'bg-dg-orange' : 'bg-border'"
                  ></span>
                  {{ m.titulo }}
                </span>
                <span class="pl-[1.125rem] text-base text-muted-foreground">{{ m.texto }}</span>
              </button>
            }
          </div>
          <div
            id="painel-manutencao"
            role="tabpanel"
            [attr.aria-labelledby]="'aba-' + aba()"
            class="relative min-h-72 overflow-hidden rounded-2xl"
          >
            @for (m of [manutencoes[aba()]]; track m.titulo) {
              <img
                [ngSrc]="m.imagem"
                [alt]="m.titulo"
                fill
                class="[animation:fade-zoom-in_500ms_ease-out] object-cover"
              />
            }
          </div>
        </div>
      </div>
    </section>

    <section class="py-20 md:py-28">
      <div class="container-site grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
        <div>
          <app-eyebrow>Por que a DG</app-eyebrow>
          <h2 class="mt-4 text-3xl leading-tight font-medium tracking-tight sm:text-5xl">
            Você cuida do negócio, a gente cuida das máquinas
          </h2>
          <a
            routerLink="/sobre"
            class="mt-8 inline-flex items-center gap-2 font-medium underline-offset-4 hover:underline"
          >
            Conheça a DG Computer
            <app-icon name="arrow-right" />
          </a>
        </div>
        <dl class="grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2">
          @for (d of diferenciais; track d.titulo) {
            <div class="flex flex-col gap-3 bg-background p-7">
              <dt class="flex items-center gap-3 font-display text-lg font-medium">
                <span aria-hidden="true" class="led h-4 w-1.5"></span>
                {{ d.titulo }}
              </dt>
              <dd class="text-muted-foreground">{{ d.texto }}</dd>
            </div>
          }
        </dl>
      </div>
    </section>

    <app-cta-atendimento />
  `,
})
export class HomePage {
  protected readonly contato = contato;
  protected readonly servicos = servicos;
  protected readonly manutencoes = manutencoes;
  protected readonly diferenciais = diferenciais;
  protected readonly titulo = 'Computador parado é prejuízo.'.split(' ');
  protected readonly status = [
    { rotulo: 'Atendimento', valor: 'Seg a sáb · 8h às 18h' },
    { rotulo: 'Endereço', valor: 'R. Paulo Lopes, B23 · Coroado' },
    { rotulo: 'A domicílio', valor: 'Sim, em Manaus' },
  ];
  protected readonly faixa = [
    'Manutenção preventiva',
    'Upgrade com SSD',
    'Regravação de BIOS',
    'Redes ethernet e wireless',
    'PC Gamer sob medida',
    'Consultoria de TI',
    'Design gráfico',
    'Criação de sites',
  ];

  protected readonly aba = signal(0);

  protected navegarAbas(event: KeyboardEvent) {
    const total = this.manutencoes.length;
    const destino = {
      ArrowDown: (this.aba() + 1) % total,
      ArrowUp: (this.aba() - 1 + total) % total,
      Home: 0,
      End: total - 1,
    }[event.key];
    if (destino === undefined) return;

    event.preventDefault();
    this.aba.set(destino);
    const abas = (event.currentTarget as HTMLElement).parentElement?.children;
    (abas?.[destino] as HTMLElement | undefined)?.focus();
  }
}
