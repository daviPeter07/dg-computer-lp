// Formatos da API pública da loja no Operis, com os mesmos nomes de campo.

export type TipoItem = 'product' | 'service';

export type Ordem = 'name' | 'price_asc' | 'price_desc';

export interface Loja {
  name: string;
  slug: string;
  /** Cor escolhida no painel do Operis (#rrggbb). */
  color: string;
  logo_url: string | null;
  /** A loja vende serviços também: aparecem o filtro de tipo e os selos. */
  has_services: boolean;
}

export interface FotoItem {
  url: string;
  thumb_url: string;
  width: number;
  height: number;
}

/** Produto ou serviço. Um serviço não tem código, categoria nem marca, e pode ter o mesmo id de um produto. */
export interface ItemLoja {
  kind: TipoItem;
  id: number;
  name: string;
  ref: string | null;
  description: string | null;
  price: number;
  category_id: number | null;
  category: string | null;
  brand_id: number | null;
  brand: string | null;
  image_url?: string | null;
  thumb_url?: string | null;
  images?: FotoItem[];
  /** Entre os mais vendidos do seu tipo nos últimos 90 dias. */
  best_seller: boolean;
}

export interface PaginaItens {
  data: ItemLoja[];
  meta: { current_page: number; last_page: number; total: number };
}

export interface OpcaoFaceta {
  id: number;
  name: string;
  count: number;
}

/** Faixa de preço do filtro: acima de `min`, até `max` (null = sem limite). */
export interface FaixaPreco {
  min: number | null;
  max: number | null;
  count: number;
}

export interface Facetas {
  kinds: { kind: TipoItem; count: number }[];
  categories: OpcaoFaceta[];
  brands: OpcaoFaceta[];
  price: { min: number | null; max: number | null; bands: FaixaPreco[] };
}

export interface Intervalo {
  min: number | null;
  max: number | null;
}

export interface Filtros {
  search: string;
  kinds: TipoItem[];
  categories: number[];
  brands: number[];
  price: Intervalo | null;
}
