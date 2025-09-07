import type { Meta, StoryObj } from '@storybook/angular';
import { ProductCard, ProductData, ProductCardVariant } from './product-card';

const meta: Meta<ProductCard> = {
  title: 'Organisms/ProductCard',
  component: ProductCard,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
# Product Card Component

A comprehensive product card component for e-commerce applications. Built with Tailwind CSS for consistent styling and accessibility.

## Features
- **Multiple Variants**: Different sizes, layouts, and styles
- **Product Information**: Name, description, price, rating, stock status
- **Interactive Elements**: Add to cart, wishlist, quick view
- **Badges & Tags**: Discount, new, featured, category tags
- **Stock Management**: Stock count and availability status
- **Responsive Design**: Adapts to different screen sizes
- **Accessibility**: Proper ARIA labels and keyboard navigation
- **Loading States**: Built-in loading indicators

## Usage
\`\`\`html
<app-product-card 
  [product]="product"
  [variant]="variant"
  [loading]="false"
  [showActions]="true"
  [showRating]="true"
  [showStock]="true"
  [showTags]="true"
  [showDiscount]="true"
  [showWishlist]="true"
  [showQuickView]="true"
  [showAddToCart]="true"
  [disabled]="false"
  (addToCart)="onAddToCart($event)"
  (addToWishlist)="onAddToWishlist($event)"
  (removeFromWishlist)="onRemoveFromWishlist($event)"
  (quickView)="onQuickView($event)"
  (click)="onProductClick($event)">
</app-product-card>
\`\`\`
        `
      }
    }
  },
  tags: ['autodocs'],
  argTypes: {
    product: {
      control: 'object',
      description: 'Product data object'
    },
    variant: {
      control: 'object',
      description: 'Card variant configuration'
    },
    loading: {
      control: 'boolean',
      description: 'Whether the card is in loading state'
    },
    showActions: {
      control: 'boolean',
      description: 'Whether to show action buttons'
    },
    showRating: {
      control: 'boolean',
      description: 'Whether to show rating stars'
    },
    showStock: {
      control: 'boolean',
      description: 'Whether to show stock information'
    },
    showTags: {
      control: 'boolean',
      description: 'Whether to show category tags'
    },
    showDiscount: {
      control: 'boolean',
      description: 'Whether to show discount badge'
    },
    showWishlist: {
      control: 'boolean',
      description: 'Whether to show wishlist button'
    },
    showQuickView: {
      control: 'boolean',
      description: 'Whether to show quick view button'
    },
    showAddToCart: {
      control: 'boolean',
      description: 'Whether to show add to cart button'
    },
    disabled: {
      control: 'boolean',
      description: 'Whether the card is disabled'
    },
    addToCart: {
      description: 'Event emitted when add to cart is clicked'
    },
    addToWishlist: {
      description: 'Event emitted when add to wishlist is clicked'
    },
    removeFromWishlist: {
      description: 'Event emitted when remove from wishlist is clicked'
    },
    quickView: {
      description: 'Event emitted when quick view is clicked'
    },
    click: {
      description: 'Event emitted when the card is clicked'
    }
  },
};

export default meta;
type Story = StoryObj<ProductCard>;

// Sample product data
const sampleProduct: ProductData = {
  id: '1',
  name: 'Wireless Bluetooth Headphones',
  description: 'High-quality wireless headphones with noise cancellation and 30-hour battery life.',
  price: 199.99,
  originalPrice: 249.99,
  currency: 'USD',
  image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop',
  rating: 4.5,
  reviewCount: 128,
  category: 'Electronics',
  tags: ['Wireless', 'Bluetooth', 'Noise Cancelling'],
  inStock: true,
  stockCount: 15,
  discount: 20,
  isNew: false,
  isFeatured: true,
  isWishlisted: false,
  isInCart: false
};

const defaultVariant: ProductCardVariant = {
  size: 'md',
  layout: 'vertical',
  style: 'default'
};

