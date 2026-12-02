import { contato } from './empresa';

/** Link que abre a conversa com a DG no WhatsApp, já com a mensagem escrita. */
export function whatsappLink(mensagem = 'Olá! Gostaria de algumas informações - DG Computer') {
  return `https://api.whatsapp.com/send?phone=${contato.whatsapp}&text=${encodeURIComponent(mensagem)}`;
}
