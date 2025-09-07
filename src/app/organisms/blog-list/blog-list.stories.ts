import type { Meta, StoryObj } from '@storybook/angular';
import { BlogListComponent, BlogPost } from './blog-list.component';

const meta: Meta<BlogListComponent> = {
  title: 'Organisms/BlogList',
  component: BlogListComponent,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: `
# Blog List Component

A comprehensive blog listing component that displays blog posts in either grid or list view. Built with Tailwind CSS for consistent styling and accessibility.

## Features
- **Dual View Modes**: Grid and list layouts for different user preferences
- **Blog Post Cards**: Rich display of post information including title, excerpt, image, category, author, and date
- **Tag Support**: Display of post tags in list view
- **Empty State**: User-friendly message when no posts are available
- **Load More**: Pagination support for large post collections
- **Responsive**: Adapts to different screen sizes
- **Accessibility**: Proper ARIA labels and keyboard navigation

## Usage
\`\`\`html
<app-blog-list 
  [blogPosts]="blogPosts"
  [hasMorePosts]="hasMorePosts"
  [viewMode]="viewMode"
  (postClick)="onPostClick($event)"
  (viewModeChange)="onViewModeChange($event)"
  (loadMore)="onLoadMore()">
</app-blog-list>
\`\`\`
        `
      }
    }
  },
  tags: ['autodocs'],
  argTypes: {
    blogPosts: {
      control: 'object',
      description: 'Array of blog posts to display'
    },
    hasMorePosts: {
      control: 'boolean',
      description: 'Whether there are more posts to load'
    },
    viewMode: {
      control: 'select',
      options: ['grid', 'list'],
      description: 'Display mode for the blog posts'
    },
    postClick: {
      description: 'Event emitted when a blog post is clicked'
    },
    viewModeChange: {
      description: 'Event emitted when view mode changes'
    },
    loadMore: {
      description: 'Event emitted when load more button is clicked'
    }
  },
};

export default meta;
type Story = StoryObj<BlogListComponent>;

// Sample blog posts data
const sampleBlogPosts: BlogPost[] = [
  {
    id: 1,
    title: 'Getting Started with Angular 20',
    excerpt: 'Learn the fundamentals of Angular 20 and how to build modern web applications with the latest features and improvements.',
    content: 'Full content here...',
    imageUrl: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&h=250&fit=crop',
    category: 'Technology',
    author: 'John Doe',
    date: new Date('2024-01-15'),
    tags: ['Angular', 'Web Development', 'JavaScript'],
    readTime: 5
  },
  {
    id: 2,
    title: 'Building Responsive UIs with Tailwind CSS',
    excerpt: 'Discover how to create beautiful and responsive user interfaces using Tailwind CSS utility classes.',
    content: 'Full content here...',
    imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=250&fit=crop',
    category: 'Design',
    author: 'Jane Smith',
    date: new Date('2024-01-12'),
    tags: ['CSS', 'Design', 'Responsive'],
    readTime: 8
  },
  {
    id: 3,
    title: 'TypeScript Best Practices for Large Applications',
    excerpt: 'Explore advanced TypeScript patterns and best practices for building maintainable large-scale applications.',
    content: 'Full content here...',
    imageUrl: 'https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=400&h=250&fit=crop',
    category: 'Development',
    author: 'Mike Johnson',
    date: new Date('2024-01-10'),
    tags: ['TypeScript', 'Best Practices', 'Architecture'],
    readTime: 12
  },
  {
    id: 4,
    title: 'Introduction to Storybook for Component Development',
    excerpt: 'Learn how to use Storybook to develop, test, and document your UI components in isolation.',
    content: 'Full content here...',
    imageUrl: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=400&h=250&fit=crop',
    category: 'Tools',
    author: 'Sarah Wilson',
    date: new Date('2024-01-08'),
    tags: ['Storybook', 'Components', 'Development'],
    readTime: 6
  },
  {
    id: 5,
    title: 'Modern JavaScript ES2024 Features',
    excerpt: 'Stay up to date with the latest JavaScript features and how they can improve your development workflow.',
    content: 'Full content here...',
    imageUrl: 'https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?w=400&h=250&fit=crop',
    category: 'JavaScript',
    author: 'Alex Brown',
    date: new Date('2024-01-05'),
    tags: ['JavaScript', 'ES2024', 'Modern Web'],
    readTime: 10
  },
  {
    id: 6,
    title: 'Building Accessible Web Applications',
    excerpt: 'Learn essential accessibility principles and techniques to make your web applications usable by everyone.',
    content: 'Full content here...',
    imageUrl: 'https://images.unsplash.com/photo-1559028006-448665bd7c7f?w=400&h=250&fit=crop',
    category: 'Accessibility',
    author: 'Emma Davis',
    date: new Date('2024-01-03'),
    tags: ['Accessibility', 'WCAG', 'Inclusive Design'],
    readTime: 15
  }
];

