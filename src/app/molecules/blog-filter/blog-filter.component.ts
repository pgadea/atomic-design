import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-blog-filter',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="bg-white p-6 rounded-lg shadow-md">
      <h3 class="text-lg font-semibold text-gray-900 mb-4">Filter Posts</h3>
      
      <!-- Search -->
      <div class="mb-4">
        <label class="block text-sm font-medium text-gray-700 mb-2">Search</label>
        <input 
          type="text" 
          [(ngModel)]="searchTerm"
          (ngModelChange)="onFilterChange()"
          placeholder="Search posts..."
          class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>

      <!-- Category Filter -->
      <div class="mb-4">
        <label class="block text-sm font-medium text-gray-700 mb-2">Category</label>
        <select 
          [(ngModel)]="selectedCategory"
          (ngModelChange)="onFilterChange()"
          class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        >
          <option value="">All Categories</option>
          <option *ngFor="let category of categories" [value]="category">
            {{ category }}
          </option>
        </select>
      </div>

      <!-- Date Range -->
      <div class="mb-4">
        <label class="block text-sm font-medium text-gray-700 mb-2">Date Range</label>
        <div class="grid grid-cols-2 gap-2">
          <input 
            type="date" 
            [(ngModel)]="startDate"
            (ngModelChange)="onFilterChange()"
            class="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <input 
            type="date" 
            [(ngModel)]="endDate"
            (ngModelChange)="onFilterChange()"
            class="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
      </div>

      <!-- Sort Options -->
      <div class="mb-4">
        <label class="block text-sm font-medium text-gray-700 mb-2">Sort By</label>
        <select 
          [(ngModel)]="sortBy"
          (ngModelChange)="onFilterChange()"
          class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        >
          <option value="newest">Newest First</option>
          <option value="oldest">Oldest First</option>
          <option value="title">Title A-Z</option>
          <option value="author">Author A-Z</option>
        </select>
      </div>

      <!-- Clear Filters -->
      <button 
        (click)="clearFilters()"
        class="w-full bg-gray-100 text-gray-700 py-2 px-4 rounded-md hover:bg-gray-200 transition-colors duration-200"
      >
        Clear Filters
      </button>
    </div>
  `,
  styles: []
})
export class BlogFilterComponent {
  @Output() filterChange = new EventEmitter<any>();

  searchTerm: string = '';
  selectedCategory: string = '';
  startDate: string = '';
  endDate: string = '';
  sortBy: string = 'newest';

  categories: string[] = [
    'Technology',
    'Design',
    'Development',
    'Business',
    'Marketing',
    'Lifestyle'
  ];

  onFilterChange(): void {
    this.filterChange.emit({
      searchTerm: this.searchTerm,
      category: this.selectedCategory,
      startDate: this.startDate,
      endDate: this.endDate,
      sortBy: this.sortBy
    });
  }

  clearFilters(): void {
    this.searchTerm = '';
    this.selectedCategory = '';
    this.startDate = '';
    this.endDate = '';
    this.sortBy = 'newest';
    this.onFilterChange();
  }
}
