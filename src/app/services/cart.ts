import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Product } from '../models/product';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cart: Product[] = [];
  private cartCountSubject = new BehaviorSubject<number>(0);

  cartCount$ = this.cartCountSubject.asObservable();

  addToCart(product: Product): void {
    this.cart.push(product);
    this.cartCountSubject.next(this.cart.length);
    console.log(`${product.name} added to cart.`);
  }

  getCart(): Product[] {
    return [...this.cart];
  }

  clearCart(): void {
    this.cart = [];
    this.cartCountSubject.next(0);
  }
}
