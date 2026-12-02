import { Routes } from '@angular/router';

import { TipoItem } from './data/item';

const item = (tipo: TipoItem) => ({
  path: `${tipo}/:id`,
  title: 'Loja',
  data: { tipo },
  loadComponent: () => import('./detalhe/detalhe').then((m) => m.Detalhe),
});

export const lojaRoutes: Routes = [
  {
    path: '',
    title: 'Loja',
    data: {
      descricao:
        'Produtos e serviços de informática da DG Computer, em Manaus. Pedido finalizado pelo WhatsApp.',
    },
    loadComponent: () => import('./lista/lista').then((m) => m.Lista),
  },
  item('produto'),
  item('servico'),
];
