import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { contato, servicos } from '../../core/empresa';
import { DgMark } from '../../shared/ui/dg-mark/dg-mark';
import { navegacao } from '../navegacao';

@Component({
  selector: 'app-footer',
  imports: [DgMark, RouterLink],
  templateUrl: './footer.html',
})
export class Footer {
  protected readonly contato = contato;
  protected readonly navegacao = navegacao;
  protected readonly servicos = servicos;
  protected readonly redes = [
    { nome: 'Instagram', url: contato.redes.instagram },
    { nome: 'Facebook', url: contato.redes.facebook },
    { nome: 'YouTube', url: contato.redes.youtube },
  ];
}
