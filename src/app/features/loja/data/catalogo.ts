import { isPlatformServer } from '@angular/common';
import {
  inject,
  Injectable,
  makeStateKey,
  PendingTasks,
  PLATFORM_ID,
  signal,
  TransferState,
} from '@angular/core';
import { firstValueFrom } from 'rxjs';

import { Item } from './item';
import { OperisApi } from './operis-api';

const CHAVE = makeStateKey<Item[]>('catalogo');

type Estado = 'carregando' | 'pronto' | 'erro';

/**
 * Estado do catálogo compartilhado pelas páginas da loja. Começa com os itens
 * que vieram no HTML pré-renderizado e, no navegador, busca a versão atual
 * para o preço mostrado nunca ser o do último build.
 */
@Injectable({ providedIn: 'root' })
export class Catalogo {
  private readonly api = inject(OperisApi);
  private readonly transferState = inject(TransferState);

  private readonly _itens = signal(this.transferState.get(CHAVE, []));
  private readonly _estado = signal<Estado>(this._itens().length ? 'pronto' : 'carregando');

  readonly itens = this._itens.asReadonly();
  readonly estado = this._estado.asReadonly();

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
      this._itens.set(await firstValueFrom(this.api.catalogo()));
      this._estado.set('pronto');
    } catch (erro) {
      console.error(erro);
      // Com itens do build na tela, melhor mantê-los do que trocar por um erro.
      if (!this._itens().length) this._estado.set('erro');
    }
  }

  private async carregarDoBuild() {
    const itens = await this.api.catalogoDoBuild();
    if (!itens.length) return;
    this._itens.set(itens);
    this._estado.set('pronto');
    this.transferState.set(CHAVE, itens);
  }
}
