import { CurrencyPipe } from '@angular/common';
import { Component, computed, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';

import { Icon } from '../../../../shared/ui/icon/icon';
import { TEXTO, TEXTO_SACOLA, TIPOS } from '../../data/constantes';
import { rotaDoItem } from '../../data/filtros';
import { ItemLoja } from '../../data/modelos';
import { FotoVazia } from '../../ui/foto-vazia/foto-vazia';
import { chaveLinha, LinhaSacola, MAXIMO_QUANTIDADE } from '../regras';

/** Um item da sacola: foto, nome, preço, − quantidade +, subtotal e "Remover". */
@Component({
  selector: 'app-linha-sacola',
  imports: [CurrencyPipe, FotoVazia, Icon, RouterLink],
  host: { class: 'flex gap-3 py-4' },
  templateUrl: './linha.html',
})
export class LinhaSacolaItem {
  readonly linha = input.required<LinhaSacola>();
  readonly item = input.required<ItemLoja>();
  readonly quantidade = output<{ chave: string; quantidade: number }>();
  readonly remover = output<string>();
  readonly navegou = output();

  protected readonly texto = TEXTO_SACOLA;
  protected readonly ref = TEXTO.ref;
  protected readonly servico = TIPOS.service.rotulo;
  protected readonly maximo = MAXIMO_QUANTIDADE;
  protected readonly chave = computed(() => chaveLinha(this.linha()));
  protected readonly rota = computed(() => rotaDoItem(this.item()));
  protected readonly subtotal = computed(
    () => (Math.round(this.linha().price * 100) * this.linha().quantity) / 100,
  );

  protected mudar(passo: number) {
    this.quantidade.emit({ chave: this.chave(), quantidade: this.linha().quantity + passo });
  }
}
