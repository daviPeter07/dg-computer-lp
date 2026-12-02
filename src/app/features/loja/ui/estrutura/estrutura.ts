import { Component, computed, inject, input, WritableSignal } from '@angular/core';

import { Icon } from '../../../../shared/ui/icon/icon';
import { TEXTO } from '../../data/constantes';
import { DadosLoja } from '../../data/dados-loja';
import { linkContato } from '../../data/whatsapp-loja';
import { BotaoSacola } from '../../sacola/botao/botao';
import { PainelSacola } from '../../sacola/painel/painel';
import { Aviso } from '../aviso/aviso';
import { Busca } from '../busca/busca';
import { FeitoComOperis } from '../feito-com-operis/feito-com-operis';
import { Monograma } from '../monograma/monograma';

/** Faixa de aviso, barra de busca e sacola, e rodapé de toda página da loja (base: loja do Operis). */
@Component({
  selector: 'app-estrutura-loja',
  imports: [Aviso, BotaoSacola, Busca, FeitoComOperis, Icon, Monograma, PainelSacola],
  host: { class: 'loja flex flex-col bg-white text-neutral-900 antialiased' },
  templateUrl: './estrutura.html',
})
export class EstruturaLoja {
  /** Texto da busca da lista (só na página da lista). */
  readonly busca = input<WritableSignal<string> | null>(null);

  protected readonly dados = inject(DadosLoja);
  protected readonly texto = TEXTO;
  protected readonly contato = computed(() => linkContato(this.dados.nome()));
}
