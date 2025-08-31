import { Component, EventEmitter, Input, Output } from '@angular/core';
import { InputComponent, InputVariant } from '../../atoms/input/input.component';
import { ButtonComponent, ButtonSize } from '../../atoms/button/button.component';
import { CommonModule } from '@angular/common';

export type SearchBoxVariant = 'default' | 'outline' | 'filled' | 'minimal';
export type SearchBoxSize = 'sm' | 'md' | 'lg' | 'xl';

@Component({
  selector: 'app-search-box',
  standalone: true,
  imports: [InputComponent, ButtonComponent, CommonModule],
  templateUrl: './search-box.component.html',
  styleUrls: ['./search-box.component.scss']
})
export class SearchBoxComponent {
  @Input() placeholder = 'Search...';
  @Input() variant: SearchBoxVariant = 'default';
  @Input() size: SearchBoxSize = 'md';
  @Input() showButton = true;
  @Input() showIcon = true;
  @Input() clearable = true;
  @Input() disabled = false;
  @Input() loading = false;
  @Input() debounceTime = 300;

  @Output() search = new EventEmitter<string>();
  @Output() clear = new EventEmitter<void>();
  @Output() inputChange = new EventEmitter<string>();

  query = '';
  private debounceTimer: any;

  onInputChange(value: string) {
    this.query = value;
    this.inputChange.emit(value);
    
    // Clear previous timer
    if (this.debounceTimer) {
      clearTimeout(this.debounceTimer);
    }
    
    // Set new timer for debounced search
    this.debounceTimer = setTimeout(() => {
      if (value.trim()) {
        this.search.emit(value.trim());
      }
    }, this.debounceTime);
  }

  onSearch() {
    console.log('Search button clicked!', { query: this.query, disabled: this.disabled });
    if (this.query.trim()) {
      this.search.emit(this.query.trim());
    } else {
      // Even if query is empty, emit the search event
      this.search.emit('');
    }
  }

  onClear() {
    this.query = '';
    this.clear.emit();
    this.inputChange.emit('');
  }

  onKeyPress(event: KeyboardEvent) {
    if (event.key === 'Enter') {
      this.onSearch();
    }
  }

  onIconClick() {
    // Trigger search when icon is clicked
    this.onSearch();
  }

  get inputVariant(): InputVariant {
    const variantMap: Record<SearchBoxVariant, InputVariant> = {
      default: 'default',
      outline: 'outline',
      filled: 'filled',
      minimal: 'underline'
    };
    return variantMap[this.variant];
  }

  get buttonSize(): ButtonSize {
    const sizeMap: Record<SearchBoxSize, ButtonSize> = {
      sm: 'sm',
      md: 'md',
      lg: 'lg',
      xl: 'xl'
    };
    return sizeMap[this.size];
  }

  get shouldShowLeftIcon(): boolean {
    return this.showIcon;
  }

  get shouldShowRightIcon(): boolean {
    return false; // No longer needed since icon is always on the left
  }
}
