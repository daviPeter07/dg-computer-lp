import { Component } from '@angular/core';

import { Icon } from '../../../../shared/ui/icon/icon';
import { OperisLogo } from '../operis-logo/operis-logo';

/** Landing page do Operis. */
const LANDING_OPERIS = 'https://www.dgcomputer.com.br/operis/';

/** Cartão de que a loja roda no Operis, com link para a landing page dele. */
@Component({
  selector: 'app-feito-com-operis',
  imports: [Icon, OperisLogo],
  host: { class: 'mx-auto block w-full max-w-7xl px-4 pb-16 sm:px-6 lg:px-8' },
  templateUrl: './feito-com-operis.html',
})
export class FeitoComOperis {
  protected readonly landing = LANDING_OPERIS;
}
