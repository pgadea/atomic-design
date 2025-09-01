import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface BreadcrumbItem {
  label: string;
  url?: string;
  active?: boolean;
}

@Component({
  selector: 'app-breadcrumb',
  standalone: true,
  imports: [CommonModule],
  template: `
    <nav class="breadcrumb" aria-label="Breadcrumb">
      <ol class="breadcrumb__list">
        <li 
          *ngFor="let item of items; let last = last; let i = index"
          class="breadcrumb__item"
          [class.breadcrumb__item--active]="item.active || last"
        >
          <ng-container *ngIf="!last && item.url; else currentItem">
            <a 
              [href]="item.url"
              class="breadcrumb__link"
              (click)="onItemClick($event, item, i)"
            >
              {{ item.label }}
            </a>
          </ng-container>
          
          <ng-template #currentItem>
            <span class="breadcrumb__current">{{ item.label }}</span>
          </ng-template>
          
          <svg 
            *ngIf="!last"
            class="breadcrumb__separator"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path fill-rule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clip-rule="evenodd"></path>
          </svg>
        </li>
      </ol>
    </nav>
  `,
  styles: [`
    .breadcrumb {
      padding: 0.5rem 0;
    }

    .breadcrumb__list {
      display: flex;
      align-items: center;
      list-style: none;
      margin: 0;
      padding: 0;
      flex-wrap: wrap;
    }

    .breadcrumb__item {
      display: flex;
      align-items: center;
      color: #6b7280;
      font-size: 0.875rem;
    }

    .breadcrumb__item--active {
      color: #374151;
      font-weight: 500;
    }

    .breadcrumb__link {
      color: #3b82f6;
      text-decoration: none;
      transition: color 0.2s;
    }

    .breadcrumb__link:hover {
      color: #1d4ed8;
      text-decoration: underline;
    }

    .breadcrumb__current {
      color: #374151;
    }

    .breadcrumb__separator {
      width: 1rem;
      height: 1rem;
      margin: 0 0.5rem;
      color: #9ca3af;
    }
  `]
})
export class BreadcrumbComponent {
  @Input() items: BreadcrumbItem[] = [];
  @Output() itemClick = new EventEmitter<{item: BreadcrumbItem, index: number}>();

  onItemClick(event: Event, item: BreadcrumbItem, index: number): void {
    event.preventDefault();
    this.itemClick.emit({ item, index });
  }
}
