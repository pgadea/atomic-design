import { Component, signal } from '@angular/core';
import { ButtonComponent } from './atoms/button/button.component';
import { LabelComponent } from './atoms/label/label.component';
import { InputComponent } from './atoms/input/input.component';
import { IconComponent } from './atoms/icon/icon.component';
import { JsonPipe, CommonModule } from '@angular/common';
import { SearchBoxComponent } from './molecules/search-box/search-box';

@Component({
  selector: 'app-root',
  imports: [ButtonComponent, LabelComponent, InputComponent, IconComponent, JsonPipe, CommonModule, SearchBoxComponent],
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

  // Search demo data
  searchResults: string[] = [];
  searchQuery = '';
  isSearching = false;

  // Tab state
  activeTab = 'molecules';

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

  onSearch(query: string) {
    this.searchQuery = query;
    this.isSearching = true;
    console.log('Searching for:', query);
    
    // Simulate search results
    setTimeout(() => {
      this.searchResults = [
        `Result 1 for "${query}"`,
        `Result 2 for "${query}"`,
        `Result 3 for "${query}"`,
        `Result 4 for "${query}"`,
        `Result 5 for "${query}"`
      ];
      this.isSearching = false;
    }, 1000);
  }

  onSearchClear() {
    this.searchQuery = '';
    this.searchResults = [];
    console.log('Search cleared');
  }

  onSearchInputChange(value: string) {
    console.log('Search input changed:', value);
  }

  setActiveTab(tab: string) {
    this.activeTab = tab;
  }

}
