import type { Meta, StoryObj } from '@storybook/angular';
import { PaginationComponent } from './pagination';

const meta: Meta<PaginationComponent> = {
  title: 'Molecules/Pagination',
  component: PaginationComponent,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
# Pagination Component

A versatile pagination component for navigating through large datasets. Built with Tailwind CSS for consistent styling and accessibility.

## Features
- **Smart Page Display**: Shows ellipsis for large page counts
- **Navigation Controls**: Previous/Next buttons with proper disabled states
- **Item Information**: Optional display of current range and total items
- **Responsive**: Adapts to different screen sizes
- **Accessibility**: Proper ARIA labels and keyboard navigation
- **Configurable**: Customizable visible pages and items per page

## Usage
\`\`\`html
<app-pagination 
  [currentPage]="currentPage"
  [totalPages]="totalPages"
  [totalItems]="totalItems"
  [itemsPerPage]="itemsPerPage"
  [showInfo]="true"
  (pageChange)="onPageChange($event)">
</app-pagination>
\`\`\`
        `
      }
    }
  },
  tags: ['autodocs'],
  argTypes: {
    currentPage: {
      control: { type: 'range', min: 1, max: 20, step: 1 },
      description: 'Current active page number'
    },
    totalPages: {
      control: { type: 'range', min: 1, max: 20, step: 1 },
      description: 'Total number of pages'
    },
    totalItems: {
      control: { type: 'range', min: 0, max: 1000, step: 10 },
      description: 'Total number of items across all pages'
    },
    itemsPerPage: {
      control: { type: 'range', min: 5, max: 50, step: 5 },
      description: 'Number of items per page'
    },
    showInfo: {
      control: 'boolean',
      description: 'Whether to show the item range information'
    },
    maxVisiblePages: {
      control: { type: 'range', min: 3, max: 10, step: 1 },
      description: 'Maximum number of page buttons to show'
    },
    pageChange: {
      description: 'Event emitted when page changes'
    }
  },
};

export default meta;
type Story = StoryObj<PaginationComponent>;

// Basic Examples
export const Simple: Story = {
  args: {
    currentPage: 1,
    totalPages: 5,
    totalItems: 50,
    itemsPerPage: 10,
    showInfo: true,
    maxVisiblePages: 5,
    pageChange: (page: number) => console.log('Page changed to:', page)
  },
};

export const FirstPage: Story = {
  args: {
    currentPage: 1,
    totalPages: 10,
    totalItems: 100,
    itemsPerPage: 10,
    showInfo: true,
    maxVisiblePages: 5,
    pageChange: (page: number) => console.log('Page changed to:', page)
  },
};

export const MiddlePage: Story = {
  args: {
    currentPage: 5,
    totalPages: 10,
    totalItems: 100,
    itemsPerPage: 10,
    showInfo: true,
    maxVisiblePages: 5,
    pageChange: (page: number) => console.log('Page changed to:', page)
  },
};

export const LastPage: Story = {
  args: {
    currentPage: 10,
    totalPages: 10,
    totalItems: 100,
    itemsPerPage: 10,
    showInfo: true,
    maxVisiblePages: 5,
    pageChange: (page: number) => console.log('Page changed to:', page)
  },
};

export const ManyPages: Story = {
  args: {
    currentPage: 15,
    totalPages: 50,
    totalItems: 500,
    itemsPerPage: 10,
    showInfo: true,
    maxVisiblePages: 5,
    pageChange: (page: number) => console.log('Page changed to:', page)
  },
};

export const WithoutInfo: Story = {
  args: {
    currentPage: 3,
    totalPages: 8,
    totalItems: 80,
    itemsPerPage: 10,
    showInfo: false,
    maxVisiblePages: 5,
    pageChange: (page: number) => console.log('Page changed to:', page)
  },
};

export const SinglePage: Story = {
  args: {
    currentPage: 1,
    totalPages: 1,
    totalItems: 5,
    itemsPerPage: 10,
    showInfo: true,
    maxVisiblePages: 5,
    pageChange: (page: number) => console.log('Page changed to:', page)
  },
};

export const TwoPages: Story = {
  args: {
    currentPage: 1,
    totalPages: 2,
    totalItems: 15,
    itemsPerPage: 10,
    showInfo: true,
    maxVisiblePages: 5,
    pageChange: (page: number) => console.log('Page changed to:', page)
  },
};

