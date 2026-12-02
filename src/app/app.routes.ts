import { Routes } from '@angular/router';

import { contato } from './core/empresa';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    loadComponent: () => import('./features/home/home').then((m) => m.Home),
  },
  {
    path: 'sobre',
    title: 'Sobre',
    data: {
      descricao:
        'Conheça a DG Computer: manutenção, suporte de TI, redes, consultoria e design gráfico em Manaus.',
    },
    loadComponent: () => import('./features/sobre/sobre').then((m) => m.Sobre),
  },
  {
    path: 'historia',
    title: 'História',
    data: {
      descricao:
        'Como a DG Computer saiu da bancada de manutenção em Manaus para o suporte de TI, o design e o PC Gamer.',
    },
    loadComponent: () => import('./features/historia/historia').then((m) => m.Historia),
  },
  {
    path: 'loja',
    loadChildren: () => import('./features/loja/loja.routes').then((m) => m.lojaRoutes),
  },
  {
    path: 'faq',
    title: 'Perguntas frequentes',
    data: {
      descricao:
        'Horários, endereço, atendimento a domicílio, orçamento e PC Gamer na DG Computer.',
    },
    loadComponent: () => import('./features/faq/faq').then((m) => m.Faq),
  },
  {
    path: 'contato',
    title: 'Contato',
    data: {
      descricao: `Fale com a DG Computer: ${contato.telefone}, ${contato.email}. ${contato.endereco}, ${contato.cidade}.`,
    },
    loadComponent: () => import('./features/contato/contato').then((m) => m.Contato),
  },
  {
    path: '**',
    title: 'Página não encontrada',
    loadComponent: () => import('./features/not-found/not-found').then((m) => m.NotFound),
  },
];
