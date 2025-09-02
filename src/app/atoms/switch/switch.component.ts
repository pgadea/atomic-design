import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-switch',
  standalone: true,
  imports: [CommonModule],
  template: `
    <label class="flex items-center cursor-pointer">
      <div class="relative">
        <input 
          type="checkbox" 
          class="sr-only"
          [checked]="checked"
          (change)="onToggle()"
          [disabled]="disabled"
        />
        <div 
          class="block w-14 h-8 rounded-full transition-colors duration-200 ease-in-out"
          [class]="getSwitchClasses()"
        ></div>
        <div 
          class="absolute left-1 top-1 bg-white w-6 h-6 rounded-full transition-transform duration-200 ease-in-out"
          [class]="checked ? 'transform translate-x-6' : ''"
        ></div>
      </div>
      <span 
        class="ml-3 text-sm font-medium"
        [class]="disabled ? 'text-gray-400' : 'text-gray-700'"
      >
        {{ label }}
      </span>
    </label>
  `,
  styles: []
})
export class SwitchComponent {
  @Input() checked: boolean = false;
  @Input() label: string = '';
  @Input() disabled: boolean = false;
  @Input() variant: 'primary' | 'success' | 'warning' | 'danger' = 'primary';

  @Output() toggle = new EventEmitter<boolean>();

  onToggle(): void {
    if (!this.disabled) {
      this.checked = !this.checked;
      this.toggle.emit(this.checked);
    }
  }

  getSwitchClasses(): string {
    if (this.disabled) {
      return 'bg-gray-300';
    }
    
    if (this.checked) {
      switch (this.variant) {
        case 'success':
          return 'bg-green-500';
        case 'warning':
          return 'bg-yellow-500';
        case 'danger':
          return 'bg-red-500';
        default:
          return 'bg-blue-500';
      }
    } else {
      return 'bg-gray-300';
    }
  }
}
