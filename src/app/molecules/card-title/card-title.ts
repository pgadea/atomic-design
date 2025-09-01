import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IconComponent } from '../../atoms/icon/icon.component';
import { ButtonComponent } from '../../atoms/button/button.component';

export type CardTitleVariant = 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'info';
export type CardTitleSize = 'sm' | 'md' | 'lg' | 'xl';

@Component({
  selector: 'app-card-title',
  standalone: true,
  imports: [CommonModule, IconComponent, ButtonComponent],
  templateUrl: './card-title.component.html',
  styleUrls: ['./card-title.component.scss']
})
export class CardTitleComponent {
  @Input() title = 'Default Title';
  @Input() subtitle?: string;
  @Input() icon?: string;
  @Input() iconPosition: 'left' | 'right' = 'left';
  @Input() variant: CardTitleVariant = 'default';
  @Input() size: CardTitleSize = 'md';
  @Input() showDivider = false;
  @Input() clickable = false;
  @Input() disabled = false;
  @Input() loading = false;
  @Input() actions?: Array<{
    label: string;
    icon?: string;
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'success' | 'warning';
    size?: 'sm' | 'md' | 'lg';
    disabled?: boolean;
  }>;

  @Output() titleClick = new EventEmitter<void>();
  @Output() actionClick = new EventEmitter<{action: any, index: number}>();

  onTitleClick() {
    if (this.clickable && !this.disabled && !this.loading) {
      this.titleClick.emit();
    }
  }

  onActionClick(action: any, index: number) {
    if (!action.disabled) {
      this.actionClick.emit({ action, index });
    }
  }

  get containerClasses() {
    const baseClasses = [
      'flex',
      'items-center',
      'transition-all',
      'duration-200',
      'ease-in-out'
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

  get titleClasses() {
    const baseClasses = [
      'font-semibold',
      'transition-colors',
      'duration-200'
    ];

    const sizeClasses = this.getTitleSizeClasses();
    const variantClasses = this.getTitleVariantClasses();

    return [
      ...baseClasses,
      ...sizeClasses,
      ...variantClasses
    ].filter(Boolean).join(' ');
  }

  get subtitleClasses() {
    const baseClasses = [
      'font-normal',
      'transition-colors',
      'duration-200'
    ];

    const sizeClasses = this.getSubtitleSizeClasses();
    const variantClasses = this.getSubtitleVariantClasses();

    return [
      ...baseClasses,
      ...sizeClasses,
      ...variantClasses
    ].filter(Boolean).join(' ');
  }

  private getSizeClasses(): string[] {
    const sizeMap = {
      sm: ['gap-2', 'py-2'],
      md: ['gap-3', 'py-3'],
      lg: ['gap-4', 'py-4'],
      xl: ['gap-5', 'py-5']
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

  private getStateClasses(): string[] {
    const classes = [];
    
    if (this.clickable && !this.disabled) {
      classes.push('cursor-pointer', 'hover:bg-gray-50', 'rounded-lg', 'px-2');
    }
    
    if (this.disabled) {
      classes.push('opacity-50', 'cursor-not-allowed');
    }
    
    if (this.loading) {
      classes.push('opacity-75', 'cursor-wait');
    }

    return classes;
  }

  private getTitleSizeClasses(): string[] {
    const sizeMap = {
      sm: ['text-sm', 'leading-5'],
      md: ['text-base', 'leading-6'],
      lg: ['text-lg', 'leading-7'],
      xl: ['text-xl', 'leading-8']
    };
    return sizeMap[this.size];
  }

  private getTitleVariantClasses(): string[] {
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

  private getSubtitleSizeClasses(): string[] {
    const sizeMap = {
      sm: ['text-xs', 'leading-4'],
      md: ['text-sm', 'leading-5'],
      lg: ['text-base', 'leading-6'],
      xl: ['text-lg', 'leading-7']
    };
    return sizeMap[this.size];
  }

  private getSubtitleVariantClasses(): string[] {
    const variantMap = {
      default: ['text-gray-500'],
      primary: ['text-blue-500'],
      secondary: ['text-gray-500'],
      success: ['text-green-500'],
      warning: ['text-yellow-500'],
      danger: ['text-red-500'],
      info: ['text-blue-400']
    };
    return variantMap[this.variant];
  }
}