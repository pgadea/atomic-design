import { Component, EventEmitter, Input, Output, forwardRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

export type InputVariant = 
  | 'default' 
  | 'outline' 
  | 'filled' 
  | 'underline';

export type InputSize = 'sm' | 'md' | 'lg' | 'xl';

export type InputState = 'default' | 'success' | 'warning' | 'error';

@Component({
  selector: 'app-input',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './input.component.html',
  styleUrls: ['./input.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => InputComponent),
      multi: true
    }
  ]
})
export class InputComponent implements ControlValueAccessor {
  @Input() placeholder = 'Type here...';
  @Input() type: 'text' | 'password' | 'email' | 'tel' | 'url' | 'number' | 'search' = 'text';
  @Input() value = '';
  @Input() variant: InputVariant = 'default';
  @Input() size: InputSize = 'md';
  @Input() state: InputState = 'default';
  @Input() disabled = false;
  @Input() readonly = false;
  @Input() required = false;
  @Input() name?: string;
  @Input() id?: string;
  @Input() maxlength?: number;
  @Input() minlength?: number;
  @Input() pattern?: string;
  @Input() autocomplete?: string;
  @Input() leftIcon?: string;
  @Input() rightIcon?: string;
  @Input() clearable = false;
  @Input() showPasswordToggle = false;
  @Input() helperText?: string;
  @Input() errorText?: string;

  @Output() valueChange = new EventEmitter<string>();
  @Output() focus = new EventEmitter<FocusEvent>();
  @Output() blur = new EventEmitter<FocusEvent>();
  @Output() enter = new EventEmitter<KeyboardEvent>();

  // ControlValueAccessor implementation
  private onChange = (value: string) => {};
  private onTouched = () => {};

  // Internal state
  showPassword = false;
  isFocused = false;

  get classes() {
    const baseClasses = [
      'w-full',
      'transition-all',
      'duration-200',
      'ease-in-out',
      'focus:outline-none',
      'disabled:opacity-50',
      'disabled:cursor-not-allowed',
      'readonly:bg-gray-50',
      'readonly:cursor-default'
    ];

    const sizeClasses = this.getSizeClasses();
    const variantClasses = this.getVariantClasses();
    const stateClasses = this.getStateClasses();
    const iconClasses = this.getIconClasses();

    return [
      ...baseClasses,
      ...sizeClasses,
      ...variantClasses,
      ...stateClasses,
      ...iconClasses
    ].filter(Boolean).join(' ');
  }

  get containerClasses() {
    return 'relative flex items-center';
  }

  get leftIconClasses() {
    const sizeMap = {
      sm: 'w-4 h-4',
      md: 'w-4 h-4',
      lg: 'w-5 h-5',
      xl: 'w-6 h-6'
    };
    return `absolute left-icon text-gray-400 ${sizeMap[this.size]}`;
  }

  get rightIconClasses() {
    const sizeMap = {
      sm: 'w-4 h-4',
      md: 'w-4 h-4',
      lg: 'w-5 h-5',
      xl: 'w-6 h-6'
    };
    return `absolute right-icon text-gray-400 ${sizeMap[this.size]}`;
  }

  get helperClasses() {
    const baseClasses = 'mt-1 text-sm';
    const stateClasses = this.getHelperStateClasses();
    return `${baseClasses} ${stateClasses}`;
  }

  private getSizeClasses(): string[] {
    const sizeMap = {
      sm: ['px-3', 'py-1.5', 'text-sm'],
      md: ['px-3', 'py-2', 'text-sm'],
      lg: ['px-4', 'py-2.5', 'text-base'],
      xl: ['px-4', 'py-3', 'text-lg']
    };
    return sizeMap[this.size];
  }

  private getVariantClasses(): string[] {
    const variantMap = {
      default: [
        'border',
        'border-gray-300',
        'rounded-lg',
        'bg-white',
        'focus:ring-2',
        'focus:ring-blue-500',
        'focus:border-blue-500',
        'hover:border-gray-400'
      ],
      outline: [
        'border-2',
        'border-gray-300',
        'rounded-lg',
        'bg-white',
        'focus:ring-2',
        'focus:ring-blue-500',
        'focus:border-blue-500',
        'hover:border-gray-400'
      ],
      filled: [
        'border',
        'border-transparent',
        'rounded-lg',
        'bg-gray-50',
        'focus:ring-2',
        'focus:ring-blue-500',
        'focus:bg-white',
        'focus:border-blue-500',
        'hover:bg-gray-100'
      ],
      underline: [
        'border-b-2',
        'border-gray-300',
        'rounded-none',
        'bg-transparent',
        'px-0',
        'focus:ring-0',
        'focus:border-blue-500',
        'hover:border-gray-400'
      ]
    };
    return variantMap[this.variant];
  }

