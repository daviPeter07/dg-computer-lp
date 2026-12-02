import { NgOptimizedImage } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { contato, diferenciais, servicos } from '../../core/empresa';
import { CtaAtendimento } from '../../shared/ui/cta-atendimento/cta-atendimento';
import { DgMark } from '../../shared/ui/dg-mark/dg-mark';
import { Eyebrow } from '../../shared/ui/eyebrow/eyebrow';
import { Icon } from '../../shared/ui/icon/icon';
import { Marquee } from '../../shared/ui/marquee/marquee';
import { Reveal } from '../../shared/directives/reveal';
import { GridPattern } from './grid-pattern/grid-pattern';
import { faixa, status } from './home.data';
import { Manutencao } from './manutencao/manutencao';

@Component({
  selector: 'app-home',
  imports: [
    CtaAtendimento,
    DgMark,
    Eyebrow,
    GridPattern,
    Icon,
    Manutencao,
    Marquee,
    NgOptimizedImage,
    Reveal,
    RouterLink,
  ],
  templateUrl: './home.html',
})
export class Home {
  protected readonly contato = contato;
  protected readonly servicos = servicos;
  protected readonly diferenciais = diferenciais;
  protected readonly status = status;
  protected readonly faixa = faixa;
  protected readonly titulo = 'Computador parado é prejuízo.'.split(' ');
}
