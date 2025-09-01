import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IconComponent } from '../../atoms/icon/icon.component';
import { ButtonComponent } from '../../atoms/button/button.component';
import { BadgeComponent } from '../../atoms/badge/badge.component';
import { LabelComponent } from '../../atoms/label/label.component';

export interface ProductData {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  currency: string;
  image: string;
  rating: number;
  reviewCount: number;
  category: string;
  tags: string[];
  inStock: boolean;
  stockCount?: number;
  discount?: number;
  isNew?: boolean;
  isFeatured?: boolean;
  isWishlisted?: boolean;
  isInCart?: boolean;
}

export interface ProductCardVariant {
  size: 'sm' | 'md' | 'lg';
  layout: 'vertical' | 'horizontal';
  style: 'default' | 'minimal' | 'elegant' | 'compact';
}

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [
    CommonModule,
    IconComponent,
    ButtonComponent,
    BadgeComponent,
    LabelComponent
  ],
  templateUrl: './product-card.html',
  styleUrl: './product-card.css'
})
export class ProductCard {
  @Input() product!: ProductData;
  @Input() variant: ProductCardVariant = { size: 'md', layout: 'vertical', style: 'default' };
  @Input() loading = false;
  @Input() showActions = true;
  @Input() showRating = true;
  @Input() showStock = true;
  @Input() showTags = true;
  @Input() showDiscount = true;
  @Input() showWishlist = true;
  @Input() showQuickView = true;
  @Input() showAddToCart = true;
  @Input() disabled = false;

  @Output() addToCart = new EventEmitter<ProductData>();
  @Output() addToWishlist = new EventEmitter<ProductData>();
  @Output() removeFromWishlist = new EventEmitter<ProductData>();
  @Output() quickView = new EventEmitter<ProductData>();
  @Output() click = new EventEmitter<ProductData>();

  get discountPercentage(): number {
    if (!this.product.originalPrice || !this.product.discount) return 0;
    return Math.round(((this.product.originalPrice - this.product.price) / this.product.originalPrice) * 100);
  }

  get isDiscounted(): boolean {
    return this.product.originalPrice !== undefined && this.product.originalPrice > this.product.price;
  }

  get stockStatus(): 'in-stock' | 'low-stock' | 'out-of-stock' {
    if (!this.product.inStock) return 'out-of-stock';
    if (this.product.stockCount && this.product.stockCount <= 5) return 'low-stock';
    return 'in-stock';
  }

  get stockText(): string {
    switch (this.stockStatus) {
      case 'in-stock': return 'In Stock';
      case 'low-stock': return `Only ${this.product.stockCount} left`;
      case 'out-of-stock': return 'Out of Stock';
      default: return '';
    }
  }

  get cardClasses(): string {
    const baseClasses = [
      'product-card',
      'transition-all',
      'duration-300',
      'ease-in-out',
      'rounded-lg',
      'overflow-hidden',
      'relative'
    ];

    // Size classes
    switch (this.variant.size) {
      case 'sm':
        baseClasses.push('max-w-xs');
        break;
      case 'md':
        baseClasses.push('max-w-sm');
        break;
      case 'lg':
        baseClasses.push('max-w-md');
        break;
    }

    // Layout classes
    if (this.variant.layout === 'horizontal') {
      baseClasses.push('flex', 'flex-row');
    } else {
      baseClasses.push('flex', 'flex-col');
    }

    // Style classes
    switch (this.variant.style) {
      case 'minimal':
        baseClasses.push('bg-white', 'border', 'border-gray-200', 'hover:shadow-md');
        break;
      case 'elegant':
        baseClasses.push('bg-white', 'shadow-lg', 'hover:shadow-xl', 'border-0');
        break;
      case 'compact':
        baseClasses.push('bg-gray-50', 'border', 'border-gray-100', 'hover:bg-white', 'hover:shadow-sm');
        break;
      default:
        baseClasses.push('bg-white', 'shadow-sm', 'hover:shadow-md', 'border', 'border-gray-100');
    }

    if (this.disabled) {
      baseClasses.push('opacity-50', 'cursor-not-allowed');
    } else {
      baseClasses.push('cursor-pointer', 'hover:scale-[1.02]');
    }

    return baseClasses.join(' ');
  }

  get imageClasses(): string {
    const baseClasses = ['product-image', 'relative', 'overflow-hidden'];

    if (this.variant.layout === 'horizontal') {
      baseClasses.push('w-24', 'h-24', 'flex-shrink-0');
    } else {
      // Apply compact style adjustments first
      if (this.variant.style === 'compact') {
        baseClasses.push('h-32'); // Compact style uses smaller height
      } else {
        // Regular size-based heights
        switch (this.variant.size) {
          case 'sm':
            baseClasses.push('h-32');
            break;
          case 'md':
            baseClasses.push('h-48');
            break;
          case 'lg':
            baseClasses.push('h-64');
            break;
        }
      }
    }

    return baseClasses.join(' ');
  }

  get contentClasses(): string {
    const baseClasses = ['product-content', 'flex', 'flex-col'];

    if (this.variant.layout === 'horizontal') {
      baseClasses.push('flex-1', 'pl-4', 'p-4');
    } else {
      // Apply compact style adjustments
      if (this.variant.style === 'compact') {
        baseClasses.push('p-3'); // Smaller padding for compact style
      } else {
        baseClasses.push('p-4'); // Regular padding
      }
    }

    return baseClasses.join(' ');
  }

  onCardClick(): void {
    if (!this.disabled) {
      this.click.emit(this.product);
    }
  }

  onAddToCart(event: Event): void {
    event.stopPropagation();
    if (!this.disabled && this.product.inStock) {
      this.addToCart.emit(this.product);
    }
  }

  onToggleWishlist(event: Event): void {
    event.stopPropagation();
    if (!this.disabled) {
      if (this.product.isWishlisted) {
        this.removeFromWishlist.emit(this.product);
      } else {
        this.addToWishlist.emit(this.product);
      }
    }
  }

  onQuickView(event: Event): void {
    event.stopPropagation();
    if (!this.disabled) {
      this.quickView.emit(this.product);
    }
  }

  formatPrice(price: number): string {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: this.product.currency
    }).format(price);
  }

  getRatingStars(rating: number): number[] {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(1);
    }
    if (hasHalfStar) {
      stars.push(0.5);
    }
    while (stars.length < 5) {
      stars.push(0);
    }
    return stars;
  }
}
