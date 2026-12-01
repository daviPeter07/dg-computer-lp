import { inject, Injectable } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { ActivatedRouteSnapshot, RouterStateSnapshot, TitleStrategy } from '@angular/router';

const tituloPadrao = 'DG Computer · Manutenção, suporte de TI e PC Gamer em Manaus';
const descricaoPadrao =
  'Manutenção de computadores e notebooks, suporte de TI, consultoria, redes e PC Gamer no Coroado, em Manaus. Atendimento também a domicílio.';

/** Define título e descrição de cada página a partir das rotas. */
@Injectable({ providedIn: 'root' })
export class SeoStrategy extends TitleStrategy {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);

  override updateTitle(estado: RouterStateSnapshot) {
    let rota: ActivatedRouteSnapshot = estado.root;
    while (rota.firstChild) rota = rota.firstChild;

    const titulo = this.buildTitle(estado);
    const tituloCompleto = titulo ? `${titulo} · DG Computer` : tituloPadrao;
    const descricao: string = rota.data['descricao'] ?? descricaoPadrao;

    this.title.setTitle(tituloCompleto);
    this.meta.updateTag({ name: 'description', content: descricao });
    this.meta.updateTag({ property: 'og:title', content: tituloCompleto });
    this.meta.updateTag({ property: 'og:description', content: descricao });
  }
}
