import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  rating: number;
  reviewCount: number;
  inStock: boolean;
  isNew: boolean;
  isFeatured: boolean;
}

@Component({
  selector: 'app-product-catalog-page',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './product-catalog-page.html',
  styleUrls: ['./product-catalog-page.css']
})
export class ProductCatalogPageComponent implements OnInit {
  searchQuery = '';
  selectedCategory = 'All';
  
  categories = ['All', 'Electronics', 'Clothing', 'Home', 'Sports', 'Books'];
  
  products: Product[] = [
    {
      id: '1',
      name: 'Wireless Bluetooth Headphones',
      description: 'Premium noise-cancelling wireless headphones with 30-hour battery life and crystal clear sound quality.',
      price: 199.99,
      originalPrice: 249.99,
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop',
      category: 'Electronics',
      rating: 4.8,
      reviewCount: 1247,
      inStock: true,
      isNew: true,
      isFeatured: true
    },
    {
      id: '2',
      name: 'Organic Cotton T-Shirt',
      description: 'Comfortable and sustainable organic cotton t-shirt in various colors, perfect for everyday wear.',
      price: 29.99,
      originalPrice: 39.99,
      image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=300&fit=crop',
      category: 'Clothing',
      rating: 4.6,
      reviewCount: 892,
      inStock: true,
      isNew: false,
      isFeatured: false
    },
    {
      id: '3',
      name: 'Smart Fitness Watch',
      description: 'Advanced fitness tracking with heart rate monitoring, GPS, and 7-day battery life.',
      price: 299.99,
      originalPrice: 349.99,
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=300&fit=crop',
      category: 'Electronics',
      rating: 4.9,
      reviewCount: 2156,
      inStock: true,
      isNew: true,
      isFeatured: true
    },
    {
      id: '4',
      name: 'Ceramic Coffee Mug Set',
      description: 'Beautiful handcrafted ceramic coffee mugs, perfect for your morning brew or evening tea.',
      price: 24.99,
      image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=400&h=300&fit=crop',
      category: 'Home',
      rating: 4.7,
      reviewCount: 456,
      inStock: true,
      isNew: false,
      isFeatured: false
    },
    {
      id: '5',
      name: 'Yoga Mat Premium',
      description: 'Non-slip yoga mat with alignment lines, perfect for yoga, pilates, and home workouts.',
      price: 49.99,
      image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&h=300&fit=crop',
      category: 'Sports',
      rating: 4.5,
      reviewCount: 789,
      inStock: false,
      isNew: false,
      isFeatured: false
    },
    {
      id: '6',
      name: 'Bestseller Novel Collection',
      description: 'Collection of award-winning novels from contemporary authors, perfect for book lovers.',
      price: 34.99,
      originalPrice: 44.99,
      image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=300&fit=crop',
      category: 'Books',
      rating: 4.4,
      reviewCount: 1234,
      inStock: true,
      isNew: false,
      isFeatured: true
    }
  ];

  filteredProducts: Product[] = [];

  ngOnInit() {
    this.filteredProducts = [...this.products];
  }

  filterProducts() {
    this.filteredProducts = this.products.filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
                           product.description.toLowerCase().includes(this.searchQuery.toLowerCase());
      const matchesCategory = this.selectedCategory === 'All' || product.category === this.selectedCategory;
      
      return matchesSearch && matchesCategory;
    });
  }

  selectCategory(category: string) {
    this.selectedCategory = category;
    this.filterProducts();
  }

  getStars(rating: number): number[] {
    return Array.from({ length: Math.floor(rating) }, (_, i) => i);
  }

  addToCart(product: Product) {
    console.log('Added to cart:', product.name);
    // Implement cart functionality
  }

  addToWishlist(product: Product) {
    console.log('Added to wishlist:', product.name);
    // Implement wishlist functionality
  }
}
