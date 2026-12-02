export const manutencoes = [
  {
    titulo: 'Upgrade de hardware',
    texto:
      'Troca de componentes como memória, SSD e processador para o seu computador render mais.',
    imagem: '/images/manutencao/upgrade.webp',
  },
  {
    titulo: 'Manutenção preventiva',
    texto: 'Limpeza e revisão do equipamento antes que um defeito ou falha aconteça.',
    imagem: '/images/manutencao/preventiva.webp',
  },
  {
    titulo: 'Manutenção corretiva',
    texto: 'O conserto: diagnóstico e correção depois que o computador já apresentou o problema.',
    imagem: '/images/manutencao/corretiva.webp',
  },
  {
    titulo: 'Regravação de BIOS',
    texto: 'Recuperação do chip que guarda as instruções básicas de inicialização da placa-mãe.',
    imagem: '/images/manutencao/bios.webp',
  },
] as const;

/** Quadro de atendimento ao lado do símbolo, no topo da página. */
export const status = [
  { rotulo: 'Atendimento', valor: 'Seg a sáb · 8h às 18h' },
  { rotulo: 'Endereço', valor: 'R. Paulo Lopes, B23 · Coroado' },
  { rotulo: 'A domicílio', valor: 'Sim, em Manaus' },
];

/** Faixa laranja abaixo do topo. */
export const faixa = [
  'Manutenção preventiva',
  'Upgrade com SSD',
  'Regravação de BIOS',
  'Redes ethernet e wireless',
  'PC Gamer sob medida',
  'Consultoria de TI',
  'Design gráfico',
  'Criação de sites',
];
