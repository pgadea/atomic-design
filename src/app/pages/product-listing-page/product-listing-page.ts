import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductListingTemplateComponent } from '../../templates/product-listing/product-listing';
import { FilterOption, SortOption, PriceRange, ProductListingConfig } from '../../templates/product-listing/product-listing';
import { ProductData } from '../../organisms/product-card/product-card';

@Component({
  selector: 'app-product-listing-page',
  standalone: true,
  imports: [CommonModule, ProductListingTemplateComponent],
  template: `
    <app-product-listing-template
      [products]="products"
      [loading]="loading"
      [config]="config"
      [categories]="categories"
      [priceRange]="priceRange"
      [sortOptions]="sortOptions"
      (categoryChange)="onCategoryChange($event)"
      (sortChange)="onSortChange($event)"
      (searchChange)="onSearchChange($event)"
      (filterChange)="onFilterChange($event)"
      (priceChange)="onPriceChange($event)"
      (pageChange)="onPageChange($event)"
      (productClick)="onProductClick($event)"
      (addToCart)="onAddToCart($event)"
      (addToWishlist)="onAddToWishlist($event)"
      (removeFromWishlist)="onRemoveFromWishlist($event)"
      (quickView)="onQuickView($event)">
    </app-product-listing-template>
  `,
  styles: [`
    :host {
      display: block;
      min-height: 100vh;
    }
  `]
})
export class ProductListingPageComponent {
  loading = false;
  
  // Configuration
  config: ProductListingConfig = {
    showSidebar: true,
    showFilters: true,
    showSearch: true,
    showSorting: true,
    showPagination: true,
    itemsPerPage: 12,
    gridColumns: 3
  };

  // Categories
  categories: FilterOption[] = [
    { id: 'all', label: 'All Products', value: 'all', count: 48 },
    { id: 'electronics', label: 'Electronics', value: 'electronics', count: 12 },
    { id: 'clothing', label: 'Clothing & Fashion', value: 'clothing', count: 18 },
    { id: 'home', label: 'Home & Garden', value: 'home', count: 8 },
    { id: 'sports', label: 'Sports & Outdoors', value: 'sports', count: 6 },
    { id: 'books', label: 'Books & Media', value: 'books', count: 4 }
  ];

  // Price range
  priceRange: PriceRange = {
    min: 0,
    max: 1000,
    current: 500
  };

  // Sort options
  sortOptions: SortOption[] = [
    { id: 'relevance', label: 'Best Match', value: 'relevance' },
    { id: 'price-low', label: 'Price: Low to High', value: 'price-low' },
    { id: 'price-high', label: 'Price: High to Low', value: 'price-high' },
    { id: 'newest', label: 'Newest First', value: 'newest' },
    { id: 'rating', label: 'Highest Rated', value: 'rating' },
    { id: 'popular', label: 'Most Popular', value: 'popular' }
  ];

