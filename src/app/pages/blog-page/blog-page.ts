import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BlogLayoutComponent } from '../../templates/blog-layout/blog-layout.component';
import { BlogPost } from '../../organisms/blog-list/blog-list.component';

@Component({
  selector: 'app-blog-page',
  standalone: true,
  imports: [CommonModule, BlogLayoutComponent],
  template: `
    <app-blog-layout
      [blogPosts]="blogPosts"
      [featuredPosts]="featuredPosts"
      [hasMorePosts]="hasMorePosts"
      (postClick)="onPostClick($event)"
      (filterChange)="onFilterChange($event)"
      (subscribe)="onSubscribe()"
      (tagClick)="onTagClick($event)"
    ></app-blog-layout>
  `,
  styles: []
})
export class BlogPageComponent implements OnInit {
  blogPosts: BlogPost[] = [];
  featuredPosts: BlogPost[] = [];
  hasMorePosts: boolean = true;

  ngOnInit(): void {
    this.loadBlogPosts();
    this.loadFeaturedPosts();
  }

  loadBlogPosts(): void {
    // Mock data - in a real app, this would come from a service
    this.blogPosts = [
      {
        id: 1,
        title: 'Getting Started with Angular 20: A Complete Guide',
        excerpt: 'Learn the fundamentals of Angular 20 and build your first application with modern development practices.',
        content: 'Full content here...',
        imageUrl: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=500',
        category: 'Development',
        author: 'John Doe',
        date: new Date('2024-01-15'),
        tags: ['Angular', 'TypeScript', 'Web Development'],
        readTime: 8
      },
      {
        id: 2,
        title: 'Designing Beautiful User Interfaces with Tailwind CSS',
        excerpt: 'Master the art of creating stunning UIs using Tailwind CSS utility classes and design principles.',
        content: 'Full content here...',
        imageUrl: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=500',
        category: 'Design',
        author: 'Jane Smith',
        date: new Date('2024-01-12'),
        tags: ['CSS', 'Design', 'UI/UX'],
        readTime: 6
      },
      {
        id: 3,
        title: 'Performance Optimization Techniques for Modern Web Apps',
        excerpt: 'Discover proven strategies to improve your web application performance and user experience.',
        content: 'Full content here...',
        imageUrl: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=500',
        category: 'Performance',
        author: 'Mike Johnson',
        date: new Date('2024-01-10'),
        tags: ['Performance', 'Web Development', 'Optimization'],
        readTime: 10
      },
      {
        id: 4,
        title: 'Building Scalable Applications with Microservices',
        excerpt: 'Explore microservices architecture and learn how to build scalable, maintainable applications.',
        content: 'Full content here...',
        imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500',
        category: 'Architecture',
        author: 'Sarah Wilson',
        date: new Date('2024-01-08'),
        tags: ['Microservices', 'Architecture', 'Scalability'],
        readTime: 12
      },
      {
        id: 5,
        title: 'The Future of Web Development: What to Expect in 2024',
        excerpt: 'Stay ahead of the curve with insights into emerging web development trends and technologies.',
        content: 'Full content here...',
        imageUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=500',
        category: 'Technology',
        author: 'Alex Brown',
        date: new Date('2024-01-05'),
        tags: ['Web Development', 'Trends', 'Technology'],
        readTime: 7
      },
      {
        id: 6,
        title: 'Mastering TypeScript: Advanced Patterns and Best Practices',
        excerpt: 'Take your TypeScript skills to the next level with advanced patterns and industry best practices.',
        content: 'Full content here...',
        imageUrl: 'https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=500',
        category: 'Development',
        author: 'Chris Davis',
        date: new Date('2024-01-03'),
        tags: ['TypeScript', 'Programming', 'Best Practices'],
        readTime: 9
      }
    ];
  }

  loadFeaturedPosts(): void {
    this.featuredPosts = this.blogPosts.slice(0, 3);
  }

  onPostClick(post: BlogPost): void {
    console.log('Post clicked:', post);
    // Navigate to post detail page or open modal
  }

  onFilterChange(filters: any): void {
    console.log('Filters changed:', filters);
    // Apply filters to posts
  }

  onSubscribe(): void {
    console.log('Subscribe clicked');
    // Handle newsletter subscription
  }

  onTagClick(tag: string): void {
    console.log('Tag clicked:', tag);
    // Filter posts by tag
  }
}
