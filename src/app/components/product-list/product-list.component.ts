import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-product-list',
  imports: [],
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.css',
})
export class ProductListComponent {
  @Input() products: any[] = [];

  @Output() emitAddToCart = new EventEmitter<any>();

  addToCart(product: any) {
    this.emitAddToCart.emit(product);
    console.log('Sending Event: Product added to cart', product);
  }
}
