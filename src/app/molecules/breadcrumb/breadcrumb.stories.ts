import type { Meta, StoryObj } from '@storybook/angular';
import { BreadcrumbComponent, BreadcrumbItem } from './breadcrumb';

const meta: Meta<BreadcrumbComponent> = {
  title: 'Molecules/Breadcrumb',
  component: BreadcrumbComponent,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
# Breadcrumb Component

A navigation breadcrumb component for showing the current page's location within a site hierarchy. Built with Tailwind CSS for consistent styling and accessibility.

## Features
- **Hierarchical Navigation**: Shows the path from root to current page
- **Clickable Links**: Previous levels are clickable for navigation
- **Active State**: Current page is highlighted and not clickable
- **Accessibility**: Proper ARIA labels and semantic HTML
- **Responsive**: Adapts to different screen sizes

## Usage
\`\`\`html
<app-breadcrumb 
  [items]="breadcrumbItems"
  (itemClick)="onBreadcrumbClick($event)">
</app-breadcrumb>
\`\`\`
        `
      }
    }
  },
  tags: ['autodocs'],
  argTypes: {
    items: {
      control: 'object',
      description: 'Array of breadcrumb items with label, url, and active properties'
    },
    itemClick: {
      description: 'Event emitted when a breadcrumb item is clicked'
    }
  },
};

export default meta;
type Story = StoryObj<BreadcrumbComponent>;

// Basic Examples
export const Simple: Story = {
  args: {
    items: [
      { label: 'Home', url: '/' },
      { label: 'Products', url: '/products' },
      { label: 'Electronics', active: true }
    ],
    itemClick: (event: {item: BreadcrumbItem, index: number}) => console.log('Breadcrumb clicked:', event)
  },
};

export const LongPath: Story = {
  args: {
    items: [
      { label: 'Home', url: '/' },
      { label: 'Products', url: '/products' },
      { label: 'Electronics', url: '/products/electronics' },
      { label: 'Computers', url: '/products/electronics/computers' },
      { label: 'Laptops', url: '/products/electronics/computers/laptops' },
      { label: 'Gaming Laptops', active: true }
    ],
    itemClick: (event: {item: BreadcrumbItem, index: number}) => console.log('Breadcrumb clicked:', event)
  },
};

export const ShortPath: Story = {
  args: {
    items: [
      { label: 'Home', url: '/' },
      { label: 'About', active: true }
    ],
    itemClick: (event: {item: BreadcrumbItem, index: number}) => console.log('Breadcrumb clicked:', event)
  },
};

export const SingleItem: Story = {
  args: {
    items: [
      { label: 'Home', active: true }
    ],
    itemClick: (event: {item: BreadcrumbItem, index: number}) => console.log('Breadcrumb clicked:', event)
  },
};

// Use Case Examples
export const EcommerceSite: Story = {
  render: () => ({
    template: `
      <div class="w-80">
        <app-breadcrumb 
          [items]="ecommerceItems"
          (itemClick)="onBreadcrumbClick($event)">
        </app-breadcrumb>
      </div>
    `,
    props: {
      ecommerceItems: [
        { label: 'Home', url: '/' },
        { label: 'Shop', url: '/shop' },
        { label: 'Women', url: '/shop/women' },
        { label: 'Clothing', url: '/shop/women/clothing' },
        { label: 'Dresses', url: '/shop/women/clothing/dresses' },
        { label: 'Summer Dresses', active: true }
      ],
      onBreadcrumbClick: (event: {item: BreadcrumbItem, index: number}) => console.log('Ecommerce breadcrumb clicked:', event)
    }
  }),
  parameters: {
    docs: {
      description: {
        story: 'Example breadcrumb for an e-commerce site with deep category navigation.'
      }
    }
  }
};

export const DocumentationSite: Story = {
  render: () => ({
    template: `
      <div class="w-80">
        <app-breadcrumb 
          [items]="docsItems"
          (itemClick)="onBreadcrumbClick($event)">
        </app-breadcrumb>
      </div>
    `,
    props: {
      docsItems: [
        { label: 'Home', url: '/' },
        { label: 'Documentation', url: '/docs' },
        { label: 'API Reference', url: '/docs/api' },
        { label: 'Components', url: '/docs/api/components' },
        { label: 'Button', active: true }
      ],
      onBreadcrumbClick: (event: {item: BreadcrumbItem, index: number}) => console.log('Documentation breadcrumb clicked:', event)
    }
  }),
  parameters: {
    docs: {
      description: {
        story: 'Example breadcrumb for a documentation site with API reference navigation.'
      }
    }
  }
};

export const AdminPanel: Story = {
  render: () => ({
    template: `
      <div class="w-80">
        <app-breadcrumb 
          [items]="adminItems"
          (itemClick)="onBreadcrumbClick($event)">
        </app-breadcrumb>
      </div>
    `,
    props: {
      adminItems: [
        { label: 'Dashboard', url: '/admin' },
        { label: 'Users', url: '/admin/users' },
        { label: 'User Management', url: '/admin/users/management' },
        { label: 'Edit User', active: true }
      ],
      onBreadcrumbClick: (event: {item: BreadcrumbItem, index: number}) => console.log('Admin breadcrumb clicked:', event)
    }
  }),
  parameters: {
    docs: {
      description: {
        story: 'Example breadcrumb for an admin panel with user management navigation.'
      }
    }
  }
};

