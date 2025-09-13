import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIcon } from '@angular/material/icon';
import { Item } from '../models/item';
import { CurrencyPipe } from '@angular/common';
import { ICartItem } from '../../cart/models/cart-item';
import { CountComponent } from "../../shared/components/count.component";


@Component({
    selector: 'app-item',
    standalone: true,
    templateUrl: 'item.component.html',
    styleUrls: ['item.component.scss'],
    imports: [MatCardModule, MatButtonModule, MatIcon, CurrencyPipe, CountComponent],
    styles: [``],
})

export class NameComponent implements OnInit {

    public showCount = false;
    private _item!: ICartItem;
    @Input() set item(value: Item) {
        this._item = { ...value, count: 0 }
    };

    get item(): ICartItem {
        return this._item;
    }

    @Output() onCountClick = new EventEmitter<ICartItem>();

    ngOnInit() { }

    onAddToCart(): void {
        this.showCount = true;
        this.item.count += 1;

        this.onCountClick.emit(this.item);
    }

    onCountChange(): void {
        this.onCountClick.emit(this.item);
    }
}