// Basic Examples
export const GridView: Story = {
  args: {
    blogPosts: sampleBlogPosts,
    hasMorePosts: true,
    viewMode: 'grid',
    postClick: (post: BlogPost) => console.log('Post clicked:', post),
    viewModeChange: (mode: 'grid' | 'list') => console.log('View mode changed to:', mode),
    loadMore: () => console.log('Load more clicked')
  },
};

export const ListView: Story = {
  args: {
    blogPosts: sampleBlogPosts,
    hasMorePosts: true,
    viewMode: 'list',
    postClick: (post: BlogPost) => console.log('Post clicked:', post),
    viewModeChange: (mode: 'grid' | 'list') => console.log('View mode changed to:', mode),
    loadMore: () => console.log('Load more clicked')
  },
};

export const EmptyState: Story = {
  args: {
    blogPosts: [],
    hasMorePosts: false,
    viewMode: 'grid',
    postClick: (post: BlogPost) => console.log('Post clicked:', post),
    viewModeChange: (mode: 'grid' | 'list') => console.log('View mode changed to:', mode),
    loadMore: () => console.log('Load more clicked')
  },
};

export const NoMorePosts: Story = {
  args: {
    blogPosts: sampleBlogPosts.slice(0, 3),
    hasMorePosts: false,
    viewMode: 'grid',
    postClick: (post: BlogPost) => console.log('Post clicked:', post),
    viewModeChange: (mode: 'grid' | 'list') => console.log('View mode changed to:', mode),
    loadMore: () => console.log('Load more clicked')
  },
};

export const SinglePost: Story = {
  args: {
    blogPosts: [sampleBlogPosts[0]],
    hasMorePosts: false,
    viewMode: 'grid',
    postClick: (post: BlogPost) => console.log('Post clicked:', post),
    viewModeChange: (mode: 'grid' | 'list') => console.log('View mode changed to:', mode),
    loadMore: () => console.log('Load more clicked')
  },
};

// Use Case Examples
export const TechBlog: Story = {
  render: () => ({
    template: `
      <div class="max-w-6xl mx-auto">
        <app-blog-list 
          [blogPosts]="blogPosts"
          [hasMorePosts]="hasMorePosts"
          [viewMode]="viewMode"
          (postClick)="onPostClick($event)"
          (viewModeChange)="onViewModeChange($event)"
          (loadMore)="onLoadMore()">
        </app-blog-list>
      </div>
    `,
    props: {
      blogPosts: sampleBlogPosts.filter(post => post.category === 'Technology' || post.category === 'Development'),
      hasMorePosts: true,
      viewMode: 'grid' as 'grid' | 'list',
      onPostClick: (post: BlogPost) => console.log('Tech blog post clicked:', post),
      onViewModeChange: (mode: 'grid' | 'list') => console.log('Tech blog view mode changed to:', mode),
      onLoadMore: () => console.log('Tech blog load more clicked')
    }
  }),
  parameters: {
    docs: {
      description: {
        story: 'Example of a technology-focused blog listing.'
      }
    }
  }
};

export const DesignBlog: Story = {
  render: () => ({
    template: `
      <div class="max-w-6xl mx-auto">
        <app-blog-list 
          [blogPosts]="blogPosts"
          [hasMorePosts]="hasMorePosts"
          [viewMode]="viewMode"
          (postClick)="onPostClick($event)"
          (viewModeChange)="onViewModeChange($event)"
          (loadMore)="onLoadMore()">
        </app-blog-list>
      </div>
    `,
    props: {
      blogPosts: sampleBlogPosts.filter(post => post.category === 'Design' || post.category === 'Accessibility'),
      hasMorePosts: false,
      viewMode: 'list' as 'grid' | 'list',
      onPostClick: (post: BlogPost) => console.log('Design blog post clicked:', post),
      onViewModeChange: (mode: 'grid' | 'list') => console.log('Design blog view mode changed to:', mode),
      onLoadMore: () => console.log('Design blog load more clicked')
    }
  }),
  parameters: {
    docs: {
      description: {
        story: 'Example of a design-focused blog listing in list view.'
      }
    }
  }
};

export const MixedContentBlog: Story = {
  render: () => ({
    template: `
      <div class="max-w-6xl mx-auto">
        <app-blog-list 
          [blogPosts]="blogPosts"
          [hasMorePosts]="hasMorePosts"
          [viewMode]="viewMode"
          (postClick)="onPostClick($event)"
          (viewModeChange)="onViewModeChange($event)"
          (loadMore)="onLoadMore()">
        </app-blog-list>
      </div>
    `,
    props: {
      blogPosts: sampleBlogPosts,
      hasMorePosts: true,
      viewMode: 'grid' as 'grid' | 'list',
      onPostClick: (post: BlogPost) => console.log('Mixed content blog post clicked:', post),
      onViewModeChange: (mode: 'grid' | 'list') => console.log('Mixed content blog view mode changed to:', mode),
      onLoadMore: () => console.log('Mixed content blog load more clicked')
    }
  }),
  parameters: {
    docs: {
      description: {
        story: 'Example of a mixed-content blog with various categories.'
      }
    }
  }
};

