import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

export type CardVariant = 'default' | 'elevated' | 'outlined' | 'filled';
export type CardSize = 'sm' | 'md' | 'lg';

@Component({
  selector: 'app-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './card.component.html',
  styleUrls: ['./card.component.scss']
})
export class CardComponent {
  @Input() title = '';
  @Input() subtitle = '';
  @Input() variant: CardVariant = 'default';
  @Input() size: CardSize = 'md';
  @Input() clickable = false;
  @Input() disabled = false;
  @Input() loading = false;
  @Input() image?: string;
  @Input() imageAlt = '';
  @Input() showHeader = true;
  @Input() showFooter = false;
  @Input() footerContent = '';

  @Output() click = new EventEmitter<void>();

  onClick(event: Event) {
    if (this.clickable && !this.disabled && !this.loading) {
      event.stopPropagation();
      this.click.emit();
    }
  }

  onKeyDown(event: KeyboardEvent) {
    if (this.clickable && !this.disabled && !this.loading && (event.key === 'Enter' || event.key === ' ')) {
      event.preventDefault();
      this.click.emit();
    }
  }

  get classes() {
    const baseClasses = [
      'card',
      'overflow-hidden',
      'transition-all',
      'duration-300',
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

  get headerClasses() {
    const baseClasses = [
      'card-header',
      'px-6',
      'py-4',
      'border-b',
      'border-gray-200'
    ];

    const sizeClasses = this.getHeaderSizeClasses();
    return [...baseClasses, ...sizeClasses].filter(Boolean).join(' ');
  }

  get bodyClasses() {
    const baseClasses = ['card-body', 'px-6', 'py-4'];
    const sizeClasses = this.getBodySizeClasses();
    return [...baseClasses, ...sizeClasses].filter(Boolean).join(' ');
  }

  get footerClasses() {
    const baseClasses = [
      'card-footer',
      'px-6',
      'py-4',
      'border-t',
      'border-gray-200',
      'bg-gray-50'
    ];

    const sizeClasses = this.getFooterSizeClasses();
    return [...baseClasses, ...sizeClasses].filter(Boolean).join(' ');
  }

  get imageClasses() {
    const baseClasses = [
      'card-image',
      'w-full',
      'h-48',
      'object-cover',
      'transition-all',
      'duration-300'
    ];

    const sizeClasses = this.getImageSizeClasses();
    return [...baseClasses, ...sizeClasses].filter(Boolean).join(' ');
  }

  private getSizeClasses(): string[] {
    const sizeMap = {
      sm: ['rounded-lg'],
      md: ['rounded-xl'],
      lg: ['rounded-2xl']
    };
    return sizeMap[this.size];
  }

  private getHeaderSizeClasses(): string[] {
    const sizeMap = {
      sm: ['px-4', 'py-3'],
      md: ['px-6', 'py-4'],
      lg: ['px-8', 'py-6']
    };
    return sizeMap[this.size];
  }

  private getBodySizeClasses(): string[] {
    const sizeMap = {
      sm: ['px-4', 'py-3'],
      md: ['px-6', 'py-4'],
      lg: ['px-8', 'py-6']
    };
    return sizeMap[this.size];
  }

  private getFooterSizeClasses(): string[] {
    const sizeMap = {
      sm: ['px-4', 'py-3'],
      md: ['px-6', 'py-4'],
      lg: ['px-8', 'py-6']
    };
    return sizeMap[this.size];
  }

  private getImageSizeClasses(): string[] {
    const sizeMap = {
      sm: ['h-32'],
      md: ['h-48'],
      lg: ['h-64']
    };
    return sizeMap[this.size];
  }

  private getVariantClasses(): string[] {
    const variantMap = {
      default: [
        'bg-white',
        'border',
        'border-gray-200',
        'shadow-sm'
      ],
      elevated: [
        'bg-white',
        'shadow-lg',
        'hover:shadow-xl'
      ],
      outlined: [
        'bg-white',
        'border-2',
        'border-gray-300'
      ],
      filled: [
        'bg-gray-50',
        'border',
        'border-gray-200'
      ]
    };
    return variantMap[this.variant];
  }

  private getStateClasses(): string[] {
    const classes = [];
    
    if (this.clickable) {
      classes.push('cursor-pointer', 'hover:scale-105');
    }
    
    if (this.disabled) {
      classes.push('opacity-50', 'cursor-not-allowed', 'pointer-events-none');
    }
    
    if (this.loading) {
      classes.push('animate-pulse');
    }
    
    return classes;
  }
}
