import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common'; 
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService } from '../../services/product';
import { CartService } from '../../services/cart';
import { Product } from '../../models/product';

@Component({
  selector: 'app-product-details',
  standalone: true,
  imports: [CommonModule], 
  templateUrl: './product-details.html',
  styleUrls: ['./product-details.scss']
})
export class ProductDetailsComponent implements OnInit {
  product: Product | undefined;

  constructor(
    private route: ActivatedRoute,
    private productService: ProductService,
    private cartService: CartService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.getProductDetails();
  }

  getProductDetails(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      const id = +idParam;
      const foundProduct = this.productService.getProductById(id);
      if (foundProduct) {
        this.product = foundProduct;
      } else {
        this.router.navigate(['/']);
      }
    }
  }

  addToCart(): void {
    if (this.product) {
      this.cartService.addToCart(this.product);
      alert(`${this.product.name} added to cart!`);
      console.log('Added to cart:', this.product);
    }
  }

  formatPrice(price: number): string {
    return new Intl.NumberFormat('en-US', { 
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2 
    }).format(price);
  }
}

// import { Component, OnInit } from '@angular/core';
// import { CommonModule } from '@angular/common'; 
// import { ActivatedRoute, Router } from '@angular/router';
// import { ProductService } from '../../services/product';
// import { Product } from '../../models/product';
// import { CartService } from '../../services/cart';


// @Component({
//   selector: 'app-product-details',
//   standalone: true,
//   imports: [CommonModule], 
//   templateUrl: './product-details.html',
//   styleUrls: ['./product-details.scss']
// })
// export class ProductDetailsComponent implements OnInit {
//   product: Product | undefined;
//   constructor(
//     private route: ActivatedRoute,
//     private productService: ProductService,
//     private cartService: CartService,
//     private router: Router
//   ) { }

//   ngOnInit(): void {
//     this.getProductDetails();
//   }

//   getProductDetails(): void {
//    const idParam = this.route.snapshot.paramMap.get('id');
    
//     if (idParam) {
//      const id = +idParam;
//      const foundProduct = this.productService.getProductById(id);
      
//       if (foundProduct) {
//         this.product = foundProduct;
//       } else {
//         console.error(`Product with id ${id} not found.`);
//         this.router.navigate(['/']); 
//       }
//     }
//   }

//    addToCart(): void {
//     if (this.product) {
//         console.log(`Product added to cart from details page: ${this.product.name}!`);
//     }
//   }

//   formatPrice(price: number): string {
//     return new Intl.NumberFormat('en-US', { 
//         style: 'currency',
//         currency: 'USD',
//         minimumFractionDigits: 2,
//         maximumFractionDigits: 2 
//     }).format(price);
//   }
// }
