import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-tag',
  standalone: true,
  imports: [CommonModule],
  template: `
    <span 
      class="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium cursor-pointer transition-colors duration-200"
      [class]="getTagClasses()"
      (click)="onTagClick()"
    >
      {{ text }}
      <svg 
        *ngIf="removable" 
        class="w-3 h-3 ml-1 cursor-pointer hover:text-red-600" 
        fill="currentColor" 
        viewBox="0 0 20 20"
        (click)="onRemove($event)"
      >
        <path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clip-rule="evenodd"></path>
      </svg>
    </span>
  `,
  styles: []
})
export class TagComponent {
  @Input() text: string = '';
  @Input() variant: 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'info' = 'primary';
  @Input() removable: boolean = false;

  getTagClasses(): string {
    const baseClasses = 'inline-flex items-center px-3 py-1 rounded-full text-xs font-medium cursor-pointer transition-colors duration-200';
    
    switch (this.variant) {
      case 'primary':
        return `${baseClasses} bg-blue-100 text-blue-800 hover:bg-blue-200`;
      case 'secondary':
        return `${baseClasses} bg-gray-100 text-gray-800 hover:bg-gray-200`;
      case 'success':
        return `${baseClasses} bg-green-100 text-green-800 hover:bg-green-200`;
      case 'warning':
        return `${baseClasses} bg-yellow-100 text-yellow-800 hover:bg-yellow-200`;
      case 'danger':
        return `${baseClasses} bg-red-100 text-red-800 hover:bg-red-200`;
      case 'info':
        return `${baseClasses} bg-cyan-100 text-cyan-800 hover:bg-cyan-200`;
      default:
        return `${baseClasses} bg-blue-100 text-blue-800 hover:bg-blue-200`;
    }
  }

  onTagClick(): void {
    // Emit tag click event
  }

  onRemove(event: Event): void {
    event.stopPropagation();
    // Emit remove event
  }
}
