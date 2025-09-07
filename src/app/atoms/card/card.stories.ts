import type { Meta, StoryObj } from '@storybook/angular';
import { CardComponent } from './card.component';

const meta: Meta<CardComponent> = {
  title: 'Atoms/Card',
  component: CardComponent,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
# Card Component

A versatile card component with multiple variants, sizes, and interactive features. Built with Tailwind CSS for consistent styling and accessibility.

## Features
- **4 Variants**: Default, Elevated, Outlined, Filled
- **3 Sizes**: Small, Medium, Large
- **Interactive**: Clickable cards with hover effects
- **Image Support**: Optional header images
- **Flexible Content**: Header, body, and footer sections
- **Loading State**: Built-in loading animation
- **Accessibility**: ARIA labels and keyboard navigation

## Usage
\`\`\`html
<app-card 
  title="Card Title"
  subtitle="Card Subtitle"
  variant="elevated"
  size="md"
  clickable="true"
  (click)="onCardClick()">
  <div>Card content goes here</div>
</app-card>
\`\`\`
        `
      }
    }
  },
  tags: ['autodocs'],
  argTypes: {
    title: {
      control: 'text',
      description: 'Title text for the card header'
    },
    subtitle: {
      control: 'text',
      description: 'Subtitle text for the card header'
    },
    variant: {
      control: 'select',
      options: ['default', 'elevated', 'outlined', 'filled'],
      description: 'Visual variant of the card'
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
      description: 'Size of the card'
    },
    clickable: {
      control: 'boolean',
      description: 'Whether the card is clickable'
    },
    disabled: {
      control: 'boolean',
      description: 'Whether the card is disabled'
    },
    loading: {
      control: 'boolean',
      description: 'Whether the card is in loading state'
    },
    image: {
      control: 'text',
      description: 'URL of the header image'
    },
    imageAlt: {
      control: 'text',
      description: 'Alt text for the header image'
    },
    showHeader: {
      control: 'boolean',
      description: 'Whether to show the card header'
    },
    showFooter: {
      control: 'boolean',
      description: 'Whether to show the card footer'
    },
    footerContent: {
      control: 'text',
      description: 'Content for the card footer'
    },
    click: {
      description: 'Event emitted when card is clicked'
    }
  },
};

export default meta;
type Story = StoryObj<CardComponent>;

// Basic Variants
export const Default: Story = {
  args: {
    title: 'Default Card',
    subtitle: 'This is a default card',
    variant: 'default',
    size: 'md',
    click: () => console.log('Default card clicked')
  },
  render: (args) => ({
    props: args,
    template: `
      <app-card 
        [title]="title"
        [subtitle]="subtitle"
        [variant]="variant"
        [size]="size"
        [clickable]="clickable"
        (click)="click()">
        <div class="text-gray-600">
          This is the card content. It can contain any HTML elements or components.
        </div>
      </app-card>
    `
  })
};

export const Elevated: Story = {
  args: {
    title: 'Elevated Card',
    subtitle: 'This card has elevation',
    variant: 'elevated',
    size: 'md',
    click: () => console.log('Elevated card clicked')
  },
  render: (args) => ({
    props: args,
    template: `
      <app-card 
        [title]="title"
        [subtitle]="subtitle"
        [variant]="variant"
        [size]="size"
        [clickable]="clickable"
        (click)="click()">
        <div class="text-gray-600">
          This card has a shadow and hover effects for better visual hierarchy.
        </div>
      </app-card>
    `
  })
};

export const Outlined: Story = {
  args: {
    title: 'Outlined Card',
    subtitle: 'This card has a border',
    variant: 'outlined',
    size: 'md',
    click: () => console.log('Outlined card clicked')
  },
  render: (args) => ({
    props: args,
    template: `
      <app-card 
        [title]="title"
        [subtitle]="subtitle"
        [variant]="variant"
        [size]="size"
        [clickable]="clickable"
        (click)="click()">
        <div class="text-gray-600">
          This card has a prominent border for clear definition.
        </div>
      </app-card>
    `
  })
};

export const Filled: Story = {
  args: {
    title: 'Filled Card',
    subtitle: 'This card has a background',
    variant: 'filled',
    size: 'md',
    click: () => console.log('Filled card clicked')
  },
  render: (args) => ({
    props: args,
    template: `
      <app-card 
        [title]="title"
        [subtitle]="subtitle"
        [variant]="variant"
        [size]="size"
        [clickable]="clickable"
        (click)="click()">
        <div class="text-gray-600">
          This card has a subtle background color for visual grouping.
        </div>
      </app-card>
    `
  })
};

