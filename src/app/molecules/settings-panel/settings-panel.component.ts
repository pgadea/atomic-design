import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SwitchComponent } from '../../atoms/switch/switch.component';
import { ButtonComponent } from '../../atoms/button/button.component';
import { InputComponent } from '../../atoms/input/input.component';
import { LabelComponent } from '../../atoms/label/label.component';
import { IconComponent } from '../../atoms/icon/icon.component';

export interface SettingItem {
  id: string;
  type: 'toggle' | 'input' | 'select' | 'radio' | 'checkbox';
  label: string;
  description?: string;
  value: any;
  options?: Array<{ label: string; value: any }>;
  placeholder: string;
  required?: boolean;
  disabled?: boolean;
  category?: string;
}

export interface SettingsCategory {
  name: string;
  icon: string;
  settings: SettingItem[];
}

@Component({
  selector: 'app-settings-panel',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    SwitchComponent,
    ButtonComponent,
    InputComponent,
    LabelComponent,
    IconComponent
  ],
  templateUrl: './settings-panel.component.html',
  styleUrls: ['./settings-panel.component.css']
})
export class SettingsPanelComponent {
  @Input() categories: SettingsCategory[] = [];
  @Input() activeCategory: string = '';
  @Output() settingChange = new EventEmitter<{ id: string; value: any }>();
  @Output() reset = new EventEmitter<void>();
  @Output() save = new EventEmitter<void>();

  setActiveCategory(categoryName: string): void {
    this.activeCategory = categoryName;
  }

  onSettingChange(settingId: string, value: any): void {
    this.settingChange.emit({ id: settingId, value });
  }

  onSelectChange(event: Event, settingId: string): void {
    const target = event.target as HTMLSelectElement;
    this.onSettingChange(settingId, target.value);
  }

  onCheckboxChange(settingId: string, optionValue: any, event: Event): void {
    const target = event.target as HTMLInputElement;
    const currentValue = this.getSettingValue(settingId) || [];
    
    if (target.checked) {
      if (!currentValue.includes(optionValue)) {
        currentValue.push(optionValue);
      }
    } else {
      const index = currentValue.indexOf(optionValue);
      if (index > -1) {
        currentValue.splice(index, 1);
      }
    }
    
    this.onSettingChange(settingId, currentValue);
  }

  onReset(): void {
    this.reset.emit();
  }

  onSave(): void {
    this.save.emit();
  }

  trackByCategory(index: number, category: SettingsCategory): string {
    return category.name;
  }

  trackBySetting(index: number, setting: SettingItem): string {
    return setting.id;
  }

  private getSettingValue(settingId: string): any {
    for (const category of this.categories) {
      const setting = category.settings.find(s => s.id === settingId);
      if (setting) {
        return setting.value;
      }
    }
    return null;
  }
}
