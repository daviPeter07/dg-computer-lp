import { Component, computed, inject, input } from '@angular/core';

import { LIMITE_RELACIONADOS, TEXTO } from '../../data/constantes';
import { DadosLoja } from '../../data/dados-loja';
import { ItemLoja } from '../../data/modelos';
import { CartaoItem } from '../../ui/cartao-item/cartao-item';

/** Outros produtos da mesma categoria, ou outros serviços. Some quando não há nenhum. */
@Component({
  selector: 'app-relacionados',
  imports: [CartaoItem],
  templateUrl: './relacionados.html',
})
export class Relacionados {
  readonly item = input.required<ItemLoja>();
  private readonly dados = inject(DadosLoja);

  protected readonly titulo = computed(() => {
    const item = this.item();
    if (item.kind === 'service') return TEXTO.outrosServicos;
    return item.category ? TEXTO.relacionados(item.category) : null;
  });

  protected readonly itens = computed(() => {
    const item = this.item();
    return this.dados
      .itens()
      .filter(
        (outro) =>
          outro.kind === item.kind &&
          !(outro.id === item.id) &&
          (item.kind === 'service' || outro.category_id === item.category_id),
      )
      .slice(0, LIMITE_RELACIONADOS);
  });
}