  // Sample products data
  products: ProductData[] = [
    {
      id: '1',
      name: 'Wireless Bluetooth Headphones',
      description: 'Premium noise-cancelling wireless headphones with 30-hour battery life',
      price: 199.99,
      originalPrice: 249.99,
      currency: 'USD',
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop',
      rating: 4.8,
      reviewCount: 1247,
      category: 'electronics',
      tags: ['wireless', 'bluetooth', 'noise-cancelling'],
      inStock: true,
      stockCount: 15,
      discount: 20,
      isNew: true,
      isFeatured: false,
      isWishlisted: false,
      isInCart: false
    },
    {
      id: '2',
      name: 'Organic Cotton T-Shirt',
      description: 'Comfortable and sustainable organic cotton t-shirt in various colors',
      price: 29.99,
      originalPrice: 39.99,
      currency: 'USD',
      image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=300&fit=crop',
      rating: 4.6,
      reviewCount: 892,
      category: 'clothing',
      tags: ['organic', 'cotton', 'sustainable'],
      inStock: true,
      stockCount: 45,
      discount: 25,
      isNew: false,
      isFeatured: false,
      isWishlisted: true,
      isInCart: false
    },
    {
      id: '3',
      name: 'Smart Fitness Watch',
      description: 'Advanced fitness tracking with heart rate monitoring and GPS',
      price: 299.99,
      originalPrice: 349.99,
      currency: 'USD',
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=300&fit=crop',
      rating: 4.9,
      reviewCount: 2156,
      category: 'electronics',
      tags: ['fitness', 'smartwatch', 'health'],
      inStock: true,
      stockCount: 8,
      discount: 14,
      isNew: true,
      isFeatured: true,
      isWishlisted: false,
      isInCart: false
    },
    {
      id: '4',
      name: 'Ceramic Coffee Mug Set',
      description: 'Beautiful handcrafted ceramic coffee mugs, set of 4',
      price: 49.99,
      originalPrice: 59.99,
      currency: 'USD',
      image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=400&h=300&fit=crop',
      rating: 4.7,
      reviewCount: 567,
      category: 'home',
      tags: ['ceramic', 'coffee', 'kitchen'],
      inStock: true,
      stockCount: 23,
      discount: 17,
      isNew: false,
      isFeatured: false,
      isWishlisted: false,
      isInCart: false
    },
    {
      id: '5',
      name: 'Yoga Mat Premium',
      description: 'Non-slip yoga mat with alignment lines for perfect practice',
      price: 79.99,
      originalPrice: 99.99,
      currency: 'USD',
      image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&h=300&fit=crop',
      rating: 4.8,
      reviewCount: 1234,
      category: 'sports',
      tags: ['yoga', 'fitness', 'exercise'],
      inStock: true,
      stockCount: 12,
      discount: 20,
      isNew: false,
      isFeatured: false,
      isWishlisted: true,
      isInCart: false
    },
    {
      id: '6',
      name: 'Design Thinking Book',
      description: 'Comprehensive guide to design thinking methodology and practices',
      price: 24.99,
      originalPrice: 29.99,
      currency: 'USD',
      image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=300&fit=crop',
      rating: 4.5,
      reviewCount: 345,
      category: 'books',
      tags: ['design', 'business', 'methodology'],
      inStock: true,
      stockCount: 67,
      discount: 17,
      isNew: true,
      isFeatured: false,
      isWishlisted: false,
      isInCart: false
    },
    {
      id: '7',
      name: 'Wireless Charging Pad',
      description: 'Fast wireless charging pad compatible with all Qi-enabled devices',
      price: 39.99,
      originalPrice: 49.99,
      currency: 'USD',
      image: 'https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=400&h=300&fit=crop',
      rating: 4.4,
      reviewCount: 789,
      category: 'electronics',
      tags: ['wireless', 'charging', 'qi'],
      inStock: true,
      stockCount: 34,
      discount: 20,
      isNew: false,
      isFeatured: false,
      isWishlisted: false,
      isInCart: false
    },
    {
      id: '8',
      name: 'Denim Jacket Classic',
      description: 'Timeless denim jacket with modern fit and sustainable materials',
      price: 89.99,
      originalPrice: 119.99,
      currency: 'USD',
      image: 'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=400&h=300&fit=crop',
      rating: 4.6,
      reviewCount: 456,
      category: 'clothing',
      tags: ['denim', 'jacket', 'classic'],
      inStock: true,
      stockCount: 18,
      discount: 25,
      isNew: false,
      isFeatured: false,
      isWishlisted: false,
      isInCart: false
    },
    {
      id: '9',
      name: 'Indoor Plant Collection',
      description: 'Set of 3 low-maintenance indoor plants perfect for home decoration',
      price: 69.99,
      originalPrice: 89.99,
      currency: 'USD',
      image: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=400&h=300&fit=crop',
      rating: 4.7,
      reviewCount: 234,
      category: 'home',
      tags: ['plants', 'indoor', 'decoration'],
      inStock: true,
      stockCount: 9,
      discount: 22,
      isNew: true,
      isFeatured: false,
      isWishlisted: true,
      isInCart: false
    },
    {
      id: '10',
      name: 'Running Shoes Pro',
      description: 'Professional running shoes with advanced cushioning technology',
      price: 149.99,
      originalPrice: 179.99,
      currency: 'USD',
      image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=300&fit=crop',
      rating: 4.8,
      reviewCount: 1892,
      category: 'sports',
      tags: ['running', 'shoes', 'athletic'],
      inStock: true,
      stockCount: 28,
      discount: 17,
      isNew: false,
      isFeatured: false,
      isWishlisted: false,
      isInCart: false
    },
    {
      id: '11',
      name: 'UX Design Handbook',
      description: 'Complete guide to user experience design principles and practices',
      price: 34.99,
      originalPrice: 39.99,
      currency: 'USD',
      image: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=400&h=300&fit=crop',
      rating: 4.6,
      reviewCount: 567,
      category: 'books',
      tags: ['ux', 'design', 'user-experience'],
      inStock: true,
      stockCount: 42,
      discount: 13,
      isNew: true,
      isFeatured: false,
      isWishlisted: false,
      isInCart: false
    },
    {
      id: '12',
      name: 'Smart Home Hub',
      description: 'Central hub for controlling all your smart home devices',
      price: 199.99,
      originalPrice: 249.99,
      currency: 'USD',
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop',
      rating: 4.9,
      reviewCount: 1456,
      category: 'electronics',
      tags: ['smart-home', 'automation', 'hub'],
      inStock: true,
      stockCount: 5,
      discount: 20,
      isNew: true,
      isFeatured: true,
      isWishlisted: true,
      isInCart: false
    }
  ];

  // Event handlers
  onCategoryChange(category: string) {
    console.log('Category changed:', category);
    // Implement category filtering logic
  }

  onSortChange(sort: string) {
    console.log('Sort changed:', sort);
    // Implement sorting logic
  }

  onSearchChange(query: string) {
    console.log('Search query:', query);
    // Implement search logic
  }

  onFilterChange(filters: string[]) {
    console.log('Filters changed:', filters);
    // Implement filter logic
  }

  onPriceChange(price: number) {
    console.log('Price changed:', price);
    // Implement price filtering logic
  }

  onPageChange(page: number) {
    console.log('Page changed:', page);
    // Implement pagination logic
  }

  onProductClick(product: ProductData) {
    console.log('Product clicked:', product);
    // Navigate to product detail page
  }

  onAddToCart(product: ProductData) {
    console.log('Added to cart:', product);
    // Add to cart logic
  }

  onAddToWishlist(product: ProductData) {
    console.log('Added to wishlist:', product);
    // Add to wishlist logic
  }

  onRemoveFromWishlist(product: ProductData) {
    console.log('Removed from wishlist:', product);
    // Remove from wishlist logic
  }

  onQuickView(product: ProductData) {
    console.log('Quick view:', product);
    // Open quick view modal
  }
}
