import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { contato } from '../core/site';
import { CtaAtendimento } from '../shared/cta-atendimento';
import { Icon } from '../shared/icon';
import { PageHero } from '../shared/page-hero';

@Component({
  selector: 'app-faq-page',
  imports: [CtaAtendimento, Icon, PageHero, RouterLink],
  template: `
    <app-page-hero eyebrow="Perguntas frequentes" titulo="Tire suas dúvidas">
      <p>
        Não achou o que procurava?
        <a routerLink="/contato" class="text-dg-orange underline-offset-4 hover:underline">Fale com a gente</a>.
      </p>
    </app-page-hero>

    <section class="py-20 md:py-28">
      <div class="container-site grid gap-14">
        @for (g of grupos; track g.titulo) {
          <div class="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.2fr)] lg:gap-12">
            <h2 class="flex items-center gap-3 self-start text-xl font-medium lg:sticky lg:top-24">
              <span aria-hidden="true" class="led h-5 w-1.5"></span>
              {{ g.titulo }}
            </h2>
            <div class="border-t border-border">
              @for (q of g.perguntas; track q.p) {
                <details class="pergunta group border-b border-border" [attr.name]="g.titulo">
                  <summary
                    class="flex cursor-pointer list-none items-start justify-between gap-4 rounded-lg py-5 font-display text-base font-semibold outline-none focus-visible:ring-3 focus-visible:ring-ring/50 sm:text-lg [&::-webkit-details-marker]:hidden"
                  >
                    {{ q.p }}
                    <app-icon
                      name="chevron-down"
                      class="mt-1 text-muted-foreground transition-transform group-open:rotate-180"
                    />
                  </summary>
                  <p class="pb-5 text-base text-muted-foreground">{{ q.r }}</p>
                </details>
              }
            </div>
          </div>
        }
      </div>
    </section>

    <app-cta-atendimento titulo="Ainda com dúvida?" texto="Mande sua pergunta no WhatsApp ou ligue para a loja." />
  `,
})
export class FaqPage {
  protected readonly grupos = [
    {
      titulo: 'Atendimento',
      perguntas: [
        {
          p: 'Qual é o horário de atendimento?',
          r: `${contato.horario}. Você também pode mandar mensagem pelo WhatsApp ${contato.telefone} a qualquer hora e respondemos assim que possível.`,
        },
        {
          p: 'Vocês atendem a domicílio?',
          r: 'Sim. Atendemos em casas e empresas de Manaus. Chame no WhatsApp para agendar uma visita.',
        },
        {
          p: 'Onde fica a loja?',
          r: `${contato.endereco}, ${contato.cidade}, CEP ${contato.cep}.`,
        },
      ],
    },
    {
      titulo: 'Manutenção e suporte',
      perguntas: [
        {
          p: 'Como funciona o orçamento?',
          r: 'Primeiro fazemos o diagnóstico do equipamento. Depois passamos o orçamento com o que precisa ser feito, e o serviço só começa com a sua aprovação.',
        },
        {
          p: 'Qual a diferença entre manutenção preventiva e corretiva?',
          r: 'A preventiva é feita antes do problema aparecer: limpeza, troca de pasta térmica e revisão. A corretiva é o conserto depois que o computador já apresentou defeito.',
        },
        {
          p: 'Vale a pena trocar o HD por SSD?',
          r: 'Na maioria dos casos, sim. É o upgrade que mais muda o dia a dia: o computador liga e abre programas muito mais rápido. Avaliamos se a sua máquina é compatível.',
        },
        {
          p: 'Vocês fazem suporte de TI para empresas?',
          r: 'Sim. Configuramos e gerenciamos computadores e redes ethernet e wireless, e oferecemos consultoria para planejar a TI da empresa.',
        },
      ],
    },
    {
      titulo: 'Loja',
      perguntas: [
        {
          p: 'Posso comprar pelo site?',
          r: 'Ainda não. Para comprar ou reservar, chame no WhatsApp ou venha até a loja.',
        },
        {
          p: 'Vocês montam PC Gamer com a configuração que eu quiser?',
          r: 'Sim. Montamos a máquina de acordo com os jogos e o orçamento que você tem.',
        },
        {
          p: 'Os produtos têm garantia?',
          r: 'Sim. O prazo varia conforme o produto ou serviço e é informado no momento da compra ou do orçamento.',
        },
      ],
    },
  ];
}
