import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-blog-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <div class="aspect-video bg-gray-200">
        <img 
          [src]="imageUrl" 
          [alt]="title"
          class="w-full h-full object-cover"
          *ngIf="imageUrl; else placeholder"
        />
        <ng-template #placeholder>
          <div class="w-full h-full flex items-center justify-center text-gray-400">
            <svg class="w-16 h-16" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clip-rule="evenodd"></path>
            </svg>
          </div>
        </ng-template>
      </div>
      <div class="p-6">
        <div class="flex items-center mb-3">
          <span class="text-xs font-medium text-blue-600 bg-blue-100 px-2 py-1 rounded-full">
            {{ category }}
          </span>
          <span class="text-xs text-gray-500 ml-auto">{{ date | date:'MMM dd, yyyy' }}</span>
        </div>
        <h3 class="text-xl font-semibold text-gray-900 mb-2 line-clamp-2">{{ title }}</h3>
        <p class="text-gray-600 text-sm line-clamp-3 mb-4">{{ excerpt }}</p>
        <div class="flex items-center justify-between">
          <div class="flex items-center">
            <div class="w-8 h-8 bg-gray-300 rounded-full mr-3"></div>
            <span class="text-sm text-gray-700">{{ author }}</span>
          </div>
          <button class="text-blue-600 hover:text-blue-800 text-sm font-medium">
            Read More →
          </button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .line-clamp-2 {
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }
    .line-clamp-3 {
      display: -webkit-box;
      -webkit-line-clamp: 3;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }
  `]
})
export class BlogCardComponent {
  @Input() title: string = '';
  @Input() excerpt: string = '';
  @Input() imageUrl: string = '';
  @Input() category: string = '';
  @Input() author: string = '';
  @Input() date: Date = new Date();
}
