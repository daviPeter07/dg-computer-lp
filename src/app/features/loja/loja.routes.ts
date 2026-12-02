import { Routes } from '@angular/router';

import { TIPO_NA_URL } from './data/constantes';
import { TipoItem } from './data/modelos';

const item = (tipo: TipoItem) => ({
  path: `${TIPO_NA_URL[tipo]}/:id`,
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
  item('product'),
  item('service'),
];
