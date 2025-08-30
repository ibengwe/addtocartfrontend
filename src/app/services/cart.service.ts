import { Injectable } from '@angular/core';
import { Product } from './product.service';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
export interface CartItem {
  id?: number;
  customer: any;
  product: Product;
  quantity: number;
}
@Injectable({
  providedIn: 'root'
})
export class CartService {

private apiUrl = 'http://localhost:8080/api/cart';

  constructor(private http: HttpClient) { }

  addToCart(customerId: number, productId: number, quantity: number): Observable<CartItem> {
    return this.http.post<CartItem>(`${this.apiUrl}/add`, {
      customerId, productId, quantity
    });
  }

  getCart(customerId: number): Observable<CartItem[]> {
    return this.http.get<CartItem[]>(`${this.apiUrl}/${customerId}`);
  }

  removeItem(itemId: number) {
    return this.http.delete(`${this.apiUrl}/item/${itemId}`);
  }

  updateQuantity(itemId: number, quantity: number) {
    return this.http.put(`${this.apiUrl}/item/${itemId}`, null, { params: { qty: quantity } });
  }
}
