import type { Meta, StoryObj } from '@storybook/angular';
import { SearchBoxComponent } from './search-box';

const meta: Meta<SearchBoxComponent> = {
  title: 'Molecules/SearchBox',
  component: SearchBoxComponent,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
# Search Box Component

A versatile search box component that combines input and button atoms with debounced search functionality. Built with Tailwind CSS for consistent styling and accessibility.

## Features
- **4 Variants**: Default, Outline, Filled, Minimal
- **4 Sizes**: Small, Medium, Large, Extra Large
- **Debounced Search**: Configurable debounce time for performance
- **Interactive**: Search button, clear button, and icon click support
- **Keyboard Support**: Enter key to trigger search
- **Loading State**: Built-in loading indicator
- **Accessibility**: Proper ARIA attributes and keyboard navigation

## Usage
\`\`\`html
<app-search-box 
  placeholder="Search products..."
  variant="outline"
  size="md"
  debounceTime="300"
  (search)="onSearch($event)"
  (clear)="onClear()">
</app-search-box>
\`\`\`
        `
      }
    }
  },
  tags: ['autodocs'],
  argTypes: {
    placeholder: {
      control: 'text',
      description: 'Placeholder text for the search input'
    },
    variant: {
      control: 'select',
      options: ['default', 'outline', 'filled', 'minimal'],
      description: 'Visual variant of the search box'
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg', 'xl'],
      description: 'Size of the search box'
    },
    showButton: {
      control: 'boolean',
      description: 'Whether to show the search button'
    },
    showIcon: {
      control: 'boolean',
      description: 'Whether to show the search icon'
    },
    clearable: {
      control: 'boolean',
      description: 'Whether to show the clear button'
    },
    disabled: {
      control: 'boolean',
      description: 'Whether the search box is disabled'
    },
    loading: {
      control: 'boolean',
      description: 'Whether the search box is in loading state'
    },
    debounceTime: {
      control: { type: 'range', min: 0, max: 1000, step: 50 },
      description: 'Debounce time in milliseconds for search input'
    },
    search: {
      description: 'Event emitted when search is performed'
    },
    clear: {
      description: 'Event emitted when search is cleared'
    },
    inputChange: {
      description: 'Event emitted when input value changes'
    }
  },
};

export default meta;
type Story = StoryObj<SearchBoxComponent>;

// Basic Variants
export const Default: Story = {
  args: {
    placeholder: 'Search...',
    variant: 'default',
    size: 'md',
    showButton: true,
    showIcon: true,
    clearable: true,
    disabled: false,
    loading: false,
    debounceTime: 300,
    search: () => console.log('Search performed'),
    clear: () => console.log('Search cleared'),
    inputChange: () => console.log('Input changed')
  },
};

export const Outline: Story = {
  args: {
    placeholder: 'Search with outline...',
    variant: 'outline',
    size: 'md',
    showButton: true,
    showIcon: true,
    clearable: true,
    disabled: false,
    loading: false,
    debounceTime: 300,
    search: () => console.log('Search performed'),
    clear: () => console.log('Search cleared'),
    inputChange: () => console.log('Input changed')
  },
};

export const Filled: Story = {
  args: {
    placeholder: 'Search with filled style...',
    variant: 'filled',
    size: 'md',
    showButton: true,
    showIcon: true,
    clearable: true,
    disabled: false,
    loading: false,
    debounceTime: 300,
    search: () => console.log('Search performed'),
    clear: () => console.log('Search cleared'),
    inputChange: () => console.log('Input changed')
  },
};

export const Minimal: Story = {
  args: {
    placeholder: 'Search with minimal style...',
    variant: 'minimal',
    size: 'md',
    showButton: true,
    showIcon: true,
    clearable: true,
    disabled: false,
    loading: false,
    debounceTime: 300,
    search: () => console.log('Search performed'),
    clear: () => console.log('Search cleared'),
    inputChange: () => console.log('Input changed')
  },
};

// Size Variants
export const Small: Story = {
  args: {
    placeholder: 'Small search...',
    variant: 'default',
    size: 'sm',
    showButton: true,
    showIcon: true,
    clearable: true,
    disabled: false,
    loading: false,
    debounceTime: 300,
    search: () => console.log('Search performed'),
    clear: () => console.log('Search cleared'),
    inputChange: () => console.log('Input changed')
  },
};

export const Medium: Story = {
  args: {
    placeholder: 'Medium search...',
    variant: 'default',
    size: 'md',
    showButton: true,
    showIcon: true,
    clearable: true,
    disabled: false,
    loading: false,
    debounceTime: 300,
    search: () => console.log('Search performed'),
    clear: () => console.log('Search cleared'),
    inputChange: () => console.log('Input changed')
  },
};

