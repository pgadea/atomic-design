import { Component, Input, Output, EventEmitter, forwardRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

export type RadioVariant = 'default' | 'primary' | 'success' | 'warning' | 'danger';
export type RadioSize = 'sm' | 'md' | 'lg';

@Component({
  selector: 'app-radio',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './radio.component.html',
  styleUrls: ['./radio.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => RadioComponent),
      multi: true
    }
  ]
})
export class RadioComponent implements ControlValueAccessor {
  @Input() label = '';
  @Input() value: any = '';
  @Input() name = '';
  @Input() variant: RadioVariant = 'default';
  @Input() size: RadioSize = 'md';
  @Input() disabled = false;
  @Input() required = false;
  @Input() id = '';
  @Input() helperText = '';
  @Input() errorText = '';

  @Output() change = new EventEmitter<any>();

  checked = false;
  isFocused = false;

  // ControlValueAccessor implementation
  private onChange = (value: any) => {};
  private onTouched = () => {};

  onSelect() {
    if (!this.disabled) {
      this.checked = true;
      this.onChange(this.value);
      this.onTouched();
      this.change.emit(this.value);
    }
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
      this.onSelect();
    }
  }

  // ControlValueAccessor methods
  writeValue(value: any): void {
    this.checked = value === this.value;
  }

  registerOnChange(fn: (value: any) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled = isDisabled;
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

  get radioClasses() {
    const baseClasses = [
      'relative',
      'flex-shrink-0',
      'border-2',
      'rounded-full',
      'transition-all',
      'duration-200',
      'ease-in-out',
      'focus:outline-none',
      'focus:ring-2',
      'focus:ring-offset-2'
    ];

    const sizeClasses = this.getRadioSizeClasses();
    const variantClasses = this.getRadioVariantClasses();
    const stateClasses = this.getRadioStateClasses();

    return [
      ...baseClasses,
      ...sizeClasses,
      ...variantClasses,
      ...stateClasses
    ].filter(Boolean).join(' ');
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

  private getRadioSizeClasses(): string[] {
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

  private getRadioVariantClasses(): string[] {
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

  private getRadioStateClasses(): string[] {
    const classes = [];
    
    if (this.checked) {
      classes.push('border-blue-600');
    }
    
    if (this.disabled) {
      classes.push('opacity-50', 'cursor-not-allowed');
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
    return this.id ? `${this.id}-helper` : 'radio-helper';
  }

  getErrorId(): string {
    return this.id ? `${this.id}-error` : 'radio-error';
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
