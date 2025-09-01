import { Component, Input, Output, EventEmitter, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonComponent } from '../../atoms/button/button.component';
import { IconComponent } from '../../atoms/icon/icon.component';

export type ModalSize = 'sm' | 'md' | 'lg' | 'xl' | 'full';
export type ModalVariant = 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'info';

@Component({
  selector: 'app-modal',
  standalone: true,
  imports: [CommonModule, ButtonComponent, IconComponent],
  templateUrl: './modal.component.html',
  styleUrls: ['./modal.component.scss']
})
export class ModalComponent {
  @Input() isOpen = false;
  @Input() title = '';
  @Input() subtitle = '';
  @Input() size: ModalSize = 'md';
  @Input() variant: ModalVariant = 'default';
  @Input() showCloseButton = true;
  @Input() closeOnBackdropClick = true;
  @Input() closeOnEscape = true;
  @Input() showBackdrop = true;
  @Input() backdropBlur = true;
  @Input() showFooter = false;
  @Input() footerActions?: Array<{
    label: string;
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'success' | 'warning';
    size?: 'sm' | 'md' | 'lg';
    disabled?: boolean;
    loading?: boolean;
  }>;

  @Output() close = new EventEmitter<void>();
  @Output() backdropClick = new EventEmitter<void>();
  @Output() actionClick = new EventEmitter<{action: any, index: number}>();

  @HostListener('document:keydown.escape', ['$event'])
  onEscapeKey(event: Event) {
    if (this.isOpen && this.closeOnEscape) {
      this.closeModal();
    }
  }

  closeModal() {
    this.close.emit();
  }

  onBackdropClick(event: Event) {
    if (event.target === event.currentTarget && this.closeOnBackdropClick) {
      this.backdropClick.emit();
      this.closeModal();
    }
  }

  onActionClick(action: any, index: number) {
    if (!action.disabled) {
      this.actionClick.emit({ action, index });
    }
  }

  get modalClasses() {
    const baseClasses = [
      'modal-content',
      'bg-white',
      'rounded-lg',
      'shadow-xl',
      'transform',
      'transition-all',
      'duration-300',
      'ease-in-out'
    ];

    const sizeClasses = this.getSizeClasses();
    const variantClasses = this.getVariantClasses();

    return [
      ...baseClasses,
      ...sizeClasses,
      ...variantClasses
    ].filter(Boolean).join(' ');
  }

  get backdropClasses() {
    const baseClasses = [
      'modal-backdrop',
      'fixed',
      'inset-0',
      'z-50',
      'flex',
      'items-center',
      'justify-center',
      'transition-all',
      'duration-300',
      'ease-in-out'
    ];

    if (this.showBackdrop) {
      baseClasses.push('bg-black', 'bg-opacity-50');
    }

    if (this.backdropBlur) {
      baseClasses.push('backdrop-blur-sm');
    }

    return baseClasses.join(' ');
  }

  private getSizeClasses(): string[] {
    const sizeMap = {
      sm: ['max-w-sm', 'w-full', 'mx-4'],
      md: ['max-w-md', 'w-full', 'mx-4'],
      lg: ['max-w-lg', 'w-full', 'mx-4'],
      xl: ['max-w-xl', 'w-full', 'mx-4'],
      full: ['max-w-full', 'w-full', 'h-full', 'm-0', 'rounded-none']
    };
    return sizeMap[this.size];
  }

  private getVariantClasses(): string[] {
    const variantMap = {
      default: ['border', 'border-gray-200'],
      primary: ['border', 'border-blue-200', 'ring-2', 'ring-blue-500', 'ring-opacity-20'],
      secondary: ['border', 'border-gray-200', 'ring-2', 'ring-gray-500', 'ring-opacity-20'],
      success: ['border', 'border-green-200', 'ring-2', 'ring-green-500', 'ring-opacity-20'],
      warning: ['border', 'border-yellow-200', 'ring-2', 'ring-yellow-500', 'ring-opacity-20'],
      danger: ['border', 'border-red-200', 'ring-2', 'ring-red-500', 'ring-opacity-20'],
      info: ['border', 'border-blue-200', 'ring-2', 'ring-blue-500', 'ring-opacity-20']
    };
    return variantMap[this.variant];
  }
}