export const BlogSite: Story = {
  render: () => ({
    template: `
      <div class="w-80">
        <app-breadcrumb 
          [items]="blogItems"
          (itemClick)="onBreadcrumbClick($event)">
        </app-breadcrumb>
      </div>
    `,
    props: {
      blogItems: [
        { label: 'Home', url: '/' },
        { label: 'Blog', url: '/blog' },
        { label: 'Technology', url: '/blog/technology' },
        { label: 'Web Development', url: '/blog/technology/web-development' },
        { label: 'Getting Started with Angular', active: true }
      ],
      onBreadcrumbClick: (event: {item: BreadcrumbItem, index: number}) => console.log('Blog breadcrumb clicked:', event)
    }
  }),
  parameters: {
    docs: {
      description: {
        story: 'Example breadcrumb for a blog site with category and post navigation.'
      }
    }
  }
};

export const FileSystem: Story = {
  render: () => ({
    template: `
      <div class="w-80">
        <app-breadcrumb 
          [items]="fileSystemItems"
          (itemClick)="onBreadcrumbClick($event)">
        </app-breadcrumb>
      </div>
    `,
    props: {
      fileSystemItems: [
        { label: 'C:', url: '/c' },
        { label: 'Users', url: '/c/users' },
        { label: 'John', url: '/c/users/john' },
        { label: 'Documents', url: '/c/users/john/documents' },
        { label: 'Projects', url: '/c/users/john/documents/projects' },
        { label: 'my-app', active: true }
      ],
      onBreadcrumbClick: (event: {item: BreadcrumbItem, index: number}) => console.log('File system breadcrumb clicked:', event)
    }
  }),
  parameters: {
    docs: {
      description: {
        story: 'Example breadcrumb for a file system navigation interface.'
      }
    }
  }
};

export const PathLengthComparison: Story = {
  render: () => ({
    template: `
      <div class="space-y-4 w-80">
        <div>
          <h4 class="text-sm font-medium text-gray-700 mb-2">Short Path</h4>
          <app-breadcrumb 
            [items]="shortPath"
            (itemClick)="onBreadcrumbClick($event)">
          </app-breadcrumb>
        </div>
        <div>
          <h4 class="text-sm font-medium text-gray-700 mb-2">Medium Path</h4>
          <app-breadcrumb 
            [items]="mediumPath"
            (itemClick)="onBreadcrumbClick($event)">
          </app-breadcrumb>
        </div>
        <div>
          <h4 class="text-sm font-medium text-gray-700 mb-2">Long Path</h4>
          <app-breadcrumb 
            [items]="longPath"
            (itemClick)="onBreadcrumbClick($event)">
          </app-breadcrumb>
        </div>
      </div>
    `,
    props: {
      shortPath: [
        { label: 'Home', url: '/' },
        { label: 'About', active: true }
      ],
      mediumPath: [
        { label: 'Home', url: '/' },
        { label: 'Products', url: '/products' },
        { label: 'Electronics', url: '/products/electronics' },
        { label: 'Laptops', active: true }
      ],
      longPath: [
        { label: 'Home', url: '/' },
        { label: 'Products', url: '/products' },
        { label: 'Electronics', url: '/products/electronics' },
        { label: 'Computers', url: '/products/electronics/computers' },
        { label: 'Laptops', url: '/products/electronics/computers/laptops' },
        { label: 'Gaming Laptops', url: '/products/electronics/computers/laptops/gaming' },
        { label: 'High-End Gaming Laptops', active: true }
      ],
      onBreadcrumbClick: (event: {item: BreadcrumbItem, index: number}) => console.log('Path comparison breadcrumb clicked:', event)
    }
  }),
  parameters: {
    docs: {
      description: {
        story: 'Comparison of breadcrumbs with different path lengths.'
      }
    }
  }
};

export const InteractiveExample: Story = {
  render: () => ({
    template: `
      <div class="space-y-4 w-80">
        <div>
          <h4 class="text-sm font-medium text-gray-700 mb-2">Current Path</h4>
          <app-breadcrumb 
            [items]="currentPath"
            (itemClick)="onBreadcrumbClick($event)">
          </app-breadcrumb>
        </div>
        <div class="text-sm text-gray-600">
          <p>Click on any breadcrumb item to navigate. The last item (current page) is not clickable.</p>
        </div>
      </div>
    `,
    props: {
      currentPath: [
        { label: 'Home', url: '/' },
        { label: 'Dashboard', url: '/dashboard' },
        { label: 'Analytics', url: '/dashboard/analytics' },
        { label: 'Reports', url: '/dashboard/analytics/reports' },
        { label: 'Monthly Report', active: true }
      ],
      onBreadcrumbClick: (event: {item: BreadcrumbItem, index: number}) => {
        console.log('Navigating to:', event.item.url);
        alert(`Navigating to: ${event.item.url}`);
      }
    }
  }),
  parameters: {
    docs: {
      description: {
        story: 'Interactive example showing breadcrumb navigation functionality.'
      }
    }
  }
};