// Use Case Examples
export const EcommerceProducts: Story = {
  render: () => ({
    template: `
      <div class="w-80">
        <app-pagination 
          [currentPage]="currentPage"
          [totalPages]="totalPages"
          [totalItems]="totalItems"
          [itemsPerPage]="itemsPerPage"
          [showInfo]="true"
          (pageChange)="onPageChange($event)">
        </app-pagination>
      </div>
    `,
    props: {
      currentPage: 3,
      totalPages: 12,
      totalItems: 120,
      itemsPerPage: 10,
      onPageChange: (page: number) => console.log('Ecommerce page changed to:', page)
    }
  }),
  parameters: {
    docs: {
      description: {
        story: 'Example pagination for an e-commerce product listing.'
      }
    }
  }
};

export const BlogPosts: Story = {
  render: () => ({
    template: `
      <div class="w-80">
        <app-pagination 
          [currentPage]="currentPage"
          [totalPages]="totalPages"
          [totalItems]="totalItems"
          [itemsPerPage]="itemsPerPage"
          [showInfo]="true"
          (pageChange)="onPageChange($event)">
        </app-pagination>
      </div>
    `,
    props: {
      currentPage: 2,
      totalPages: 8,
      totalItems: 75,
      itemsPerPage: 10,
      onPageChange: (page: number) => console.log('Blog page changed to:', page)
    }
  }),
  parameters: {
    docs: {
      description: {
        story: 'Example pagination for a blog post listing.'
      }
    }
  }
};

export const UserManagement: Story = {
  render: () => ({
    template: `
      <div class="w-80">
        <app-pagination 
          [currentPage]="currentPage"
          [totalPages]="totalPages"
          [totalItems]="totalItems"
          [itemsPerPage]="itemsPerPage"
          [showInfo]="true"
          (pageChange)="onPageChange($event)">
        </app-pagination>
      </div>
    `,
    props: {
      currentPage: 1,
      totalPages: 25,
      totalItems: 250,
      itemsPerPage: 10,
      onPageChange: (page: number) => console.log('User management page changed to:', page)
    }
  }),
  parameters: {
    docs: {
      description: {
        story: 'Example pagination for a user management interface.'
      }
    }
  }
};

export const SearchResults: Story = {
  render: () => ({
    template: `
      <div class="w-80">
        <app-pagination 
          [currentPage]="currentPage"
          [totalPages]="totalPages"
          [totalItems]="totalItems"
          [itemsPerPage]="itemsPerPage"
          [showInfo]="true"
          (pageChange)="onPageChange($event)">
        </app-pagination>
      </div>
    `,
    props: {
      currentPage: 7,
      totalPages: 15,
      totalItems: 150,
      itemsPerPage: 10,
      onPageChange: (page: number) => console.log('Search results page changed to:', page)
    }
  }),
  parameters: {
    docs: {
      description: {
        story: 'Example pagination for search results.'
      }
    }
  }
};

export const PageCountComparison: Story = {
  render: () => ({
    template: `
      <div class="space-y-6 w-80">
        <div>
          <h4 class="text-sm font-medium text-gray-700 mb-2">Few Pages (5 total)</h4>
          <app-pagination 
            [currentPage]="3"
            [totalPages]="5"
            [totalItems]="50"
            [itemsPerPage]="10"
            [showInfo]="true"
            (pageChange)="onPageChange($event)">
          </app-pagination>
        </div>
        <div>
          <h4 class="text-sm font-medium text-gray-700 mb-2">Many Pages (20 total)</h4>
          <app-pagination 
            [currentPage]="10"
            [totalPages]="20"
            [totalItems]="200"
            [itemsPerPage]="10"
            [showInfo]="true"
            (pageChange)="onPageChange($event)">
          </app-pagination>
        </div>
        <div>
          <h4 class="text-sm font-medium text-gray-700 mb-2">Very Many Pages (100 total)</h4>
          <app-pagination 
            [currentPage]="50"
            [totalPages]="100"
            [totalItems]="1000"
            [itemsPerPage]="10"
            [showInfo]="true"
            (pageChange)="onPageChange($event)">
          </app-pagination>
        </div>
      </div>
    `,
    props: {
      onPageChange: (page: number) => console.log('Page count comparison - page changed to:', page)
    }
  }),
  parameters: {
    docs: {
      description: {
        story: 'Comparison of pagination with different numbers of total pages.'
      }
    }
  }
};

