import { Routes } from '@angular/router';

import { contato } from './core/site';

export const routes: Routes = [
  { path: '', pathMatch: 'full', loadComponent: () => import('./pages/home').then((m) => m.HomePage) },
  {
    path: 'sobre',
    title: 'Sobre',
    data: {
      descricao: 'Conheça a DG Computer: manutenção, suporte de TI, redes, consultoria e design gráfico em Manaus.',
    },
    loadComponent: () => import('./pages/sobre').then((m) => m.SobrePage),
  },
  {
    path: 'historia',
    title: 'História',
    data: {
      descricao:
        'Como a DG Computer saiu da bancada de manutenção em Manaus para o suporte de TI, o design e o PC Gamer.',
    },
    loadComponent: () => import('./pages/historia').then((m) => m.HistoriaPage),
  },
  {
    path: 'loja',
    title: 'Loja',
    data: { descricao: 'Loja da DG Computer, em Manaus.' },
    loadComponent: () => import('./pages/loja').then((m) => m.LojaPage),
  },
  {
    path: 'faq',
    title: 'Perguntas frequentes',
    data: { descricao: 'Horários, endereço, atendimento a domicílio, orçamento e PC Gamer na DG Computer.' },
    loadComponent: () => import('./pages/faq').then((m) => m.FaqPage),
  },
  {
    path: 'contato',
    title: 'Contato',
    data: {
      descricao: `Fale com a DG Computer: ${contato.telefone}, ${contato.email}. ${contato.endereco}, ${contato.cidade}.`,
    },
    loadComponent: () => import('./pages/contato').then((m) => m.ContatoPage),
  },
  {
    path: '**',
    title: 'Página não encontrada',
    loadComponent: () => import('./pages/not-found').then((m) => m.NotFoundPage),
  },
];
