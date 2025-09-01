import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-progress-bar',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="progress-bar">
      <div class="progress-bar__container">
        <div 
          class="progress-bar__fill"
          [class]="'progress-bar__fill--' + variant + ' progress-bar__fill--' + size"
          [style.width.%]="progress"
          [class.progress-bar__fill--animated]="animated"
        ></div>
      </div>
      <div *ngIf="showLabel" class="progress-bar__label">
        {{ progress }}%
      </div>
    </div>
  `,
  styles: [`
    .progress-bar {
      width: 100%;
    }

    .progress-bar__container {
      width: 100%;
      background-color: #e5e7eb;
      border-radius: 0.375rem;
      overflow: hidden;
    }

    .progress-bar__fill {
      height: 100%;
      transition: width 0.3s ease;
      border-radius: 0.375rem;
    }

    .progress-bar__fill--sm {
      height: 0.5rem;
    }

    .progress-bar__fill--md {
      height: 0.75rem;
    }

    .progress-bar__fill--lg {
      height: 1rem;
    }

    .progress-bar__fill--default {
      background-color: #3b82f6;
    }

    .progress-bar__fill--primary {
      background-color: #3b82f6;
    }

    .progress-bar__fill--secondary {
      background-color: #6b7280;
    }

    .progress-bar__fill--success {
      background-color: #10b981;
    }

    .progress-bar__fill--warning {
      background-color: #f59e0b;
    }

    .progress-bar__fill--danger {
      background-color: #ef4444;
    }

    .progress-bar__fill--animated {
      background: linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent);
      background-size: 200% 100%;
      animation: shimmer 2s infinite;
    }

    @keyframes shimmer {
      0% {
        background-position: -200% 0;
      }
      100% {
        background-position: 200% 0;
      }
    }

    .progress-bar__label {
      margin-top: 0.5rem;
      font-size: 0.875rem;
      color: #6b7280;
      text-align: center;
    }
  `]
})
export class ProgressBarComponent {
  @Input() progress: number = 0;
  @Input() variant: 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'danger' = 'default';
  @Input() size: 'sm' | 'md' | 'lg' = 'md';
  @Input() showLabel: boolean = false;
  @Input() animated: boolean = false;
}
