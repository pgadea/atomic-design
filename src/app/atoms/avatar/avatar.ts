import { Component, Input, OnInit, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-avatar',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div 
      class="avatar"
      [class]="'avatar--' + size + ' avatar--' + variant"
      [class.avatar--has-image]="hasValidImage"
    >
      <!-- Image avatar -->
      <img 
        *ngIf="hasValidImage" 
        [src]="imageUrl" 
        [alt]="name + ' avatar'"
        class="avatar__image"
        (error)="onImageError()"
        (load)="onImageLoad()">
      
      <!-- Fallback initials -->
      <span *ngIf="!hasValidImage" class="avatar__initials">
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
      overflow: hidden;
      position: relative;
    }

    .avatar--has-image {
      background-color: transparent;
    }

    .avatar__image {
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: center;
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
export class AvatarComponent implements OnInit, OnChanges {
  @Input() name: string = '';
  @Input() imageUrl: string = '';
  @Input() size: 'sm' | 'md' | 'lg' | 'xl' = 'md';
  @Input() variant: 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'danger' = 'default';

  hasValidImage = false;

  ngOnInit() {
    this.checkImageValidity();
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['imageUrl']) {
      this.checkImageValidity();
    }
  }

  private checkImageValidity() {
    this.hasValidImage = !!(this.imageUrl && this.imageUrl.trim() !== '');
    console.log('Avatar image validation:', { imageUrl: this.imageUrl, hasValidImage: this.hasValidImage });
  }

  onImageError() {
    console.warn('Avatar image failed to load:', this.imageUrl);
    this.hasValidImage = false;
  }

  onImageLoad() {
    console.log('Avatar image loaded successfully:', this.imageUrl);
    this.hasValidImage = true;
  }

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
