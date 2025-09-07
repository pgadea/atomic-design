import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DebugElement } from '@angular/core';
import { By } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { TextareaComponent } from './textarea.component';

describe('TextareaComponent', () => {
  let component: TextareaComponent;
  let fixture: ComponentFixture<TextareaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TextareaComponent, FormsModule]
    }).compileComponents();

    fixture = TestBed.createComponent(TextareaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render textarea element', () => {
    const textareaElement = fixture.debugElement.query(By.css('textarea'));
    expect(textareaElement).toBeTruthy();
  });

  it('should have default values', () => {
    expect(component.label).toBe('');
    expect(component.placeholder).toBe('');
    expect(component.value).toBe('');
    expect(component.rows).toBe(4);
    expect(component.disabled).toBe(false);
    expect(component.required).toBe(false);
    expect(component.errorText).toBe('');
    expect(component.helperText).toBe('');
    expect(component.variant).toBe('default');
    expect(component.size).toBe('md');
  });

  it('should display custom label', () => {
    component.label = 'Test Label';
    fixture.detectChanges();
    
    const labelElement = fixture.debugElement.query(By.css('label'));
    expect(labelElement).toBeTruthy();
    expect(labelElement.nativeElement.textContent.trim()).toBe('Test Label');
  });

  it('should not display label when not provided', () => {
    component.label = '';
    fixture.detectChanges();
    
    const labelElement = fixture.debugElement.query(By.css('label'));
    expect(labelElement).toBeFalsy();
  });

  it('should display custom placeholder', () => {
    component.placeholder = 'Enter your text here';
    fixture.detectChanges();
    
    const textareaElement = fixture.debugElement.query(By.css('textarea'));
    expect(textareaElement.nativeElement.placeholder).toBe('Enter your text here');
  });

  it('should display custom value', () => {
    component.value = 'Test value';
    fixture.detectChanges();
    
    expect(component.value).toBe('Test value');
  });

  it('should display custom rows', () => {
    component.rows = 6;
    fixture.detectChanges();
    
    const textareaElement = fixture.debugElement.query(By.css('textarea'));
    expect(textareaElement.nativeElement.rows).toBe(6);
  });

  it('should be disabled when disabled is true', () => {
    component.disabled = true;
    fixture.detectChanges();
    
    const textareaElement = fixture.debugElement.query(By.css('textarea'));
    expect(textareaElement.nativeElement.disabled).toBe(true);
  });

  it('should not be disabled when disabled is false', () => {
    component.disabled = false;
    fixture.detectChanges();
    
    const textareaElement = fixture.debugElement.query(By.css('textarea'));
    expect(textareaElement.nativeElement.disabled).toBe(false);
  });

  it('should show required asterisk when required is true', () => {
    component.label = 'Test Label';
    component.required = true;
    fixture.detectChanges();
    
    const asteriskElement = fixture.debugElement.query(By.css('.text-red-500'));
    expect(asteriskElement).toBeTruthy();
    expect(asteriskElement.nativeElement.textContent.trim()).toBe('*');
  });

  it('should not show required asterisk when required is false', () => {
    component.label = 'Test Label';
    component.required = false;
    fixture.detectChanges();
    
    const asteriskElement = fixture.debugElement.query(By.css('.text-red-500'));
    expect(asteriskElement).toBeFalsy();
  });

  it('should display helper text when provided', () => {
    component.helperText = 'Helper text';
    fixture.detectChanges();
    
    const helperElement = fixture.debugElement.query(By.css('p.text-gray-500'));
    expect(helperElement).toBeTruthy();
    expect(helperElement.nativeElement.textContent.trim()).toBe('Helper text');
  });

  it('should display error text when provided', () => {
    component.errorText = 'Error text';
    fixture.detectChanges();
    
    const errorElement = fixture.debugElement.query(By.css('p.text-red-600'));
    expect(errorElement).toBeTruthy();
    expect(errorElement.nativeElement.textContent.trim()).toBe('Error text');
  });

  it('should display both helper text and error text when both are provided', () => {
    component.helperText = 'Helper text';
    component.errorText = 'Error text';
    fixture.detectChanges();
    
    const helperElement = fixture.debugElement.query(By.css('p.text-gray-500'));
    const errorElement = fixture.debugElement.query(By.css('p.text-red-600'));
    expect(helperElement).toBeTruthy();
    expect(errorElement).toBeTruthy();
  });

  it('should apply default variant classes', () => {
    component.variant = 'default';
    fixture.detectChanges();
    
    const textareaElement = fixture.debugElement.query(By.css('textarea'));
    expect(textareaElement.nativeElement.className).toContain('border-gray-300');
    expect(textareaElement.nativeElement.className).toContain('bg-white');
  });

  it('should apply outline variant classes', () => {
    component.variant = 'outline';
    fixture.detectChanges();
    
    const textareaElement = fixture.debugElement.query(By.css('textarea'));
    expect(textareaElement.nativeElement.className).toContain('border-gray-300');
    expect(textareaElement.nativeElement.className).toContain('bg-transparent');
  });

  it('should apply filled variant classes', () => {
    component.variant = 'filled';
    fixture.detectChanges();
    
    const textareaElement = fixture.debugElement.query(By.css('textarea'));
    expect(textareaElement.nativeElement.className).toContain('border-gray-300');
    expect(textareaElement.nativeElement.className).toContain('bg-gray-50');
  });

  it('should apply small size classes', () => {
    component.size = 'sm';
    fixture.detectChanges();
    
    const textareaElement = fixture.debugElement.query(By.css('textarea'));
    expect(textareaElement.nativeElement.className).toContain('px-2');
    expect(textareaElement.nativeElement.className).toContain('py-1');
    expect(textareaElement.nativeElement.className).toContain('text-sm');
  });

  it('should apply medium size classes', () => {
    component.size = 'md';
    fixture.detectChanges();
    
    const textareaElement = fixture.debugElement.query(By.css('textarea'));
    expect(textareaElement.nativeElement.className).toContain('px-3');
    expect(textareaElement.nativeElement.className).toContain('py-2');
    expect(textareaElement.nativeElement.className).toContain('text-base');
  });

  it('should apply large size classes', () => {
    component.size = 'lg';
    fixture.detectChanges();
    
    const textareaElement = fixture.debugElement.query(By.css('textarea'));
    expect(textareaElement.nativeElement.className).toContain('px-4');
    expect(textareaElement.nativeElement.className).toContain('py-3');
    expect(textareaElement.nativeElement.className).toContain('text-lg');
  });

  it('should apply error classes when error text is provided', () => {
    component.errorText = 'Error text';
    fixture.detectChanges();
    
    const textareaElement = fixture.debugElement.query(By.css('textarea'));
    expect(textareaElement.nativeElement.className).toContain('border-red-300');
    expect(textareaElement.nativeElement.className).toContain('focus:ring-red-500');
    expect(textareaElement.nativeElement.className).toContain('focus:border-red-500');
  });

  it('should emit valueChange event when value changes', () => {
    spyOn(component.valueChange, 'emit');
    component.onValueChange('New value');
    expect(component.valueChange.emit).toHaveBeenCalledWith('New value');
  });

  it('should emit blur event when blurred', () => {
    spyOn(component.blur, 'emit');
    component.onBlur();
    expect(component.blur.emit).toHaveBeenCalled();
  });

  it('should emit focus event when focused', () => {
    spyOn(component.focus, 'emit');
    component.onFocus();
    expect(component.focus.emit).toHaveBeenCalled();
  });

  it('should update value when onValueChange is called', () => {
    component.value = 'Old value';
    component.onValueChange('New value');
    expect(component.value).toBe('New value');
  });

  it('should have correct base classes', () => {
    const textareaElement = fixture.debugElement.query(By.css('textarea'));
    expect(textareaElement.nativeElement.className).toContain('w-full');
    expect(textareaElement.nativeElement.className).toContain('border');
    expect(textareaElement.nativeElement.className).toContain('rounded-md');
    expect(textareaElement.nativeElement.className).toContain('shadow-sm');
    expect(textareaElement.nativeElement.className).toContain('focus:outline-none');
    expect(textareaElement.nativeElement.className).toContain('focus:ring-2');
    expect(textareaElement.nativeElement.className).toContain('focus:ring-blue-500');
    expect(textareaElement.nativeElement.className).toContain('focus:border-blue-500');
    expect(textareaElement.nativeElement.className).toContain('disabled:bg-gray-50');
    expect(textareaElement.nativeElement.className).toContain('disabled:text-gray-500');
    expect(textareaElement.nativeElement.className).toContain('disabled:cursor-not-allowed');
  });

  it('should have correct label classes', () => {
    component.label = 'Test Label';
    fixture.detectChanges();
    
    const labelElement = fixture.debugElement.query(By.css('label'));
    expect(labelElement.nativeElement.className).toContain('block');
    expect(labelElement.nativeElement.className).toContain('text-sm');
    expect(labelElement.nativeElement.className).toContain('font-medium');
    expect(labelElement.nativeElement.className).toContain('text-gray-700');
    expect(labelElement.nativeElement.className).toContain('mb-2');
  });

  it('should have correct helper text classes', () => {
    component.helperText = 'Helper text';
    fixture.detectChanges();
    
    const helperElement = fixture.debugElement.query(By.css('p.text-gray-500'));
    expect(helperElement.nativeElement.className).toContain('mt-1');
    expect(helperElement.nativeElement.className).toContain('text-sm');
    expect(helperElement.nativeElement.className).toContain('text-gray-500');
  });

  it('should have correct error text classes', () => {
    component.errorText = 'Error text';
    fixture.detectChanges();
    
    const errorElement = fixture.debugElement.query(By.css('p.text-red-600'));
    expect(errorElement.nativeElement.className).toContain('mt-1');
    expect(errorElement.nativeElement.className).toContain('text-sm');
    expect(errorElement.nativeElement.className).toContain('text-red-600');
  });

  it('should handle empty value', () => {
    component.value = '';
    fixture.detectChanges();
    
    const textareaElement = fixture.debugElement.query(By.css('textarea'));
    expect(textareaElement.nativeElement.value).toBe('');
  });

  it('should handle long value', () => {
    const longValue = 'This is a very long text value for testing purposes. '.repeat(10);
    component.value = longValue;
    fixture.detectChanges();
    
    expect(component.value).toBe(longValue);
  });

  it('should handle special characters in value', () => {
    const specialValue = 'Value with @#$%^&*() characters and \n newlines';
    component.value = specialValue;
    fixture.detectChanges();
    
    expect(component.value).toBe(specialValue);
  });

  it('should handle different row values', () => {
    const rowValues = [1, 2, 3, 4, 5, 10, 20];
    
    rowValues.forEach(rows => {
      component.rows = rows;
      fixture.detectChanges();
      
      const textareaElement = fixture.debugElement.query(By.css('textarea'));
      expect(textareaElement.nativeElement.rows).toBe(rows);
    });
  });

  it('should handle all variants correctly', () => {
    const variants = ['default', 'outline', 'filled'] as const;
    
    variants.forEach(variant => {
      component.variant = variant;
      fixture.detectChanges();
      
      const textareaElement = fixture.debugElement.query(By.css('textarea'));
      expect(textareaElement.nativeElement.className).toContain('border-gray-300');
      
      if (variant === 'outline') {
        expect(textareaElement.nativeElement.className).toContain('bg-transparent');
      } else if (variant === 'filled') {
        expect(textareaElement.nativeElement.className).toContain('bg-gray-50');
      } else {
        expect(textareaElement.nativeElement.className).toContain('bg-white');
      }
    });
  });

  it('should handle all sizes correctly', () => {
    const sizes = ['sm', 'md', 'lg'] as const;
    
    sizes.forEach(size => {
      component.size = size;
      fixture.detectChanges();
      
      const textareaElement = fixture.debugElement.query(By.css('textarea'));
      
      if (size === 'sm') {
        expect(textareaElement.nativeElement.className).toContain('px-2');
        expect(textareaElement.nativeElement.className).toContain('py-1');
        expect(textareaElement.nativeElement.className).toContain('text-sm');
      } else if (size === 'lg') {
        expect(textareaElement.nativeElement.className).toContain('px-4');
        expect(textareaElement.nativeElement.className).toContain('py-3');
        expect(textareaElement.nativeElement.className).toContain('text-lg');
      } else {
        expect(textareaElement.nativeElement.className).toContain('px-3');
        expect(textareaElement.nativeElement.className).toContain('py-2');
        expect(textareaElement.nativeElement.className).toContain('text-base');
      }
    });
  });

  it('should handle multiple value changes', () => {
    spyOn(component.valueChange, 'emit');
    
    component.onValueChange('Value 1');
    component.onValueChange('Value 2');
    component.onValueChange('Value 3');
    
    expect(component.valueChange.emit).toHaveBeenCalledTimes(3);
    expect(component.valueChange.emit).toHaveBeenCalledWith('Value 1');
    expect(component.valueChange.emit).toHaveBeenCalledWith('Value 2');
    expect(component.valueChange.emit).toHaveBeenCalledWith('Value 3');
  });

  it('should handle multiple focus and blur events', () => {
    spyOn(component.focus, 'emit');
    spyOn(component.blur, 'emit');
    
    component.onFocus();
    component.onBlur();
    component.onFocus();
    component.onBlur();
    
    expect(component.focus.emit).toHaveBeenCalledTimes(2);
    expect(component.blur.emit).toHaveBeenCalledTimes(2);
  });
});
