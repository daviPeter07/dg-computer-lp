import { Component, input, output } from '@angular/core';

import { TEXTO } from '../../data/constantes';
import { CorLoja } from '../../data/cor';
import { alternar } from '../../data/filtros';
import { Facetas, Filtros, Intervalo, TipoItem } from '../../data/modelos';
import { FiltroPreco } from '../filtro-preco/filtro-preco';
import { FiltroTipo } from '../filtro-tipo/filtro-tipo';
import { GrupoFacetas } from '../grupo-facetas/grupo-facetas';

/** Filtros de tipo, categoria, marca e preço: lateral no computador, painel no celular. */
@Component({
  selector: 'app-painel-filtros',
  imports: [FiltroPreco, FiltroTipo, GrupoFacetas],
  host: { class: 'block' },
  templateUrl: './painel-filtros.html',
})
export class PainelFiltros {
  readonly facetas = input<Facetas>();
  readonly filtros = input.required<Filtros>();
  readonly cor = input.required<CorLoja>();
  readonly comServicos = input(false);
  readonly mudou = output<Filtros>();

  protected readonly texto = TEXTO;
  protected readonly esqueleto = [5, 4].map((n) => Array.from({ length: n }, (_, i) => i));

  protected tipo(tipo: TipoItem) {
    this.mudou.emit({ ...this.filtros(), kinds: alternar(this.filtros().kinds, tipo) });
  }

  protected categoria(id: number) {
    this.mudou.emit({ ...this.filtros(), categories: alternar(this.filtros().categories, id) });
  }

  protected marca(id: number) {
    this.mudou.emit({ ...this.filtros(), brands: alternar(this.filtros().brands, id) });
  }

  protected preco(price: Intervalo | null) {
    this.mudou.emit({ ...this.filtros(), price });
  }
}
