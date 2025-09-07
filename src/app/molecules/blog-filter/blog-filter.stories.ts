import type { Meta, StoryObj } from '@storybook/angular';
import { BlogFilterComponent } from './blog-filter.component';

const meta: Meta<BlogFilterComponent> = {
  title: 'Molecules/BlogFilter',
  component: BlogFilterComponent,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
# Blog Filter Component

A comprehensive blog filter component for searching and filtering blog posts. Built with Tailwind CSS for consistent styling.

## Features
- **Search Functionality**: Text search across blog posts
- **Category Filter**: Filter posts by category
- **Date Range**: Filter posts by publication date range
- **Sort Options**: Sort posts by various criteria
- **Clear Filters**: Reset all filters to default values
- **Real-time Updates**: Emits filter changes as user types
- **Responsive Design**: Adapts to different screen sizes

## Usage
\`\`\`html
<app-blog-filter (filterChange)="onFilterChange($event)"></app-blog-filter>
\`\`\`
        `
      }
    }
  },
  tags: ['autodocs'],
  argTypes: {
    filterChange: {
      description: 'Event emitted when filter values change'
    }
  },
};

export default meta;
type Story = StoryObj<BlogFilterComponent>;

// Basic Examples
export const Default: Story = {
  args: {
    filterChange: (filters: any) => console.log('Filter changed:', filters)
  },
};

export const WithInitialFilters: Story = {
  render: () => ({
    template: `
      <app-blog-filter (filterChange)="onFilterChange($event)"></app-blog-filter>
    `,
    props: {
      onFilterChange: (filters: any) => {
        console.log('Filter changed:', filters);
        alert(`Filters applied:\nSearch: ${filters.searchTerm}\nCategory: ${filters.category}\nSort: ${filters.sortBy}`);
      }
    }
  }),
  parameters: {
    docs: {
      description: {
        story: 'Example with interactive filter change handling.'
      }
    }
  }
};

// Use Case Examples
export const BlogPage: Story = {
  render: () => ({
    template: `
      <div class="max-w-4xl mx-auto">
        <div class="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div class="lg:col-span-1">
            <app-blog-filter (filterChange)="onFilterChange($event)"></app-blog-filter>
          </div>
          <div class="lg:col-span-3">
            <div class="bg-white p-6 rounded-lg shadow-md">
              <h2 class="text-2xl font-bold text-gray-900 mb-4">Blog Posts</h2>
              <p class="text-gray-600">Filtered blog posts will appear here based on your selected filters.</p>
            </div>
          </div>
        </div>
      </div>
    `,
    props: {
      onFilterChange: (filters: any) => {
        console.log('Blog page filter changed:', filters);
      }
    }
  }),
  parameters: {
    docs: {
      description: {
        story: 'Example of blog filter in a typical blog page layout.'
      }
    }
  }
};

export const SidebarFilter: Story = {
  render: () => ({
    template: `
      <div class="max-w-6xl mx-auto">
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div class="lg:col-span-1">
            <div class="sticky top-4">
              <app-blog-filter (filterChange)="onFilterChange($event)"></app-blog-filter>
            </div>
          </div>
          <div class="lg:col-span-2">
            <div class="space-y-6">
              <div class="bg-white p-6 rounded-lg shadow-md">
                <h3 class="text-xl font-semibold text-gray-900 mb-2">Getting Started with Angular 20</h3>
                <p class="text-gray-600 mb-4">Learn the fundamentals of Angular 20 and how to build modern web applications.</p>
                <div class="flex items-center justify-between">
                  <span class="text-sm text-blue-600 bg-blue-100 px-2 py-1 rounded-full">Technology</span>
                  <span class="text-sm text-gray-500">Jan 15, 2024</span>
                </div>
              </div>
              <div class="bg-white p-6 rounded-lg shadow-md">
                <h3 class="text-xl font-semibold text-gray-900 mb-2">Building Responsive UIs with Tailwind CSS</h3>
                <p class="text-gray-600 mb-4">Discover how to create beautiful and responsive user interfaces using Tailwind CSS.</p>
                <div class="flex items-center justify-between">
                  <span class="text-sm text-green-600 bg-green-100 px-2 py-1 rounded-full">Design</span>
                  <span class="text-sm text-gray-500">Jan 12, 2024</span>
                </div>
              </div>
              <div class="bg-white p-6 rounded-lg shadow-md">
                <h3 class="text-xl font-semibold text-gray-900 mb-2">TypeScript Best Practices</h3>
                <p class="text-gray-600 mb-4">Explore advanced TypeScript patterns and best practices for building maintainable applications.</p>
                <div class="flex items-center justify-between">
                  <span class="text-sm text-purple-600 bg-purple-100 px-2 py-1 rounded-full">Development</span>
                  <span class="text-sm text-gray-500">Jan 10, 2024</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `,
    props: {
      onFilterChange: (filters: any) => {
        console.log('Sidebar filter changed:', filters);
      }
    }
  }),
  parameters: {
    docs: {
      description: {
        story: 'Example of blog filter in a sidebar layout with sample blog posts.'
      }
    }
  }
};

