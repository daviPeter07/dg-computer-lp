import { CurrencyPipe } from '@angular/common';
import { Component, computed, effect, inject, signal, untracked } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Subscription } from 'rxjs';

import { Folha } from '../../../../shared/ui/folha/folha';
import { Icon } from '../../../../shared/ui/icon/icon';
import { TEXTO_SACOLA } from '../../data/constantes';
import { DadosLoja } from '../../data/dados-loja';
import { ItemLoja } from '../../data/modelos';
import { OperisApi } from '../../data/operis-api';
import { linkPedido } from '../../data/whatsapp-loja';
import { LinhaSacolaItem } from '../linha/linha';
import { chaveLinha, conferir } from '../regras';
import { Sacola } from '../sacola';

/**
 * "Seu pedido": as linhas, o total estimado e o pedido único no WhatsApp.
 * Os preços só valem depois de conferidos com a loja, então o envio fica
 * bloqueado enquanto a conferência carrega ou falha.
 */
@Component({
  selector: 'app-painel-sacola',
  imports: [CurrencyPipe, Folha, Icon, LinhaSacolaItem, RouterLink],
  templateUrl: './painel.html',
})
export class PainelSacola {
  protected readonly sacola = inject(Sacola);
  private readonly dados = inject(DadosLoja);
  private readonly api = inject(OperisApi);

  protected readonly texto = TEXTO_SACOLA;
  protected readonly cor = this.dados.cor;
  protected readonly itens = signal<ItemLoja[] | null>(null);
  protected readonly conferindo = signal(false);
  protected readonly erro = signal(false);
  protected readonly avisos = signal<string[]>([]);
  protected readonly enviou = signal(false);

  private conferencia?: Subscription;

  protected readonly porChave = computed(
    () => new Map((this.itens() ?? []).map((i) => [chaveLinha(i), i])),
  );
  protected readonly podeEnviar = computed(
    () =>
      this.itens() !== null &&
      !this.conferindo() &&
      !this.erro() &&
      this.sacola.linhas().length > 0,
  );

  constructor() {
    // Confere a sacola com a loja sempre que o painel abre.
    effect(() => {
      if (this.sacola.aberta()) untracked(() => this.conferir());
      else untracked(() => this.aoFechar());
    });
  }

  protected conferir() {
    const linhas = this.sacola.linhas();
    if (!linhas.length) return;
    const ids = (tipo: 'product' | 'service') =>
      linhas
        .filter((l) => l.kind === tipo)
        .map((l) => l.id)
        .join(',');

    this.conferencia?.unsubscribe();
    this.conferindo.set(true);
    this.erro.set(false);
    this.conferencia = this.api
      .itens({ product_ids: ids('product'), service_ids: ids('service'), per_page: 48 })
      .subscribe({
        next: ({ data }) => {
          this.itens.set(data);
          this.conferindo.set(false);
          this.aplicar(data);
        },
        error: () => {
          this.conferindo.set(false);
          this.erro.set(true);
        },
      });
  }

  protected enviar() {
    const itens = this.itens();
    if (!itens) return;
    window.open(
      linkPedido(this.dados.nome(), this.sacola.linhas(), itens),
      '_blank',
      'noopener,noreferrer',
    );
    this.enviou.set(true);
  }

  protected limpar() {
    this.sacola.limpar();
    this.enviou.set(false);
    this.avisos.set([]);
  }

  protected fechar() {
    this.sacola.aberta.set(false);
  }

  /** Itens que saíram da loja deixam a sacola; preço novo substitui o salvo, com aviso. */
  private aplicar(itens: ItemLoja[]) {
    const resultado = conferir(this.sacola.linhas(), itens);
    if (!resultado.removidas.length && !resultado.alteradas.length) return;

    const comServicos = this.dados.comServicos();
    const mensagens: string[] = resultado.removidas.length
      ? [comServicos ? this.texto.saiuItens : this.texto.saiu]
      : [];
    for (const chave of resultado.alteradas) {
      const nome = itens.find((i) => chaveLinha(i) === chave)?.name;
      if (nome) mensagens.push(this.texto.precoMudou(nome));
    }
    this.avisos.update((atuais) => [...atuais, ...mensagens.filter((m) => !atuais.includes(m))]);
    this.sacola.substituir(resultado.linhas);
  }

  private aoFechar() {
    this.conferencia?.unsubscribe();
    this.enviou.set(false);
    this.avisos.set([]);
  }
}