// Basic Examples
export const Default: Story = {
  args: {
    product: sampleProduct,
    variant: defaultVariant,
    loading: false,
    showActions: true,
    showRating: true,
    showStock: true,
    showTags: true,
    showDiscount: true,
    showWishlist: true,
    showQuickView: true,
    showAddToCart: true,
    disabled: false,
    addToCart: (product: ProductData) => console.log('Add to cart:', product),
    addToWishlist: (product: ProductData) => console.log('Add to wishlist:', product),
    removeFromWishlist: (product: ProductData) => console.log('Remove from wishlist:', product),
    quickView: (product: ProductData) => console.log('Quick view:', product),
    click: (product: ProductData) => console.log('Product clicked:', product)
  },
};

export const Small: Story = {
  args: {
    product: sampleProduct,
    variant: { size: 'sm', layout: 'vertical', style: 'default' },
    loading: false,
    showActions: true,
    showRating: true,
    showStock: true,
    showTags: true,
    showDiscount: true,
    showWishlist: true,
    showQuickView: true,
    showAddToCart: true,
    disabled: false,
    addToCart: (product: ProductData) => console.log('Add to cart:', product),
    addToWishlist: (product: ProductData) => console.log('Add to wishlist:', product),
    removeFromWishlist: (product: ProductData) => console.log('Remove from wishlist:', product),
    quickView: (product: ProductData) => console.log('Quick view:', product),
    click: (product: ProductData) => console.log('Product clicked:', product)
  },
};

export const Large: Story = {
  args: {
    product: sampleProduct,
    variant: { size: 'lg', layout: 'vertical', style: 'default' },
    loading: false,
    showActions: true,
    showRating: true,
    showStock: true,
    showTags: true,
    showDiscount: true,
    showWishlist: true,
    showQuickView: true,
    showAddToCart: true,
    disabled: false,
    addToCart: (product: ProductData) => console.log('Add to cart:', product),
    addToWishlist: (product: ProductData) => console.log('Add to wishlist:', product),
    removeFromWishlist: (product: ProductData) => console.log('Remove from wishlist:', product),
    quickView: (product: ProductData) => console.log('Quick view:', product),
    click: (product: ProductData) => console.log('Product clicked:', product)
  },
};

export const Horizontal: Story = {
  args: {
    product: sampleProduct,
    variant: { size: 'md', layout: 'horizontal', style: 'default' },
    loading: false,
    showActions: true,
    showRating: true,
    showStock: true,
    showTags: true,
    showDiscount: true,
    showWishlist: true,
    showQuickView: true,
    showAddToCart: true,
    disabled: false,
    addToCart: (product: ProductData) => console.log('Add to cart:', product),
    addToWishlist: (product: ProductData) => console.log('Add to wishlist:', product),
    removeFromWishlist: (product: ProductData) => console.log('Remove from wishlist:', product),
    quickView: (product: ProductData) => console.log('Quick view:', product),
    click: (product: ProductData) => console.log('Product clicked:', product)
  },
};

export const Minimal: Story = {
  args: {
    product: sampleProduct,
    variant: { size: 'md', layout: 'vertical', style: 'minimal' },
    loading: false,
    showActions: true,
    showRating: true,
    showStock: true,
    showTags: true,
    showDiscount: true,
    showWishlist: true,
    showQuickView: true,
    showAddToCart: true,
    disabled: false,
    addToCart: (product: ProductData) => console.log('Add to cart:', product),
    addToWishlist: (product: ProductData) => console.log('Add to wishlist:', product),
    removeFromWishlist: (product: ProductData) => console.log('Remove from wishlist:', product),
    quickView: (product: ProductData) => console.log('Quick view:', product),
    click: (product: ProductData) => console.log('Product clicked:', product)
  },
};

export const Elegant: Story = {
  args: {
    product: sampleProduct,
    variant: { size: 'md', layout: 'vertical', style: 'elegant' },
    loading: false,
    showActions: true,
    showRating: true,
    showStock: true,
    showTags: true,
    showDiscount: true,
    showWishlist: true,
    showQuickView: true,
    showAddToCart: true,
    disabled: false,
    addToCart: (product: ProductData) => console.log('Add to cart:', product),
    addToWishlist: (product: ProductData) => console.log('Add to wishlist:', product),
    removeFromWishlist: (product: ProductData) => console.log('Remove from wishlist:', product),
    quickView: (product: ProductData) => console.log('Quick view:', product),
    click: (product: ProductData) => console.log('Product clicked:', product)
  },
};

