/** Cores da loja derivadas da que o dono escolheu no Operis. */
export interface CorLoja {
  /** A cor escolhida: faixa de aviso, marcas, filtros selecionados. */
  solida: string;
  /** Texto e ícones sobre `solida`: branco ou quase preto, o que tiver mais contraste. */
  sobre: string;
}

const COR_PADRAO = '#c2410c';
const TEXTO_ESCURO = '#111827';

function canais(hex: string) {
  return [1, 3, 5].map((inicio) => parseInt(hex.slice(inicio, inicio + 2), 16));
}

function luminancia(hex: string) {
  const [r, g, b] = canais(hex).map((valor) => {
    const c = valor / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contraste(a: string, b: string) {
  const [clara, escura] = [luminancia(a), luminancia(b)].sort((x, y) => y - x);
  return (clara + 0.05) / (escura + 0.05);
}

export function corDaLoja(valor: string | null | undefined): CorLoja {
  const hex = (valor ?? '').trim().toLowerCase();
  const solida = /^#[0-9a-f]{6}$/.test(hex) ? hex : COR_PADRAO;
  return {
    solida,
    sobre:
      contraste(solida, '#ffffff') >= contraste(solida, TEXTO_ESCURO) ? '#ffffff' : TEXTO_ESCURO,
  };
}
