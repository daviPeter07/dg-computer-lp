import { Component, input } from '@angular/core';

import { contato } from '../../../core/empresa';
import { whatsappLink } from '../../../core/whatsapp';
import { Icon } from '../icon/icon';

@Component({
  selector: 'app-cta-atendimento',
  imports: [Icon],
  host: { class: 'block bg-dg-orange text-dg-ink' },
  templateUrl: './cta-atendimento.html',
})
export class CtaAtendimento {
  readonly titulo = input('Seu computador deu problema?');
  readonly texto = input(
    'Fale com a gente e agende uma visita. Atendemos na loja, no Coroado, em Manaus, ou na sua casa ou empresa.',
  );
  protected readonly contato = contato;
  protected readonly whatsapp = whatsappLink();
}