export const Compact: Story = {
  args: {
    product: sampleProduct,
    variant: { size: 'md', layout: 'vertical', style: 'compact' },
    loading: false,
    showActions: true,
    showRating: true,
    showStock: true,
    showTags: true,
    showDiscount: true,
    showWishlist: true,
    showQuickView: true,
    showAddToCart: true,
    disabled: false,
    addToCart: (product: ProductData) => console.log('Add to cart:', product),
    addToWishlist: (product: ProductData) => console.log('Add to wishlist:', product),
    removeFromWishlist: (product: ProductData) => console.log('Remove from wishlist:', product),
    quickView: (product: ProductData) => console.log('Quick view:', product),
    click: (product: ProductData) => console.log('Product clicked:', product)
  },
};

export const OutOfStock: Story = {
  args: {
    product: {
      ...sampleProduct,
      inStock: false,
      stockCount: 0
    },
    variant: defaultVariant,
    loading: false,
    showActions: true,
    showRating: true,
    showStock: true,
    showTags: true,
    showDiscount: true,
    showWishlist: true,
    showQuickView: true,
    showAddToCart: true,
    disabled: false,
    addToCart: (product: ProductData) => console.log('Add to cart:', product),
    addToWishlist: (product: ProductData) => console.log('Add to wishlist:', product),
    removeFromWishlist: (product: ProductData) => console.log('Remove from wishlist:', product),
    quickView: (product: ProductData) => console.log('Quick view:', product),
    click: (product: ProductData) => console.log('Product clicked:', product)
  },
};

export const LowStock: Story = {
  args: {
    product: {
      ...sampleProduct,
      stockCount: 3
    },
    variant: defaultVariant,
    loading: false,
    showActions: true,
    showRating: true,
    showStock: true,
    showTags: true,
    showDiscount: true,
    showWishlist: true,
    showQuickView: true,
    showAddToCart: true,
    disabled: false,
    addToCart: (product: ProductData) => console.log('Add to cart:', product),
    addToWishlist: (product: ProductData) => console.log('Add to wishlist:', product),
    removeFromWishlist: (product: ProductData) => console.log('Remove from wishlist:', product),
    quickView: (product: ProductData) => console.log('Quick view:', product),
    click: (product: ProductData) => console.log('Product clicked:', product)
  },
};

export const Wishlisted: Story = {
  args: {
    product: {
      ...sampleProduct,
      isWishlisted: true
    },
    variant: defaultVariant,
    loading: false,
    showActions: true,
    showRating: true,
    showStock: true,
    showTags: true,
    showDiscount: true,
    showWishlist: true,
    showQuickView: true,
    showAddToCart: true,
    disabled: false,
    addToCart: (product: ProductData) => console.log('Add to cart:', product),
    addToWishlist: (product: ProductData) => console.log('Add to wishlist:', product),
    removeFromWishlist: (product: ProductData) => console.log('Remove from wishlist:', product),
    quickView: (product: ProductData) => console.log('Quick view:', product),
    click: (product: ProductData) => console.log('Product clicked:', product)
  },
};

export const NewProduct: Story = {
  args: {
    product: {
      ...sampleProduct,
      isNew: true,
      isFeatured: false
    },
    variant: defaultVariant,
    loading: false,
    showActions: true,
    showRating: true,
    showStock: true,
    showTags: true,
    showDiscount: true,
    showWishlist: true,
    showQuickView: true,
    showAddToCart: true,
    disabled: false,
    addToCart: (product: ProductData) => console.log('Add to cart:', product),
    addToWishlist: (product: ProductData) => console.log('Add to wishlist:', product),
    removeFromWishlist: (product: ProductData) => console.log('Remove from wishlist:', product),
    quickView: (product: ProductData) => console.log('Quick view:', product),
    click: (product: ProductData) => console.log('Product clicked:', product)
  },
};

export const NoDiscount: Story = {
  args: {
    product: {
      ...sampleProduct,
      originalPrice: undefined,
      discount: undefined
    },
    variant: defaultVariant,
    loading: false,
    showActions: true,
    showRating: true,
    showStock: true,
    showTags: true,
    showDiscount: true,
    showWishlist: true,
    showQuickView: true,
    showAddToCart: true,
    disabled: false,
    addToCart: (product: ProductData) => console.log('Add to cart:', product),
    addToWishlist: (product: ProductData) => console.log('Add to wishlist:', product),
    removeFromWishlist: (product: ProductData) => console.log('Remove from wishlist:', product),
    quickView: (product: ProductData) => console.log('Quick view:', product),
    click: (product: ProductData) => console.log('Product clicked:', product)
  },
};

