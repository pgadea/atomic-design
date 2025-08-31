import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-label',
  standalone: true,
  template: `<label [attr.for]="for">{{ text }}</label>`,
  styles: [`
    label {
      font-weight: 600;
      margin-bottom: 0.2rem;
      display: inline-block;
    }
  `]
})
export class LabelComponent {
  @Input() text = 'Label';
  @Input() for?: string;
}