import { inject } from '@angular/core';
import { PrerenderFallback, RenderMode, ServerRoute } from '@angular/ssr';

import { OperisApi } from './features/loja/data/operis-api';
import { TipoItem } from './features/loja/data/item';

function rotaDeItem(tipo: TipoItem): ServerRoute {
  return {
    path: `loja/${tipo}/:id`,
    renderMode: RenderMode.Prerender,
    // Item criado depois do build abre normalmente, renderizado no navegador.
    fallback: PrerenderFallback.Client,
    async getPrerenderParams() {
      const itens = await inject(OperisApi).catalogoDoBuild();
      return itens.filter((i) => i.tipo === tipo).map((i) => ({ id: String(i.id) }));
    },
  };
}

export const serverRoutes: ServerRoute[] = [
  rotaDeItem('produto'),
  rotaDeItem('servico'),
  { path: '**', renderMode: RenderMode.Prerender },
];
