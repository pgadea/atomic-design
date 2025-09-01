import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonComponent } from '../../atoms/button/button.component';
import { LabelComponent } from '../../atoms/label/label.component';
import { InputComponent } from '../../atoms/input/input.component';
import { IconComponent } from '../../atoms/icon/icon.component';
import { CardTitleComponent } from '../../molecules/card-title/card-title';
import { FormFieldComponent } from '../../molecules/form-field/form-field';

export interface UserProfileData {
  name: string;
  email: string;
  avatar?: string;
  role: string;
  department: string;
  bio?: string;
}

@Component({
  selector: 'app-user-profile',
  standalone: true,
  imports: [
    CommonModule,
    ButtonComponent,
    LabelComponent,
    InputComponent,
    IconComponent,
    CardTitleComponent,
    FormFieldComponent
  ],
  templateUrl: './user-profile.component.html',
  styleUrls: ['./user-profile.component.scss']
})
export class UserProfileComponent {
  @Input() userData: UserProfileData = {
    name: '',
    email: '',
    role: '',
    department: ''
  };
  
  @Input() editable = false;
  @Input() loading = false;
  
  @Output() save = new EventEmitter<UserProfileData>();
  @Output() edit = new EventEmitter<void>();
  @Output() cancel = new EventEmitter<void>();

  isEditing = false;
  editedData: UserProfileData;

  constructor() {
    this.editedData = { ...this.userData };
  }

  ngOnChanges() {
    this.editedData = { ...this.userData };
  }

  onEdit() {
    this.isEditing = true;
    this.edit.emit();
  }

  onSave() {
    this.isEditing = false;
    this.save.emit(this.editedData);
  }

  onCancel() {
    this.isEditing = false;
    this.editedData = { ...this.userData };
    this.cancel.emit();
  }

  onInputChange(field: keyof UserProfileData, value: string) {
    this.editedData[field] = value;
  }
}
