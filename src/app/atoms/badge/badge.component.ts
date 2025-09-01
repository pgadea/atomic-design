import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

export type BadgeVariant = 
  | 'default' 
  | 'primary' 
  | 'secondary' 
  | 'success' 
  | 'warning' 
  | 'danger' 
  | 'info';

export type BadgeSize = 'sm' | 'md' | 'lg';
export type BadgeStyle = 'solid' | 'outline' | 'soft';

@Component({
  selector: 'app-badge',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './badge.component.html',
  styleUrls: ['./badge.component.scss']
})
export class BadgeComponent {
  @Input() label = '';
  @Input() variant: BadgeVariant = 'default';
  @Input() size: BadgeSize = 'md';
  @Input() style: BadgeStyle = 'solid';
  @Input() disabled = false;
  @Input() clickable = false;
  @Input() removable = false;
  @Input() icon?: string;
  @Input() iconPosition: 'left' | 'right' = 'left';

  @Output() click = new EventEmitter<void>();
  @Output() remove = new EventEmitter<void>();

  onClick(event: Event) {
    if (this.clickable && !this.disabled) {
      event.stopPropagation();
      this.click.emit();
    }
  }

  onRemove(event: Event) {
    if (this.removable && !this.disabled) {
      event.stopPropagation();
      this.remove.emit();
    }
  }

  onKeyDown(event: KeyboardEvent) {
    if (this.clickable && !this.disabled && (event.key === 'Enter' || event.key === ' ')) {
      event.preventDefault();
      this.click.emit();
    }
  }

  get classes() {
    const baseClasses = [
      'inline-flex',
      'items-center',
      'gap-1',
      'font-medium',
      'rounded-full',
      'transition-all',
      'duration-200',
      'ease-in-out',
      'focus:outline-none'
    ];

    const sizeClasses = this.getSizeClasses();
    const variantClasses = this.getVariantClasses();
    const styleClasses = this.getStyleClasses();
    const stateClasses = this.getStateClasses();

    return [
      ...baseClasses,
      ...sizeClasses,
      ...variantClasses,
      ...styleClasses,
      ...stateClasses
    ].filter(Boolean).join(' ');
  }

  get iconClasses() {
    const baseClasses = 'flex-shrink-0';
    const sizeClasses = this.getIconSizeClasses();
    return `${baseClasses} ${sizeClasses}`;
  }

  private getSizeClasses(): string[] {
    const sizeMap = {
      sm: ['px-2', 'py-0.5', 'text-xs'],
      md: ['px-2.5', 'py-1', 'text-sm'],
      lg: ['px-3', 'py-1.5', 'text-base']
    };
    return sizeMap[this.size];
  }

  private getIconSizeClasses(): string[] {
    const sizeMap = {
      sm: ['w-3', 'h-3'],
      md: ['w-4', 'h-4'],
      lg: ['w-5', 'h-5']
    };
    return sizeMap[this.size];
  }

  private getVariantClasses(): string[] {
    const variantMap = {
      default: ['text-gray-900', 'bg-gray-100'],
      primary: ['text-blue-900', 'bg-blue-100'],
      secondary: ['text-gray-900', 'bg-gray-100'],
      success: ['text-green-900', 'bg-green-100'],
      warning: ['text-yellow-900', 'bg-yellow-100'],
      danger: ['text-red-900', 'bg-red-100'],
      info: ['text-cyan-900', 'bg-cyan-100']
    };
    return variantMap[this.variant];
  }

  private getStyleClasses(): string[] {
    const styleMap = {
      solid: this.getSolidClasses(),
      outline: this.getOutlineClasses(),
      soft: this.getSoftClasses()
    };
    return styleMap[this.style];
  }

  private getSolidClasses(): string[] {
    const variantMap = {
      default: ['text-white', 'bg-gray-600'],
      primary: ['text-white', 'bg-blue-600'],
      secondary: ['text-white', 'bg-gray-600'],
      success: ['text-white', 'bg-green-600'],
      warning: ['text-white', 'bg-yellow-600'],
      danger: ['text-white', 'bg-red-600'],
      info: ['text-white', 'bg-cyan-600']
    };
    return variantMap[this.variant];
  }

  private getOutlineClasses(): string[] {
    const variantMap = {
      default: ['text-gray-700', 'bg-transparent', 'border', 'border-gray-300'],
      primary: ['text-blue-700', 'bg-transparent', 'border', 'border-blue-300'],
      secondary: ['text-gray-700', 'bg-transparent', 'border', 'border-gray-300'],
      success: ['text-green-700', 'bg-transparent', 'border', 'border-green-300'],
      warning: ['text-yellow-700', 'bg-transparent', 'border', 'border-yellow-300'],
      danger: ['text-red-700', 'bg-transparent', 'border', 'border-red-300'],
      info: ['text-cyan-700', 'bg-transparent', 'border', 'border-cyan-300']
    };
    return variantMap[this.variant];
  }

  private getSoftClasses(): string[] {
    const variantMap = {
      default: ['text-gray-700', 'bg-gray-50'],
      primary: ['text-blue-700', 'bg-blue-50'],
      secondary: ['text-gray-700', 'bg-gray-50'],
      success: ['text-green-700', 'bg-green-50'],
      warning: ['text-yellow-700', 'bg-yellow-50'],
      danger: ['text-red-700', 'bg-red-50'],
      info: ['text-cyan-700', 'bg-cyan-50']
    };
    return variantMap[this.variant];
  }

  private getStateClasses(): string[] {
    const classes = [];
    
    if (this.clickable) {
      classes.push('cursor-pointer', 'hover:scale-105', 'active:scale-95');
    }
    
    if (this.disabled) {
      classes.push('opacity-50', 'cursor-not-allowed', 'pointer-events-none');
    }
    
    return classes;
  }

  getIconPath(iconName: string): string {
    const iconPaths: { [key: string]: string } = {
      'close': 'M6 18L18 6M6 6l12 12',
      'check': 'M5 13l4 4L19 7',
      'warning': 'M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.34 16.5c-.77.833.192 2.5 1.732 2.5z',
      'info': 'M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z',
      'error': 'M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z',
      'success': 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z'
    };
    
    return iconPaths[iconName] || iconPaths['info'];
  }
}
