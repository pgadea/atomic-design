import { Component, signal } from '@angular/core';
import { ButtonComponent } from './atoms/button/button.component';
import { LabelComponent } from './atoms/label/label.component';
import { InputComponent } from './atoms/input/input.component';
import { IconComponent } from './atoms/icon/icon.component';
import { JsonPipe } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [ButtonComponent, LabelComponent, InputComponent, IconComponent, JsonPipe],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  // Loading states
  isLoading = false;
  isSaving = false;
  isDeleting = false;
  isProcessing = false;
  demoLoading = false;

  // Demo tracking
  clickCount = 0;
  lastClicked = 'None';

  // Form data
  formData = {
    name: '',
    email: '',
    phone: '',
    password: '',
    search: ''
  };

  onButtonClick(variant: string) {
    this.clickCount++;
    this.lastClicked = variant;
    console.log(`${variant} button clicked`);
  }

  onLoadingClick() {
    if (this.isLoading) return;
    this.isLoading = true;
    setTimeout(() => {
      this.isLoading = false;
      console.log('Loading completed');
    }, 2000);
  }

  onSavingClick() {
    if (this.isSaving) return;
    this.isSaving = true;
    setTimeout(() => {
      this.isSaving = false;
      console.log('Saving completed');
    }, 1500);
  }

  onDeleteClick() {
    if (this.isDeleting) return;
    this.isDeleting = true;
    setTimeout(() => {
      this.isDeleting = false;
      console.log('Deletion completed');
    }, 2500);
  }

  onProcessingClick() {
    if (this.isProcessing) return;
    this.isProcessing = true;
    setTimeout(() => {
      this.isProcessing = false;
      console.log('Processing completed');
    }, 3000);
  }

  toggleDemoLoading() {
    this.demoLoading = !this.demoLoading;
    if (this.demoLoading) {
      setTimeout(() => {
        this.demoLoading = false;
      }, 2000);
    }
  }

  resetDemo() {
    this.clickCount = 0;
    this.lastClicked = 'None';
    this.isLoading = false;
    this.isSaving = false;
    this.isDeleting = false;
    this.isProcessing = false;
    this.demoLoading = false;
    console.log('Demo reset');
  }

  onInputChange(field: string, value: string) {
    this.formData[field as keyof typeof this.formData] = value;
    console.log(`${field} changed to:`, value);
  }

}