export const MinimalActions: Story = {
  args: {
    product: sampleProduct,
    variant: defaultVariant,
    loading: false,
    showActions: true,
    showRating: false,
    showStock: false,
    showTags: false,
    showDiscount: false,
    showWishlist: false,
    showQuickView: false,
    showAddToCart: true,
    disabled: false,
    addToCart: (product: ProductData) => console.log('Add to cart:', product),
    addToWishlist: (product: ProductData) => console.log('Add to wishlist:', product),
    removeFromWishlist: (product: ProductData) => console.log('Remove from wishlist:', product),
    quickView: (product: ProductData) => console.log('Quick view:', product),
    click: (product: ProductData) => console.log('Product clicked:', product)
  },
};

export const Disabled: Story = {
  args: {
    product: sampleProduct,
    variant: defaultVariant,
    loading: false,
    showActions: true,
    showRating: true,
    showStock: true,
    showTags: true,
    showDiscount: true,
    showWishlist: true,
    showQuickView: true,
    showAddToCart: true,
    disabled: true,
    addToCart: (product: ProductData) => console.log('Add to cart:', product),
    addToWishlist: (product: ProductData) => console.log('Add to wishlist:', product),
    removeFromWishlist: (product: ProductData) => console.log('Remove from wishlist:', product),
    quickView: (product: ProductData) => console.log('Quick view:', product),
    click: (product: ProductData) => console.log('Product clicked:', product)
  },
};

// Use Case Examples
export const Electronics: Story = {
  render: () => ({
    template: `
      <app-product-card 
        [product]="product"
        [variant]="variant"
        [loading]="false"
        [showActions]="true"
        [showRating]="true"
        [showStock]="true"
        [showTags]="true"
        [showDiscount]="true"
        [showWishlist]="true"
        [showQuickView]="true"
        [showAddToCart]="true"
        [disabled]="false"
        (addToCart)="onAddToCart($event)"
        (addToWishlist)="onAddToWishlist($event)"
        (removeFromWishlist)="onRemoveFromWishlist($event)"
        (quickView)="onQuickView($event)"
        (click)="onProductClick($event)">
      </app-product-card>
    `,
    props: {
      product: {
        id: '2',
        name: 'Smartphone Pro Max',
        description: 'Latest flagship smartphone with advanced camera system and all-day battery life.',
        price: 999.99,
        originalPrice: 1199.99,
        currency: 'USD',
        image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=300&fit=crop',
        rating: 4.8,
        reviewCount: 256,
        category: 'Electronics',
        tags: ['Smartphone', 'Camera', '5G'],
        inStock: true,
        stockCount: 8,
        discount: 17,
        isNew: true,
        isFeatured: true,
        isWishlisted: false,
        isInCart: false
      },
      variant: defaultVariant,
      onAddToCart: (product: ProductData) => console.log('Electronics - Add to cart:', product),
      onAddToWishlist: (product: ProductData) => console.log('Electronics - Add to wishlist:', product),
      onRemoveFromWishlist: (product: ProductData) => console.log('Electronics - Remove from wishlist:', product),
      onQuickView: (product: ProductData) => console.log('Electronics - Quick view:', product),
      onProductClick: (product: ProductData) => console.log('Electronics - Product clicked:', product)
    }
  }),
  parameters: {
    docs: {
      description: {
        story: 'Example of an electronics product card with high rating and new badge.'
      }
    }
  }
};

