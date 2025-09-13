import { CurrencyPipe } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';
import { MatIcon, MatIconModule } from '@angular/material/icon';
import { CartItemComponent } from './cart-item/cart-item.component';
import { ICartItem } from './models/cart-item';
import { CartService } from './services/cart.service';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [
    MatCardModule,
    MatButtonModule,
    MatDividerModule,
    MatIconModule,
    CurrencyPipe,
    CartItemComponent
  ],
  templateUrl: 'cart.component.html',
  styleUrls: ['cart.component.scss', 'cart.component.css'],
  styles: `
  .btnCheck {
    background-color: rgb(43, 156, 160);
  }
  `
})
export class CartComponent implements OnInit {
  CartService = inject(CartService);

  cartItems: ICartItem[] = [];

  get total() {
    return this.cartItems.reduce((acc, item) => {
      const price = item.count * item.price;

      return acc + price;
    }, 0)
  }

  ngOnInit() {
    this.CartService.cartItems$.subscribe(item => {
      this.cartItems = item;
    })
  }
}
