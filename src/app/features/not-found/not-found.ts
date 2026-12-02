import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { DgMark } from '../../shared/ui/dg-mark/dg-mark';

@Component({
  selector: 'app-not-found',
  imports: [DgMark, RouterLink],
  templateUrl: './not-found.html',
})
export class NotFound {}
