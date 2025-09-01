import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-divider',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div 
      class="divider"
      [class]="'divider--' + orientation + ' divider--' + variant"
      [class.divider--with-text]="text"
    >
      <span *ngIf="text" class="divider__text">{{ text }}</span>
    </div>
  `,
  styles: [`
    .divider {
      position: relative;
      background-color: #e5e7eb;
    }

    .divider--horizontal {
      width: 100%;
      height: 1px;
      margin: 1rem 0;
    }

    .divider--vertical {
      width: 1px;
      height: 100%;
      margin: 0 1rem;
    }

    .divider--solid {
      border-style: solid;
    }

    .divider--dashed {
      border-style: dashed;
    }

    .divider--dotted {
      border-style: dotted;
    }

    .divider--primary {
      background-color: #3b82f6;
    }

    .divider--secondary {
      background-color: #6b7280;
    }

    .divider--success {
      background-color: #10b981;
    }

    .divider--warning {
      background-color: #f59e0b;
    }

    .divider--danger {
      background-color: #ef4444;
    }

    .divider--with-text {
      display: flex;
      align-items: center;
      justify-content: center;
      background: none;
    }

    .divider--with-text::before {
      content: '';
      flex: 1;
      height: 1px;
      background-color: #e5e7eb;
    }

    .divider--with-text::after {
      content: '';
      flex: 1;
      height: 1px;
      background-color: #e5e7eb;
    }

    .divider__text {
      padding: 0 1rem;
      color: #6b7280;
      font-size: 0.875rem;
      font-weight: 500;
      text-transform: uppercase;
      letter-spacing: 0.05em;
    }
  `]
})
export class DividerComponent {
  @Input() orientation: 'horizontal' | 'vertical' = 'horizontal';
  @Input() variant: 'default' | 'solid' | 'dashed' | 'dotted' | 'primary' | 'secondary' | 'success' | 'warning' | 'danger' = 'default';
  @Input() text: string = '';
}
