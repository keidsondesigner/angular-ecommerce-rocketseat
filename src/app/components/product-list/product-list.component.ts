import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Product } from '../../interfaces/product.interface';

@Component({
  selector: 'app-product-list',
  imports: [],
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.css',
})
export class ProductListComponent {
  @Input() products: Product[] = [];

  @Output() emitAddToCart = new EventEmitter<Product>();

  addToCart(product: Product) {
    this.emitAddToCart.emit(product);
    console.log('Sending Event: Product added to cart', product);
  }
}
