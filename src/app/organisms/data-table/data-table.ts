import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PaginationComponent } from '../../molecules/pagination/pagination';

export interface TableColumn {
  key: string;
  label: string;
  sortable?: boolean;
  width?: string;
}

export interface TableRow {
  [key: string]: any;
}

export interface SortConfig {
  column: string;
  direction: 'asc' | 'desc';
}

@Component({
  selector: 'app-data-table',
  standalone: true,
  imports: [CommonModule, FormsModule, PaginationComponent],
  template: `
    <div class="data-table">
      <!-- Table header with search and filters -->
      <div class="data-table__header" *ngIf="showSearch || showFilters">
        <div class="data-table__search" *ngIf="showSearch">
          <input
            type="text"
            placeholder="Search..."
            class="data-table__search-input"
            [(ngModel)]="searchTerm"
            (input)="onSearch()"
          />
        </div>
        
        <div class="data-table__filters" *ngIf="showFilters">
          <select 
            class="data-table__filter-select"
            [(ngModel)]="selectedFilter"
            (change)="onFilterChange()"
          >
            <option value="">All</option>
            <option *ngFor="let filter of filters" [value]="filter.value">
              {{ filter.label }}
            </option>
          </select>
        </div>
      </div>

      <!-- Table -->
      <div class="data-table__container">
        <table class="data-table__table">
          <thead class="data-table__thead">
            <tr>
              <th 
                *ngFor="let column of columns"
                class="data-table__th"
                [class.data-table__th--sortable]="column.sortable"
                [style.width]="column.width"
                (click)="column.sortable ? onSort(column.key) : null"
              >
                <div class="data-table__th-content">
                  {{ column.label }}
                  <span 
                    *ngIf="column.sortable"
                    class="data-table__sort-icon"
                    [class.data-table__sort-icon--active]="sortConfig?.column === column.key"
                  >
                    <svg 
                      *ngIf="sortConfig?.column === column.key && sortConfig?.direction === 'asc'"
                      class="w-4 h-4" 
                      fill="currentColor" 
                      viewBox="0 0 20 20"
                    >
                      <path fill-rule="evenodd" d="M14.707 12.707a1 1 0 01-1.414 0L10 9.414l-3.293 3.293a1 1 0 01-1.414-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 010 1.414z" clip-rule="evenodd"></path>
                    </svg>
                    <svg 
                      *ngIf="sortConfig?.column === column.key && sortConfig?.direction === 'desc'"
                      class="w-4 h-4" 
                      fill="currentColor" 
                      viewBox="0 0 20 20"
                    >
                      <path fill-rule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clip-rule="evenodd"></path>
                    </svg>
                    <svg 
                      *ngIf="sortConfig?.column !== column.key"
                      class="w-4 h-4" 
                      fill="currentColor" 
                      viewBox="0 0 20 20"
                    >
                      <path fill-rule="evenodd" d="M10 3a1 1 0 01.707.293l3 3a1 1 0 01-1.414 1.414L10 5.414 7.707 7.707a1 1 0 01-1.414-1.414l3-3A1 1 0 0110 3zm-3.707 9.293a1 1 0 011.414 0L10 14.586l2.293-2.293a1 1 0 011.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clip-rule="evenodd"></path>
                    </svg>
                  </span>
                </div>
              </th>
            </tr>
          </thead>
          
          <tbody class="data-table__tbody">
            <tr 
              *ngFor="let row of paginatedData; let i = index"
              class="data-table__tr"
              [class.data-table__tr--hover]="hoverable"
              (click)="onRowClick(row, i)"
            >
              <td 
                *ngFor="let column of columns"
                class="data-table__td"
                [style.width]="column.width"
              >
                {{ row[column.key] }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Empty state -->
      <div *ngIf="filteredData.length === 0" class="data-table__empty">
        <div class="data-table__empty-content">
          <svg class="data-table__empty-icon" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clip-rule="evenodd"></path>
          </svg>
          <p class="data-table__empty-text">No data found</p>
        </div>
      </div>

      <!-- Pagination -->
      <app-pagination
        *ngIf="showPagination && totalPages > 1"
        [currentPage]="currentPage"
        [totalPages]="totalPages"
        [totalItems]="filteredData.length"
        [itemsPerPage]="itemsPerPage"
        (pageChange)="onPageChange($event)"
      ></app-pagination>
    </div>
  `,
  styles: [`
    .data-table {
      background: white;
      border-radius: 0.5rem;
      box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06);
      overflow: hidden;
    }

    .data-table__header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 1rem;
      border-bottom: 1px solid #e5e7eb;
      gap: 1rem;
    }

    .data-table__search {
      flex: 1;
      max-width: 300px;
    }

    .data-table__search-input {
      width: 100%;
      padding: 0.5rem 0.75rem;
      border: 1px solid #d1d5db;
      border-radius: 0.375rem;
      font-size: 0.875rem;
    }

    .data-table__search-input:focus {
      outline: none;
      border-color: #3b82f6;
      box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
    }

    .data-table__filter-select {
      padding: 0.5rem 0.75rem;
      border: 1px solid #d1d5db;
      border-radius: 0.375rem;
      font-size: 0.875rem;
      background-color: white;
    }

    .data-table__container {
      overflow-x: auto;
    }

    .data-table__table {
      width: 100%;
      border-collapse: collapse;
    }

    .data-table__thead {
      background-color: #f9fafb;
    }

    .data-table__th {
      padding: 0.75rem 1rem;
      text-align: left;
      font-weight: 600;
      color: #374151;
      border-bottom: 1px solid #e5e7eb;
      white-space: nowrap;
    }

    .data-table__th--sortable {
      cursor: pointer;
      user-select: none;
    }

    .data-table__th--sortable:hover {
      background-color: #f3f4f6;
    }

    .data-table__th-content {
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }

    .data-table__sort-icon {
      color: #9ca3af;
      transition: color 0.2s;
    }

    .data-table__sort-icon--active {
      color: #3b82f6;
    }

    .data-table__tbody {
      background-color: white;
    }

    .data-table__tr {
      border-bottom: 1px solid #f3f4f6;
    }

    .data-table__tr--hover:hover {
      background-color: #f9fafb;
    }

    .data-table__td {
      padding: 0.75rem 1rem;
      color: #374151;
      border-bottom: 1px solid #f3f4f6;
    }

    .data-table__empty {
      padding: 3rem 1rem;
      text-align: center;
    }

    .data-table__empty-content {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 1rem;
    }

    .data-table__empty-icon {
      width: 3rem;
      height: 3rem;
      color: #9ca3af;
    }

    .data-table__empty-text {
      color: #6b7280;
      font-size: 0.875rem;
    }

    @media (max-width: 768px) {
      .data-table__header {
        flex-direction: column;
        align-items: stretch;
      }

      .data-table__search {
        max-width: none;
      }
    }
  `]
})
export class DataTableComponent {
  @Input() columns: TableColumn[] = [];
  @Input() data: TableRow[] = [];
  @Input() showSearch: boolean = true;
  @Input() showFilters: boolean = false;
  @Input() showPagination: boolean = true;
  @Input() hoverable: boolean = true;
  @Input() itemsPerPage: number = 10;
  @Input() filters: { label: string; value: string }[] = [];
  
