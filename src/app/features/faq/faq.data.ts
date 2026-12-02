import { contato } from '../../core/empresa';

export const grupos = [
  {
    titulo: 'Atendimento',
    perguntas: [
      {
        p: 'Qual é o horário de atendimento?',
        r: `${contato.horario}. Você também pode mandar mensagem pelo WhatsApp ${contato.telefone} a qualquer hora e respondemos assim que possível.`,
      },
      {
        p: 'Vocês atendem a domicílio?',
        r: 'Sim. Atendemos em casas e empresas de Manaus. Chame no WhatsApp para agendar uma visita.',
      },
      {
        p: 'Onde fica a loja?',
        r: `${contato.endereco}, ${contato.cidade}, CEP ${contato.cep}.`,
      },
    ],
  },
  {
    titulo: 'Manutenção e suporte',
    perguntas: [
      {
        p: 'Como funciona o orçamento?',
        r: 'Primeiro fazemos o diagnóstico do equipamento. Depois passamos o orçamento com o que precisa ser feito, e o serviço só começa com a sua aprovação.',
      },
      {
        p: 'Qual a diferença entre manutenção preventiva e corretiva?',
        r: 'A preventiva é feita antes do problema aparecer: limpeza, troca de pasta térmica e revisão. A corretiva é o conserto depois que o computador já apresentou defeito.',
      },
      {
        p: 'Vale a pena trocar o HD por SSD?',
        r: 'Na maioria dos casos, sim. É o upgrade que mais muda o dia a dia: o computador liga e abre programas muito mais rápido. Avaliamos se a sua máquina é compatível.',
      },
      {
        p: 'Vocês fazem suporte de TI para empresas?',
        r: 'Sim. Configuramos e gerenciamos computadores e redes ethernet e wireless, e oferecemos consultoria para planejar a TI da empresa.',
      },
    ],
  },
  {
    titulo: 'Loja',
    perguntas: [
      {
        p: 'Posso comprar pelo site?',
        r: 'Você escolhe os itens na loja do site e finaliza o pedido com a gente pelo WhatsApp.',
      },
      {
        p: 'Vocês montam PC Gamer com a configuração que eu quiser?',
        r: 'Sim. Montamos a máquina de acordo com os jogos e o orçamento que você tem.',
      },
      {
        p: 'Os produtos têm garantia?',
        r: 'Sim. O prazo varia conforme o produto ou serviço e é informado no momento da compra ou do orçamento.',
      },
    ],
  },
];
