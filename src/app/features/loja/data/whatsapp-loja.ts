import { whatsappLink } from '../../../core/whatsapp';
import { ItemLoja } from './modelos';
import { LinhaSacola, mensagemDoPedido } from '../sacola/regras';

// Mensagens iguais às da loja do Operis, enviadas para o WhatsApp do site.

const moeda = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });

export function linkContato(loja: string) {
  return whatsappLink(`Olá! Vi a loja ${loja} e queria tirar uma dúvida.`);
}

/** "Comprar agora": só este item. */
export function linkItem(loja: string, item: ItemLoja) {
  const preco = moeda.format(item.price);
  return whatsappLink(
    item.kind === 'service'
      ? `Olá! Quero contratar na loja ${loja}: ${item.name} (${preco}). Pode me atender?`
      : `Olá! Quero comprar na loja ${loja}: ${item.name} (Ref. ${item.ref}, ${preco}). Ainda está disponível?`,
  );
}

export function linkPedido(loja: string, linhas: LinhaSacola[], itens: ItemLoja[]) {
  return whatsappLink(mensagemDoPedido(loja, linhas, itens));
}
