import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BlogFilterComponent } from '../../molecules/blog-filter/blog-filter.component';
import { BlogListComponent } from '../../organisms/blog-list/blog-list.component';
import { BlogPost } from '../../organisms/blog-list/blog-list.component';

@Component({
  selector: 'app-blog-layout',
  standalone: true,
  imports: [CommonModule, BlogFilterComponent, BlogListComponent],
  template: `
    <div class="min-h-screen bg-gray-50">
      <!-- Hero Section -->
      <div class="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div class="text-center">
            <h1 class="text-4xl md:text-5xl font-bold mb-4">Our Blog</h1>
            <p class="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto">
              Discover insights, tutorials, and stories from our team of experts
            </p>
            <div class="mt-8">
              <button 
                (click)="onSubscribe()"
                class="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors duration-200"
              >
                Subscribe to Newsletter
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Main Content -->
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div class="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <!-- Sidebar with Filters -->
          <div class="lg:col-span-1">
            <div class="sticky top-8">
              <app-blog-filter
                (filterChange)="onFilterChange($event)"
              ></app-blog-filter>
              
              <!-- Popular Tags -->
              <div class="mt-8 bg-white p-6 rounded-lg shadow-md">
                <h3 class="text-lg font-semibold text-gray-900 mb-4">Popular Tags</h3>
                <div class="flex flex-wrap gap-2">
                  <span 
                    *ngFor="let tag of popularTags" 
                    class="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800 cursor-pointer hover:bg-gray-200 transition-colors duration-200"
                    (click)="onTagClick(tag)"
                  >
                    {{ tag }}
                  </span>
                </div>
              </div>

              <!-- Newsletter Signup -->
              <div class="mt-8 bg-blue-50 p-6 rounded-lg">
                <h3 class="text-lg font-semibold text-blue-900 mb-2">Stay Updated</h3>
                <p class="text-blue-700 text-sm mb-4">Get the latest posts delivered to your inbox</p>
                <div class="space-y-3">
                  <input 
                    type="email" 
                    placeholder="Enter your email"
                    class="w-full px-3 py-2 border border-blue-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <button 
                    class="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors duration-200 text-sm font-medium"
                  >
                    Subscribe
                  </button>
                </div>
              </div>
            </div>
          </div>

          <!-- Blog Content -->
          <div class="lg:col-span-3">
            <app-blog-list
              [blogPosts]="filteredBlogPosts"
              [hasMorePosts]="hasMorePosts"
              [viewMode]="viewMode"
              (postClick)="onPostClick($event)"
              (viewModeChange)="onViewModeChange($event)"
              (loadMore)="onLoadMore()"
            ></app-blog-list>
          </div>
        </div>
      </div>

      <!-- Featured Posts Section -->
      <div class="bg-white py-16">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 class="text-3xl font-bold text-gray-900 text-center mb-12">Featured Posts</h2>
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div 
              *ngFor="let post of featuredPosts; trackBy: trackByPost"
              class="cursor-pointer group"
              (click)="onPostClick(post)"
            >
              <div class="bg-white rounded-lg shadow-md overflow-hidden group-hover:shadow-lg transition-shadow duration-300">
                <div class="aspect-video bg-gray-200">
                  <img 
                    [src]="post.imageUrl" 
                    [alt]="post.title"
                    class="w-full h-full object-cover"
                  />
                </div>
                <div class="p-6">
                  <span class="text-xs font-medium text-blue-600 bg-blue-100 px-2 py-1 rounded-full">
                    {{ post.category }}
                  </span>
                  <h3 class="text-xl font-semibold text-gray-900 mt-3 mb-2 group-hover:text-blue-600 transition-colors duration-200">
                    {{ post.title }}
                  </h3>
                  <p class="text-gray-600 text-sm">{{ post.excerpt }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: []
})
export class BlogLayoutComponent implements OnInit {
  @Input() blogPosts: BlogPost[] = [];
  @Input() featuredPosts: BlogPost[] = [];
  @Input() hasMorePosts: boolean = false;
  @Input() viewMode: 'grid' | 'list' = 'grid';

  @Output() postClick = new EventEmitter<BlogPost>();
  @Output() filterChange = new EventEmitter<any>();
  @Output() subscribe = new EventEmitter<void>();
  @Output() tagClick = new EventEmitter<string>();

  filteredBlogPosts: BlogPost[] = [];
  popularTags: string[] = [
    'Angular', 'TypeScript', 'Design', 'Development', 'UI/UX', 'Web', 'Mobile', 'Performance'
  ];

  ngOnInit(): void {
    this.filteredBlogPosts = this.blogPosts;
  }

  onPostClick(post: BlogPost): void {
    this.postClick.emit(post);
  }

  onFilterChange(filters: any): void {
    // Apply filters to blog posts
    this.filteredBlogPosts = this.blogPosts.filter(post => {
      let matches = true;
      
      if (filters.searchTerm) {
        const searchLower = filters.searchTerm.toLowerCase();
        matches = matches && (
          post.title.toLowerCase().includes(searchLower) ||
          post.excerpt.toLowerCase().includes(searchLower) ||
          post.content.toLowerCase().includes(searchLower)
        );
      }
      
      if (filters.category) {
        matches = matches && post.category === filters.category;
      }
      
      if (filters.startDate) {
        matches = matches && new Date(post.date) >= new Date(filters.startDate);
      }
      
      if (filters.endDate) {
        matches = matches && new Date(post.date) <= new Date(filters.endDate);
      }
      
      return matches;
    });

    // Apply sorting
    this.filteredBlogPosts.sort((a, b) => {
      switch (filters.sortBy) {
        case 'newest':
          return new Date(b.date).getTime() - new Date(a.date).getTime();
        case 'oldest':
          return new Date(a.date).getTime() - new Date(b.date).getTime();
        case 'title':
          return a.title.localeCompare(b.title);
        case 'author':
          return a.author.localeCompare(b.author);
        default:
          return 0;
      }
    });
  }

  onViewModeChange(mode: 'grid' | 'list'): void {
    this.viewMode = mode;
  }

  onLoadMore(): void {
    // Emit load more event
  }

  onSubscribe(): void {
    this.subscribe.emit();
  }

  onTagClick(tag: string): void {
    this.tagClick.emit(tag);
  }

  trackByPost(index: number, post: BlogPost): number {
    return post.id;
  }
}
