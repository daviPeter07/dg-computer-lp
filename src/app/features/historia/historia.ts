import { NgOptimizedImage } from '@angular/common';
import { Component } from '@angular/core';

import { CtaAtendimento } from '../../shared/ui/cta-atendimento/cta-atendimento';
import { Eyebrow } from '../../shared/ui/eyebrow/eyebrow';
import { Marquee } from '../../shared/ui/marquee/marquee';
import { PageHero } from '../../shared/ui/page-hero/page-hero';
import { Reveal } from '../../shared/directives/reveal';
import { capitulos, flyers } from './historia.data';

@Component({
  selector: 'app-historia',
  imports: [CtaAtendimento, Eyebrow, Marquee, NgOptimizedImage, PageHero, Reveal],
  templateUrl: './historia.html',
})
export class Historia {
  protected readonly capitulos = capitulos;
  protected readonly flyers = flyers;
}
