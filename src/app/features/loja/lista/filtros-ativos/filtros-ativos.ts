import { Component, computed, input, output } from '@angular/core';

import { Icon } from '../../../../shared/ui/icon/icon';
import { TEXTO, TIPOS } from '../../data/constantes';
import { FILTROS_VAZIOS, rotuloIntervalo } from '../../data/filtros';
import { Facetas, Filtros } from '../../data/modelos';

interface Etiqueta {
  chave: string;
  rotulo: string;
  proximos: Filtros;
}

/** Os filtros em uso como etiquetas removíveis, acima dos itens. */
@Component({
  selector: 'app-filtros-ativos',
  imports: [Icon],
  templateUrl: './filtros-ativos.html',
})
export class FiltrosAtivos {
  readonly facetas = input<Facetas>();
  readonly filtros = input.required<Filtros>();
  readonly mudou = output<Filtros>();

  protected readonly texto = TEXTO;
  protected readonly vazios = FILTROS_VAZIOS;

  protected readonly etiquetas = computed<Etiqueta[]>(() => {
    const f = this.filtros();
    const facetas = this.facetas();
    const nome = (lista: { id: number; name: string }[] | undefined, id: number) =>
      lista?.find((item) => item.id === id)?.name;

    return [
      ...(f.search
        ? [{ chave: 'busca', rotulo: `“${f.search}”`, proximos: { ...f, search: '' } }]
        : []),
      ...f.kinds.map((k) => ({
        chave: k,
        rotulo: TIPOS[k].plural,
        proximos: { ...f, kinds: f.kinds.filter((x) => x !== k) },
      })),
      ...f.categories.map((id) => ({
        chave: `c${id}`,
        rotulo: nome(facetas?.categories, id) ?? TEXTO.categoria,
        proximos: { ...f, categories: f.categories.filter((x) => x !== id) },
      })),
      ...f.brands.map((id) => ({
        chave: `b${id}`,
        rotulo: nome(facetas?.brands, id) ?? TEXTO.marca,
        proximos: { ...f, brands: f.brands.filter((x) => x !== id) },
      })),
      ...(f.price
        ? [
            {
              chave: 'preco',
              rotulo: rotuloIntervalo(f.price, facetas?.price.bands),
              proximos: { ...f, price: null },
            },
          ]
        : []),
    ];
  });
}
