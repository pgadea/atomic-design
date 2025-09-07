import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { By } from '@angular/platform-browser';

import { SearchBoxComponent, SearchBoxVariant, SearchBoxSize } from './search-box';

describe('SearchBoxComponent', () => {
  let component: SearchBoxComponent;
  let fixture: ComponentFixture<SearchBoxComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SearchBoxComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SearchBoxComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  // Basic rendering tests
  describe('Rendering', () => {
    it('should render the search box container', () => {
      const container = fixture.debugElement.query(By.css('.search-box-container'));
      expect(container).toBeTruthy();
    });

    it('should render the search input wrapper', () => {
      const inputWrapper = fixture.debugElement.query(By.css('.search-input-wrapper'));
      expect(inputWrapper).toBeTruthy();
    });

    it('should render the app-input component', () => {
      const inputComponent = fixture.debugElement.query(By.css('app-input'));
      expect(inputComponent).toBeTruthy();
    });

    it('should render the search button by default', () => {
      const buttonComponent = fixture.debugElement.query(By.css('app-button'));
      expect(buttonComponent).toBeTruthy();
    });

    it('should not render the search button when showButton is false', () => {
      component.showButton = false;
      fixture.detectChanges();
      
      const buttonComponent = fixture.debugElement.query(By.css('app-button'));
      expect(buttonComponent).toBeFalsy();
    });

    it('should not render the search actions when showButton is false', () => {
      component.showButton = false;
      fixture.detectChanges();
      
      const searchActions = fixture.debugElement.query(By.css('.search-actions'));
      expect(searchActions).toBeFalsy();
    });
  });

  // Input properties tests
  describe('Input Properties', () => {
    it('should have default placeholder', () => {
      expect(component.placeholder).toBe('Search...');
    });

    it('should accept custom placeholder', () => {
      component.placeholder = 'Enter search term...';
      fixture.detectChanges();
      
      const inputComponent = fixture.debugElement.query(By.css('app-input'));
      expect(inputComponent.componentInstance.placeholder).toBe('Enter search term...');
    });

    it('should have default variant', () => {
      expect(component.variant).toBe('default');
    });

    it('should accept different variants', () => {
      const variants: SearchBoxVariant[] = ['default', 'outline', 'filled', 'minimal'];
      
      variants.forEach(variant => {
        component.variant = variant;
        fixture.detectChanges();
        
        const container = fixture.debugElement.query(By.css('.search-box-container'));
        expect(container.nativeElement.classList.contains(`search-box-${variant}`)).toBeTruthy();
      });
    });

    it('should have default size', () => {
      expect(component.size).toBe('md');
    });

    it('should accept different sizes', () => {
      const sizes: SearchBoxSize[] = ['sm', 'md', 'lg', 'xl'];
      
      sizes.forEach(size => {
        component.size = size;
        fixture.detectChanges();
        
        const container = fixture.debugElement.query(By.css('.search-box-container'));
        expect(container.nativeElement.classList.contains(`search-box-${size}`)).toBeTruthy();
      });
    });

    it('should have showButton true by default', () => {
      expect(component.showButton).toBe(true);
    });

    it('should have showIcon true by default', () => {
      expect(component.showIcon).toBe(true);
    });

    it('should have clearable true by default', () => {
      expect(component.clearable).toBe(true);
    });

    it('should have disabled false by default', () => {
      expect(component.disabled).toBe(false);
    });

    it('should have loading false by default', () => {
      expect(component.loading).toBe(false);
    });

    it('should have default debounceTime', () => {
      expect(component.debounceTime).toBe(300);
    });
  });

  // Input component integration tests
  describe('Input Component Integration', () => {
    it('should pass correct input variant to app-input', () => {
      component.variant = 'outline';
      fixture.detectChanges();
      
      const inputComponent = fixture.debugElement.query(By.css('app-input'));
      expect(inputComponent.componentInstance.variant).toBe('outline');
    });

    it('should pass correct input size to app-input', () => {
      component.size = 'lg';
      fixture.detectChanges();
      
      const inputComponent = fixture.debugElement.query(By.css('app-input'));
      expect(inputComponent.componentInstance.size).toBe('lg');
    });

    it('should pass disabled state to app-input', () => {
      component.disabled = true;
      fixture.detectChanges();
      
      const inputComponent = fixture.debugElement.query(By.css('app-input'));
      expect(inputComponent.componentInstance.disabled).toBe(true);
    });

    it('should pass clearable state to app-input when query has content', () => {
      component.query = 'test query';
      fixture.detectChanges();
      
      const inputComponent = fixture.debugElement.query(By.css('app-input'));
      expect(inputComponent.componentInstance.clearable).toBe(true);
    });

    it('should not pass clearable state to app-input when query is empty', () => {
      component.query = '';
      fixture.detectChanges();
      
      const inputComponent = fixture.debugElement.query(By.css('app-input'));
      expect(inputComponent.componentInstance.clearable).toBe(false);
    });

    it('should pass leftIcon to app-input when showIcon is true', () => {
      component.showIcon = true;
      fixture.detectChanges();
      
      const inputComponent = fixture.debugElement.query(By.css('app-input'));
      expect(inputComponent.componentInstance.leftIcon).toBe('search');
    });

    it('should not pass leftIcon to app-input when showIcon is false', () => {
      component.showIcon = false;
      fixture.detectChanges();
      
      const inputComponent = fixture.debugElement.query(By.css('app-input'));
      expect(inputComponent.componentInstance.leftIcon).toBeUndefined();
    });
  });

  // Button component integration tests
  describe('Button Component Integration', () => {
    it('should pass correct button variant for minimal search box', () => {
      component.variant = 'minimal';
      fixture.detectChanges();
      
      const buttonComponent = fixture.debugElement.query(By.css('app-button'));
      expect(buttonComponent.componentInstance.variant).toBe('ghost');
    });

    it('should pass primary button variant for non-minimal search box', () => {
      component.variant = 'default';
      fixture.detectChanges();
      
      const buttonComponent = fixture.debugElement.query(By.css('app-button'));
      expect(buttonComponent.componentInstance.variant).toBe('primary');
    });

    it('should pass correct button size', () => {
      component.size = 'lg';
      fixture.detectChanges();
      
      const buttonComponent = fixture.debugElement.query(By.css('app-button'));
      expect(buttonComponent.componentInstance.size).toBe('lg');
    });

    it('should pass disabled state to button', () => {
      component.disabled = true;
      fixture.detectChanges();
      
      const buttonComponent = fixture.debugElement.query(By.css('app-button'));
      expect(buttonComponent.componentInstance.disabled).toBe(true);
    });

    it('should pass loading state to button', () => {
      component.loading = true;
      fixture.detectChanges();
      
      const buttonComponent = fixture.debugElement.query(By.css('app-button'));
      expect(buttonComponent.componentInstance.loading).toBe(true);
    });

    it('should have correct button label', () => {
      const buttonComponent = fixture.debugElement.query(By.css('app-button'));
      expect(buttonComponent.componentInstance.label).toBe('Search');
    });
  });

  // Event handling tests
  describe('Event Handling', () => {
    it('should emit search event when search button is clicked', () => {
      spyOn(component.search, 'emit');
      component.query = 'test query';
      
      const buttonComponent = fixture.debugElement.query(By.css('app-button'));
      buttonComponent.triggerEventHandler('pressed', null);
      
      expect(component.search.emit).toHaveBeenCalledWith('test query');
    });

    it('should emit empty string when search button is clicked with empty query', () => {
      spyOn(component.search, 'emit');
      component.query = '';
      
      const buttonComponent = fixture.debugElement.query(By.css('app-button'));
      buttonComponent.triggerEventHandler('pressed', null);
      
      expect(component.search.emit).toHaveBeenCalledWith('');
    });

    it('should emit inputChange event when input value changes', () => {
      spyOn(component.inputChange, 'emit');
      
      const inputComponent = fixture.debugElement.query(By.css('app-input'));
      inputComponent.triggerEventHandler('valueChange', 'new value');
      
      expect(component.inputChange.emit).toHaveBeenCalledWith('new value');
      expect(component.query).toBe('new value');
    });

    it('should emit search event on Enter key press', () => {
      spyOn(component.search, 'emit');
      component.query = 'test query';
      
      const inputComponent = fixture.debugElement.query(By.css('app-input'));
      const enterEvent = new KeyboardEvent('keydown', { key: 'Enter' });
      inputComponent.triggerEventHandler('keydown', enterEvent);
      
      expect(component.search.emit).toHaveBeenCalledWith('test query');
    });

    it('should not emit search event on other key press', () => {
      spyOn(component.search, 'emit');
      component.query = 'test query';
      
      const inputComponent = fixture.debugElement.query(By.css('app-input'));
      const spaceEvent = new KeyboardEvent('keydown', { key: ' ' });
      inputComponent.triggerEventHandler('keydown', spaceEvent);
      
      expect(component.search.emit).not.toHaveBeenCalled();
    });
  });

  // Debounced search tests
  describe('Debounced Search', () => {
    beforeEach(() => {
      jasmine.clock().install();
    });

    afterEach(() => {
      jasmine.clock().uninstall();
    });

    it('should emit search event after debounce time', fakeAsync(() => {
      spyOn(component.search, 'emit');
      
      const inputComponent = fixture.debugElement.query(By.css('app-input'));
      inputComponent.triggerEventHandler('valueChange', 'test query');
      
      tick(component.debounceTime);
      
      expect(component.search.emit).toHaveBeenCalledWith('test query');
    }));

    it('should not emit search event before debounce time', fakeAsync(() => {
      spyOn(component.search, 'emit');
      
      const inputComponent = fixture.debugElement.query(By.css('app-input'));
      inputComponent.triggerEventHandler('valueChange', 'test query');
      
      tick(component.debounceTime - 1);
      
      expect(component.search.emit).not.toHaveBeenCalled();
    }));

    it('should clear previous timer when new input is received', fakeAsync(() => {
      spyOn(component.search, 'emit');
      
      const inputComponent = fixture.debugElement.query(By.css('app-input'));
      
      // First input
      inputComponent.triggerEventHandler('valueChange', 'first query');
      tick(100);
      
      // Second input before first debounce completes
      inputComponent.triggerEventHandler('valueChange', 'second query');
      tick(component.debounceTime);
      
      expect(component.search.emit).toHaveBeenCalledTimes(1);
      expect(component.search.emit).toHaveBeenCalledWith('second query');
    }));

    it('should not emit search event for empty trimmed query', fakeAsync(() => {
      spyOn(component.search, 'emit');
      
      const inputComponent = fixture.debugElement.query(By.css('app-input'));
      inputComponent.triggerEventHandler('valueChange', '   ');
      
      tick(component.debounceTime);
      
      expect(component.search.emit).not.toHaveBeenCalled();
    }));

    it('should trim query before emitting search event', fakeAsync(() => {
      spyOn(component.search, 'emit');
      
      const inputComponent = fixture.debugElement.query(By.css('app-input'));
      inputComponent.triggerEventHandler('valueChange', '  test query  ');
      
      tick(component.debounceTime);
      
      expect(component.search.emit).toHaveBeenCalledWith('test query');
    }));
  });

  // Clear functionality tests
  describe('Clear Functionality', () => {
    it('should clear query and emit clear event', () => {
      spyOn(component.clear, 'emit');
      spyOn(component.inputChange, 'emit');
      component.query = 'test query';
      
      component.onClear();
      
      expect(component.query).toBe('');
      expect(component.clear.emit).toHaveBeenCalled();
      expect(component.inputChange.emit).toHaveBeenCalledWith('');
    });
  });

  // Computed properties tests
  describe('Computed Properties', () => {
    it('should return correct input variant mapping', () => {
      const variantMappings = [
        { searchBox: 'default' as SearchBoxVariant, input: 'default' },
        { searchBox: 'outline' as SearchBoxVariant, input: 'outline' },
        { searchBox: 'filled' as SearchBoxVariant, input: 'filled' },
        { searchBox: 'minimal' as SearchBoxVariant, input: 'underline' }
      ];

      variantMappings.forEach(({ searchBox, input }) => {
        component.variant = searchBox;
        expect(component.inputVariant).toBe(input);
      });
    });

    it('should return correct button size mapping', () => {
      const sizeMappings = [
        { searchBox: 'sm' as SearchBoxSize, button: 'sm' },
        { searchBox: 'md' as SearchBoxSize, button: 'md' },
        { searchBox: 'lg' as SearchBoxSize, button: 'lg' },
        { searchBox: 'xl' as SearchBoxSize, button: 'xl' }
      ];

      sizeMappings.forEach(({ searchBox, button }) => {
        component.size = searchBox;
        expect(component.buttonSize).toBe(button);
      });
    });

    it('should return showIcon for shouldShowLeftIcon', () => {
      component.showIcon = true;
      expect(component.shouldShowLeftIcon).toBe(true);

      component.showIcon = false;
      expect(component.shouldShowLeftIcon).toBe(false);
    });

    it('should always return false for shouldShowRightIcon', () => {
      expect(component.shouldShowRightIcon).toBe(false);
    });
  });

  // Icon click tests
  describe('Icon Click', () => {
    it('should trigger search when icon is clicked', () => {
      spyOn(component, 'onSearch');
      component.query = 'test query';
      
      component.onIconClick();
      
      expect(component.onSearch).toHaveBeenCalled();
    });
  });

  // Console logging tests
  describe('Console Logging', () => {
    it('should log search button click with query and disabled state', () => {
      spyOn(console, 'log');
      component.query = 'test query';
      component.disabled = true;
      
      component.onSearch();
      
      expect(console.log).toHaveBeenCalledWith('Search button clicked!', { 
        query: 'test query', 
        disabled: true 
      });
    });
  });

  // Accessibility tests
  describe('Accessibility', () => {
    it('should have proper container structure', () => {
      const container = fixture.debugElement.query(By.css('.search-box-container'));
      expect(container).toBeTruthy();
    });

    it('should have search input wrapper', () => {
      const inputWrapper = fixture.debugElement.query(By.css('.search-input-wrapper'));
      expect(inputWrapper).toBeTruthy();
    });

    it('should have search actions when button is shown', () => {
      const searchActions = fixture.debugElement.query(By.css('.search-actions'));
      expect(searchActions).toBeTruthy();
    });
  });

  // State management tests
  describe('State Management', () => {
    it('should initialize with empty query', () => {
      expect(component.query).toBe('');
    });

    it('should update query when input changes', () => {
      const inputComponent = fixture.debugElement.query(By.css('app-input'));
      inputComponent.triggerEventHandler('valueChange', 'new query');
      
      expect(component.query).toBe('new query');
    });

    it('should maintain query state across component updates', () => {
      component.query = 'persistent query';
      fixture.detectChanges();
      
      expect(component.query).toBe('persistent query');
    });
  });
});
