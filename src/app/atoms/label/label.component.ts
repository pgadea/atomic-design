import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

export type LabelVariant = 
  | 'default' 
  | 'primary' 
  | 'secondary' 
  | 'success' 
  | 'warning' 
  | 'danger' 
  | 'info';

export type LabelSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

export type LabelWeight = 'normal' | 'medium' | 'semibold' | 'bold';

@Component({
  selector: 'app-label',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './label.component.html',
  styleUrls: ['./label.component.scss']
})
export class LabelComponent {
  @Input() text = 'Label';
  @Input() for?: string;
  @Input() variant: LabelVariant = 'default';
  @Input() size: LabelSize = 'md';
  @Input() weight: LabelWeight = 'medium';
  @Input() required = false;
  @Input() disabled = false;
  @Input() optional = false;
  @Input() helperText?: string;
  @Input() errorText?: string;
  @Input() showAsterisk = true;

  get classes() {
    const baseClasses = [
      'block',
      'transition-colors',
      'duration-200',
      'ease-in-out',
      'select-none'
    ];

    const sizeClasses = this.getSizeClasses();
    const variantClasses = this.getVariantClasses();
    const weightClasses = this.getWeightClasses();
    const stateClasses = this.getStateClasses();

    return [
      ...baseClasses,
      ...sizeClasses,
      ...variantClasses,
      ...weightClasses,
      ...stateClasses
    ].filter(Boolean).join(' ');
  }

  get asteriskClasses() {
    return 'text-red-500 ml-1';
  }

  get optionalClasses() {
    return 'text-gray-500 ml-1 font-normal';
  }

  get helperClasses() {
    const baseClasses = 'mt-1 text-sm';
    const variantClasses = this.getHelperVariantClasses();
    return `${baseClasses} ${variantClasses}`;
  }

  private getSizeClasses(): string[] {
    const sizeMap = {
      xs: ['text-xs', 'leading-4'],
      sm: ['text-sm', 'leading-5'],
      md: ['text-sm', 'leading-6'],
      lg: ['text-base', 'leading-6'],
      xl: ['text-lg', 'leading-7']
    };
    return sizeMap[this.size];
  }

  private getVariantClasses(): string[] {
    const variantMap = {
      default: ['text-gray-900'],
      primary: ['text-blue-600'],
      secondary: ['text-gray-600'],
      success: ['text-green-600'],
      warning: ['text-yellow-600'],
      danger: ['text-red-600'],
      info: ['text-blue-500']
    };
    return variantMap[this.variant];
  }

  private getWeightClasses(): string[] {
    const weightMap = {
      normal: ['font-normal'],
      medium: ['font-medium'],
      semibold: ['font-semibold'],
      bold: ['font-bold']
    };
    return weightMap[this.weight];
  }

  private getStateClasses(): string[] {
    const classes = [];
    
    if (this.disabled) {
      classes.push('text-gray-400', 'cursor-not-allowed');
    }
    
    if (this.errorText) {
      classes.push('text-red-600');
    }

    return classes;
  }

  private getHelperVariantClasses(): string {
    if (this.errorText) {
      return 'text-red-600';
    }
    
    if (this.disabled) {
      return 'text-gray-400';
    }

    const variantMap = {
      default: 'text-gray-500',
      primary: 'text-blue-600',
      secondary: 'text-gray-600',
      success: 'text-green-600',
      warning: 'text-yellow-600',
      danger: 'text-red-600',
      info: 'text-blue-500'
    };
    
    return variantMap[this.variant];
  }

  get displayText(): string {
    let text = this.text;
    
    if (this.required && this.showAsterisk) {
      text += ' *';
    }
    
    if (this.optional) {
      text += ' (optional)';
    }
    
    return text;
  }

  getHelperId(): string {
    return this.for ? `${this.for}-helper` : 'label-helper';
  }

  getErrorId(): string {
    return this.for ? `${this.for}-error` : 'label-error';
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