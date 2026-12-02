/** Item da loja como o site usa, independente do formato da API do Operis. */
export type TipoItem = 'produto' | 'servico';

export interface Item {
  tipo: TipoItem;
  id: number;
  nome: string;
  codigo: string | null;
  descricao: string | null;
  /** Em reais. */
  preco: number;
  categoria: string | null;
  marca: string | null;
  fotos: { url: string; miniatura: string }[];
  maisVendido: boolean;
}
