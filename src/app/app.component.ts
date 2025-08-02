import { Component } from '@angular/core';
import { HeaderComponent } from './components/header/header.component';
import { ProductListComponent } from './components/product-list/product-list.component';
import { CartSummaryComponent } from './components/cart-summary/cart-summary.component';
import { CartSidebarComponent } from './components/cart-sidebar/cart-sidebar.component';
import { ProductsService } from './services/products.service';

@Component({
  selector: 'app-root',
  imports: [
    HeaderComponent,
    ProductListComponent,
    CartSummaryComponent,
    CartSidebarComponent,
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  products: any[] = [];

  constructor(private _productsService: ProductsService) { }

  ngOnInit() {
    this.getProducts();
  }

  getProducts() {
    this._productsService.getProducts().subscribe({
      next: (data) => {
        console.log('Products fetched successfully:', data);
        this.products = data as any[];
      },
      error: (error) => {
        console.error('Error fetching products:', error);
      }
    });
  }

  onAddToCart(product: any) {
    console.log('Received Event: Product added to cart', product);
  }
}
