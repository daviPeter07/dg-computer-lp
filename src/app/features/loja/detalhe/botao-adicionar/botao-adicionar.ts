import { Component, inject, input } from '@angular/core';

import { Icon } from '../../../../shared/ui/icon/icon';
import { TEXTO_SACOLA } from '../../data/constantes';
import { DadosLoja } from '../../data/dados-loja';
import { ItemLoja } from '../../data/modelos';
import { Sacola } from '../../sacola/sacola';
import { Avisos } from '../../ui/aviso/avisos';

/** Ação principal, na cor da loja: põe o item na sacola (de novo, soma um). */
@Component({
  selector: 'app-botao-adicionar',
  imports: [Icon],
  templateUrl: './botao-adicionar.html',
})
export class BotaoAdicionar {
  readonly item = input.required<ItemLoja>();
  /** Classes de tamanho do botão. */
  readonly classe = input('h-12 w-full px-6 text-base');

  protected readonly dados = inject(DadosLoja);
  private readonly sacola = inject(Sacola);
  private readonly avisos = inject(Avisos);
  protected readonly texto = TEXTO_SACOLA;

  protected adicionar() {
    const { cheia } = this.sacola.adicionar(this.item());
    if (cheia) {
      this.avisos.mostrar({
        tipo: 'erro',
        texto: this.dados.comServicos() ? this.texto.cheiaItens : this.texto.cheia,
      });
      return;
    }
    this.avisos.mostrar({
      tipo: 'sucesso',
      texto: this.texto.adicionado,
      acao: { rotulo: this.texto.verCarrinho, executar: () => this.sacola.aberta.set(true) },
    });
  }
}
