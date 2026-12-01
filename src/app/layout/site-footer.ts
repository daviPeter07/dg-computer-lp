import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { contato, navegacao, servicos } from '../core/site';
import { DgMark } from '../shared/dg-mark';

@Component({
  selector: 'app-site-footer',
  imports: [DgMark, RouterLink],
  template: `
    <footer class="dark bg-background text-foreground">
      <div class="container-site grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div class="flex flex-col gap-5">
          <div class="flex items-end gap-3">
            <app-dg-mark class="h-14" />
            <span class="font-display text-2xl leading-none">dg computer</span>
          </div>
          <p class="max-w-xs text-sm text-muted-foreground">
            Manutenção, suporte de TI, consultoria e PC Gamer no Coroado, em Manaus. Atendemos também a domicílio.
          </p>
        </div>

        <div>
          <h2 class="rotulo mb-4">Páginas</h2>
          <ul class="grid gap-2 text-sm">
            @for (item of navegacao; track item.href) {
              <li>
                <a [routerLink]="item.href" class="hover:text-dg-orange">{{ item.label }}</a>
              </li>
            }
          </ul>
        </div>

        <div>
          <h2 class="rotulo mb-4">Serviços</h2>
          <ul class="grid gap-2 text-sm">
            @for (s of servicos; track s.titulo) {
              <li>{{ s.titulo }}</li>
            }
            <li>Design gráfico</li>
            <li>Criação de sites</li>
          </ul>
        </div>

        <div>
          <h2 class="rotulo mb-4">Atendimento</h2>
          <address class="grid gap-2 text-sm not-italic">
            <a [href]="contato.mapa" target="_blank" rel="noopener noreferrer" class="hover:text-dg-orange">
              {{ contato.endereco }}<br />
              CEP {{ contato.cep }} · {{ contato.cidade }}
            </a>
            <a [href]="contato.telefoneHref" class="hover:text-dg-orange">{{ contato.telefone }}</a>
            <a [href]="'mailto:' + contato.email" class="hover:text-dg-orange">{{ contato.email }}</a>
            <span class="text-muted-foreground">{{ contato.horario }}</span>
          </address>
          <ul class="mt-5 flex gap-4 text-sm">
            @for (rede of redes; track rede.nome) {
              <li>
                <a [href]="rede.url" target="_blank" rel="noopener noreferrer" class="hover:text-dg-orange">
                  {{ rede.nome }}
                </a>
              </li>
            }
          </ul>
        </div>
      </div>
      <div class="border-t border-border">
        <p class="container-site py-6 font-mono text-xs text-muted-foreground">
          DG Computer · Manaus - AM · Todos os direitos reservados
        </p>
      </div>
    </footer>
  `,
})
export class SiteFooter {
  protected readonly contato = contato;
  protected readonly navegacao = navegacao;
  protected readonly servicos = servicos;
  protected readonly redes = [
    { nome: 'Instagram', url: contato.redes.instagram },
    { nome: 'Facebook', url: contato.redes.facebook },
    { nome: 'YouTube', url: contato.redes.youtube },
  ];
}
