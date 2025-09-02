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
  template: `
    <div class="settings-panel">
      <div class="settings-header">
        <h2 class="settings-title">
          <app-icon name="settings" size="md"></app-icon>
          Settings
        </h2>
        <p class="settings-subtitle">Configure your application preferences</p>
      </div>

      <div class="settings-content">
        <div class="settings-categories">
          <div 
            class="category-item" 
            *ngFor="let category of categories; trackBy: trackByCategory"
            [class.active]="activeCategory === category.name"
            (click)="setActiveCategory(category.name)"
          >
            <app-icon [name]="category.icon" size="sm"></app-icon>
            <span>{{ category.name }}</span>
          </div>
        </div>

        <div class="settings-form">
          <div 
            class="category-section" 
            *ngFor="let category of categories; trackBy: trackByCategory"
            [class.active]="activeCategory === category.name"
          >
            <h3 class="category-title">
              <app-icon [name]="category.icon" size="md"></app-icon>
              {{ category.name }}
            </h3>
            
            <div class="settings-list">
              <div 
                class="setting-item" 
                *ngFor="let setting of category.settings; trackBy: trackBySetting"
              >
                <div class="setting-info">
                  <app-label 
                    [text]="setting.label" 
                    [required]="setting.required || false">
                  </app-label>
                  <p class="setting-description" *ngIf="setting.description">
                    {{ setting.description }}
                  </p>
                </div>

                <div class="setting-control">
                  <!-- Toggle Switch -->
                  <app-switch 
                    *ngIf="setting.type === 'toggle'"
                    [label]="setting.label"
                    [checked]="setting.value"
                    [disabled]="setting.disabled || false"
                    (toggle)="onSettingChange(setting.id, $event)">
                  </app-switch>

                  <!-- Text Input -->
                  <app-input 
                    *ngIf="setting.type === 'input'"
                    [placeholder]="setting.placeholder"
                    [value]="setting.value"
                    [disabled]="setting.disabled || false"
                    (valueChange)="onSettingChange(setting.id, $event)">
                  </app-input>

                  <!-- Select Dropdown -->
                  <select 
                    *ngIf="setting.type === 'select'"
                    [value]="setting.value"
                    [disabled]="setting.disabled || false"
                    (change)="onSelectChange($event, setting.id)"
                    class="setting-select"
                  >
                    <option 
                      *ngFor="let option of setting.options" 
                      [value]="option.value"
                    >
                      {{ option.label }}
                    </option>
                  </select>

                  <!-- Radio Buttons -->
                  <div 
                    *ngIf="setting.type === 'radio'"
                    class="radio-group"
                  >
                    <label 
                      *ngFor="let option of setting.options"
                      class="radio-option"
                    >
                      <input 
                        type="radio" 
                        [name]="setting.id"
                        [value]="option.value"
                        [checked]="setting.value === option.value"
                        [disabled]="setting.disabled"
                        (change)="onSettingChange(setting.id, option.value)"
                      >
                      <span>{{ option.label }}</span>
                    </label>
                  </div>

                  <!-- Checkbox -->
                  <div 
                    *ngIf="setting.type === 'checkbox'"
                    class="checkbox-group"
                  >
                    <label 
                      *ngFor="let option of setting.options"
                      class="checkbox-option"
                    >
                      <input 
                        type="checkbox" 
                        [value]="option.value"
                        [checked]="setting.value.includes(option.value)"
                        [disabled]="setting.disabled"
                        (change)="onCheckboxChange(setting.id, option.value, $event.target.checked)"
                      >
                      <span>{{ option.label }}</span>
                    </label>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="settings-actions">
        <app-button 
          label="Reset to Defaults" 
          variant="secondary" 
          size="sm"
          (pressed)="onReset()">
        </app-button>
        <app-button 
          label="Save Changes" 
          variant="primary" 
          size="sm"
          (pressed)="onSave()">
        </app-button>
      </div>
    </div>
  `,
  styles: [`
    .settings-panel {
      background: white;
      border-radius: 1rem;
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
      border: 1px solid #e5e7eb;
      overflow: hidden;
    }

    .settings-header {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      padding: 2rem;
      text-align: center;
    }

    .settings-title {
      margin: 0 0 0.5rem 0;
      font-size: 1.5rem;
      font-weight: 600;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0.5rem;
    }

    .settings-subtitle {
      margin: 0;
      opacity: 0.9;
      font-size: 0.875rem;
    }

    .settings-content {
      display: flex;
      min-height: 500px;
    }

    .settings-categories {
      width: 250px;
      background: #f8fafc;
      border-right: 1px solid #e5e7eb;
      padding: 1rem 0;
    }

    .category-item {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      padding: 0.75rem 1rem;
      cursor: pointer;
      transition: all 0.2s ease;
      color: #6b7280;
    }

    .category-item:hover {
      background: #f1f5f9;
      color: #374151;
    }

    .category-item.active {
      background: #3b82f6;
      color: white;
    }

    .settings-form {
      flex: 1;
      padding: 2rem;
    }

    .category-section {
      display: none;
    }

    .category-section.active {
      display: block;
    }

    .category-title {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      margin: 0 0 2rem 0;
      font-size: 1.25rem;
      color: #1f2937;
    }

    .settings-list {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
    }

    .setting-item {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 2rem;
      padding: 1.5rem;
      background: #f9fafb;
      border-radius: 0.75rem;
      border: 1px solid #e5e7eb;
    }

    .setting-info {
      flex: 1;
    }

    .setting-description {
      margin: 0.5rem 0 0 0;
      color: #6b7280;
      font-size: 0.875rem;
      line-height: 1.4;
    }

    .setting-control {
      min-width: 200px;
      display: flex;
      justify-content: flex-end;
    }

    .setting-select {
      width: 100%;
      padding: 0.5rem;
      border: 1px solid #d1d5db;
      border-radius: 0.375rem;
      background: white;
      font-size: 0.875rem;
    }

    .radio-group,
    .checkbox-group {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }

    .radio-option,
    .checkbox-option {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      cursor: pointer;
      font-size: 0.875rem;
      color: #374151;
    }

    .radio-option input,
    .checkbox-option input {
      margin: 0;
    }

    .settings-actions {
      display: flex;
      justify-content: flex-end;
      gap: 1rem;
      padding: 1.5rem 2rem;
      background: #f9fafb;
      border-top: 1px solid #e5e7eb;
    }

    /* Responsive Design */
    @media (max-width: 768px) {
      .settings-content {
        flex-direction: column;
      }

      .settings-categories {
        width: 100%;
        border-right: none;
        border-bottom: 1px solid #e5e7eb;
      }

      .category-item {
        justify-content: center;
      }

      .setting-item {
        flex-direction: column;
        gap: 1rem;
      }

      .setting-control {
        min-width: auto;
        width: 100%;
        justify-content: flex-start;
      }

      .settings-actions {
        flex-direction: column;
      }
    }
  `]
})
export class SettingsPanelComponent {
  @Input() categories: SettingsCategory[] = [];
  @Input() activeCategory: string = '';

