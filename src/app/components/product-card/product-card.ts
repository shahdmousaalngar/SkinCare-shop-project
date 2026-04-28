import { Component, Input } from '@angular/core';
import { Product } from '../../models/product';
import { RouterLink } from '@angular/router';
import { CartService } from '../../services/cart';
import { NgClass } from "@angular/common";

@Component({
  selector: 'app-product-card',
  standalone: true,
  templateUrl: './product-card.html',
  styleUrls: ['./product-card.scss'],
  imports: [RouterLink, NgClass]
})
export class ProductCardComponent {
  @Input() product!: Product;

  constructor(private cartService: CartService) {}

  formatPrice(price: number): string {
  return new Intl.NumberFormat('en-US', { 
    style: 'currency',
    currency: 'USD', 
    minimumFractionDigits: 2,
    maximumFractionDigits: 2 
  }).format(price);
}


  addToCart(): void {
    this.cartService.addToCart(this.product);
  }
}

