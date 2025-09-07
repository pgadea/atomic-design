import type { Meta, StoryObj } from '@storybook/angular';
import { BlogCardComponent } from './blog-card.component';

const meta: Meta<BlogCardComponent> = {
  title: 'Atoms/BlogCard',
  component: BlogCardComponent,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
# Blog Card Component

A blog card component for displaying blog post information with image, title, excerpt, category, author, and date. Built with Tailwind CSS for consistent styling.

## Features
- **Image Display**: Blog post image with placeholder fallback
- **Category Badge**: Color-coded category indicator
- **Author Information**: Author name with avatar placeholder
- **Date Display**: Formatted publication date
- **Responsive Design**: Adapts to different screen sizes
- **Hover Effects**: Interactive hover animations
- **Text Clamping**: Truncated text with ellipsis

## Usage
\`\`\`html
<app-blog-card 
  [title]="title"
  [excerpt]="excerpt"
  [imageUrl]="imageUrl"
  [category]="category"
  [author]="author"
  [date]="date">
</app-blog-card>
\`\`\`
        `
      }
    }
  },
  tags: ['autodocs'],
  argTypes: {
    title: {
      control: 'text',
      description: 'Blog post title'
    },
    excerpt: {
      control: 'text',
      description: 'Blog post excerpt or summary'
    },
    imageUrl: {
      control: 'text',
      description: 'URL of the blog post image'
    },
    category: {
      control: 'text',
      description: 'Blog post category'
    },
    author: {
      control: 'text',
      description: 'Author name'
    },
    date: {
      control: 'date',
      description: 'Publication date'
    }
  },
};

export default meta;
type Story = StoryObj<BlogCardComponent>;

// Basic Examples
export const Default: Story = {
  args: {
    title: 'Getting Started with Angular 20',
    excerpt: 'Learn the fundamentals of Angular 20 and how to build modern web applications with the latest features and improvements.',
    imageUrl: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&h=250&fit=crop',
    category: 'Technology',
    author: 'John Doe',
    date: new Date('2024-01-15')
  },
};

export const LongTitle: Story = {
  args: {
    title: 'The Complete Guide to Building Scalable Web Applications with Modern JavaScript Frameworks and Best Practices',
    excerpt: 'This comprehensive guide covers everything you need to know about building scalable web applications using modern JavaScript frameworks.',
    imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=250&fit=crop',
    category: 'Web Development',
    author: 'Jane Smith',
    date: new Date('2024-01-12')
  },
};

export const LongExcerpt: Story = {
  args: {
    title: 'TypeScript Best Practices',
    excerpt: 'Explore advanced TypeScript patterns and best practices for building maintainable large-scale applications. This article covers everything from basic type definitions to advanced generics and utility types that will help you write more robust and maintainable code.',
    imageUrl: 'https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=400&h=250&fit=crop',
    category: 'Development',
    author: 'Mike Johnson',
    date: new Date('2024-01-10')
  },
};

export const NoImage: Story = {
  args: {
    title: 'Introduction to Storybook',
    excerpt: 'Learn how to use Storybook to develop, test, and document your UI components in isolation.',
    imageUrl: '',
    category: 'Tools',
    author: 'Sarah Wilson',
    date: new Date('2024-01-08')
  },
};

export const RecentPost: Story = {
  args: {
    title: 'Modern JavaScript ES2024 Features',
    excerpt: 'Stay up to date with the latest JavaScript features and how they can improve your development workflow.',
    imageUrl: 'https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?w=400&h=250&fit=crop',
    category: 'JavaScript',
    author: 'Alex Brown',
    date: new Date()
  },
};

export const OldPost: Story = {
  args: {
    title: 'Building Accessible Web Applications',
    excerpt: 'Learn essential accessibility principles and techniques to make your web applications usable by everyone.',
    imageUrl: 'https://images.unsplash.com/photo-1559028006-448665bd7c7f?w=400&h=250&fit=crop',
    category: 'Accessibility',
    author: 'Emma Davis',
    date: new Date('2023-06-15')
  },
};

// Use Case Examples
export const TechBlog: Story = {
  render: () => ({
    template: `
      <app-blog-card 
        [title]="title"
        [excerpt]="excerpt"
        [imageUrl]="imageUrl"
        [category]="category"
        [author]="author"
        [date]="date">
      </app-blog-card>
    `,
    props: {
      title: 'Building Responsive UIs with Tailwind CSS',
      excerpt: 'Discover how to create beautiful and responsive user interfaces using Tailwind CSS utility classes and best practices.',
      imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=250&fit=crop',
      category: 'CSS',
      author: 'Design Expert',
      date: new Date('2024-01-14')
    }
  }),
  parameters: {
    docs: {
      description: {
        story: 'Example of a technology blog post card.'
      }
    }
  }
};

