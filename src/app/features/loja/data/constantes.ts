import { Ordem, TipoItem } from './modelos';

/** Textos da loja, iguais aos da loja do Operis. */
export const TEXTO = {
  aviso: 'Escolha o produto e finalize o pedido pelo WhatsApp',
  avisoComServicos: 'Escolha o produto ou serviço e finalize o pedido pelo WhatsApp',
  buscaPlaceholder: 'O que você procura?',
  buscaRotulo: 'Buscar produto',
  falar: 'Fale com a loja',
  todosProdutos: 'Todos os produtos',
  todosItens: 'Produtos e serviços',
  ordenar: 'Ordenar por',
  resultados: (termo: string) => `Resultados para “${termo}”`,
  filtros: 'Filtros',
  filtrar: 'Filtrar',
  filtrarProdutos: 'Filtrar produtos',
  tipo: 'Tipo',
  categoria: 'Categoria',
  marca: 'Marca',
  preco: 'Preço',
  qualquerPreco: 'Qualquer preço',
  faixaDigitada: 'Ou digite uma faixa',
  minimo: 'Mínimo',
  maximo: 'Máximo',
  aplicar: 'Aplicar',
  erroFaixa: 'O máximo precisa ser maior que o mínimo.',
  verMaisOpcoes: (n: number) => `Ver mais ${n}`,
  verMenos: 'Ver menos',
  buscarOpcao: (titulo: string) => `Buscar ${titulo.toLowerCase()}`,
  nenhumaOpcao: 'Nada encontrado.',
  limparFiltros: 'Limpar filtros',
  limparTudo: 'Limpar tudo',
  removerFiltro: (rotulo: string) => `Remover filtro ${rotulo}`,
  filtrosAplicados: 'Filtros aplicados',
  verResultados: (total: number, comServicos: boolean) =>
    comServicos
      ? `Ver ${total} ${total === 1 ? 'item' : 'itens'}`
      : `Ver ${total} ${total === 1 ? 'produto' : 'produtos'}`,
  vazio: 'Nenhum produto encontrado',
  vazioItens: 'Nenhum produto ou serviço encontrado',
  vazioDica: 'Tente outra busca ou tire algum filtro.',
  verTodos: 'Ver todos os produtos',
  carregarMais: 'Ver mais produtos',
  carregando: 'Carregando...',
  erroCarregar: 'Não foi possível carregar os produtos. Tente de novo em instantes.',
  dicaCompra: 'A compra é finalizada com a loja pelo WhatsApp.',
  inicio: 'Início',
  trilha: 'Você está em',
  ref: 'Ref.',
  descricao: 'Descrição',
  semDescricao: 'A loja ainda não escreveu uma descrição para este produto.',
  semDescricaoServico: 'A loja ainda não escreveu uma descrição para este serviço.',
  relacionados: (categoria: string) => `Mais em ${categoria}`,
  outrosServicos: 'Outros serviços',
  rodapePedido: 'Pedidos e dúvidas pelo WhatsApp.',
  maisVendido: 'Mais vendido',
} as const;

export const TEXTO_SACOLA = {
  titulo: 'Seu pedido',
  adicionar: 'Adicionar ao carrinho',
  comprarAgora: 'Comprar agora',
  enviar: 'Enviar pedido pelo WhatsApp',
  continuar: 'Continuar comprando',
  remover: 'Remover',
  diminuir: 'Diminuir quantidade',
  aumentar: 'Aumentar quantidade',
  total: 'Total estimado',
  confirmacao: 'A loja confirma valores e disponibilidade.',
  vazia: 'Seu carrinho está vazio.',
  verProdutos: 'Ver produtos',
  enviou: 'Enviou o pedido?',
  enviouSim: 'Sim, limpar carrinho',
  enviouNao: 'Não, manter',
  adicionado: 'Adicionado ao carrinho',
  verCarrinho: 'Ver carrinho',
  cheia: 'O carrinho aceita até 20 produtos diferentes.',
  cheiaItens: 'O carrinho aceita até 20 itens diferentes.',
  saiu: 'Alguns produtos saíram da loja e foram tirados do carrinho.',
  saiuItens: 'Alguns itens saíram da loja e foram tirados do carrinho.',
  precoMudou: (nome: string) => `O preço de ${nome} mudou.`,
  erroConferir: 'Não foi possível conferir os preços. Tente de novo.',
  tentarDeNovo: 'Tentar de novo',
  abrir: (n: number) => `Carrinho, ${n} ${n === 1 ? 'item' : 'itens'}`,
} as const;

export const TIPOS: Record<
  TipoItem,
  { rotulo: string; plural: string; icone: 'package' | 'wrench' }
> = {
  product: { rotulo: 'Produto', plural: 'Produtos', icone: 'package' },
  service: { rotulo: 'Serviço', plural: 'Serviços', icone: 'wrench' },
};

export const ORDENS: { valor: Ordem; rotulo: string }[] = [
  { valor: 'name', rotulo: 'Nome (A–Z)' },
  { valor: 'price_asc', rotulo: 'Menor preço' },
  { valor: 'price_desc', rotulo: 'Maior preço' },
];

/** Parâmetros da URL da lista, iguais aos do Operis. */
export const PARAMS_URL = {
  search: 'busca',
  categories: 'categorias',
  brands: 'marcas',
  kinds: 'tipo',
  price: 'preco',
  sort: 'ordem',
} as const;

/** O tipo na URL e nas rotas, na língua do cliente. */
export const TIPO_NA_URL: Record<TipoItem, 'produto' | 'servico'> = {
  product: 'produto',
  service: 'servico',
};

/** Espera da busca enquanto se digita, em ms. */
export const ESPERA_BUSCA = 350;
/** Opções de um grupo de filtros antes do "Ver mais". */
export const OPCOES_VISIVEIS = 6;
/** A partir de quantas opções o grupo ganha uma busca própria. */
export const BUSCA_OPCOES_A_PARTIR = 10;
/** Quanto a foto do produto aumenta sob o mouse. */
export const ZOOM_GALERIA = 1.6;
/** Itens em "Mais em {categoria}" e "Outros serviços". */
export const LIMITE_RELACIONADOS = 4;
