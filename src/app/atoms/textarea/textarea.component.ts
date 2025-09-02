import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-textarea',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="w-full">
      <label *ngIf="label" class="block text-sm font-medium text-gray-700 mb-2">
        {{ label }}
        <span *ngIf="required" class="text-red-500">*</span>
      </label>
      <textarea
        [placeholder]="placeholder"
        [rows]="rows"
        [disabled]="disabled"
        [(ngModel)]="value"
        (ngModelChange)="onValueChange($event)"
        (blur)="onBlur()"
        (focus)="onFocus()"
        class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-50 disabled:text-gray-500 disabled:cursor-not-allowed"
        [class]="getTextareaClasses()"
      ></textarea>
      <p *ngIf="errorText" class="mt-1 text-sm text-red-600">{{ errorText }}</p>
      <p *ngIf="helperText" class="mt-1 text-sm text-gray-500">{{ helperText }}</p>
    </div>
  `,
  styles: []
})
export class TextareaComponent {
  @Input() label: string = '';
  @Input() placeholder: string = '';
  @Input() value: string = '';
  @Input() rows: number = 4;
  @Input() disabled: boolean = false;
  @Input() required: boolean = false;
  @Input() errorText: string = '';
  @Input() helperText: string = '';
  @Input() variant: 'default' | 'outline' | 'filled' = 'default';
  @Input() size: 'sm' | 'md' | 'lg' = 'md';

  @Output() valueChange = new EventEmitter<string>();
  @Output() blur = new EventEmitter<void>();
  @Output() focus = new EventEmitter<void>();

  onValueChange(value: string): void {
    this.value = value;
    this.valueChange.emit(value);
  }

  onBlur(): void {
    this.blur.emit();
  }

  onFocus(): void {
    this.focus.emit();
  }

  getTextareaClasses(): string {
    let classes = 'w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-50 disabled:text-gray-500 disabled:cursor-not-allowed';
    
    // Size classes
    switch (this.size) {
      case 'sm':
        classes += ' px-2 py-1 text-sm';
        break;
      case 'lg':
        classes += ' px-4 py-3 text-lg';
        break;
      default:
        classes += ' px-3 py-2 text-base';
    }
    
    // Variant classes
    switch (this.variant) {
      case 'outline':
        classes += ' border-gray-300 bg-transparent';
        break;
      case 'filled':
        classes += ' border-gray-300 bg-gray-50';
        break;
      default:
        classes += ' border-gray-300 bg-white';
    }
    
    // Error state
    if (this.errorText) {
      classes += ' border-red-300 focus:ring-red-500 focus:border-red-500';
    }
    
    return classes;
  }
}
