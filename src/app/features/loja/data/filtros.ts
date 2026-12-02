import { PARAMS_URL, TIPO_NA_URL, ORDENS } from './constantes';
import { FaixaPreco, Filtros, Intervalo, ItemLoja, Ordem, TipoItem } from './modelos';

export const FILTROS_VAZIOS: Filtros = {
  search: '',
  kinds: [],
  categories: [],
  brands: [],
  price: null,
};

const moeda = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });

/** "R$ 50" para valores inteiros, "R$ 49,90" nos demais. */
export function precoCurto(valor: number) {
  return moeda.format(valor).replace(/,00$/, '');
}

/** Rota do item no site: /loja/produto/12 ou /loja/servico/12. */
export function rotaDoItem(item: Pick<ItemLoja, 'kind' | 'id'>) {
  return ['/loja', TIPO_NA_URL[item.kind], item.id];
}

/** Query string da lista, igual à do Operis (?busca=...&categorias=1,2...). */
export function queryDaLista(filtros: Partial<Filtros>, ordem: Ordem = 'name') {
  const params = new URLSearchParams();
  if (filtros.search) params.set(PARAMS_URL.search, filtros.search);
  if (filtros.kinds?.length)
    params.set(PARAMS_URL.kinds, filtros.kinds.map((k) => TIPO_NA_URL[k]).join(','));
  if (filtros.categories?.length) params.set(PARAMS_URL.categories, filtros.categories.join(','));
  if (filtros.brands?.length) params.set(PARAMS_URL.brands, filtros.brands.join(','));
  if (filtros.price)
    params.set(PARAMS_URL.price, `${filtros.price.min ?? ''}-${filtros.price.max ?? ''}`);
  if (ordem !== 'name') params.set(PARAMS_URL.sort, ordem);
  return params.toString().replaceAll('%2C', ',');
}

function lerTipos(valor: string | null): TipoItem[] {
  const valores = (valor ?? '').split(',');
  return (['product', 'service'] as const).filter((k) => valores.includes(TIPO_NA_URL[k]));
}

function lerIds(valor: string | null) {
  return (valor ?? '')
    .split(',')
    .map(Number)
    .filter((id) => Number.isInteger(id) && id > 0);
}

function lerIntervalo(valor: string | null): Intervalo | null {
  const m = /^(\d+(?:\.\d+)?)?-(\d+(?:\.\d+)?)?$/.exec(valor ?? '');
  if (!m || (!m[1] && !m[2])) return null;
  return { min: m[1] ? Number(m[1]) : null, max: m[2] ? Number(m[2]) : null };
}

/** Filtros e ordem com que a URL abriu a lista. */
export function lerDaUrl(query: string): { filtros: Filtros; ordem: Ordem } {
  const params = new URLSearchParams(query);
  const ordem = ORDENS.find((o) => o.valor === params.get(PARAMS_URL.sort))?.valor ?? 'name';
  return {
    filtros: {
      search: (params.get(PARAMS_URL.search) ?? '').trim(),
      kinds: lerTipos(params.get(PARAMS_URL.kinds)),
      categories: lerIds(params.get(PARAMS_URL.categories)),
      brands: lerIds(params.get(PARAMS_URL.brands)),
      price: lerIntervalo(params.get(PARAMS_URL.price)),
    },
    ordem,
  };
}

/** Parâmetros da API para os filtros (listas vão como "1,2"). */
export function paraParams(filtros: Filtros): Record<string, string | number> {
  const params: Record<string, string | number | null | undefined> = {
    search: filtros.search || undefined,
    kinds: filtros.kinds.join(',') || undefined,
    categories: filtros.categories.join(',') || undefined,
    brands: filtros.brands.join(',') || undefined,
    price_min: filtros.price?.min,
    price_max: filtros.price?.max,
  };
  return Object.fromEntries(
    Object.entries(params).filter((par): par is [string, string | number] => par[1] != null),
  );
}

export function contarFiltros(filtros: Filtros) {
  return (
    filtros.kinds.length +
    filtros.categories.length +
    filtros.brands.length +
    (filtros.price ? 1 : 0)
  );
}

export function alternar<T>(lista: T[], valor: T): T[] {
  return lista.includes(valor) ? lista.filter((v) => v !== valor) : [...lista, valor];
}

/** Uma faixa é "acima de min, até max"; o filtro inclui o limite, então começa um centavo acima. */
export function faixaParaIntervalo(faixa: FaixaPreco): Intervalo {
  return {
    min: faixa.min === null ? null : Math.round((faixa.min + 0.01) * 100) / 100,
    max: faixa.max,
  };
}

export function mesmoIntervalo(a: Intervalo | null, b: Intervalo | null) {
  return a?.min === b?.min && a?.max === b?.max;
}

export function rotuloFaixa(faixa: FaixaPreco) {
  if (faixa.min === null && faixa.max !== null) return `Até ${precoCurto(faixa.max)}`;
  if (faixa.max === null && faixa.min !== null) return `Acima de ${precoCurto(faixa.min)}`;
  return `${precoCurto(faixa.min ?? 0)} a ${precoCurto(faixa.max ?? 0)}`;
}

/** Rótulo do filtro de preço: o da faixa quando é uma delas, senão o intervalo digitado. */
export function rotuloIntervalo(intervalo: Intervalo, faixas: FaixaPreco[] = []) {
  const faixa = faixas.find((f) => mesmoIntervalo(faixaParaIntervalo(f), intervalo));
  if (faixa) return rotuloFaixa(faixa);
  if (intervalo.min !== null && intervalo.max !== null) {
    return `${precoCurto(intervalo.min)} a ${precoCurto(intervalo.max)}`;
  }
  return intervalo.min !== null
    ? `A partir de ${precoCurto(intervalo.min)}`
    : `Até ${precoCurto(intervalo.max ?? 0)}`;
}

/** Lê "1.200,50", "1200,5" ou "1200.5"; vazio ou inválido vira null. */
export function lerValor(texto: string): number | null {
  const limpo = texto.replace(/[R$\s]/g, '');
  if (!limpo) return null;
  const normal = limpo.includes(',') ? limpo.replace(/\./g, '').replace(',', '.') : limpo;
  const n = Number(normal);
  return Number.isFinite(n) && n >= 0 ? Math.round(n * 100) / 100 : null;
}

/** "1 produto", "12 produtos"; "12 itens" numa loja com serviços. */
export function contarItens(total: number, comServicos: boolean) {
  return comServicos
    ? `${total} ${total === 1 ? 'item' : 'itens'}`
    : `${total} ${total === 1 ? 'produto' : 'produtos'}`;
}
