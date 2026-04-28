export interface Product {
  id: number;
  name: string;
  image: string;
  price: number;
  description: string;
  inStock: boolean;    
  isNew?: boolean;        
  discount?: number;
}
