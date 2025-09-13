import { Component, EventEmitter, Input, Output } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from "@angular/material/button";
import { MatIcon } from '@angular/material/icon';

@Component({
    selector: 'app-count',
    standalone: true,
    styleUrls: ['./count.component.scss'],
    imports: [MatIconModule, MatButtonModule, MatIcon],

    //   ------ Template ------
    template: `
      <button (click)="decrement()" class="btn1" mat-mini-fab> <mat-icon>remove_circle</mat-icon></button>
      <span class="count">{{count}}</span>
      <button (click)="increment()" class="btn2" mat-mini-fab><mat-icon>add_circle</mat-icon></button>
    `,
    styles: [`
      .count {
                font-size: 1.1rem;
                margin: 0.5rem;
            }
        `]
})

export class CountComponent {
    @Input() count = 0;

    @Output() countChange = new EventEmitter<number>();

    decrement(): void {
        this.count--;

        this.countChange.next(this.count);
    }

    increment(): void {
        this.count++;

        this.countChange.next(this.count);
    }
}