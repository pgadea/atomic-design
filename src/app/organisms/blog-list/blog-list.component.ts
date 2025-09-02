import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BlogCardComponent } from '../../atoms/blog-card/blog-card.component';
import { TagComponent } from '../../atoms/tag/tag.component';

export interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  content: string;
  imageUrl: string;
  category: string;
  author: string;
  date: Date;
  tags: string[];
  readTime: number;
}

@Component({
  selector: 'app-blog-list',
  standalone: true,
  imports: [CommonModule, BlogCardComponent, TagComponent],
  template: `
    <div class="space-y-6">
      <!-- Header -->
      <div class="flex items-center justify-between">
        <div>
          <h2 class="text-2xl font-bold text-gray-900">Blog Posts</h2>
          <p class="text-gray-600 mt-1">Discover our latest articles and insights</p>
        </div>
        <div class="flex items-center space-x-2">
          <button 
            (click)="onViewChange('grid')"
            [class]="viewMode === 'grid' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700'"
            class="px-3 py-2 rounded-md transition-colors duration-200"
          >
            <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path d="M5 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2H5zM5 11a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2H5zM11 5a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V5zM11 13a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"></path>
            </svg>
          </button>
          <button 
            (click)="onViewChange('list')"
            [class]="viewMode === 'list' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700'"
            class="px-3 py-2 rounded-md transition-colors duration-200"
          >
            <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clip-rule="evenodd"></path>
            </svg>
          </button>
        </div>
      </div>

      <!-- Blog Posts Grid/List -->
      <div 
        [class]="viewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6' : 'space-y-6'"
      >
        <div 
          *ngFor="let post of blogPosts; trackBy: trackByPost"
          class="cursor-pointer"
          (click)="onPostClick(post)"
        >
          <app-blog-card
            [title]="post.title"
            [excerpt]="post.excerpt"
            [imageUrl]="post.imageUrl"
            [category]="post.category"
            [author]="post.author"
            [date]="post.date"
          ></app-blog-card>
          
          <!-- Tags for list view -->
          <div *ngIf="viewMode === 'list'" class="mt-3 flex flex-wrap gap-2">
            <app-tag 
              *ngFor="let tag of post.tags" 
              [text]="tag"
              variant="secondary"
            ></app-tag>
          </div>
        </div>
      </div>

      <!-- Empty State -->
      <div *ngIf="blogPosts.length === 0" class="text-center py-12">
        <svg class="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
        </svg>
        <h3 class="mt-2 text-sm font-medium text-gray-900">No posts found</h3>
        <p class="mt-1 text-sm text-gray-500">Try adjusting your search or filter criteria.</p>
      </div>

      <!-- Load More Button -->
      <div *ngIf="blogPosts.length > 0 && hasMorePosts" class="text-center">
        <button 
          (click)="onLoadMore()"
          class="bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700 transition-colors duration-200"
        >
          Load More Posts
        </button>
      </div>
    </div>
  `,
  styles: []
})
export class BlogListComponent {
  @Input() blogPosts: BlogPost[] = [];
  @Input() hasMorePosts: boolean = false;
  @Input() viewMode: 'grid' | 'list' = 'grid';
  
  @Output() postClick = new EventEmitter<BlogPost>();
  @Output() viewModeChange = new EventEmitter<'grid' | 'list'>();
  @Output() loadMore = new EventEmitter<void>();

  onPostClick(post: BlogPost): void {
    this.postClick.emit(post);
  }

  onViewChange(mode: 'grid' | 'list'): void {
    this.viewMode = mode;
    this.viewModeChange.emit(mode);
  }

  onLoadMore(): void {
    this.loadMore.emit();
  }

  trackByPost(index: number, post: BlogPost): number {
    return post.id;
  }
}
