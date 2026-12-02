import { NgOptimizedImage } from '@angular/common';
import { Component } from '@angular/core';

import { diferenciais } from '../../core/empresa';
import { CtaAtendimento } from '../../shared/ui/cta-atendimento/cta-atendimento';
import { Eyebrow } from '../../shared/ui/eyebrow/eyebrow';
import { Icon } from '../../shared/ui/icon/icon';
import { PageHero } from '../../shared/ui/page-hero/page-hero';
import { Reveal } from '../../shared/directives/reveal';
import { areas, portfolio } from './sobre.data';
import { SpotlightCard } from './spotlight-card/spotlight-card';

@Component({
  selector: 'app-sobre',
  imports: [CtaAtendimento, Eyebrow, Icon, NgOptimizedImage, PageHero, Reveal, SpotlightCard],
  templateUrl: './sobre.html',
})
export class Sobre {
  protected readonly areas = areas;
  protected readonly diferenciais = diferenciais;
  protected readonly portfolio = portfolio;
}