  private getStateClasses(): string[] {
    const stateMap = {
      default: [],
      success: [
        'border-green-500',
        'focus:ring-green-500',
        'focus:border-green-500'
      ],
      warning: [
        'border-yellow-500',
        'focus:ring-yellow-500',
        'focus:border-yellow-500'
      ],
      error: [
        'border-red-500',
        'focus:ring-red-500',
        'focus:border-red-500'
      ]
    };
    return stateMap[this.state];
  }

  private getIconClasses(): string[] {
    const classes = [];
    
    if (this.leftIcon) {
      classes.push('pl-10');
    }
    
    if (this.rightIcon || this.clearable || this.showPasswordToggle) {
      classes.push('pr-10');
    }
    
    return classes;
  }

  private getHelperStateClasses(): string {
    if (this.errorText) {
      return 'text-red-600';
    }
    
    const stateMap = {
      default: 'text-gray-500',
      success: 'text-green-600',
      warning: 'text-yellow-600',
      error: 'text-red-600'
    };
    
    return stateMap[this.state];
  }

  onInput(e: Event) {
    const target = e.target as HTMLInputElement;
    this.value = target.value;
    this.valueChange.emit(this.value);
    this.onChange(this.value);
  }

  onFocus(e: FocusEvent) {
    this.isFocused = true;
    this.focus.emit(e);
    this.onTouched();
  }

  onBlur(e: FocusEvent) {
    this.isFocused = false;
    this.blur.emit(e);
  }

  onKeydown(e: KeyboardEvent) {
    if (e.key === 'Enter') {
      this.enter.emit(e);
    }
  }

  clearValue() {
    this.value = '';
    this.valueChange.emit(this.value);
    this.onChange(this.value);
  }

  togglePassword() {
    this.showPassword = !this.showPassword;
  }

  get inputType(): string {
    if (this.type === 'password' && this.showPassword) {
      return 'text';
    }
    return this.type;
  }

  // ControlValueAccessor methods
  writeValue(value: string): void {
    this.value = value || '';
  }

  registerOnChange(fn: (value: string) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled = isDisabled;
  }

  getIconPath(iconName: string): string {
    const iconPaths: { [key: string]: string } = {
      'search': 'M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z',
      'mail': 'M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z',
      'phone': 'M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z',
      'user': 'M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z',
      'lock': 'M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z',
      'calendar': 'M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z',
      'clock': 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z',
      'location': 'M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z M15 11a3 3 0 11-6 0 3 3 0 016 0z',
      'credit-card': 'M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z',
      'key': 'M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z',
      'eye': 'M15 12a3 3 0 11-6 0 3 3 0 016 0z M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z',
      'eye-off': 'M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21',
      'check': 'M5 13l4 4L19 7',
      'x': 'M6 18L18 6M6 6l12 12',
      'plus': 'M12 4v16m8-8H4',
      'minus': 'M20 12H4',
      'arrow-right': 'M17 8l4 4m0 0l-4 4m4-4H3',
      'arrow-left': 'M7 16l-4-4m0 0l4-4m-4 4h18',
      'chevron-down': 'M19 9l-7 7-7-7',
      'chevron-up': 'M5 15l7-7 7 7',
      'chevron-right': 'M9 5l7 7-7 7',
      'chevron-left': 'M15 19l-7-7 7-7',
      'menu': 'M4 6h16M4 12h16M4 18h16',
      'close': 'M6 18L18 6M6 6l12 12',
      'settings': 'M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z',
      'home': 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6',
      'heart': 'M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z',
      'star': 'M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z',
      'download': 'M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4',
      'upload': 'M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12',
      'trash': 'M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16',
      'edit': 'M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z'
    };
    
    return iconPaths[iconName] || iconPaths['search'];
  }

  getHelperId(): string {
    return this.id ? `${this.id}-helper` : 'input-helper';
  }

  getErrorId(): string {
    return this.id ? `${this.id}-error` : 'input-error';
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
