import { Component, OnInit } from '@angular/core';
import { ProductService } from '../../services/product';
import { Product } from '../../models/product';
import { ProductCardComponent } from "../../components/product-card/product-card";
import { ProductDetailsComponent } from "../product-details/product-details";

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  standalone: true,
  imports: [ProductCardComponent],
  styleUrls: ['./home.scss'] 
})
export class HomeComponent implements OnInit {
  products: Product[] = [];

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.products = this.productService.getAllProducts();
    // console.log(this.products);

  }
}