export const ItemsPerPageComparison: Story = {
  render: () => ({
    template: `
      <div class="space-y-6 w-80">
        <div>
          <h4 class="text-sm font-medium text-gray-700 mb-2">10 Items Per Page</h4>
          <app-pagination 
            [currentPage]="2"
            [totalPages]="10"
            [totalItems]="100"
            [itemsPerPage]="10"
            [showInfo]="true"
            (pageChange)="onPageChange($event)">
          </app-pagination>
        </div>
        <div>
          <h4 class="text-sm font-medium text-gray-700 mb-2">25 Items Per Page</h4>
          <app-pagination 
            [currentPage]="2"
            [totalPages]="4"
            [totalItems]="100"
            [itemsPerPage]="25"
            [showInfo]="true"
            (pageChange)="onPageChange($event)">
          </app-pagination>
        </div>
        <div>
          <h4 class="text-sm font-medium text-gray-700 mb-2">50 Items Per Page</h4>
          <app-pagination 
            [currentPage]="1"
            [totalPages]="2"
            [totalItems]="100"
            [itemsPerPage]="50"
            [showInfo]="true"
            (pageChange)="onPageChange($event)">
          </app-pagination>
        </div>
      </div>
    `,
    props: {
      onPageChange: (page: number) => console.log('Items per page comparison - page changed to:', page)
    }
  }),
  parameters: {
    docs: {
      description: {
        story: 'Comparison of pagination with different items per page settings.'
      }
    }
  }
};

export const MaxVisiblePagesComparison: Story = {
  render: () => ({
    template: `
      <div class="space-y-6 w-80">
        <div>
          <h4 class="text-sm font-medium text-gray-700 mb-2">3 Max Visible Pages</h4>
          <app-pagination 
            [currentPage]="5"
            [totalPages]="20"
            [totalItems]="200"
            [itemsPerPage]="10"
            [maxVisiblePages]="3"
            [showInfo]="true"
            (pageChange)="onPageChange($event)">
          </app-pagination>
        </div>
        <div>
          <h4 class="text-sm font-medium text-gray-700 mb-2">5 Max Visible Pages</h4>
          <app-pagination 
            [currentPage]="5"
            [totalPages]="20"
            [totalItems]="200"
            [itemsPerPage]="10"
            [maxVisiblePages]="5"
            [showInfo]="true"
            (pageChange)="onPageChange($event)">
          </app-pagination>
        </div>
        <div>
          <h4 class="text-sm font-medium text-gray-700 mb-2">7 Max Visible Pages</h4>
          <app-pagination 
            [currentPage]="5"
            [totalPages]="20"
            [totalItems]="200"
            [itemsPerPage]="10"
            [maxVisiblePages]="7"
            [showInfo]="true"
            (pageChange)="onPageChange($event)">
          </app-pagination>
        </div>
      </div>
    `,
    props: {
      onPageChange: (page: number) => console.log('Max visible pages comparison - page changed to:', page)
    }
  }),
  parameters: {
    docs: {
      description: {
        story: 'Comparison of pagination with different maximum visible pages settings.'
      }
    }
  }
};

export const InteractiveExample: Story = {
  render: () => ({
    template: `
      <div class="space-y-4 w-80">
        <div>
          <h4 class="text-sm font-medium text-gray-700 mb-2">Interactive Pagination</h4>
          <app-pagination 
            [currentPage]="currentPage"
            [totalPages]="totalPages"
            [totalItems]="totalItems"
            [itemsPerPage]="itemsPerPage"
            [showInfo]="true"
            (pageChange)="onPageChange($event)">
          </app-pagination>
        </div>
        <div class="text-sm text-gray-600">
          <p>Current page: {{ currentPage }} of {{ totalPages }}</p>
          <p>Showing items {{ startItem }} to {{ endItem }} of {{ totalItems }}</p>
        </div>
      </div>
    `,
    props: {
      currentPage: 3,
      totalPages: 8,
      totalItems: 80,
      itemsPerPage: 10,
      startItem: 21,
      endItem: 30,
      onPageChange: (page: number) => {
        console.log('Interactive pagination - page changed to:', page);
        alert(`Navigating to page ${page}`);
      }
    }
  }),
  parameters: {
    docs: {
      description: {
        story: 'Interactive example showing pagination functionality with current state display.'
      }
    }
  }
};