export const Fashion: Story = {
  render: () => ({
    template: `
      <app-product-card 
        [product]="product"
        [variant]="variant"
        [loading]="false"
        [showActions]="true"
        [showRating]="true"
        [showStock]="true"
        [showTags]="true"
        [showDiscount]="true"
        [showWishlist]="true"
        [showQuickView]="true"
        [showAddToCart]="true"
        [disabled]="false"
        (addToCart)="onAddToCart($event)"
        (addToWishlist)="onAddToWishlist($event)"
        (removeFromWishlist)="onRemoveFromWishlist($event)"
        (quickView)="onQuickView($event)"
        (click)="onProductClick($event)">
      </app-product-card>
    `,
    props: {
      product: {
        id: '3',
        name: 'Designer Leather Jacket',
        description: 'Premium leather jacket with modern design and comfortable fit.',
        price: 299.99,
        originalPrice: 399.99,
        currency: 'USD',
        image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=300&fit=crop',
        rating: 4.3,
        reviewCount: 89,
        category: 'Fashion',
        tags: ['Leather', 'Jacket', 'Designer'],
        inStock: true,
        stockCount: 12,
        discount: 25,
        isNew: false,
        isFeatured: false,
        isWishlisted: true,
        isInCart: false
      },
      variant: defaultVariant,
      onAddToCart: (product: ProductData) => console.log('Fashion - Add to cart:', product),
      onAddToWishlist: (product: ProductData) => console.log('Fashion - Add to wishlist:', product),
      onRemoveFromWishlist: (product: ProductData) => console.log('Fashion - Remove from wishlist:', product),
      onQuickView: (product: ProductData) => console.log('Fashion - Quick view:', product),
      onProductClick: (product: ProductData) => console.log('Fashion - Product clicked:', product)
    }
  }),
  parameters: {
    docs: {
      description: {
        story: 'Example of a fashion product card with wishlist status.'
      }
    }
  }
};

export const HomeGarden: Story = {
  render: () => ({
    template: `
      <app-product-card 
        [product]="product"
        [variant]="variant"
        [loading]="false"
        [showActions]="true"
        [showRating]="true"
        [showStock]="true"
        [showTags]="true"
        [showDiscount]="true"
        [showWishlist]="true"
        [showQuickView]="true"
        [showAddToCart]="true"
        [disabled]="false"
        (addToCart)="onAddToCart($event)"
        (addToWishlist)="onAddToWishlist($event)"
        (removeFromWishlist)="onRemoveFromWishlist($event)"
        (quickView)="onQuickView($event)"
        (click)="onProductClick($event)">
      </app-product-card>
    `,
    props: {
      product: {
        id: '4',
        name: 'Indoor Plant Collection',
        description: 'Beautiful collection of low-maintenance indoor plants perfect for home decoration.',
        price: 49.99,
        currency: 'USD',
        image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&h=300&fit=crop',
        rating: 4.6,
        reviewCount: 156,
        category: 'Home & Garden',
        tags: ['Plants', 'Indoor', 'Decoration'],
        inStock: true,
        stockCount: 25,
        isNew: false,
        isFeatured: false,
        isWishlisted: false,
        isInCart: false
      },
      variant: defaultVariant,
      onAddToCart: (product: ProductData) => console.log('Home & Garden - Add to cart:', product),
      onAddToWishlist: (product: ProductData) => console.log('Home & Garden - Add to wishlist:', product),
      onRemoveFromWishlist: (product: ProductData) => console.log('Home & Garden - Remove from wishlist:', product),
      onQuickView: (product: ProductData) => console.log('Home & Garden - Quick view:', product),
      onProductClick: (product: ProductData) => console.log('Home & Garden - Product clicked:', product)
    }
  }),
  parameters: {
    docs: {
      description: {
        story: 'Example of a home & garden product card without discount.'
      }
    }
  }
};

