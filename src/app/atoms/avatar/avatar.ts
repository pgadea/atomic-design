import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-avatar',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div 
      class="avatar"
      [class]="'avatar--' + size + ' avatar--' + variant"
      [style.background-image]="imageUrl ? 'url(' + imageUrl + ')' : 'none'"
    >
      <span *ngIf="!imageUrl" class="avatar__initials">
        {{ getInitials() }}
      </span>
    </div>
  `,
  styles: [`
    .avatar {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      border-radius: 50%;
      background-color: #e5e7eb;
      color: #374151;
      font-weight: 500;
      background-size: cover;
      background-position: center;
      background-repeat: no-repeat;
    }

    .avatar--sm {
      width: 2rem;
      height: 2rem;
      font-size: 0.75rem;
    }

    .avatar--md {
      width: 2.5rem;
      height: 2.5rem;
      font-size: 0.875rem;
    }

    .avatar--lg {
      width: 3rem;
      height: 3rem;
      font-size: 1rem;
    }

    .avatar--xl {
      width: 4rem;
      height: 4rem;
      font-size: 1.25rem;
    }

    .avatar--primary {
      background-color: #3b82f6;
      color: white;
    }

    .avatar--secondary {
      background-color: #6b7280;
      color: white;
    }

    .avatar--success {
      background-color: #10b981;
      color: white;
    }

    .avatar--warning {
      background-color: #f59e0b;
      color: white;
    }

    .avatar--danger {
      background-color: #ef4444;
      color: white;
    }

    .avatar__initials {
      text-transform: uppercase;
    }
  `]
})
export class AvatarComponent {
  @Input() name: string = '';
  @Input() imageUrl: string = '';
  @Input() size: 'sm' | 'md' | 'lg' | 'xl' = 'md';
  @Input() variant: 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'danger' = 'default';

  getInitials(): string {
    if (!this.name) return '?';
    return this.name
      .split(' ')
      .map(word => word.charAt(0))
      .join('')
      .toUpperCase()
      .slice(0, 2);
  }
}
