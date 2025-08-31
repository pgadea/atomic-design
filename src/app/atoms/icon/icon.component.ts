import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-icon',
  standalone: true,
  template: `<span class="material-icons">{{ name }}</span>`,
  styleUrls: ['./icon.component.scss']
})
export class IconComponent {
  @Input() name = 'home';
}