import { Component, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

import { contato, whatsappLink } from '../core/site';
import { Icon, IconName } from '../shared/icon';
import { PageHero } from '../shared/page-hero';

interface Canal {
  icone: IconName;
  rotulo: string;
  valor: string;
  href?: string;
  externo?: boolean;
}

const obrigatorio = [Validators.required, Validators.pattern(/\S/)];

@Component({
  selector: 'app-contato-page',
  imports: [Icon, PageHero, ReactiveFormsModule],
  template: `
    <app-page-hero eyebrow="Contato" titulo="Fale com a DG Computer">
      <p>Agende uma visita, peça um orçamento ou tire uma dúvida. Atendemos na loja e a domicílio.</p>
    </app-page-hero>

    <section class="py-20 md:py-28">
      <div class="container-site grid gap-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]">
        <div class="order-2 flex flex-col gap-8 lg:order-1">
          <ul class="grid gap-6">
            @for (canal of canais; track canal.rotulo) {
              <li class="flex gap-4">
                <span
                  class="flex size-11 shrink-0 items-center justify-center rounded-xl bg-dg-ink text-dg-orange"
                >
                  <app-icon [name]="canal.icone" class="size-5!" />
                </span>
                <div class="min-w-0">
                  <p class="font-mono text-xs tracking-wider text-muted-foreground uppercase">{{ canal.rotulo }}</p>
                  @if (canal.href) {
                    <a
                      [href]="canal.href"
                      [attr.target]="canal.externo ? '_blank' : null"
                      [attr.rel]="canal.externo ? 'noopener noreferrer' : null"
                      class="text-lg font-medium break-words hover:text-dg-orange-deep"
                      >{{ canal.valor }}</a
                    >
                  } @else {
                    <p class="text-lg font-medium">{{ canal.valor }}</p>
                  }
                </div>
              </li>
            }
          </ul>
          <div class="overflow-hidden rounded-2xl border border-border">
            <iframe
              title="Mapa com a localização da DG Computer"
              src="https://www.google.com/maps?cid=15792140422968568608&hl=pt-BR&z=16&output=embed"
              class="block aspect-[4/3] w-full"
              loading="lazy"
              referrerpolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>

        <div class="order-1 lg:order-2">
          <h2 class="text-2xl font-medium sm:text-3xl">Mande uma mensagem</h2>
          <form [formGroup]="form" (ngSubmit)="enviar()" class="mt-10 grid gap-8" novalidate>
            <div class="grid gap-8 sm:grid-cols-2">
              <div>
                <label for="nome" class="campo-rotulo">Nome</label>
                <input
                  id="nome"
                  formControlName="nome"
                  autocomplete="name"
                  placeholder="Seu nome"
                  class="campo"
                  [attr.aria-invalid]="invalido('nome')"
                  [attr.aria-describedby]="invalido('nome') ? 'erro-nome' : null"
                />
                @if (invalido('nome')) {
                  <p id="erro-nome" class="mt-2 text-sm text-destructive">Informe seu nome.</p>
                }
              </div>
              <div>
                <label for="bairro" class="campo-rotulo">Bairro (opcional)</label>
                <input id="bairro" formControlName="bairro" placeholder="Seu bairro" class="campo" />
              </div>
            </div>

            <div>
              <label for="assunto" class="campo-rotulo">Assunto (opcional)</label>
              <div class="relative">
                <select
                  id="assunto"
                  formControlName="assunto"
                  class="campo cursor-pointer appearance-none pr-8"
                  [class.text-muted-foreground]="!form.controls.assunto.value"
                >
                  <option value="">Escolha um assunto</option>
                  @for (a of assuntos; track a) {
                    <option [value]="a" class="text-foreground">{{ a }}</option>
                  }
                </select>
                <app-icon
                  name="chevron-down"
                  class="pointer-events-none absolute top-1/2 right-0 -translate-y-1/2 text-muted-foreground"
                />
              </div>
            </div>

            <div>
              <label for="mensagem" class="campo-rotulo">Mensagem</label>
              <textarea
                id="mensagem"
                formControlName="mensagem"
                rows="4"
                placeholder="Ex.: meu notebook não liga desde ontem"
                class="campo resize-none"
                [attr.aria-invalid]="invalido('mensagem')"
                [attr.aria-describedby]="invalido('mensagem') ? 'erro-mensagem' : null"
              ></textarea>
              @if (invalido('mensagem')) {
                <p id="erro-mensagem" class="mt-2 text-sm text-destructive">Escreva sua mensagem.</p>
              }
            </div>

            <button type="submit" class="btn h-12 justify-self-start bg-dg-ink px-8 text-base text-white hover:bg-dg-ink/85">
              Enviar
            </button>
          </form>
        </div>
      </div>
    </section>
  `,
})
export class ContatoPage {
  protected readonly canais: Canal[] = [
    { icone: 'phone', rotulo: 'Telefone e WhatsApp', valor: contato.telefone, href: contato.telefoneHref },
    { icone: 'mail', rotulo: 'E-mail', valor: contato.email, href: `mailto:${contato.email}` },
    {
      icone: 'map-pin',
      rotulo: 'Endereço',
      valor: `${contato.endereco}, ${contato.cidade}, CEP ${contato.cep}`,
      href: contato.mapa,
      externo: true,
    },
    { icone: 'clock', rotulo: 'Horário', valor: contato.horario },
  ];

  protected readonly assuntos = [
    'Manutenção ou conserto',
    'Suporte de TI para empresa',
    'PC Gamer',
    'Design gráfico ou site',
    'Outro assunto',
  ];

  protected readonly form = new FormGroup({
    nome: new FormControl('', { nonNullable: true, validators: obrigatorio }),
    bairro: new FormControl('', { nonNullable: true }),
    assunto: new FormControl('', { nonNullable: true }),
    mensagem: new FormControl('', { nonNullable: true, validators: obrigatorio }),
  });

  private readonly tentouEnviar = signal(false);

  protected invalido(campo: 'nome' | 'mensagem') {
    return this.tentouEnviar() && this.form.controls[campo].invalid;
  }

  // O site não tem servidor: o envio abre o WhatsApp da DG com a mensagem escrita.
  protected enviar() {
    this.tentouEnviar.set(true);
    if (this.form.invalid) {
      document.getElementById(this.form.controls.nome.invalid ? 'nome' : 'mensagem')?.focus();
      return;
    }

    const { nome, bairro, assunto, mensagem } = this.form.getRawValue();
    const texto = [
      `Olá, DG Computer! Meu nome é ${nome.trim()}.`,
      ...(assunto ? [`Assunto: ${assunto}`] : []),
      ...(bairro.trim() ? [`Bairro: ${bairro.trim()}`] : []),
      '',
      mensagem.trim(),
    ].join('\n');

    window.open(whatsappLink(texto), '_blank', 'noopener,noreferrer');
  }
}