  @Output() settingChange = new EventEmitter<{ id: string; value: any }>();
  @Output() save = new EventEmitter<void>();
  @Output() reset = new EventEmitter<void>();

  ngOnInit(): void {
    if (this.categories.length > 0 && !this.activeCategory) {
      this.activeCategory = this.categories[0].name;
    }
  }

  setActiveCategory(categoryName: string): void {
    this.activeCategory = categoryName;
  }

  onSettingChange(id: string, value: any): void {
    this.settingChange.emit({ id, value });
  }

  onSelectChange(event: Event, id: string): void {
    const target = event.target as HTMLSelectElement;
    if (target) {
      this.onSettingChange(id, target.value);
    }
  }

  onCheckboxChange(id: string, value: any, checked: boolean): void {
    // Handle checkbox array values
    const setting = this.findSettingById(id);
    if (setting && Array.isArray(setting.value)) {
      if (checked) {
        setting.value.push(value);
      } else {
        setting.value = setting.value.filter((v: any) => v !== value);
      }
      this.settingChange.emit({ id, value: setting.value });
    }
  }

  onSave(): void {
    this.save.emit();
  }

  onReset(): void {
    this.reset.emit();
  }

  private findSettingById(id: string): SettingItem | undefined {
    for (const category of this.categories) {
      const setting = category.settings.find(s => s.id === id);
      if (setting) return setting;
    }
    return undefined;
  }

  trackByCategory(index: number, category: SettingsCategory): string {
    return category.name;
  }

  trackBySetting(index: number, setting: SettingItem): string {
    return setting.id;
  }
}