export const Large: Story = {
  args: {
    placeholder: 'Large search...',
    variant: 'default',
    size: 'lg',
    showButton: true,
    showIcon: true,
    clearable: true,
    disabled: false,
    loading: false,
    debounceTime: 300,
    search: () => console.log('Search performed'),
    clear: () => console.log('Search cleared'),
    inputChange: () => console.log('Input changed')
  },
};

export const ExtraLarge: Story = {
  args: {
    placeholder: 'Extra large search...',
    variant: 'default',
    size: 'xl',
    showButton: true,
    showIcon: true,
    clearable: true,
    disabled: false,
    loading: false,
    debounceTime: 300,
    search: () => console.log('Search performed'),
    clear: () => console.log('Search cleared'),
    inputChange: () => console.log('Input changed')
  },
};

// State Variants
export const WithoutButton: Story = {
  args: {
    placeholder: 'Search without button...',
    variant: 'default',
    size: 'md',
    showButton: false,
    showIcon: true,
    clearable: true,
    disabled: false,
    loading: false,
    debounceTime: 300,
    search: () => console.log('Search performed'),
    clear: () => console.log('Search cleared'),
    inputChange: () => console.log('Input changed')
  },
};

export const WithoutIcon: Story = {
  args: {
    placeholder: 'Search without icon...',
    variant: 'default',
    size: 'md',
    showButton: true,
    showIcon: false,
    clearable: true,
    disabled: false,
    loading: false,
    debounceTime: 300,
    search: () => console.log('Search performed'),
    clear: () => console.log('Search cleared'),
    inputChange: () => console.log('Input changed')
  },
};

export const NotClearable: Story = {
  args: {
    placeholder: 'Search without clear button...',
    variant: 'default',
    size: 'md',
    showButton: true,
    showIcon: true,
    clearable: false,
    disabled: false,
    loading: false,
    debounceTime: 300,
    search: () => console.log('Search performed'),
    clear: () => console.log('Search cleared'),
    inputChange: () => console.log('Input changed')
  },
};

export const Disabled: Story = {
  args: {
    placeholder: 'Disabled search...',
    variant: 'default',
    size: 'md',
    showButton: true,
    showIcon: true,
    clearable: true,
    disabled: true,
    loading: false,
    debounceTime: 300,
    search: () => console.log('Search performed (should not fire)'),
    clear: () => console.log('Search cleared (should not fire)'),
    inputChange: () => console.log('Input changed (should not fire)')
  },
};

export const Loading: Story = {
  args: {
    placeholder: 'Loading search...',
    variant: 'default',
    size: 'md',
    showButton: true,
    showIcon: true,
    clearable: true,
    disabled: false,
    loading: true,
    debounceTime: 300,
    search: () => console.log('Search performed'),
    clear: () => console.log('Search cleared'),
    inputChange: () => console.log('Input changed')
  },
};

// Debounce Examples
export const FastDebounce: Story = {
  args: {
    placeholder: 'Fast debounce (100ms)...',
    variant: 'default',
    size: 'md',
    showButton: true,
    showIcon: true,
    clearable: true,
    disabled: false,
    loading: false,
    debounceTime: 100,
    search: () => console.log('Fast search performed'),
    clear: () => console.log('Search cleared'),
    inputChange: () => console.log('Input changed')
  },
};

export const SlowDebounce: Story = {
  args: {
    placeholder: 'Slow debounce (800ms)...',
    variant: 'default',
    size: 'md',
    showButton: true,
    showIcon: true,
    clearable: true,
    disabled: false,
    loading: false,
    debounceTime: 800,
    search: () => console.log('Slow search performed'),
    clear: () => console.log('Search cleared'),
    inputChange: () => console.log('Input changed')
  },
};

// Use Case Examples
export const ProductSearch: Story = {
  render: () => ({
    template: `
      <div class="w-80">
        <app-search-box 
          placeholder="Search products..."
          variant="outline"
          size="lg"
          debounceTime="300"
          (search)="onProductSearch($event)"
          (clear)="onClear()">
        </app-search-box>
      </div>
    `,
    props: {
      onProductSearch: (query: string) => console.log('Product search:', query),
      onClear: () => console.log('Product search cleared')
    }
  }),
  parameters: {
    docs: {
      description: {
        story: 'Example product search box for e-commerce applications.'
      }
    }
  }
};

