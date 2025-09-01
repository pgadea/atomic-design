import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IconComponent } from '../../atoms/icon/icon.component';

export type ToastVariant = 'default' | 'success' | 'warning' | 'error' | 'info';
export type ToastPosition = 'top-left' | 'top-right' | 'top-center' | 'bottom-left' | 'bottom-right' | 'bottom-center';

@Component({
  selector: 'app-toast',
  standalone: true,
  imports: [CommonModule, IconComponent],
  templateUrl: './toast.component.html',
  styleUrls: ['./toast.component.scss']
})
export class ToastComponent {
  @Input() title = '';
  @Input() message = '';
  @Input() variant: ToastVariant = 'default';
  @Input() position: ToastPosition = 'top-right';
  @Input() duration = 5000; // 5 seconds
  @Input() showCloseButton = true;
  @Input() showIcon = true;
  @Input() autoClose = true;
  @Input() isVisible = false;

  @Output() close = new EventEmitter<void>();
  @Output() actionClick = new EventEmitter<string>();

  private timeoutId?: number;

  ngOnInit() {
    if (this.autoClose && this.duration > 0) {
      this.startAutoClose();
    }
  }

  ngOnDestroy() {
    if (this.timeoutId) {
      clearTimeout(this.timeoutId);
    }
  }

  startAutoClose() {
    if (this.timeoutId) {
      clearTimeout(this.timeoutId);
    }
    
    this.timeoutId = window.setTimeout(() => {
      this.closeToast();
    }, this.duration);
  }

  closeToast() {
    this.isVisible = false;
    this.close.emit();
  }

  onActionClick(action: string) {
    this.actionClick.emit(action);
  }

  get toastClasses() {
    const baseClasses = [
      'toast',
      'bg-white',
      'rounded-lg',
      'shadow-lg',
      'border',
      'transform',
      'transition-all',
      'duration-300',
      'ease-in-out',
      'max-w-sm',
      'w-full'
    ];

    const variantClasses = this.getVariantClasses();
    const positionClasses = this.getPositionClasses();

    return [
      ...baseClasses,
      ...variantClasses,
      ...positionClasses
    ].filter(Boolean).join(' ');
  }

  get iconName(): string {
    const iconMap = {
      default: 'bell',
      success: 'check-circle',
      warning: 'exclamation-triangle',
      error: 'x-circle',
      info: 'information-circle'
    };
    return iconMap[this.variant];
  }

  get iconVariant(): 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'info' {
    if (this.variant === 'error') return 'danger';
    return this.variant as 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'info';
  }

  private getVariantClasses(): string[] {
    const variantMap = {
      default: ['border-gray-200', 'text-gray-900'],
      success: ['border-green-200', 'text-green-900', 'bg-green-50'],
      warning: ['border-yellow-200', 'text-yellow-900', 'bg-yellow-50'],
      error: ['border-red-200', 'text-red-900', 'bg-red-50'],
      info: ['border-blue-200', 'text-blue-900', 'bg-blue-50']
    };
    return variantMap[this.variant];
  }

  private getPositionClasses(): string[] {
    const positionMap = {
      'top-left': ['top-4', 'left-4'],
      'top-right': ['top-4', 'right-4'],
      'top-center': ['top-4', 'left-1/2', 'transform', '-translate-x-1/2'],
      'bottom-left': ['bottom-4', 'left-4'],
      'bottom-right': ['bottom-4', 'right-4'],
      'bottom-center': ['bottom-4', 'left-1/2', 'transform', '-translate-x-1/2']
    };
    return positionMap[this.position];
  }
}
