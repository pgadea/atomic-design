import { Component, Input, Output, EventEmitter, forwardRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { LabelComponent } from '../../atoms/label/label.component';
import { InputComponent } from '../../atoms/input/input.component';

export type FormFieldVariant = 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'info';
export type FormFieldSize = 'sm' | 'md' | 'lg' | 'xl';

@Component({
  selector: 'app-form-field',
  standalone: true,
  imports: [CommonModule, LabelComponent, InputComponent],
  templateUrl: './form-field.component.html',
  styleUrls: ['./form-field.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => FormFieldComponent),
      multi: true
    }
  ]
})
export class FormFieldComponent implements ControlValueAccessor {
  @Input() label = '';
  @Input() placeholder = '';
  @Input() type: 'text' | 'email' | 'password' | 'number' | 'tel' | 'url' | 'search' = 'text';
  @Input() variant: FormFieldVariant = 'default';
  @Input() size: FormFieldSize = 'md';
  @Input() required = false;
  @Input() disabled = false;
  @Input() readonly = false;
  @Input() helperText = '';
  @Input() errorText = '';
  @Input() leftIcon?: string;
  @Input() rightIcon?: string;
  @Input() clearable = false;
  @Input() showPasswordToggle = false;
  @Input() maxlength?: number;
  @Input() minlength?: number;
  @Input() pattern?: string;
  @Input() autocomplete?: string;
  @Input() name = '';
  @Input() id = '';

  @Output() valueChange = new EventEmitter<string>();
  @Output() focus = new EventEmitter<FocusEvent>();
  @Output() blur = new EventEmitter<FocusEvent>();
  @Output() clear = new EventEmitter<void>();

  value = '';
  touched = false;

  // ControlValueAccessor implementation
  onChange = (value: string) => {};
  onTouched = () => {};

  writeValue(value: string): void {
    this.value = value || '';
  }

  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled = isDisabled;
  }

  onInputChange(value: string) {
    this.value = value;
    this.onChange(value);
    this.valueChange.emit(value);
  }

  onFocus(event: FocusEvent) {
    this.focus.emit(event);
  }

  onBlur(event: FocusEvent) {
    this.touched = true;
    this.onTouched();
    this.blur.emit(event);
  }

  onClear() {
    this.value = '';
    this.onChange('');
    this.valueChange.emit('');
    this.clear.emit();
  }

  get hasError(): boolean {
    return !!this.errorText;
  }

  get inputVariant(): 'default' | 'outline' | 'filled' | 'underline' {
    return 'default';
  }

  get inputState(): 'default' | 'success' | 'warning' | 'error' {
    if (this.hasError) return 'error';
    if (this.variant === 'success') return 'success';
    if (this.variant === 'warning') return 'warning';
    return 'default';
  }

  get labelVariant(): 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'info' {
    if (this.hasError) return 'danger';
    return this.variant;
  }

  get helperTextVariant(): string {
    if (this.hasError) return 'danger';
    return this.variant;
  }
}
