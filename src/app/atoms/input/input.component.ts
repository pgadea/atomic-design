import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-input',
  standalone: true,
  templateUrl: './input.component.html',
  styleUrls: ['./input.component.scss']
})
export class InputComponent {
  @Input() placeholder = 'Type here...';
  @Input() type: 'text' | 'password' | 'email' = 'text';
  @Input() value = '';

  @Output() valueChange = new EventEmitter<string>();

  onInput(e: Event) {
    const target = e.target as HTMLInputElement;
    this.value = target.value;
    this.valueChange.emit(this.value);
  }
}
