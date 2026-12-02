import { Component, input, output } from '@angular/core';

import { TEXTO } from '../../data/constantes';
import { ItemLoja } from '../../data/modelos';
import { CartaoItem } from '../../ui/cartao-item/cartao-item';

export type EstadoGrade = 'carregando' | 'erro' | 'pronto';

/** Os itens em grade, com "Ver mais produtos" e os estados de carregamento, erro e vazio. */
@Component({
  selector: 'app-grade',
  imports: [CartaoItem],
  host: { class: 'block' },
  templateUrl: './grade.html',
})
export class Grade {
  readonly itens = input.required<ItemLoja[]>();
  readonly estado = input.required<EstadoGrade>();
  readonly total = input(0);
  /** Nova busca em andamento: os itens atuais ficam esmaecidos. */
  readonly atualizando = input(false);
  readonly temMais = input(false);
  readonly carregandoMais = input(false);
  readonly comServicos = input(false);
  readonly podeLimpar = input(false);
  readonly carregarMais = output();
  readonly limpar = output();

  protected readonly texto = TEXTO;
  protected readonly esqueleto = Array.from({ length: 8 }, (_, i) => i);
}
