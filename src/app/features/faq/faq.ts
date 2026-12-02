import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { CtaAtendimento } from '../../shared/ui/cta-atendimento/cta-atendimento';
import { Icon } from '../../shared/ui/icon/icon';
import { PageHero } from '../../shared/ui/page-hero/page-hero';
import { grupos } from './faq.data';

@Component({
  selector: 'app-faq',
  imports: [CtaAtendimento, Icon, PageHero, RouterLink],
  templateUrl: './faq.html',
})
export class Faq {
  protected readonly grupos = grupos;
}
