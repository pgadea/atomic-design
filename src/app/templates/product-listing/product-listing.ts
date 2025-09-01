import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeaderNavbarComponent } from '../../organisms/header-navbar/header-navbar';
import { ProductCard, ProductData } from '../../organisms/product-card/product-card';
import { SearchBoxComponent } from '../../molecules/search-box/search-box';
import { ButtonComponent } from '../../atoms/button/button.component';
import { IconComponent } from '../../atoms/icon/icon.component';
import { CheckboxComponent } from '../../atoms/checkbox/checkbox.component';

export interface FilterOption {
  id: string;
  label: string;
  value: string;
  count?: number;
}

export interface SortOption {
  id: string;
  label: string;
  value: string;
}

export interface PriceRange {
  min: number;
  max: number;
  current: number;
}

export interface ProductListingConfig {
  showSidebar: boolean;
  showSearch: boolean;
  showFilters: boolean;
  showSorting: boolean;
  showPagination: boolean;
  gridColumns: 2 | 3 | 4;
  itemsPerPage: number;
}

@Component({
  selector: 'app-product-listing-template',
  standalone: true,
  imports: [
    CommonModule,
    HeaderNavbarComponent,
    ProductCard,
    SearchBoxComponent,
    ButtonComponent,
    IconComponent,
    CheckboxComponent
  ],
  templateUrl: './product-listing.component.html',
  styleUrls: ['./product-listing.component.scss']
})
export class ProductListingTemplateComponent {
  @Input() brand = 'Atomic Store';
  @Input() products: ProductData[] = [];
  @Input() loading = false;
  @Input() config: ProductListingConfig = {
    showSidebar: true,
    showSearch: true,
    showFilters: true,
    showSorting: true,
    showPagination: true,
    gridColumns: 3,
    itemsPerPage: 12
  };

  // Filter and sort data
  @Input() categories: FilterOption[] = [
    { id: 'all', label: 'All Products', value: 'all', count: 0 },
    { id: 'electronics', label: 'Electronics', value: 'Electronics', count: 0 },
    { id: 'clothing', label: 'Clothing', value: 'Clothing', count: 0 },
    { id: 'home', label: 'Home & Garden', value: 'Home & Garden', count: 0 },
    { id: 'wearables', label: 'Wearables', value: 'Wearables', count: 0 }
  ];

  @Input() priceRange: PriceRange = {
    min: 0,
    max: 1000,
    current: 500
  };

  @Input() sortOptions: SortOption[] = [
    { id: 'popular', label: 'Most Popular', value: 'popular' },
    { id: 'newest', label: 'Newest First', value: 'newest' },
    { id: 'price-low', label: 'Price: Low to High', value: 'price-asc' },
    { id: 'price-high', label: 'Price: High to Low', value: 'price-desc' },
    { id: 'rating', label: 'Highest Rated', value: 'rating' }
  ];

  // State management
  selectedCategory = 'all';
  selectedSort = 'popular';
  searchQuery = '';
  currentPage = 1;
  selectedFilters: string[] = [];
  priceFilter = this.priceRange.current;

  // Header data (for compatibility)
  headerMenu = [
    { label: 'Home', route: '/', icon: 'home' },
    { label: 'Products', route: '/products', icon: 'shopping_bag' },
    { label: 'About', route: '/about', icon: 'info' }
  ];

  headerUser = {
    name: 'John Doe',
    email: 'john.doe@example.com',
    role: 'Customer'
  };

  headerNotifications = [];

  // Output events
  @Output() categoryChange = new EventEmitter<string>();
  @Output() sortChange = new EventEmitter<string>();
  @Output() searchChange = new EventEmitter<string>();
  @Output() filterChange = new EventEmitter<string[]>();
  @Output() priceChange = new EventEmitter<number>();
  @Output() pageChange = new EventEmitter<number>();
  @Output() productClick = new EventEmitter<ProductData>();
  @Output() addToCart = new EventEmitter<ProductData>();
  @Output() addToWishlist = new EventEmitter<ProductData>();
  @Output() removeFromWishlist = new EventEmitter<ProductData>();
  @Output() quickView = new EventEmitter<ProductData>();

  // Computed properties
  get filteredProducts(): ProductData[] {
    let filtered = [...this.products];

    // Category filter
    if (this.selectedCategory !== 'all') {
      filtered = filtered.filter(product => product.category === this.selectedCategory);
    }

    // Search filter
    if (this.searchQuery) {
      const query = this.searchQuery.toLowerCase();
      filtered = filtered.filter(product => 
        product.name.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query) ||
        product.tags.some(tag => tag.toLowerCase().includes(query))
      );
    }

    // Price filter
    filtered = filtered.filter(product => product.price <= this.priceFilter);

