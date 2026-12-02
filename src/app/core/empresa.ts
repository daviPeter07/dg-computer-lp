// Dados da DG Computer usados em mais de uma página.

export const contato = {
  telefone: '(92) 99986-5111',
  telefoneHref: 'tel:+5592999865111',
  whatsapp: '5592999865111',
  email: 'info@dgcomputer.com.br',
  endereco: 'Rua Paulo Lopes, B23 - Coroado',
  cidade: 'Manaus - AM',
  cep: '69080-340',
  horario: 'Segunda a sábado, das 8h às 18h',
  mapa: 'https://maps.app.goo.gl/45BvrHoVqrf7XUQ2A',
  redes: {
    instagram: 'https://www.instagram.com/dg_computer/',
    facebook: 'https://www.facebook.com/DG-Computer-108324987180672/',
    youtube: 'https://www.youtube.com/channel/UC4seFlq4_2Is2Pb2VB8F57Q',
  },
} as const;

export const servicos = [
  {
    titulo: 'Manutenção de computadores',
    resumo:
      'Manutenção preventiva e corretiva, upgrades e regravação de BIOS em desktops e notebooks.',
    imagem: '/images/manutencao/corretiva.webp',
  },
  {
    titulo: 'Suporte de TI',
    resumo:
      'Configuração e gerenciamento de computadores e redes, ethernet e wireless, para a sua empresa.',
    imagem: '/images/servicos/suporte-ti.webp',
  },
  {
    titulo: 'Consultoria de informática',
    resumo: 'Serviços estratégicos de TI que ajudam no planejamento e na tomada de decisão.',
    imagem: '/images/servicos/consultoria.webp',
  },
  {
    titulo: 'PC Gamer',
    resumo:
      'Montagem de PC Gamer em diversas configurações e gerações, do básico ao topo de linha.',
    imagem: '/images/servicos/pc-gamer.webp',
  },
] as const;

export const diferenciais = [
  {
    titulo: 'Qualidade',
    texto: 'Equipe especializada, capaz de atender à sua necessidade de maneira eficiente.',
  },
  {
    titulo: 'Redução de custos',
    texto: 'Uma infraestrutura bem cuidada otimiza recursos e reduz a ociosidade da equipe.',
  },
  {
    titulo: 'Agilidade',
    texto: 'Profissionais com experiência, preparados para atender de imediato.',
  },
  {
    titulo: 'Foco',
    texto: 'Você cuida do seu negócio. A gente cuida dos computadores e da rede.',
  },
] as const;