  @Output() rowClick = new EventEmitter<{row: TableRow, index: number}>();

  searchTerm: string = '';
  selectedFilter: string = '';
  currentPage: number = 1;
  sortConfig: SortConfig | null = null;

  get filteredData(): TableRow[] {
    let filtered = [...this.data];

    // Apply search filter
    if (this.searchTerm) {
      filtered = filtered.filter(row =>
        Object.values(row).some(value =>
          String(value).toLowerCase().includes(this.searchTerm.toLowerCase())
        )
      );
    }

    // Apply column filter
    if (this.selectedFilter) {
      // This is a simple implementation - you might want to customize based on your needs
      filtered = filtered.filter(row =>
        Object.values(row).some(value =>
          String(value).toLowerCase().includes(this.selectedFilter.toLowerCase())
        )
      );
    }

    // Apply sorting
    if (this.sortConfig) {
      filtered.sort((a, b) => {
        const aValue = a[this.sortConfig!.column];
        const bValue = b[this.sortConfig!.column];
        
        if (aValue < bValue) return this.sortConfig!.direction === 'asc' ? -1 : 1;
        if (aValue > bValue) return this.sortConfig!.direction === 'asc' ? 1 : -1;
        return 0;
      });
    }

    return filtered;
  }

  get totalPages(): number {
    return Math.ceil(this.filteredData.length / this.itemsPerPage);
  }

  get paginatedData(): TableRow[] {
    const start = (this.currentPage - 1) * this.itemsPerPage;
    const end = start + this.itemsPerPage;
    return this.filteredData.slice(start, end);
  }

  onSearch(): void {
    this.currentPage = 1;
  }

  onFilterChange(): void {
    this.currentPage = 1;
  }

  onSort(column: string): void {
    if (this.sortConfig?.column === column) {
      // Toggle direction if same column
      this.sortConfig.direction = this.sortConfig.direction === 'asc' ? 'desc' : 'asc';
    } else {
      // New column, start with ascending
      this.sortConfig = { column, direction: 'asc' };
    }
  }

  onPageChange(page: number): void {
    this.currentPage = page;
  }

  onRowClick(row: TableRow, index: number): void {
    this.rowClick.emit({ row, index });
  }
}