// Size Variants
export const Small: Story = {
  args: {
    title: 'Small Card',
    subtitle: 'Compact size',
    variant: 'default',
    size: 'sm',
    click: () => console.log('Small card clicked')
  },
  render: (args) => ({
    props: args,
    template: `
      <app-card 
        [title]="title"
        [subtitle]="subtitle"
        [variant]="variant"
        [size]="size"
        [clickable]="clickable"
        (click)="click()">
        <div class="text-gray-600">
          Small card with compact spacing.
        </div>
      </app-card>
    `
  })
};

export const Medium: Story = {
  args: {
    title: 'Medium Card',
    subtitle: 'Standard size',
    variant: 'default',
    size: 'md',
    click: () => console.log('Medium card clicked')
  },
  render: (args) => ({
    props: args,
    template: `
      <app-card 
        [title]="title"
        [subtitle]="subtitle"
        [variant]="variant"
        [size]="size"
        [clickable]="clickable"
        (click)="click()">
        <div class="text-gray-600">
          Medium card with standard spacing.
        </div>
      </app-card>
    `
  })
};

export const Large: Story = {
  args: {
    title: 'Large Card',
    subtitle: 'Spacious size',
    variant: 'default',
    size: 'lg',
    click: () => console.log('Large card clicked')
  },
  render: (args) => ({
    props: args,
    template: `
      <app-card 
        [title]="title"
        [subtitle]="subtitle"
        [variant]="variant"
        [size]="size"
        [clickable]="clickable"
        (click)="click()">
        <div class="text-gray-600">
          Large card with generous spacing for more content.
        </div>
      </app-card>
    `
  })
};

// Interactive Variants
export const Clickable: Story = {
  args: {
    title: 'Clickable Card',
    subtitle: 'Click me!',
    variant: 'elevated',
    size: 'md',
    clickable: true,
    click: () => console.log('Clickable card clicked')
  },
  render: (args) => ({
    props: args,
    template: `
      <app-card 
        [title]="title"
        [subtitle]="subtitle"
        [variant]="variant"
        [size]="size"
        [clickable]="clickable"
        (click)="click()">
        <div class="text-gray-600">
          This card is clickable and has hover effects.
        </div>
      </app-card>
    `
  })
};

export const WithImage: Story = {
  args: {
    title: 'Card with Image',
    subtitle: 'Beautiful landscape',
    variant: 'elevated',
    size: 'md',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=200&fit=crop',
    imageAlt: 'Mountain landscape',
    click: () => console.log('Card with image clicked')
  },
  render: (args) => ({
    props: args,
    template: `
      <app-card 
        [title]="title"
        [subtitle]="subtitle"
        [variant]="variant"
        [size]="size"
        [image]="image"
        [imageAlt]="imageAlt"
        [clickable]="clickable"
        (click)="click()">
        <div class="text-gray-600">
          This card includes a header image for visual appeal.
        </div>
      </app-card>
    `
  })
};

export const WithFooter: Story = {
  args: {
    title: 'Card with Footer',
    subtitle: 'Complete card example',
    variant: 'default',
    size: 'md',
    showFooter: true,
    footerContent: 'Footer content here',
    click: () => console.log('Card with footer clicked')
  },
  render: (args) => ({
    props: args,
    template: `
      <app-card 
        [title]="title"
        [subtitle]="subtitle"
        [variant]="variant"
        [size]="size"
        [showFooter]="showFooter"
        [footerContent]="footerContent"
        [clickable]="clickable"
        (click)="click()">
        <div class="text-gray-600">
          This card includes a footer section for additional information or actions.
        </div>
      </app-card>
    `
  })
};

// State Variants
export const Loading: Story = {
  args: {
    title: 'Loading Card',
    subtitle: 'Please wait...',
    variant: 'default',
    size: 'md',
    loading: true,
    click: () => console.log('Loading card clicked (should not fire)')
  },
  render: (args) => ({
    props: args,
    template: `
      <app-card 
        [title]="title"
        [subtitle]="subtitle"
        [variant]="variant"
        [size]="size"
        [loading]="loading"
        [clickable]="clickable"
        (click)="click()">
        <div class="text-gray-600">
          This card is in a loading state with animation.
        </div>
      </app-card>
    `
  })
};