export const UserSearch: Story = {
  render: () => ({
    template: `
      <div class="w-80">
        <app-search-box 
          placeholder="Search users..."
          variant="filled"
          size="md"
          debounceTime="500"
          (search)="onUserSearch($event)"
          (clear)="onClear()">
        </app-search-box>
      </div>
    `,
    props: {
      onUserSearch: (query: string) => console.log('User search:', query),
      onClear: () => console.log('User search cleared')
    }
  }),
  parameters: {
    docs: {
      description: {
        story: 'Example user search box for admin panels.'
      }
    }
  }
};

export const DocumentSearch: Story = {
  render: () => ({
    template: `
      <div class="w-80">
        <app-search-box 
          placeholder="Search documents..."
          variant="minimal"
          size="md"
          showButton="false"
          debounceTime="200"
          (search)="onDocumentSearch($event)"
          (clear)="onClear()">
        </app-search-box>
      </div>
    `,
    props: {
      onDocumentSearch: (query: string) => console.log('Document search:', query),
      onClear: () => console.log('Document search cleared')
    }
  }),
  parameters: {
    docs: {
      description: {
        story: 'Example document search box without button for instant search.'
      }
    }
  }
};

export const SizeComparison: Story = {
  render: () => ({
    template: `
      <div class="space-y-4 w-80">
        <div>
          <label class="block text-sm text-gray-600 mb-1">Small</label>
          <app-search-box placeholder="Small search" size="sm" (search)="onSearch()"></app-search-box>
        </div>
        <div>
          <label class="block text-sm text-gray-600 mb-1">Medium</label>
          <app-search-box placeholder="Medium search" size="md" (search)="onSearch()"></app-search-box>
        </div>
        <div>
          <label class="block text-sm text-gray-600 mb-1">Large</label>
          <app-search-box placeholder="Large search" size="lg" (search)="onSearch()"></app-search-box>
        </div>
        <div>
          <label class="block text-sm text-gray-600 mb-1">Extra Large</label>
          <app-search-box placeholder="Extra large search" size="xl" (search)="onSearch()"></app-search-box>
        </div>
      </div>
    `,
    props: {
      onSearch: () => console.log('Size comparison search performed')
    }
  }),
  parameters: {
    docs: {
      description: {
        story: 'Visual comparison of all search box sizes.'
      }
    }
  }
};

export const VariantShowcase: Story = {
  render: () => ({
    template: `
      <div class="space-y-4 w-80">
        <div>
          <label class="block text-sm text-gray-600 mb-1">Default</label>
          <app-search-box placeholder="Default variant" variant="default" (search)="onSearch()"></app-search-box>
        </div>
        <div>
          <label class="block text-sm text-gray-600 mb-1">Outline</label>
          <app-search-box placeholder="Outline variant" variant="outline" (search)="onSearch()"></app-search-box>
        </div>
        <div>
          <label class="block text-sm text-gray-600 mb-1">Filled</label>
          <app-search-box placeholder="Filled variant" variant="filled" (search)="onSearch()"></app-search-box>
        </div>
        <div>
          <label class="block text-sm text-gray-600 mb-1">Minimal</label>
          <app-search-box placeholder="Minimal variant" variant="minimal" (search)="onSearch()"></app-search-box>
        </div>
      </div>
    `,
    props: {
      onSearch: () => console.log('Variant showcase search performed')
    }
  }),
  parameters: {
    docs: {
      description: {
        story: 'Complete showcase of all search box variants.'
      }
    }
  }
};

export const ConfigurationExamples: Story = {
  render: () => ({
    template: `
      <div class="space-y-4 w-80">
        <div>
          <label class="block text-sm text-gray-600 mb-1">With Button & Icon</label>
          <app-search-box 
            placeholder="Full featured search" 
            showButton="true" 
            showIcon="true" 
            clearable="true"
            (search)="onSearch()">
          </app-search-box>
        </div>
        <div>
          <label class="block text-sm text-gray-600 mb-1">Icon Only</label>
          <app-search-box 
            placeholder="Icon only search" 
            showButton="false" 
            showIcon="true" 
            clearable="true"
            (search)="onSearch()">
          </app-search-box>
        </div>
        <div>
          <label class="block text-sm text-gray-600 mb-1">Button Only</label>
          <app-search-box 
            placeholder="Button only search" 
            showButton="true" 
            showIcon="false" 
            clearable="true"
            (search)="onSearch()">
          </app-search-box>
        </div>
        <div>
          <label class="block text-sm text-gray-600 mb-1">Minimal</label>
          <app-search-box 
            placeholder="Minimal search" 
            showButton="false" 
            showIcon="false" 
            clearable="false"
            (search)="onSearch()">
          </app-search-box>
        </div>
      </div>
    `,
    props: {
      onSearch: () => console.log('Configuration example search performed')
    }
  }),
  parameters: {
    docs: {
      description: {
        story: 'Examples of different search box configurations.'
      }
    }
  }
};
