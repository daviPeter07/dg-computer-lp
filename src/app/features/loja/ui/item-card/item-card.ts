import { CurrencyPipe } from '@angular/common';
import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { Item } from '../../data/item';
import { ItemFoto } from '../item-foto/item-foto';

@Component({
  selector: 'app-item-card',
  imports: [CurrencyPipe, ItemFoto, RouterLink],
  host: { class: 'block' },
  templateUrl: './item-card.html',
})
export class ItemCard {
  readonly item = input.required<Item>();
}
