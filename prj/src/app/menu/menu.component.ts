import { Component, inject, OnInit } from '@angular/core';
import { NameComponent } from "./item/item.component";
import { Item } from './models/item';
import { MenuService } from './services/menu.service';
import { ICartItem } from '../cart/models/cart-item';
import { CartService } from '../cart/services/cart.service';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [NameComponent],
  template: `
  <div class="menu-container">
    @for (item of menuService.items; track item.id) {
      <app-item [item]="item" (onCountClick)="updateCart($event)" />
    }
  </div>
  `,
  styles: `
  .menu-container{
    display: flex;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 10px;
    padding: 40px;
  }
  `,
})
export class MenuComponent implements OnInit {
  menuService = inject(MenuService);
  cartSrtvice = inject(CartService);
  ngOnInit() {
  }
  updateCart(item: ICartItem): void {
    const cartItems$ = this.cartSrtvice.cartItems$;
    const newItems = structuredClone(cartItems$.value);

    const availableItemIndex = newItems.findIndex(cartItem => cartItem.id === item.id);
    if (availableItemIndex !== -1) {
      newItems[availableItemIndex] = item;
    } else {
      newItems.push(item);
    }

    this.cartSrtvice.cartItems$.next(newItems)
  }
}
