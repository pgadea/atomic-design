import { Component } from '@angular/core';
import { CommonModule, JsonPipe } from '@angular/common';
import { ButtonComponent, ButtonVariant, ButtonSize } from './atoms/button/button.component';
import { LabelComponent, LabelVariant, LabelSize, LabelWeight } from './atoms/label/label.component';
import { InputComponent, InputVariant, InputSize, InputState } from './atoms/input/input.component';
import { IconComponent, IconVariant, IconSize, IconStyle } from './atoms/icon/icon.component';
import { CardComponent, CardVariant, CardSize } from './atoms/card/card.component';
import { BadgeComponent, BadgeVariant, BadgeSize, BadgeStyle } from './atoms/badge/badge.component';
import { RadioComponent, RadioVariant, RadioSize } from './atoms/radio/radio.component';
import { CheckboxComponent, CheckboxVariant, CheckboxSize } from './atoms/checkbox/checkbox.component';

import { SearchBoxComponent, SearchBoxVariant, SearchBoxSize } from './molecules/search-box/search-box';
import { CardTitleComponent, CardTitleVariant, CardTitleSize } from './molecules/card-title/card-title';
import { FormFieldComponent, FormFieldVariant, FormFieldSize } from './molecules/form-field/form-field';
import { ModalComponent, ModalSize, ModalVariant } from './molecules/modal/modal';
import { ToastComponent, ToastVariant, ToastPosition } from './molecules/toast/toast';
import { UserProfileComponent, UserProfileData } from './organisms/user-profile/user-profile.component';
import { HeaderNavbarComponent, MenuItem, UserProfile, Notification } from './organisms/header-navbar/header-navbar';
import { ProductCard, ProductData, ProductCardVariant } from './organisms/product-card/product-card';
import { ProductListingTemplateComponent, FilterOption, SortOption, PriceRange, ProductListingConfig } from './templates/product-listing/product-listing';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    JsonPipe,
    ButtonComponent,
    LabelComponent,
    InputComponent,
    IconComponent,
    CardComponent,
    BadgeComponent,
    RadioComponent,
    CheckboxComponent,
    SearchBoxComponent,
    CardTitleComponent,
    FormFieldComponent,
    ModalComponent,
    ToastComponent,
    UserProfileComponent,
    HeaderNavbarComponent,
    ProductCard,
    ProductListingTemplateComponent
  ],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  // Button demo data
  isLoading = false;
  isSaving = false;
  isDeleting = false;
  isProcessing = false;
  demoLoading = false;
  clickCount = 0;
  lastClicked = '';

  // Input demo data
  formData = {
    name: '',
    email: '',
    password: '',
    message: '',
    search: ''
  };

  // Search demo data
  searchResults: string[] = [];
  searchQuery = '';
  isSearching = false;

  // Tab state
  activeTab = 'templates';

  // Card Title demo data
  cardTitleActions = [
    { label: 'Edit', icon: 'edit', variant: 'ghost' as const, size: 'sm' as const },
    { label: 'Delete', icon: 'trash', variant: 'danger' as const, size: 'sm' as const }
  ];

  cardTitleActions2 = [
    { label: 'View', icon: 'eye', variant: 'primary' as const, size: 'sm' as const },
    { label: 'Share', icon: 'share', variant: 'secondary' as const, size: 'sm' as const }
  ];

  // Modal demo data
  isModalOpen = false;
  modalActions = [
    { label: 'Cancel', variant: 'outline' as const, size: 'md' as const },
    { label: 'Confirm', variant: 'primary' as const, size: 'md' as const }
  ];

  // Toast demo data
  isToastVisible = false;
  toastData = {
    title: 'Success!',
    message: 'Your action was completed successfully.',
    variant: 'success' as ToastVariant
  };

  // User Profile demo data
  userProfileData: UserProfileData = {
    name: 'John Doe',
    email: 'john.doe@example.com',
    role: 'Senior Developer',
    department: 'Engineering',
    bio: 'Passionate developer with 5+ years of experience in Angular, React, and Node.js. Love building scalable applications and mentoring junior developers.'
  };
  isUserProfileLoading = false;

  // Card demo data
  selectedCard = '';

  // Badge demo data
  selectedBadge = '';
  removableBadges = ['Angular', 'React', 'Vue', 'TypeScript'];

  // Radio demo data
  selectedRadio = 'option1';

  // Checkbox demo data
  checkboxValues = {
    terms: false,
    newsletter: false,
    notifications: false,
    marketing: false,
    small: false,
    medium: false,
    large: false,
    selectAll: false
  };

  // Header Navbar demo data
  headerMenu: MenuItem[] = [
    { label: 'Home', route: '/', icon: 'home' },
    { label: 'Products', route: '/products', icon: 'shopping_bag' },
    { label: 'About', route: '/about', icon: 'info' },
    { 
      label: 'Resources', 
      icon: 'library_books',
      children: [
        { label: 'Documentation', route: '/docs', icon: 'description' },
        { label: 'Tutorials', route: '/tutorials', icon: 'school' },
        { label: 'API Reference', route: '/api', icon: 'code' }
      ]
    },
    { label: 'Support', route: '/support', icon: 'support', badge: 'New' }
  ];

  headerUser: UserProfile = {
    name: 'John Doe',
    email: 'john.doe@example.com',
    role: 'Senior Developer'
  };

  headerNotifications: Notification[] = [
    {
      id: '1',
      title: 'Welcome to Atomic Lab!',
      message: 'Your account has been successfully created.',
      type: 'success',
      timestamp: new Date(Date.now() - 1000 * 60 * 5), // 5 minutes ago
      read: false
    },
    {
      id: '2',
      title: 'New Component Available',
      message: 'The enhanced header navbar component is now ready to use.',
      type: 'info',
      timestamp: new Date(Date.now() - 1000 * 60 * 30), // 30 minutes ago
      read: false
    },
    {
      id: '3',
      title: 'System Maintenance',
      message: 'Scheduled maintenance will occur tonight at 2 AM.',
      type: 'warning',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
      read: true
    },
    {
      id: '4',
      title: 'Profile Updated',
      message: 'Your profile information has been successfully updated.',
      type: 'success',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24), // 1 day ago
      read: true
    }
  ];



  // Button click handlers
  onButtonClick(type: string) {
    this.clickCount++;
    this.lastClicked = type;
    console.log(`${type} button clicked! Count: ${this.clickCount}`);
  }

  onLoadingClick(type: string) {
    const propertyName = `is${type.charAt(0).toUpperCase() + type.slice(1)}` as keyof this;
    (this as any)[propertyName] = true;
    setTimeout(() => {
      (this as any)[propertyName] = false;
    }, 2000);
  }

  onSavingClick() {
    this.isSaving = true;
    setTimeout(() => {
      this.isSaving = false;
    }, 2000);
  }

  onDeleteClick() {
    this.isDeleting = true;
    setTimeout(() => {
      this.isDeleting = false;
    }, 2000);
  }

  onProcessingClick() {
    this.isProcessing = true;
    setTimeout(() => {
      this.isProcessing = false;
    }, 3000);
  }

  toggleDemoLoading() {
    this.demoLoading = !this.demoLoading;
  }

  resetDemo() {
    this.clickCount = 0;
    this.lastClicked = '';
    this.demoLoading = false;
  }

  // Input change handler
  onInputChange(field: string, value: string) {
    this.formData[field as keyof typeof this.formData] = value;
  }

  // Search handlers
  onSearch(query: string) {
    console.log('Search query:', query);
    this.searchQuery = query;
    this.isSearching = true;
    
    // Simulate search
    setTimeout(() => {
      this.searchResults = query ? [`Result 1 for "${query}"`, `Result 2 for "${query}"`, `Result 3 for "${query}"`] : [];
      this.isSearching = false;
    }, 1000);
  }

  onSearchClear() {
    this.searchQuery = '';
    this.searchResults = [];
  }

  onSearchInputChange(value: string) {
    this.searchQuery = value;
  }

  // Tab handler
  setActiveTab(tab: string) {
    this.activeTab = tab;
  }

  // Card Title handlers
  onCardTitleClick() {
    console.log('Card title clicked!');
  }

  onCardTitleActionClick(event: {action: any, index: number}) {
    console.log('Card title action clicked:', event.action.label, 'at index:', event.index);
  }

  // Modal handlers
  openModal() {
    this.isModalOpen = true;
  }

  closeModal() {
    this.isModalOpen = false;
  }

  onModalActionClick(event: {action: any, index: number}) {
    console.log('Modal action clicked:', event.action.label, 'at index:', event.index);
    if (event.action.label === 'Confirm') {
      this.closeModal();
      this.showToast();
    } else if (event.action.label === 'Cancel') {
      this.closeModal();
    }
  }

  // Toast handlers
  showToast() {
    this.isToastVisible = true;
    setTimeout(() => {
      this.isToastVisible = false;
    }, 5000);
  }

  onToastClose() {
    this.isToastVisible = false;
  }

  showErrorToast() {
    this.toastData = {
      title: 'Error!',
      message: 'Something went wrong. Please try again.',
      variant: 'error'
    };
    this.showToast();
  }

  showWarningToast() {
    this.toastData = {
      title: 'Warning!',
      message: 'Please review your input before proceeding.',
      variant: 'warning'
    };
    this.showToast();
  }

  // User Profile handlers
  onUserProfileEdit() {
    console.log('User profile edit mode activated');
  }

  onUserProfileSave(updatedData: UserProfileData) {
    console.log('User profile save:', updatedData);
    this.userProfileData = { ...updatedData };
    this.toastData = {
      title: 'Profile Updated!',
      message: 'Your profile has been successfully updated.',
      variant: 'success'
    };
    this.showToast();
  }

  onUserProfileCancel() {
    console.log('User profile edit cancelled');
  }

  simulateUserProfileLoading() {
    this.isUserProfileLoading = true;
    setTimeout(() => {
      this.isUserProfileLoading = false;
    }, 2000);
  }

  // Card handlers
  onCardClick(cardId: string) {
    this.selectedCard = cardId;
    console.log('Card clicked:', cardId);
  }

  // Badge handlers
  onBadgeClick(badgeLabel: string) {
    this.selectedBadge = badgeLabel;
    console.log('Badge clicked:', badgeLabel);
  }

  onBadgeRemove(badgeLabel: string) {
    this.removableBadges = this.removableBadges.filter(badge => badge !== badgeLabel);
    console.log('Badge removed:', badgeLabel);
  }

  // Radio handlers
  onRadioChange(value: string) {
    this.selectedRadio = value;
    console.log('Radio changed to:', value);
  }

  // Checkbox handlers
  onCheckboxChange(field: keyof typeof this.checkboxValues, value: boolean) {
    this.checkboxValues[field] = value;
    console.log('Checkbox changed:', field, value);
  }

  // Header Navbar handlers
  onHeaderNavigate(route: string) {
    console.log('Header navigation:', route);
    // In a real app, you would use Angular Router here
    this.toastData = {
      title: 'Navigation',
      message: `Navigating to: ${route}`,
      variant: 'info'
    };
    this.showToast();
  }

  onHeaderSearch(query: string) {
    console.log('Header search:', query);
    this.toastData = {
      title: 'Search',
      message: `Searching for: ${query}`,
      variant: 'info'
    };
    this.showToast();
  }

  onHeaderNotificationClick(notification: Notification) {
    console.log('Header notification clicked:', notification);
    notification.read = true;
    this.toastData = {
      title: notification.title,
      message: notification.message,
      variant: notification.type
    };
    this.showToast();
  }

  onHeaderUserAction(event: {action: string, data?: any}) {
    console.log('Header user action:', event);
    this.toastData = {
      title: 'User Action',
      message: `Action: ${event.action}`,
      variant: 'info'
    };
    this.showToast();
  }

  onHeaderMenuClick(item: MenuItem) {
    console.log('Header menu clicked:', item);
    this.toastData = {
      title: 'Menu Click',
      message: `Menu item: ${item.label}`,
      variant: 'info'
    };
    this.showToast();
  }

  // Product Card demo data
  productCards: ProductData[] = [
    {
      id: '1',
      name: 'Wireless Bluetooth Headphones',
      description: 'Premium noise-canceling wireless headphones with 30-hour battery life and crystal-clear sound quality.',
      price: 199.99,
      originalPrice: 249.99,
      currency: 'USD',
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop',
      rating: 4.5,
      reviewCount: 128,
      category: 'Electronics',
      tags: ['Wireless', 'Noise-Canceling', 'Bluetooth'],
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
      name: 'Smart Fitness Watch',
      description: 'Advanced fitness tracking with heart rate monitoring, GPS, and 7-day battery life.',
      price: 299.99,
      currency: 'USD',
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=300&fit=crop',
      rating: 4.8,
      reviewCount: 89,
      category: 'Wearables',
      tags: ['Fitness', 'GPS', 'Heart Rate'],
      inStock: true,
      stockCount: 3,
      isNew: false,
      isFeatured: true,
      isWishlisted: true,
      isInCart: false
    },
    {
      id: '3',
      name: 'Organic Cotton T-Shirt',
      description: 'Comfortable and sustainable organic cotton t-shirt available in multiple colors.',
      price: 29.99,
      originalPrice: 39.99,
      currency: 'USD',
      image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=300&fit=crop',
      rating: 4.2,
      reviewCount: 256,
      category: 'Clothing',
      tags: ['Organic', 'Sustainable', 'Cotton'],
      inStock: false,
      stockCount: 0,
      discount: 25,
      isNew: false,
      isFeatured: false,
      isWishlisted: false,
      isInCart: false
    },
    {
      id: '4',
      name: 'Stainless Steel Water Bottle',
      description: 'Insulated water bottle that keeps drinks cold for 24 hours or hot for 12 hours.',
      price: 24.99,
      currency: 'USD',
      image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&h=300&fit=crop',
      rating: 4.7,
      reviewCount: 342,
      category: 'Home & Garden',
      tags: ['Insulated', 'Stainless Steel', 'Eco-friendly'],
      inStock: true,
      stockCount: 45,
      isNew: false,
      isFeatured: false,
      isWishlisted: false,
      isInCart: true
    }
  ];

  selectedProductCardVariant: ProductCardVariant = { size: 'md', layout: 'vertical', style: 'default' };

  // Product Card handlers
  onProductCardClick(product: ProductData) {
    console.log('Product card clicked:', product.name);
    this.toastData = {
      title: 'Product Clicked',
      message: `You clicked on: ${product.name}`,
      variant: 'info'
    };
    this.showToast();
  }

  onProductAddToCart(product: ProductData) {
    console.log('Product added to cart:', product.name);
    product.isInCart = true;
    this.toastData = {
      title: 'Added to Cart',
      message: `${product.name} has been added to your cart`,
      variant: 'success'
    };
    this.showToast();
  }

  onProductAddToWishlist(product: ProductData) {
    console.log('Product added to wishlist:', product.name);
    product.isWishlisted = true;
    this.toastData = {
      title: 'Added to Wishlist',
      message: `${product.name} has been added to your wishlist`,
      variant: 'success'
    };
    this.showToast();
  }

  onProductRemoveFromWishlist(product: ProductData) {
    console.log('Product removed from wishlist:', product.name);
    product.isWishlisted = false;
    this.toastData = {
      title: 'Removed from Wishlist',
      message: `${product.name} has been removed from your wishlist`,
      variant: 'info'
    };
    this.showToast();
  }

  onProductQuickView(product: ProductData) {
    console.log('Product quick view:', product.name);
    this.toastData = {
      title: 'Quick View',
      message: `Opening quick view for: ${product.name}`,
      variant: 'info'
    };
    this.showToast();
  }

  onProductCardVariantChange(variant: ProductCardVariant) {
    this.selectedProductCardVariant = variant;
    console.log('Product card variant changed:', variant);
  }

  // Product Listing Template demo data
  productListingConfig: ProductListingConfig = {
    showSidebar: true,
    showSearch: true,
    showFilters: true,
    showSorting: true,
    showPagination: true,
    gridColumns: 3,
    itemsPerPage: 6
  };

  productListingCategories: FilterOption[] = [
    { id: 'all', label: 'All Products', value: 'all', count: 0 },
    { id: 'electronics', label: 'Electronics', value: 'Electronics', count: 0 },
    { id: 'clothing', label: 'Clothing', value: 'Clothing', count: 0 },
    { id: 'home', label: 'Home & Garden', value: 'Home & Garden', count: 0 },
    { id: 'wearables', label: 'Wearables', value: 'Wearables', count: 0 }
  ];

  productListingPriceRange: PriceRange = {
    min: 0,
    max: 1000,
    current: 500
  };

  productListingSortOptions: SortOption[] = [
    { id: 'popular', label: 'Most Popular', value: 'popular' },
    { id: 'newest', label: 'Newest First', value: 'newest' },
    { id: 'price-low', label: 'Price: Low to High', value: 'price-asc' },
    { id: 'price-high', label: 'Price: High to Low', value: 'price-desc' },
    { id: 'rating', label: 'Highest Rated', value: 'rating' }
  ];

  // Product Listing Template handlers
  onProductListingCategoryChange(category: string) {
    console.log('Product listing category changed:', category);
    this.toastData = {
      title: 'Category Changed',
      message: `Filtered by: ${category}`,
      variant: 'info'
    };
    this.showToast();
  }

  onProductListingSortChange(sort: string) {
    console.log('Product listing sort changed:', sort);
    this.toastData = {
      title: 'Sort Changed',
      message: `Sorted by: ${sort}`,
      variant: 'info'
    };
    this.showToast();
  }

  onProductListingSearchChange(query: string) {
    console.log('Product listing search:', query);
    this.toastData = {
      title: 'Search',
      message: `Searching for: ${query}`,
      variant: 'info'
    };
    this.showToast();
  }

  onProductListingFilterChange(filters: string[]) {
    console.log('Product listing filters changed:', filters);
    this.toastData = {
      title: 'Filters Changed',
      message: `Applied filters: ${filters.join(', ')}`,
      variant: 'info'
    };
    this.showToast();
  }

  onProductListingPriceChange(price: number) {
    console.log('Product listing price changed:', price);
    this.toastData = {
      title: 'Price Filter',
      message: `Max price: $${price}`,
      variant: 'info'
    };
    this.showToast();
  }

  onProductListingPageChange(page: number) {
    console.log('Product listing page changed:', page);
    this.toastData = {
      title: 'Page Changed',
      message: `Navigated to page: ${page}`,
      variant: 'info'
    };
    this.showToast();
  }

  onProductListingProductClick(product: ProductData) {
    console.log('Product listing product clicked:', product.name);
    this.toastData = {
      title: 'Product Clicked',
      message: `You clicked on: ${product.name}`,
      variant: 'info'
    };
    this.showToast();
  }

  onProductListingAddToCart(product: ProductData) {
    console.log('Product listing add to cart:', product.name);
    product.isInCart = true;
    this.toastData = {
      title: 'Added to Cart',
      message: `${product.name} has been added to your cart`,
      variant: 'success'
    };
    this.showToast();
  }

  onProductListingAddToWishlist(product: ProductData) {
    console.log('Product listing add to wishlist:', product.name);
    product.isWishlisted = true;
    this.toastData = {
      title: 'Added to Wishlist',
      message: `${product.name} has been added to your wishlist`,
      variant: 'success'
    };
    this.showToast();
  }

  onProductListingRemoveFromWishlist(product: ProductData) {
    console.log('Product listing remove from wishlist:', product.name);
    product.isWishlisted = false;
    this.toastData = {
      title: 'Removed from Wishlist',
      message: `${product.name} has been removed from your wishlist`,
      variant: 'info'
    };
    this.showToast();
  }

  onProductListingQuickView(product: ProductData) {
    console.log('Product listing quick view:', product.name);
    this.toastData = {
      title: 'Quick View',
      message: `Opening quick view for: ${product.name}`,
      variant: 'info'
    };
    this.showToast();
  }

}
