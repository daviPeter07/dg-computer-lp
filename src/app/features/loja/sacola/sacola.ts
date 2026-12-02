import { isPlatformBrowser } from '@angular/common';
import { computed, DestroyRef, inject, Injectable, PLATFORM_ID, signal } from '@angular/core';

import { ItemLoja } from '../data/modelos';
import {
  adicionar,
  chaveSacola,
  contar,
  LinhaSacola,
  lerSacola,
  mudarQuantidade,
  remover,
  totalEmCentavos,
} from './regras';

const SLUG = 'dg-computer';

/** Lê o localStorage sem quebrar a página quando o navegador bloqueia o acesso. */
function armazenamento(): Storage | null {
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

/**
 * Sacola do cliente, salva no navegador e sincronizada entre abas.
 * Se o navegador recusar salvar (modo privado, cota cheia), ela continua na memória.
 */
@Injectable({ providedIn: 'root' })
export class Sacola {
  private readonly noNavegador = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly _linhas = signal<LinhaSacola[]>(this.ler());

  readonly linhas = this._linhas.asReadonly();
  readonly quantidade = computed(() => contar(this._linhas()));
  readonly total = computed(() => totalEmCentavos(this._linhas()) / 100);
  /** Painel da sacola aberto. */
  readonly aberta = signal(false);

  constructor() {
    if (!this.noNavegador) return;
    const outraAba = (evento: StorageEvent) => {
      if (evento.key === chaveSacola(SLUG)) this._linhas.set(this.ler());
    };
    window.addEventListener('storage', outraAba);
    inject(DestroyRef).onDestroy(() => window.removeEventListener('storage', outraAba));
  }

  adicionar(item: ItemLoja) {
    const resultado = adicionar(this._linhas(), item);
    if (resultado.linhas !== this._linhas()) this.salvar(resultado.linhas);
    return { cheia: resultado.cheia };
  }

  mudarQuantidade(chave: string, quantidade: number) {
    this.salvar(mudarQuantidade(this._linhas(), chave, quantidade));
  }

  remover(chave: string) {
    this.salvar(remover(this._linhas(), chave));
  }

  limpar() {
    this.salvar([]);
  }

  substituir(linhas: LinhaSacola[]) {
    this.salvar(linhas);
  }

  private ler() {
    if (!this.noNavegador) return [];
    try {
      return lerSacola(armazenamento()?.getItem(chaveSacola(SLUG)) ?? null);
    } catch {
      return [];
    }
  }

  private salvar(linhas: LinhaSacola[]) {
    this._linhas.set(linhas);
    try {
      armazenamento()?.setItem(chaveSacola(SLUG), JSON.stringify(linhas));
    } catch {
      // Armazenamento cheio ou bloqueado: a sacola segue na memória.
    }
  }
}
