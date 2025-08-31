import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-button',
  standalone: true,
  templateUrl: './button.component.html',
  styleUrls: ['./button.component.scss']
})
export class ButtonComponent {
  @Input() label = 'Click';
  @Input() type: 'button' | 'submit' = 'button';
  @Input() variant: 'primary' | 'secondary' | 'danger' = 'primary';
  @Input() disabled = false;

  @Output() pressed = new EventEmitter<MouseEvent>();

  onClick(e: MouseEvent) {
    if (!this.disabled) this.pressed.emit(e);
  }

  get classes() {
    return [
      'px-4', 'py-2', 'rounded-lg', 'font-semibold',
             'bg-blue-600', 'text-white',
             'hover:bg-blue-700', 'active:bg-blue-800',
             'transition-colors', 'duration-200', 'ease-in-out',
             'hover:bg-blue-700', 'active:bg-blue-800',
             'transition-colors', 'duration-200', 'ease-in-out',
      'btn',
      `btn--${this.variant}`,
      this.disabled ? 'btn--disabled' : ''
    ].join(' ');
  }
}