    // Additional filters
    if (this.selectedFilters.includes('in-stock')) {
      filtered = filtered.filter(product => product.inStock);
    }
    if (this.selectedFilters.includes('on-sale')) {
      filtered = filtered.filter(product => product.originalPrice && product.originalPrice > product.price);
    }
    if (this.selectedFilters.includes('new')) {
      filtered = filtered.filter(product => product.isNew);
    }
    if (this.selectedFilters.includes('featured')) {
      filtered = filtered.filter(product => product.isFeatured);
    }

    // Sort
    filtered = this.sortProducts(filtered);

    return filtered;
  }

  get paginatedProducts(): ProductData[] {
    const startIndex = (this.currentPage - 1) * this.config.itemsPerPage;
    const endIndex = startIndex + this.config.itemsPerPage;
    return this.filteredProducts.slice(startIndex, endIndex);
  }

  get totalPages(): number {
    return Math.ceil(this.filteredProducts.length / this.config.itemsPerPage);
  }

  get totalProducts(): number {
    return this.filteredProducts.length;
  }

  get gridClasses(): string {
    const columnMap = {
      2: 'grid-cols-1 sm:grid-cols-2',
      3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
      4: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
    };
    return columnMap[this.config.gridColumns];
  }

  get pageNumbers(): number[] {
    const pages: number[] = [];
    const maxVisible = 5;
    const start = Math.max(1, this.currentPage - Math.floor(maxVisible / 2));
    const end = Math.min(this.totalPages, start + maxVisible - 1);

    for (let i = start; i <= end; i++) {
      pages.push(i);
    }
    return pages;
  }

  // Event handlers
  onCategoryChange(category: string) {
    this.selectedCategory = category;
    this.currentPage = 1;
    this.categoryChange.emit(category);
  }

  onSortChange(sort: string) {
    this.selectedSort = sort;
    this.sortChange.emit(sort);
  }

  onSearchChange(query: string) {
    this.searchQuery = query;
    this.currentPage = 1;
    this.searchChange.emit(query);
  }

  onFilterToggle(filter: string) {
    const index = this.selectedFilters.indexOf(filter);
    if (index > -1) {
      this.selectedFilters.splice(index, 1);
    } else {
      this.selectedFilters.push(filter);
    }
    this.currentPage = 1;
    this.filterChange.emit(this.selectedFilters);
  }

  onPriceChange(price: number) {
    this.priceFilter = price;
    this.currentPage = 1;
    this.priceChange.emit(price);
  }

  onPageChange(page: number) {
    this.currentPage = page;
    this.pageChange.emit(page);
  }

  // Product event handlers
  onProductClick(product: ProductData) {
    this.productClick.emit(product);
  }

  onAddToCart(product: ProductData) {
    this.addToCart.emit(product);
  }

  onAddToWishlist(product: ProductData) {
    this.addToWishlist.emit(product);
  }

  onRemoveFromWishlist(product: ProductData) {
    this.removeFromWishlist.emit(product);
  }

  onQuickView(product: ProductData) {
    this.quickView.emit(product);
  }

  // Header event handlers
  onHeaderNavigate(route: string) {
    console.log('Header navigation:', route);
  }

  onHeaderNotificationClick(notification: any) {
    console.log('Header notification clicked:', notification);
  }

  onHeaderUserAction(event: any) {
    console.log('Header user action:', event);
  }

  onHeaderMenuClick(item: any) {
    console.log('Header menu clicked:', item);
  }

  getCurrentYear(): number {
    return new Date().getFullYear();
  }

  // Helper methods
  private sortProducts(products: ProductData[]): ProductData[] {
    switch (this.selectedSort) {
      case 'newest':
        return products.sort((a, b) => {
          const aNew = a.isNew ? 1 : 0;
          const bNew = b.isNew ? 1 : 0;
          return bNew - aNew;
        });
      case 'price-asc':
        return products.sort((a, b) => a.price - b.price);
      case 'price-desc':
        return products.sort((a, b) => b.price - a.price);
      case 'rating':
        return products.sort((a, b) => b.rating - a.rating);
      case 'popular':
      default:
        return products.sort((a, b) => b.reviewCount - a.reviewCount);
    }
  }

  updateCategoryCounts() {
    this.categories.forEach(category => {
      if (category.value === 'all') {
        category.count = this.products.length;
      } else {
        category.count = this.products.filter(p => p.category === category.value).length;
      }
    });
  }

  clearAllFilters() {
    this.selectedCategory = 'all';
    this.selectedFilters = [];
    this.priceFilter = this.priceRange.max;
    this.searchQuery = '';
    this.currentPage = 1;
  }

  get activeFiltersCount(): number {
    let count = 0;
    if (this.selectedCategory !== 'all') count++;
    if (this.selectedFilters.length > 0) count++;
    if (this.priceFilter < this.priceRange.max) count++;
    if (this.searchQuery) count++;
    return count;
  }
}
