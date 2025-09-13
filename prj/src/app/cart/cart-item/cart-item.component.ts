import { Component, Input, OnInit } from '@angular/core';
import { MatButtonModule } from "@angular/material/button";
import { MatIcon } from '@angular/material/icon';
import { CountComponent } from "../../shared/components/count.component";
import { ICartItem } from '../models/cart-item';
import { CurrencyPipe } from '@angular/common';


@Component({
    selector: 'app-cart-item',
    standalone: true,
    templateUrl: 'cart-item.component.html',
    styleUrls: ['./cart-item.component.scss'],
    imports: [MatButtonModule, MatIcon, CountComponent, CurrencyPipe],
})

export class CartItemComponent implements OnInit {
@Input() item!: ICartItem;

    ngOnInit() { }

    removeItem(){
        
    }
}