export const MobileLayout: Story = {
  render: () => ({
    template: `
      <div class="max-w-md mx-auto">
        <div class="space-y-4">
          <div class="bg-white p-4 rounded-lg shadow-md">
            <h2 class="text-xl font-bold text-gray-900 mb-4">Blog Posts</h2>
            <p class="text-gray-600 text-sm">Use the filter below to find specific posts.</p>
          </div>
          <app-blog-filter (filterChange)="onFilterChange($event)"></app-blog-filter>
          <div class="bg-white p-4 rounded-lg shadow-md">
            <h3 class="text-lg font-semibold text-gray-900 mb-2">Sample Post</h3>
            <p class="text-gray-600 text-sm mb-3">This is a sample blog post that would be filtered based on your selections.</p>
            <div class="flex items-center justify-between">
              <span class="text-xs text-blue-600 bg-blue-100 px-2 py-1 rounded-full">Technology</span>
              <span class="text-xs text-gray-500">Jan 15, 2024</span>
            </div>
          </div>
        </div>
      </div>
    `,
    props: {
      onFilterChange: (filters: any) => {
        console.log('Mobile filter changed:', filters);
      }
    }
  }),
  parameters: {
    docs: {
      description: {
        story: 'Example of blog filter in a mobile-friendly layout.'
      }
    }
  }
};

export const InteractiveExample: Story = {
  render: () => ({
    template: `
      <div class="max-w-2xl mx-auto">
        <div class="mb-4 p-4 bg-gray-50 rounded-lg">
          <h4 class="font-medium text-gray-900 mb-2">Interactive Blog Filter</h4>
          <p class="text-sm text-gray-600">Try changing the filters below to see the real-time updates.</p>
        </div>
        <app-blog-filter (filterChange)="onFilterChange($event)"></app-blog-filter>
        <div class="mt-4 p-4 bg-blue-50 rounded-lg">
          <h5 class="font-medium text-blue-900 mb-2">Current Filters:</h5>
          <pre class="text-sm text-blue-800">{{ currentFilters | json }}</pre>
        </div>
      </div>
    `,
    props: {
      currentFilters: {},
      onFilterChange: (filters: any) => {
        console.log('Interactive filter changed:', filters);
        // In a real app, you would update the component state here
        alert(`Filters updated:\n${JSON.stringify(filters, null, 2)}`);
      }
    }
  }),
  parameters: {
    docs: {
      description: {
        story: 'Interactive example showing real-time filter updates with current state display.'
      }
    }
  }
};

export const ResponsiveExample: Story = {
  render: () => ({
    template: `
      <div class="w-full">
        <div class="mb-4 p-4 bg-gray-50 rounded-lg">
          <h4 class="font-medium text-gray-900 mb-2">Responsive Blog Filter</h4>
          <p class="text-sm text-gray-600">This example shows how the blog filter adapts to different screen sizes. Try resizing your browser window to see the responsive behavior.</p>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div class="lg:col-span-1">
            <app-blog-filter (filterChange)="onFilterChange($event)"></app-blog-filter>
          </div>
          <div class="lg:col-span-2">
            <div class="bg-white p-6 rounded-lg shadow-md">
              <h3 class="text-lg font-semibold text-gray-900 mb-2">Filtered Results</h3>
              <p class="text-gray-600">Blog posts matching your filters will appear here.</p>
            </div>
          </div>
        </div>
      </div>
    `,
    props: {
      onFilterChange: (filters: any) => {
        console.log('Responsive filter changed:', filters);
      }
    }
  }),
  parameters: {
    docs: {
      description: {
        story: 'Example demonstrating responsive design behavior across different screen sizes.'
      }
    }
  }
};