export const ViewModeComparison: Story = {
  render: () => ({
    template: `
      <div class="space-y-8">
        <div>
          <h3 class="text-lg font-semibold text-gray-900 mb-4">Grid View</h3>
          <div class="max-w-4xl">
            <app-blog-list 
              [blogPosts]="blogPosts"
              [hasMorePosts]="false"
              [viewMode]="'grid'"
              (postClick)="onPostClick($event)"
              (viewModeChange)="onViewModeChange($event)"
              (loadMore)="onLoadMore()">
            </app-blog-list>
          </div>
        </div>
        <div>
          <h3 class="text-lg font-semibold text-gray-900 mb-4">List View</h3>
          <div class="max-w-4xl">
            <app-blog-list 
              [blogPosts]="blogPosts"
              [hasMorePosts]="false"
              [viewMode]="'list'"
              (postClick)="onPostClick($event)"
              (viewModeChange)="onViewModeChange($event)"
              (loadMore)="onLoadMore()">
            </app-blog-list>
          </div>
        </div>
      </div>
    `,
    props: {
      blogPosts: sampleBlogPosts.slice(0, 3),
      onPostClick: (post: BlogPost) => console.log('View mode comparison - post clicked:', post),
      onViewModeChange: (mode: 'grid' | 'list') => console.log('View mode comparison - view mode changed to:', mode),
      onLoadMore: () => console.log('View mode comparison - load more clicked')
    }
  }),
  parameters: {
    docs: {
      description: {
        story: 'Side-by-side comparison of grid and list view modes.'
      }
    }
  }
};

export const InteractiveExample: Story = {
  render: () => ({
    template: `
      <div class="max-w-6xl mx-auto">
        <div class="mb-4 p-4 bg-gray-50 rounded-lg">
          <h4 class="font-medium text-gray-900 mb-2">Interactive Controls</h4>
          <div class="flex items-center space-x-4 text-sm text-gray-600">
            <span>Current view: <strong>{{ currentViewMode }}</strong></span>
            <span>Posts loaded: <strong>{{ blogPosts.length }}</strong></span>
            <span>Has more: <strong>{{ hasMorePosts ? 'Yes' : 'No' }}</strong></span>
          </div>
        </div>
        <app-blog-list 
          [blogPosts]="blogPosts"
          [hasMorePosts]="hasMorePosts"
          [viewMode]="currentViewMode"
          (postClick)="onPostClick($event)"
          (viewModeChange)="onViewModeChange($event)"
          (loadMore)="onLoadMore()">
        </app-blog-list>
      </div>
    `,
    props: {
      blogPosts: sampleBlogPosts.slice(0, 4),
      hasMorePosts: true,
      currentViewMode: 'grid' as 'grid' | 'list',
      onPostClick: (post: BlogPost) => {
        console.log('Interactive example - post clicked:', post);
        alert(`Clicked on: ${post.title}`);
      },
      onViewModeChange: (mode: 'grid' | 'list') => {
        console.log('Interactive example - view mode changed to:', mode);
        // In a real app, you would update the component state here
      },
      onLoadMore: () => {
        console.log('Interactive example - load more clicked');
        alert('Load more functionality would be implemented here');
      }
    }
  }),
  parameters: {
    docs: {
      description: {
        story: 'Interactive example showing all functionality with state display.'
      }
    }
  }
};

export const ResponsiveExample: Story = {
  render: () => ({
    template: `
      <div class="w-full">
        <div class="mb-4 p-4 bg-blue-50 rounded-lg">
          <h4 class="font-medium text-blue-900 mb-2">Responsive Design</h4>
          <p class="text-sm text-blue-700">This example shows how the blog list adapts to different screen sizes. Try resizing your browser window to see the responsive behavior.</p>
        </div>
        <app-blog-list 
          [blogPosts]="blogPosts"
          [hasMorePosts]="true"
          [viewMode]="'grid'"
          (postClick)="onPostClick($event)"
          (viewModeChange)="onViewModeChange($event)"
          (loadMore)="onLoadMore()">
        </app-blog-list>
      </div>
    `,
    props: {
      blogPosts: sampleBlogPosts,
      onPostClick: (post: BlogPost) => console.log('Responsive example - post clicked:', post),
      onViewModeChange: (mode: 'grid' | 'list') => console.log('Responsive example - view mode changed to:', mode),
      onLoadMore: () => console.log('Responsive example - load more clicked')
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