export const VariantComparison: Story = {
  render: () => ({
    template: `
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl">
        <div>
          <h4 class="text-sm font-medium text-gray-700 mb-2">Default Style</h4>
          <app-product-card 
            [product]="product"
            [variant]="{ size: 'md', layout: 'vertical', style: 'default' }"
            [showActions]="true"
            [showRating]="true"
            [showStock]="true"
            [showTags]="true"
            [showDiscount]="true"
            [showWishlist]="true"
            [showQuickView]="true"
            [showAddToCart]="true"
            (addToCart)="onAddToCart($event)"
            (addToWishlist)="onAddToWishlist($event)"
            (removeFromWishlist)="onRemoveFromWishlist($event)"
            (quickView)="onQuickView($event)"
            (click)="onProductClick($event)">
          </app-product-card>
        </div>
        <div>
          <h4 class="text-sm font-medium text-gray-700 mb-2">Minimal Style</h4>
          <app-product-card 
            [product]="product"
            [variant]="{ size: 'md', layout: 'vertical', style: 'minimal' }"
            [showActions]="true"
            [showRating]="true"
            [showStock]="true"
            [showTags]="true"
            [showDiscount]="true"
            [showWishlist]="true"
            [showQuickView]="true"
            [showAddToCart]="true"
            (addToCart)="onAddToCart($event)"
            (addToWishlist)="onAddToWishlist($event)"
            (removeFromWishlist)="onRemoveFromWishlist($event)"
            (quickView)="onQuickView($event)"
            (click)="onProductClick($event)">
          </app-product-card>
        </div>
        <div>
          <h4 class="text-sm font-medium text-gray-700 mb-2">Elegant Style</h4>
          <app-product-card 
            [product]="product"
            [variant]="{ size: 'md', layout: 'vertical', style: 'elegant' }"
            [showActions]="true"
            [showRating]="true"
            [showStock]="true"
            [showTags]="true"
            [showDiscount]="true"
            [showWishlist]="true"
            [showQuickView]="true"
            [showAddToCart]="true"
            (addToCart)="onAddToCart($event)"
            (addToWishlist)="onAddToWishlist($event)"
            (removeFromWishlist)="onRemoveFromWishlist($event)"
            (quickView)="onQuickView($event)"
            (click)="onProductClick($event)">
          </app-product-card>
        </div>
      </div>
    `,
    props: {
      product: sampleProduct,
      onAddToCart: (product: ProductData) => console.log('Variant comparison - Add to cart:', product),
      onAddToWishlist: (product: ProductData) => console.log('Variant comparison - Add to wishlist:', product),
      onRemoveFromWishlist: (product: ProductData) => console.log('Variant comparison - Remove from wishlist:', product),
      onQuickView: (product: ProductData) => console.log('Variant comparison - Quick view:', product),
      onProductClick: (product: ProductData) => console.log('Variant comparison - Product clicked:', product)
    }
  }),
  parameters: {
    docs: {
      description: {
        story: 'Comparison of different product card styles side by side.'
      }
    }
  }
};

export const InteractiveExample: Story = {
  render: () => ({
    template: `
      <div class="space-y-6">
        <div class="p-4 bg-gray-50 rounded-lg">
          <h4 class="font-medium text-gray-900 mb-2">Interactive Product Card</h4>
          <p class="text-sm text-gray-600">Click the card or any button to see the interactions in action.</p>
        </div>
        <app-product-card 
          [product]="product"
          [variant]="variant"
          [loading]="false"
          [showActions]="true"
          [showRating]="true"
          [showStock]="true"
          [showTags]="true"
          [showDiscount]="true"
          [showWishlist]="true"
          [showQuickView]="true"
          [showAddToCart]="true"
          [disabled]="false"
          (addToCart)="onAddToCart($event)"
          (addToWishlist)="onAddToWishlist($event)"
          (removeFromWishlist)="onRemoveFromWishlist($event)"
          (quickView)="onQuickView($event)"
          (click)="onProductClick($event)">
        </app-product-card>
      </div>
    `,
    props: {
      product: sampleProduct,
      variant: defaultVariant,
      onAddToCart: (product: ProductData) => {
        console.log('Interactive - Add to cart:', product);
        alert(`Added "${product.name}" to cart!`);
      },
      onAddToWishlist: (product: ProductData) => {
        console.log('Interactive - Add to wishlist:', product);
        alert(`Added "${product.name}" to wishlist!`);
      },
      onRemoveFromWishlist: (product: ProductData) => {
        console.log('Interactive - Remove from wishlist:', product);
        alert(`Removed "${product.name}" from wishlist!`);
      },
      onQuickView: (product: ProductData) => {
        console.log('Interactive - Quick view:', product);
        alert(`Quick view: ${product.name}\n${product.description}`);
      },
      onProductClick: (product: ProductData) => {
        console.log('Interactive - Product clicked:', product);
        alert(`Viewing details for: ${product.name}`);
      }
    }
  }),
  parameters: {
    docs: {
      description: {
        story: 'Interactive example demonstrating all product card functionality with user feedback.'
      }
    }
  }
};
