import { Component } from '@angular/core';
import { CommonModule, JsonPipe } from '@angular/common';
import { ButtonComponent, ButtonVariant, ButtonSize } from './atoms/button/button.component';
import { LabelComponent, LabelVariant, LabelSize, LabelWeight } from './atoms/label/label.component';
import { InputComponent, InputVariant, InputSize, InputState } from './atoms/input/input.component';
import { IconComponent, IconVariant, IconSize, IconStyle } from './atoms/icon/icon.component';

import { SearchBoxComponent, SearchBoxVariant, SearchBoxSize } from './molecules/search-box/search-box';
import { CardTitleComponent, CardTitleVariant, CardTitleSize } from './molecules/card-title/card-title';
import { FormFieldComponent, FormFieldVariant, FormFieldSize } from './molecules/form-field/form-field';
import { ModalComponent, ModalSize, ModalVariant } from './molecules/modal/modal';
import { ToastComponent, ToastVariant, ToastPosition } from './molecules/toast/toast';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    JsonPipe,
    ButtonComponent,
    LabelComponent,
    InputComponent,
    IconComponent,
    SearchBoxComponent,
    CardTitleComponent,
    FormFieldComponent,
    ModalComponent,
    ToastComponent
  ],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  // Button demo data
  isLoading = false;
  isSaving = false;
  isDeleting = false;
  isProcessing = false;
  demoLoading = false;
  clickCount = 0;
  lastClicked = '';

  // Input demo data
  formData = {
    name: '',
    email: '',
    password: '',
    message: '',
    search: ''
  };

  // Search demo data
  searchResults: string[] = [];
  searchQuery = '';
  isSearching = false;

  // Tab state
  activeTab = 'molecules';

  // Card Title demo data
  cardTitleActions = [
    { label: 'Edit', icon: 'edit', variant: 'ghost' as const, size: 'sm' as const },
    { label: 'Delete', icon: 'trash', variant: 'danger' as const, size: 'sm' as const }
  ];

  cardTitleActions2 = [
    { label: 'View', icon: 'eye', variant: 'primary' as const, size: 'sm' as const },
    { label: 'Share', icon: 'share', variant: 'secondary' as const, size: 'sm' as const }
  ];

  // Modal demo data
  isModalOpen = false;
  modalActions = [
    { label: 'Cancel', variant: 'outline' as const, size: 'md' as const },
    { label: 'Confirm', variant: 'primary' as const, size: 'md' as const }
  ];

  // Toast demo data
  isToastVisible = false;
  toastData = {
    title: 'Success!',
    message: 'Your action was completed successfully.',
    variant: 'success' as ToastVariant
  };



  // Button click handlers
  onButtonClick(type: string) {
    this.clickCount++;
    this.lastClicked = type;
    console.log(`${type} button clicked! Count: ${this.clickCount}`);
  }

  onLoadingClick(type: string) {
    const propertyName = `is${type.charAt(0).toUpperCase() + type.slice(1)}` as keyof this;
    (this as any)[propertyName] = true;
    setTimeout(() => {
      (this as any)[propertyName] = false;
    }, 2000);
  }

  onSavingClick() {
    this.isSaving = true;
    setTimeout(() => {
      this.isSaving = false;
    }, 2000);
  }

  onDeleteClick() {
    this.isDeleting = true;
    setTimeout(() => {
      this.isDeleting = false;
    }, 2000);
  }

  onProcessingClick() {
    this.isProcessing = true;
    setTimeout(() => {
      this.isProcessing = false;
    }, 3000);
  }

  toggleDemoLoading() {
    this.demoLoading = !this.demoLoading;
  }

  resetDemo() {
    this.clickCount = 0;
    this.lastClicked = '';
    this.demoLoading = false;
  }

  // Input change handler
  onInputChange(field: string, value: string) {
    this.formData[field as keyof typeof this.formData] = value;
  }

  // Search handlers
  onSearch(query: string) {
    console.log('Search query:', query);
    this.searchQuery = query;
    this.isSearching = true;
    
    // Simulate search
    setTimeout(() => {
      this.searchResults = query ? [`Result 1 for "${query}"`, `Result 2 for "${query}"`, `Result 3 for "${query}"`] : [];
      this.isSearching = false;
    }, 1000);
  }

  onSearchClear() {
    this.searchQuery = '';
    this.searchResults = [];
  }

  onSearchInputChange(value: string) {
    this.searchQuery = value;
  }

  // Tab handler
  setActiveTab(tab: string) {
    this.activeTab = tab;
  }

  // Card Title handlers
  onCardTitleClick() {
    console.log('Card title clicked!');
  }

  onCardTitleActionClick(event: {action: any, index: number}) {
    console.log('Card title action clicked:', event.action.label, 'at index:', event.index);
  }

  // Modal handlers
  openModal() {
    this.isModalOpen = true;
  }

  closeModal() {
    this.isModalOpen = false;
  }

  onModalActionClick(event: {action: any, index: number}) {
    console.log('Modal action clicked:', event.action.label, 'at index:', event.index);
    if (event.action.label === 'Confirm') {
      this.closeModal();
      this.showToast();
    } else if (event.action.label === 'Cancel') {
      this.closeModal();
    }
  }

  // Toast handlers
  showToast() {
    this.isToastVisible = true;
    setTimeout(() => {
      this.isToastVisible = false;
    }, 5000);
  }

  onToastClose() {
    this.isToastVisible = false;
  }

  showErrorToast() {
    this.toastData = {
      title: 'Error!',
      message: 'Something went wrong. Please try again.',
      variant: 'error'
    };
    this.showToast();
  }

  showWarningToast() {
    this.toastData = {
      title: 'Warning!',
      message: 'Please review your input before proceeding.',
      variant: 'warning'
    };
    this.showToast();
  }


}
