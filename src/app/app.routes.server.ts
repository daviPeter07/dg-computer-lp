import { inject } from '@angular/core';
import { PrerenderFallback, RenderMode, ServerRoute } from '@angular/ssr';

import { TIPO_NA_URL } from './features/loja/data/constantes';
import { TipoItem } from './features/loja/data/modelos';
import { OperisApi } from './features/loja/data/operis-api';

function rotaDeItem(tipo: TipoItem): ServerRoute {
  return {
    path: `loja/${TIPO_NA_URL[tipo]}/:id`,
    renderMode: RenderMode.Prerender,
    // Item criado depois do build abre normalmente, renderizado no navegador.
    fallback: PrerenderFallback.Client,
    async getPrerenderParams() {
      const itens = await inject(OperisApi).catalogoDoBuild();
      return itens.filter((i) => i.kind === tipo).map((i) => ({ id: String(i.id) }));
    },
  };
}

export const serverRoutes: ServerRoute[] = [
  rotaDeItem('product'),
  rotaDeItem('service'),
  { path: '**', renderMode: RenderMode.Prerender },
];
