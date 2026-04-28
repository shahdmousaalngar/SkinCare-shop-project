import { Injectable } from '@angular/core';
import { Product } from '../models/product';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private products: Product[] = [
    {
      id: 1,
      name: 'Nordic Flatlay für deine Hautpflege',
      image: 'https://i.pinimg.com/736x/93/41/9a/93419ae669db66862d4ff9b99325a359.jpg',
      price: 900,
      description: 'Erlebe die Kraft der nordischen Schönheit! 🌼🧴 Diese stilvolle Flatlay-Anordnung zeigt deine Lieblingsprodukte auf einem hellen Holzuntergrund, umgeben von Trockenblumen und Handtüchern.',
      inStock: true,
      isNew: true,
      discount: 10      
    },
    {
      id: 2,
      name: ' Lightweight Korean Sunscreen',
      image: 'https://i.pinimg.com/736x/93/9f/04/939f04b8df861cd955d85db5442f6400.jpg',
      price: 220,
      description: 'Beauty of Joseon Daily Relief Sunscreen for face Sun moisturizing with Broad Spectrum SPF 40 Korean sunscreen skincare Korean skincare, spf, sunscreen, Korean sunscreen, kbeauty, summer must-have',
      inStock: true,
      isNew: false,
      discount: 10
    },
    {
      id: 3,
      name: 'ANUA RICE 70 GLOW MILKY TONER',
      image: 'https://i.pinimg.com/1200x/49/9f/1c/499f1c9c52c6158ce8062e0911a767cf.jpg',
      price: 180,
      description: 'Lightweight Brightening Toner for Radiant, Hydrated Skin ANUA Rice 70 Glow Milky Toner is a lightweight, milky-textured toner formulated with 71% rice bran water to help brighten uneven skin tone, smooth rough texture, and hydrate for a glowing, refreshed complexion. Ideal for all skin types, especially dry or dull skin, this toner delivers moisture and radiance without leaving a heavy finish. Enriched with niacinamide, hyaluronic acid, and rice protein, it helps balance sebum levels, improve skin clarity, and support long-term skin barrier health. Key Benefits: Brightens dull or uneven skin tone Hydrates and smoothens rough texture Lightweight milky texture with a refreshing finish Helps support skin barrier with ceramides and hyaluronic acid Suitable for all skin types, including dry and sensitive How to Use:After cleansing, apply toner to face using a cotton pad or fingertips. Gently pat for absorption. Use morning and night. Main Ingredients:Oryza Sativa (Rice) Bran Water (71%), Niacinamide, Glycerin, Panthenol, Hyaluronic Acid, Hydrolyzed Rice Protein, Rice Seed Protein, Ceramide NP, Cholesterol, Allantoin, Arbutin, Ascorbic Acid',
      inStock: false,
      isNew: false,
      discount: 10
    },
    {
      id: 4,
      name: 'Gentle Gel Cleanser',
      image: 'https://i.pinimg.com/1200x/a8/91/0c/a8910c17fa9d5d0b8d460da18d41701e.jpg',
      price: 200,
      description: 'Purify your skin with Caudalies Vinopure Gel Cleanser! This gentle formula, enriched with natural salicylic acid and grape seed extracts, effectively reduces sebum and refines skin texture for a clearer complexion. Experience gentle, effective cleansing. ✨',
      inStock: false,
      isNew: false,
      discount: 10
    },
    {
      id: 5,
      name: 'Coconut Milk Pure Mild Cleanser',
      image: 'https://i.pinimg.com/736x/78/ce/d9/78ced95ab55a4f904f54938636fc224f.jpg',
      price: 70,
      description: 'o begin with, the clinical test-approved non-skin irritating formula is made with hydrating yet effective natural coconut ingredients that help.',
      inStock: true,
      isNew: false,
      discount: 10
    },
    {
      id: 6,
      name: 'Cleansing Foam                 ',
      image : 'https://i.pinimg.com/1200x/01/9c/34/019c343d4199a2be544ebf2e802e11c4.jpg',
      price: 150,
      description: 'Beschreibung Kann von allen Hauttypen verwendet werden.Tägliche milde Reinigung für die Haut.Entfernt Unreinheiten und Make-up-Reste.Hinterlässt die Haut sauber, frisch und strahlend.Die Facial Cleansing Foam basiert auf einer milden Formel, welche Unreinheiten entfernt, ohne die natürliche Fettschicht der Haut zu zerstören.Mindert Trockenheit und Irritation.Es empfiehlt sich, die Facial Cleansing Foam morgens und abends zu verwendet, um für eine frischer',
      inStock: false,
      isNew: true,
      discount: 10
    },
    {
      id: 7,
      name: 'aloe Vera Body Cream',
      image: 'https://i.pinimg.com/736x/36/58/20/3658201b6bb6c1164a18afdf0f06f513.jpg',
      price: 250,
      description: 'Shot for UpCircle Beauty',
      inStock: true,
      isNew: true,
      discount: 10
    },
    {
      id: 8,
      name: 'Omm Blat Lip Balm SPF 15',
      image: 'https://i.pinimg.com/736x/24/23/f6/2423f6700f586896c8aaa8a14f2b7678.jpg',
      price: 110,
      description: 'This nourishing lip balm from Omm Blat blends sun protection with soothing care. Infused with natural botanicals and SPF 15, it shields your lips from UV damage while keeping them soft, hydrated, and supple all day long.',
      inStock: true,
      isNew: true,
      discount: 10
    },
    {
      id: 9,
      name: 'Dior Romain Prochain',
      image: 'https://i.pinimg.com/1200x/87/c4/c6/87c4c637031743b5e62742dd64224a4b.jpg',
      price: 45,
      description: 'Glow & Protect with Beauty of Joseon SPF –',
      inStock: false,
      isNew: true,
      discount: 30
    },
    {
      id: 10,
      name: 'Jasmine Bouquet - YANU TOMANG' ,
      image: 'https://i.pinimg.com/1200x/5b/b5/99/5bb599cc3cc4bab1316d2dd3946de4bc.jpg',
      price: 190,
      description: 'rated Skin ANUA Rice 70 Glow Milky Toner is a lightweight, milky-textured toner formulated with 71% rice bran water to help brighten uneven skin tone, smooth rough texture, and hydrate for a glowing, refreshed complexion. Ideal for all skin types, especially dry or dull skin, this toner delivers moisture and radiance without leaving a heavy finish. Enriched with niacinamide, hyaluronic acid, and rice protein, it helps balance sebum levels, improve skin clarity, and support long-term skin barrier health. Key Benefits: Brightens dull or uneven skin tone Hydrates and smoothens rough texture Lightweight milky texture with a refreshing finish Helps support skin barrier with ceramides and hyaluronic acid Suitable for all skin types, including dry and sensitive How to Use:After cleansing, apply toner to face using a cotton pad or fingertips. Gently pat for absorption. Use morning and night. Main Ingredients:Oryza Sativa (Rice) Bran Water (71%), Niacinamide, Glycerin, Panthenol, Hyaluronic Acid, Hydrolyzed Rice Protein, Rice Seed Protein, Ceramide NP, Cholesterol, Allantoin, Arbutin, Ascorbic Acid',
      inStock: true,
      isNew: true,
      discount: 10
    }
  ];

  getAllProducts() {
    return this.products;
  }

  getProductById(id: number) {
    return this.products.find(p => p.id === id);
  }
}
