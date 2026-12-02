import { Component } from '@angular/core';

/** Logo do Operis (símbolo + nome), igual ao do sistema. O nome usa a cor do texto. */
@Component({
  selector: 'app-operis-logo',
  host: { class: 'inline-block' },
  templateUrl: './operis-logo.html',
})
export class OperisLogo {}
