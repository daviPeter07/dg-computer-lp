import { Component, computed, inject } from '@angular/core';

import { DadosLoja } from '../../data/dados-loja';

/** A marca da loja: o logo configurado no Operis, ou as iniciais na cor da loja. */
@Component({
  selector: 'app-monograma',
  host: { class: 'contents' },
  templateUrl: './monograma.html',
})
export class Monograma {
  protected readonly dados = inject(DadosLoja);
  protected readonly iniciais = computed(() => this.dados.nome().trim().slice(0, 2).toUpperCase());
}
