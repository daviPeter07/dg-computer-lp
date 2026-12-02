// Regras da sacola como funções puras, portadas do cart.ts da loja do Operis.
// O preço da mensagem sempre vem da conferência com a loja, nunca do que foi salvo.

import { ItemLoja, TipoItem } from '../data/modelos';

export interface LinhaSacola {
  kind: TipoItem;
  id: number;
  quantity: number;
  price: number;
}

export const MAXIMO_LINHAS = 20;
export const MAXIMO_QUANTIDADE = 99;

/** Mesma chave da loja do Operis: no mesmo domínio, a sacola é compartilhada entre os dois. */
export function chaveSacola(slug: string) {
  return `operis-cart-v2:${slug}`;
}

/** Produto e serviço podem ter o mesmo id: a linha é identificada pelos dois. */
export function chaveLinha(linha: { kind: TipoItem; id: number }) {
  return `${linha.kind}-${linha.id}`;
}

function limitarQuantidade(quantidade: unknown) {
  const valor = typeof quantidade === 'number' ? Math.round(quantidade) : 1;
  return Math.min(MAXIMO_QUANTIDADE, Math.max(1, valor));
}

/** O JSON salvo pode ter sido editado ou vir de outra versão: nunca pode quebrar a página. */
export function lerSacola(texto: string | null): LinhaSacola[] {
  if (!texto) return [];
  let dados: unknown;
  try {
    dados = JSON.parse(texto);
  } catch {
    return [];
  }
  if (!Array.isArray(dados)) return [];

  const vistas = new Set<string>();
  const linhas: LinhaSacola[] = [];
  for (const entrada of dados) {
    if (typeof entrada !== 'object' || entrada === null) continue;
    const { id, quantity, price, kind: tipo } = entrada as Record<string, unknown>;
    const kind =
      tipo === undefined ? 'product' : tipo === 'product' || tipo === 'service' ? tipo : null;
    if (kind === null || typeof id !== 'number' || !Number.isInteger(id) || id < 1) continue;
    if (vistas.has(chaveLinha({ kind, id }))) continue;

    vistas.add(chaveLinha({ kind, id }));
    linhas.push({
      kind,
      id,
      quantity: limitarQuantidade(quantity),
      price: typeof price === 'number' && Number.isFinite(price) ? price : 0,
    });
    if (linhas.length >= MAXIMO_LINHAS) break;
  }
  return linhas;
}

/** O mesmo item soma um (até 99); um novo entra no fim. O 21º item diferente não entra. */
export function adicionar(linhas: LinhaSacola[], item: Pick<ItemLoja, 'kind' | 'id' | 'price'>) {
  const chave = chaveLinha(item);
  if (linhas.some((l) => chaveLinha(l) === chave)) {
    return {
      linhas: linhas.map((l) =>
        chaveLinha(l) === chave
          ? { ...l, quantity: Math.min(MAXIMO_QUANTIDADE, l.quantity + 1), price: item.price }
          : l,
      ),
      cheia: false,
    };
  }
  if (linhas.length >= MAXIMO_LINHAS) return { linhas, cheia: true };
  return {
    linhas: [...linhas, { kind: item.kind, id: item.id, quantity: 1, price: item.price }],
    cheia: false,
  };
}

export function mudarQuantidade(linhas: LinhaSacola[], chave: string, quantidade: number) {
  return linhas.map((l) =>
    chaveLinha(l) === chave ? { ...l, quantity: limitarQuantidade(quantidade) } : l,
  );
}

export function remover(linhas: LinhaSacola[], chave: string) {
  return linhas.filter((l) => chaveLinha(l) !== chave);
}

const centavos = (preco: number) => Math.round(preco * 100);

/** Aplica o que a loja ainda mostra: item que sumiu sai, preço diferente é trocado e avisado. */
export function conferir(linhas: LinhaSacola[], itens: ItemLoja[]) {
  const porChave = new Map(itens.map((i) => [chaveLinha(i), i]));
  const removidas: string[] = [];
  const alteradas: string[] = [];
  const novas: LinhaSacola[] = [];
  for (const linha of linhas) {
    const item = porChave.get(chaveLinha(linha));
    if (!item) {
      removidas.push(chaveLinha(linha));
      continue;
    }
    if (centavos(item.price) !== centavos(linha.price)) alteradas.push(chaveLinha(linha));
    novas.push({ ...linha, price: item.price });
  }
  return { linhas: novas, removidas, alteradas };
}

export function contar(linhas: LinhaSacola[]) {
  return linhas.reduce((total, l) => total + l.quantity, 0);
}

export function totalEmCentavos(linhas: LinhaSacola[]) {
  return linhas.reduce((total, l) => total + centavos(l.price) * l.quantity, 0);
}

const moeda = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
const emReais = (valorEmCentavos: number) =>
  moeda.format(valorEmCentavos / 100).replaceAll(' ', ' ');

/** O link do WhatsApp tem limite (~4.000 caracteres): os nomes encurtam, a lista nunca. */
const LIMITE_MENSAGEM = 3800;
const NOME_MINIMO = 12;
const NOME_INICIAL = 60;
const PASSO_NOME = 4;

function encurtar(nome: string, maximo: number) {
  return nome.length <= maximo ? nome : `${nome.slice(0, maximo - 1).trimEnd()}…`;
}

/** A mensagem do pedido: uma linha por item, com quantidade, nome, código e valor conferido. */
export function mensagemDoPedido(nomeLoja: string, linhas: LinhaSacola[], itens: ItemLoja[]) {
  const porChave = new Map(itens.map((i) => [chaveLinha(i), i]));
  const linhasComItem = linhas
    .map((linha) => ({ linha, item: porChave.get(chaveLinha(linha)) }))
    .filter((par): par is { linha: LinhaSacola; item: ItemLoja } => par.item !== undefined);

  const montar = (maximoNome: number) => {
    const total = linhasComItem.reduce(
      (soma, { linha, item }) => soma + centavos(item.price) * linha.quantity,
      0,
    );
    return [
      `Olá! Quero fazer um pedido na loja ${nomeLoja}:`,
      '',
      ...linhasComItem.map(({ linha, item }) => {
        const codigo =
          item.kind === 'service' ? ' (serviço)' : item.ref ? ` (Ref. ${item.ref})` : '';
        const valor = emReais(centavos(item.price) * linha.quantity);
        return `• ${linha.quantity}x ${encurtar(item.name, maximoNome)}${codigo} — ${valor}`;
      }),
      '',
      `Total estimado: ${emReais(total)}`,
      'Pode confirmar os valores e a disponibilidade?',
    ].join('\n');
  };

  for (let maximo = NOME_INICIAL; maximo >= NOME_MINIMO; maximo -= PASSO_NOME) {
    const mensagem = montar(maximo);
    if (encodeURIComponent(mensagem).length <= LIMITE_MENSAGEM) return mensagem;
  }
  return montar(NOME_MINIMO);
}
