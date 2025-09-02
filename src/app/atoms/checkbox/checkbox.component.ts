import { Component, Input, Output, EventEmitter, forwardRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

export type CheckboxVariant = 'default' | 'primary' | 'success' | 'warning' | 'danger';
export type CheckboxSize = 'sm' | 'md' | 'lg';

@Component({
  selector: 'app-checkbox',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './checkbox.component.html',
  styleUrls: ['./checkbox.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => CheckboxComponent),
      multi: true
    }
  ]
})
export class CheckboxComponent implements ControlValueAccessor {
  @Input() label = '';
  @Input() variant: CheckboxVariant = 'default';
  @Input() size: CheckboxSize = 'md';
  @Input() disabled = false;
  @Input() required = false;
  @Input() indeterminate = false;
  @Input() name = '';
  @Input() id = '';
  @Input() helperText = '';
  @Input() errorText = '';

  @Output() change = new EventEmitter<boolean>();
  @Output() indeterminateChange = new EventEmitter<boolean>();

  value = false;
  isFocused = false;
  private uniqueId = '';

  constructor() {
    this.uniqueId = 'checkbox-' + Math.random().toString(36).substr(2, 9);
  }

  // ControlValueAccessor implementation
  private onChange = (value: boolean) => {};
  private onTouched = () => {};

  onToggle() {
    if (!this.disabled) {
      this.value = !this.value;
      this.onChange(this.value);
      this.onTouched();
      this.change.emit(this.value);
    }
  }

  onInputChange(event: Event) {
    const target = event.target as HTMLInputElement;
    this.value = target.checked;
    this.onChange(this.value);
    this.onTouched();
    this.change.emit(this.value);
  }

  onFocus() {
    this.isFocused = true;
  }

  onBlur() {
    this.isFocused = false;
  }

  onKeyDown(event: KeyboardEvent) {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      this.onToggle();
    }
  }

  // ControlValueAccessor methods
  writeValue(value: boolean): void {
    this.value = value;
  }

  registerOnChange(fn: (value: boolean) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled = isDisabled;
  }

  getCheckboxId(): string {
    return this.id || this.uniqueId;
  }

  get classes() {
    const baseClasses = [
      'inline-flex',
      'items-center',
      'gap-2',
      'cursor-pointer',
      'transition-all',
      'duration-200',
      'ease-in-out',
      'focus:outline-none'
    ];

    const sizeClasses = this.getSizeClasses();
    const variantClasses = this.getVariantClasses();
    const stateClasses = this.getStateClasses();

    return [
      ...baseClasses,
      ...sizeClasses,
      ...variantClasses,
      ...stateClasses
    ].filter(Boolean).join(' ');
  }

  get checkboxClasses() {
    const baseClasses = [
      'relative',
      'flex-shrink-0',
      'border-2',
      'rounded',
      'transition-all',
      'duration-200',
      'ease-in-out',
      'focus:outline-none',
      'focus:ring-2',
      'focus:ring-offset-2'
    ];

    const sizeClasses = this.getCheckboxSizeClasses();
    const variantClasses = this.getCheckboxVariantClasses();
    const stateClasses = this.getCheckboxStateClasses();

    const allClasses = [
      ...baseClasses,
      ...sizeClasses,
      ...variantClasses,
      ...stateClasses
    ].filter(Boolean);

    console.log('Checkbox classes:', allClasses, 'Value:', this.value);
    return allClasses.join(' ');
  }

  get labelClasses() {
    const baseClasses = [
      'select-none',
      'transition-colors',
      'duration-200'
    ];

    const sizeClasses = this.getLabelSizeClasses();
    const stateClasses = this.getLabelStateClasses();

    return [
      ...baseClasses,
      ...sizeClasses,
      ...stateClasses
    ].filter(Boolean).join(' ');
  }

  get helperClasses() {
    const baseClasses = 'mt-1 text-sm';
    const stateClasses = this.errorText ? 'text-red-600' : 'text-gray-500';
    return `${baseClasses} ${stateClasses}`;
  }

  private getSizeClasses(): string[] {
    const sizeMap = {
      sm: ['text-sm'],
      md: ['text-base'],
      lg: ['text-lg']
    };
    return sizeMap[this.size];
  }

  private getCheckboxSizeClasses(): string[] {
    const sizeMap = {
      sm: ['w-4', 'h-4'],
      md: ['w-5', 'h-5'],
      lg: ['w-6', 'h-6']
    };
    return sizeMap[this.size];
  }

  private getLabelSizeClasses(): string[] {
    const sizeMap = {
      sm: ['text-sm'],
      md: ['text-base'],
      lg: ['text-lg']
    };
    return sizeMap[this.size];
  }

  private getVariantClasses(): string[] {
    const variantMap = {
      default: ['text-gray-900'],
      primary: ['text-blue-600'],
      success: ['text-green-600'],
      warning: ['text-yellow-600'],
      danger: ['text-red-600']
    };
    return variantMap[this.variant];
  }

  private getCheckboxVariantClasses(): string[] {
    const variantMap = {
      default: [
        'border-gray-300',
        'bg-white',
        'focus:ring-blue-500',
        'focus:border-blue-500'
      ],
      primary: [
        'border-blue-300',
        'bg-white',
        'focus:ring-blue-500',
        'focus:border-blue-500'
      ],
      success: [
        'border-green-300',
        'bg-white',
        'focus:ring-green-500',
        'focus:border-green-500'
      ],
      warning: [
        'border-yellow-300',
        'bg-white',
        'focus:ring-yellow-500',
        'focus:border-yellow-500'
      ],
      danger: [
        'border-red-300',
        'bg-white',
        'focus:ring-red-500',
        'focus:border-red-500'
      ]
    };
    return variantMap[this.variant];
  }

  private getStateClasses(): string[] {
    const classes = [];
    
    if (this.disabled) {
      classes.push('opacity-50', 'cursor-not-allowed');
    }
    
    if (this.errorText) {
      classes.push('text-red-600');
    }
    
    return classes;
  }

  private getCheckboxStateClasses(): string[] {
    const classes = [];
    
    if (this.value || this.indeterminate) {
      classes.push('checkbox-checked');
    } else {
      classes.push('checkbox-unchecked');
    }
    
    if (this.disabled) {
      classes.push('checkbox-disabled');
    }
    
    if (this.errorText) {
      classes.push('border-red-500', 'focus:ring-red-500', 'focus:border-red-500');
    }
    
    return classes;
  }

  private getLabelStateClasses(): string[] {
    const classes = [];
    
    if (this.disabled) {
      classes.push('text-gray-400');
    }
    
    if (this.errorText) {
      classes.push('text-red-600');
    }
    
    return classes;
  }

  getHelperId(): string {
    return this.id ? `${this.id}-helper` : 'checkbox-helper';
  }

  getErrorId(): string {
    return this.id ? `${this.id}-error` : 'checkbox-error';
  }

  getAriaDescribedBy(): string | undefined {
    const ids = [];
    
    if (this.helperText && !this.errorText) {
      ids.push(this.getHelperId());
    }
    
    if (this.errorText) {
      ids.push(this.getErrorId());
    }
    
    return ids.length > 0 ? ids.join(' ') : undefined;
  }
}
