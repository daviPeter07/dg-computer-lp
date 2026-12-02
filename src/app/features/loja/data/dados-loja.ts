import { isPlatformServer } from '@angular/common';
import {
  computed,
  inject,
  Injectable,
  makeStateKey,
  PendingTasks,
  PLATFORM_ID,
  signal,
  TransferState,
} from '@angular/core';
import { firstValueFrom } from 'rxjs';

import { corDaLoja } from './cor';
import { ItemLoja, Loja } from './modelos';
import { OperisApi } from './operis-api';

const CHAVE_LOJA = makeStateKey<Loja | null>('loja');
const CHAVE_ITENS = makeStateKey<ItemLoja[]>('loja-itens');

type Estado = 'carregando' | 'pronto' | 'erro';

/**
 * Dados da loja (nome, cor, logo) e o catálogo usado nas páginas de item.
 * Começa com o que veio no HTML pré-renderizado e, no navegador, busca a versão
 * atual para o preço mostrado nunca ser o do último build.
 */
@Injectable({ providedIn: 'root' })
export class DadosLoja {
  private readonly api = inject(OperisApi);
  private readonly transferState = inject(TransferState);

  private readonly _loja = signal(this.transferState.get(CHAVE_LOJA, null));
  private readonly _itens = signal(this.transferState.get(CHAVE_ITENS, []));
  private readonly _estado = signal<Estado>(this._itens().length ? 'pronto' : 'carregando');

  readonly loja = this._loja.asReadonly();
  readonly itens = this._itens.asReadonly();
  readonly estado = this._estado.asReadonly();
  readonly cor = computed(() => corDaLoja(this._loja()?.color));
  readonly comServicos = computed(() => this._loja()?.has_services ?? true);
  readonly nome = computed(() => this._loja()?.name ?? 'DG Computer');

  constructor() {
    if (isPlatformServer(inject(PLATFORM_ID))) {
      void inject(PendingTasks).run(() => this.carregarDoBuild());
    } else {
      void this.carregar();
    }
  }

  async carregar() {
    if (!this._itens().length) this._estado.set('carregando');
    try {
      const [loja, itens] = await Promise.all([
        firstValueFrom(this.api.loja()),
        firstValueFrom(this.api.catalogo()),
      ]);
      this._loja.set(loja);
      this._itens.set(itens);
      this._estado.set('pronto');
    } catch (erro) {
      console.error(erro);
      // Com itens do build na tela, melhor mantê-los do que trocar por um erro.
      if (!this._itens().length) this._estado.set('erro');
    }
  }

  private async carregarDoBuild() {
    const [loja, itens] = await Promise.all([this.api.lojaDoBuild(), this.api.catalogoDoBuild()]);
    this._loja.set(loja);
    this.transferState.set(CHAVE_LOJA, loja);
    if (!itens.length) return;
    this._itens.set(itens);
    this._estado.set('pronto');
    this.transferState.set(CHAVE_ITENS, itens);
  }
}