export const DesignBlog: Story = {
  render: () => ({
    template: `
      <app-blog-card 
        [title]="title"
        [excerpt]="excerpt"
        [imageUrl]="imageUrl"
        [category]="category"
        [author]="author"
        [date]="date">
      </app-blog-card>
    `,
    props: {
      title: 'The Psychology of Color in Web Design',
      excerpt: 'Understanding how colors affect user behavior and emotions in web design to create more effective user experiences.',
      imageUrl: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=400&h=250&fit=crop',
      category: 'Design',
      author: 'Color Specialist',
      date: new Date('2024-01-11')
    }
  }),
  parameters: {
    docs: {
      description: {
        story: 'Example of a design-focused blog post card.'
      }
    }
  }
};

export const BusinessBlog: Story = {
  render: () => ({
    template: `
      <app-blog-card 
        [title]="title"
        [excerpt]="excerpt"
        [imageUrl]="imageUrl"
        [category]="category"
        [author]="author"
        [date]="date">
      </app-blog-card>
    `,
    props: {
      title: 'Digital Transformation Strategies for Small Businesses',
      excerpt: 'Learn how small businesses can leverage digital technologies to improve operations and customer experience.',
      imageUrl: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=400&h=250&fit=crop',
      category: 'Business',
      author: 'Business Consultant',
      date: new Date('2024-01-09')
    }
  }),
  parameters: {
    docs: {
      description: {
        story: 'Example of a business-focused blog post card.'
      }
    }
  }
};

export const LifestyleBlog: Story = {
  render: () => ({
    template: `
      <app-blog-card 
        [title]="title"
        [excerpt]="excerpt"
        [imageUrl]="imageUrl"
        [category]="category"
        [author]="author"
        [date]="date">
      </app-blog-card>
    `,
    props: {
      title: '10 Tips for Better Work-Life Balance in Tech',
      excerpt: 'Practical advice for maintaining a healthy work-life balance while working in the fast-paced tech industry.',
      imageUrl: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?w=400&h=250&fit=crop',
      category: 'Lifestyle',
      author: 'Wellness Coach',
      date: new Date('2024-01-07')
    }
  }),
  parameters: {
    docs: {
      description: {
        story: 'Example of a lifestyle blog post card.'
      }
    }
  }
};

export const CardGrid: Story = {
  render: () => ({
    template: `
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl">
        <app-blog-card 
          [title]="'Getting Started with Angular 20'"
          [excerpt]="'Learn the fundamentals of Angular 20 and how to build modern web applications.'"
          [imageUrl]="'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&h=250&fit=crop'"
          [category]="'Technology'"
          [author]="'John Doe'"
          [date]="new Date('2024-01-15')">
        </app-blog-card>
        <app-blog-card 
          [title]="'Building Responsive UIs with Tailwind CSS'"
          [excerpt]="'Discover how to create beautiful and responsive user interfaces using Tailwind CSS.'"
          [imageUrl]="'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=250&fit=crop'"
          [category]="'Design'"
          [author]="'Jane Smith'"
          [date]="new Date('2024-01-12')">
        </app-blog-card>
        <app-blog-card 
          [title]="'TypeScript Best Practices for Large Applications'"
          [excerpt]="'Explore advanced TypeScript patterns and best practices for building maintainable applications.'"
          [imageUrl]="'https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=400&h=250&fit=crop'"
          [category]="'Development'"
          [author]="'Mike Johnson'"
          [date]="new Date('2024-01-10')">
        </app-blog-card>
      </div>
    `,
    props: {}
  }),
  parameters: {
    docs: {
      description: {
        story: 'Example of multiple blog cards in a grid layout.'
      }
    }
  }
};

export const ResponsiveExample: Story = {
  render: () => ({
    template: `
      <div class="w-full">
        <div class="mb-4 p-4 bg-gray-50 rounded-lg">
          <h4 class="font-medium text-gray-900 mb-2">Responsive Blog Card</h4>
          <p class="text-sm text-gray-600">This example shows how the blog card adapts to different screen sizes. Try resizing your browser window to see the responsive behavior.</p>
        </div>
        <div class="max-w-md mx-auto">
          <app-blog-card 
            [title]="'Responsive Design Best Practices'"
            [excerpt]="'Learn how to create responsive designs that work perfectly across all devices and screen sizes.'"
            [imageUrl]="'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=250&fit=crop'"
            [category]="'Design'"
            [author]="'UX Designer'"
            [date]="new Date('2024-01-13')">
          </app-blog-card>
        </div>
      </div>
    `,
    props: {}
  }),
  parameters: {
    docs: {
      description: {
        story: 'Example demonstrating responsive design behavior across different screen sizes.'
      }
    }
  }
};
