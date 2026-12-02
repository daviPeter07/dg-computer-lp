import { Component, computed, inject, input } from '@angular/core';

import { Icon } from '../../../../shared/ui/icon/icon';
import { TEXTO_SACOLA } from '../../data/constantes';
import { DadosLoja } from '../../data/dados-loja';
import { ItemLoja } from '../../data/modelos';
import { linkItem } from '../../data/whatsapp-loja';

/** "Comprar agora": manda só este item no WhatsApp. Contorno na cor da loja. */
@Component({
  selector: 'app-botao-comprar',
  imports: [Icon],
  templateUrl: './botao-comprar.html',
})
export class BotaoComprar {
  readonly item = input.required<ItemLoja>();
  readonly classe = input('h-12 w-full px-6 text-base');

  protected readonly dados = inject(DadosLoja);
  protected readonly texto = TEXTO_SACOLA;
  protected readonly link = computed(() => linkItem(this.dados.nome(), this.item()));
}
