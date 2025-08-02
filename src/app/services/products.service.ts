import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Product } from "../interfaces/product.interface";

@Injectable({ providedIn: 'root' })
export class ProductsService {
  private products: any[] = [];

  constructor(private _httpClient: HttpClient) { }

  getProducts() {
    return this._httpClient.get<Product[]>('https://fakestoreapi.com/products');
  }

}
