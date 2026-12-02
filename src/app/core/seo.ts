import { inject, Injectable } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { ActivatedRouteSnapshot, RouterStateSnapshot, TitleStrategy } from '@angular/router';

const tituloPadrao = 'DG Computer · Manutenção, suporte de TI e PC Gamer em Manaus';
const descricaoPadrao =
  'Manutenção de computadores e notebooks, suporte de TI, consultoria, redes e PC Gamer no Coroado, em Manaus. Atendimento também a domicílio.';

interface DadosSeo {
  titulo?: string;
  descricao?: string;
  imagem?: string;
  indexar?: boolean;
}

/** Define título e descrição de cada página a partir das rotas. */
@Injectable({ providedIn: 'root' })
export class Seo extends TitleStrategy {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);

  override updateTitle(estado: RouterStateSnapshot) {
    let rota: ActivatedRouteSnapshot = estado.root;
    while (rota.firstChild) rota = rota.firstChild;

    this.aplicar({ titulo: this.buildTitle(estado), descricao: rota.data['descricao'] });
  }

  /** Também usado por páginas cujo conteúdo só se conhece depois de carregar. */
  aplicar({ titulo, descricao = descricaoPadrao, imagem, indexar = true }: DadosSeo) {
    const tituloCompleto = titulo ? `${titulo} · DG Computer` : tituloPadrao;

    this.title.setTitle(tituloCompleto);
    this.meta.updateTag({ name: 'description', content: descricao });
    this.meta.updateTag({ property: 'og:title', content: tituloCompleto });
    this.meta.updateTag({ property: 'og:description', content: descricao });

    if (imagem) this.meta.updateTag({ property: 'og:image', content: imagem });
    else this.meta.removeTag('property="og:image"');

    if (indexar) this.meta.removeTag('name="robots"');
    else this.meta.updateTag({ name: 'robots', content: 'noindex' });
  }
}