export const Disabled: Story = {
  args: {
    title: 'Disabled Card',
    subtitle: 'Not available',
    variant: 'default',
    size: 'md',
    disabled: true,
    click: () => console.log('Disabled card clicked (should not fire)')
  },
  render: (args) => ({
    props: args,
    template: `
      <app-card 
        [title]="title"
        [subtitle]="subtitle"
        [variant]="variant"
        [size]="size"
        [disabled]="disabled"
        [clickable]="clickable"
        (click)="click()">
        <div class="text-gray-600">
          This card is disabled and cannot be interacted with.
        </div>
      </app-card>
    `
  })
};

// Complex Examples
export const ProductCard: Story = {
  render: () => ({
    template: `
      <app-card 
        title="Wireless Headphones"
        subtitle="$99.99"
        variant="elevated"
        size="md"
        image="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=200&fit=crop"
        imageAlt="Wireless headphones"
        clickable="true"
        showFooter="true"
        footerContent="Add to Cart"
        (click)="onProductClick()">
        <div class="space-y-2">
          <p class="text-gray-600">High-quality wireless headphones with noise cancellation.</p>
          <div class="flex items-center">
            <span class="text-yellow-400">★★★★★</span>
            <span class="text-sm text-gray-500 ml-2">(4.8/5)</span>
          </div>
        </div>
      </app-card>
    `,
    props: {
      onProductClick: () => console.log('Product card clicked')
    }
  }),
  parameters: {
    docs: {
      description: {
        story: 'Example product card with image, rating, and footer action.'
      }
    }
  }
};

export const BlogCard: Story = {
  render: () => ({
    template: `
      <app-card 
        title="Getting Started with Angular"
        subtitle="Published on March 15, 2024"
        variant="outlined"
        size="md"
        image="https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&h=200&fit=crop"
        imageAlt="Code on screen"
        clickable="true"
        (click)="onBlogClick()">
        <div class="space-y-3">
          <p class="text-gray-600">
            Learn the fundamentals of Angular development and build your first application.
          </p>
          <div class="flex items-center justify-between">
            <span class="text-sm text-blue-600">Read More</span>
            <span class="text-sm text-gray-500">5 min read</span>
          </div>
        </div>
      </app-card>
    `,
    props: {
      onBlogClick: () => console.log('Blog card clicked')
    }
  }),
  parameters: {
    docs: {
      description: {
        story: 'Example blog card with content preview and metadata.'
      }
    }
  }
};

export const SizeComparison: Story = {
  render: () => ({
    template: `
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <app-card 
          title="Small Card"
          subtitle="Compact"
          variant="default"
          size="sm"
          (click)="onClick('small')">
          <div class="text-gray-600">Small card content</div>
        </app-card>
        <app-card 
          title="Medium Card"
          subtitle="Standard"
          variant="default"
          size="md"
          (click)="onClick('medium')">
          <div class="text-gray-600">Medium card content</div>
        </app-card>
        <app-card 
          title="Large Card"
          subtitle="Spacious"
          variant="default"
          size="lg"
          (click)="onClick('large')">
          <div class="text-gray-600">Large card content</div>
        </app-card>
      </div>
    `,
    props: {
      onClick: (size: string) => console.log(`${size} card clicked`)
    }
  }),
  parameters: {
    docs: {
      description: {
        story: 'Visual comparison of all card sizes.'
      }
    }
  }
};

export const VariantShowcase: Story = {
  render: () => ({
    template: `
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <app-card 
          title="Default Card"
          subtitle="Standard styling"
          variant="default"
          (click)="onClick('default')">
          <div class="text-gray-600">Default card variant</div>
        </app-card>
        <app-card 
          title="Elevated Card"
          subtitle="With shadow"
          variant="elevated"
          (click)="onClick('elevated')">
          <div class="text-gray-600">Elevated card variant</div>
        </app-card>
        <app-card 
          title="Outlined Card"
          subtitle="With border"
          variant="outlined"
          (click)="onClick('outlined')">
          <div class="text-gray-600">Outlined card variant</div>
        </app-card>
        <app-card 
          title="Filled Card"
          subtitle="With background"
          variant="filled"
          (click)="onClick('filled')">
          <div class="text-gray-600">Filled card variant</div>
        </app-card>
      </div>
    `,
    props: {
      onClick: (variant: string) => console.log(`${variant} card clicked`)
    }
  }),
  parameters: {
    docs: {
      description: {
        story: 'Complete showcase of all card variants.'
      }
    }
  }
};
