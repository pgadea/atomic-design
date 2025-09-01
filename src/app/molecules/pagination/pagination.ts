import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-pagination',
  standalone: true,
  imports: [CommonModule],
  template: `
    <nav class="pagination" aria-label="Pagination">
      <div class="pagination__info" *ngIf="showInfo">
        Showing {{ startItem }} to {{ endItem }} of {{ totalItems }} results
      </div>
      
      <ul class="pagination__list">
        <!-- Previous button -->
        <li class="pagination__item">
          <button 
            class="pagination__button"
            [class.pagination__button--disabled]="currentPage === 1"
            (click)="onPageChange(currentPage - 1)"
            [disabled]="currentPage === 1"
            aria-label="Previous page"
          >
            <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clip-rule="evenodd"></path>
            </svg>
          </button>
        </li>

        <!-- Page numbers -->
        <li 
          *ngFor="let page of visiblePages"
          class="pagination__item"
        >
          <button 
            class="pagination__button"
            [class.pagination__button--active]="page === currentPage"
            [class.pagination__button--dots]="page === '...'"
            (click)="onPageClick(page)"
            [disabled]="page === '...'"
          >
            {{ page }}
          </button>
        </li>

        <!-- Next button -->
        <li class="pagination__item">
          <button 
            class="pagination__button"
            [class.pagination__button--disabled]="currentPage === totalPages"
            (click)="onPageChange(currentPage + 1)"
            [disabled]="currentPage === totalPages"
            aria-label="Next page"
          >
            <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clip-rule="evenodd"></path>
            </svg>
          </button>
        </li>
      </ul>
    </nav>
  `,
  styles: [`
    .pagination {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1rem;
    }

    .pagination__info {
      color: #6b7280;
      font-size: 0.875rem;
    }

    .pagination__list {
      display: flex;
      align-items: center;
      list-style: none;
      margin: 0;
      padding: 0;
      gap: 0.25rem;
    }

    .pagination__item {
      display: flex;
    }

    .pagination__button {
      display: flex;
      align-items: center;
      justify-content: center;
      min-width: 2.5rem;
      height: 2.5rem;
      padding: 0 0.75rem;
      border: 1px solid #d1d5db;
      background-color: white;
      color: #374151;
      font-size: 0.875rem;
      font-weight: 500;
      border-radius: 0.375rem;
      cursor: pointer;
      transition: all 0.2s;
    }

    .pagination__button:hover:not(:disabled) {
      background-color: #f9fafb;
      border-color: #9ca3af;
    }

    .pagination__button--active {
      background-color: #3b82f6;
      border-color: #3b82f6;
      color: white;
    }

    .pagination__button--active:hover {
      background-color: #2563eb;
      border-color: #2563eb;
    }

    .pagination__button--disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }

    .pagination__button--dots {
      cursor: default;
    }

    .pagination__button--dots:hover {
      background-color: white;
      border-color: #d1d5db;
    }

    @media (max-width: 640px) {
      .pagination {
        flex-direction: column;
        align-items: stretch;
        gap: 0.5rem;
      }
      
      .pagination__info {
        text-align: center;
      }
    }
  `]
})
export class PaginationComponent {
  @Input() currentPage: number = 1;
  @Input() totalPages: number = 1;
  @Input() totalItems: number = 0;
  @Input() itemsPerPage: number = 10;
  @Input() showInfo: boolean = true;
  @Input() maxVisiblePages: number = 5;
  
  @Output() pageChange = new EventEmitter<number>();

  get startItem(): number {
    return (this.currentPage - 1) * this.itemsPerPage + 1;
  }

  get endItem(): number {
    return Math.min(this.currentPage * this.itemsPerPage, this.totalItems);
  }

  get visiblePages(): (number | string)[] {
    const pages: (number | string)[] = [];
    const maxPages = this.maxVisiblePages;
    
    if (this.totalPages <= maxPages) {
      // Show all pages if total is less than max visible
      for (let i = 1; i <= this.totalPages; i++) {
        pages.push(i);
      }
    } else {
      // Always show first page
      pages.push(1);
      
      const start = Math.max(2, this.currentPage - Math.floor(maxPages / 2));
      const end = Math.min(this.totalPages - 1, start + maxPages - 3);
      
      if (start > 2) {
        pages.push('...');
      }
      
      for (let i = start; i <= end; i++) {
        pages.push(i);
      }
      
      if (end < this.totalPages - 1) {
        pages.push('...');
      }
      
      // Always show last page
      if (this.totalPages > 1) {
        pages.push(this.totalPages);
      }
    }
    
    return pages;
  }

  onPageClick(page: number | string): void {
    if (typeof page === 'number' && page >= 1 && page <= this.totalPages && page !== this.currentPage) {
      this.pageChange.emit(page);
    }
  }

  onPageChange(page: number): void {
    if (page >= 1 && page <= this.totalPages && page !== this.currentPage) {
      this.pageChange.emit(page);
    }
  }
}
