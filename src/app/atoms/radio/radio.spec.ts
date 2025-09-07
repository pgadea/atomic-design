import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DebugElement } from '@angular/core';
import { By } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { RadioComponent } from './radio.component';

describe('RadioComponent', () => {
  let component: RadioComponent;
  let fixture: ComponentFixture<RadioComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RadioComponent, FormsModule]
    }).compileComponents();

    fixture = TestBed.createComponent(RadioComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render radio element', () => {
    const radioElement = fixture.debugElement.query(By.css('[role="radio"]'));
    expect(radioElement).toBeTruthy();
  });

  it('should have default values', () => {
    expect(component.label).toBe('');
    expect(component.value).toBe('');
    expect(component.name).toBe('');
    expect(component.variant).toBe('default');
    expect(component.size).toBe('md');
    expect(component.disabled).toBe(false);
    expect(component.required).toBe(false);
    expect(component.id).toBe('');
    expect(component.helperText).toBe('');
    expect(component.errorText).toBe('');
    expect(component.checked).toBe(false);
    expect(component.isFocused).toBe(false);
  });

  it('should display custom label', () => {
    component.label = 'Test Radio';
    fixture.detectChanges();
    
    const labelElement = fixture.debugElement.query(By.css('span'));
    expect(labelElement.nativeElement.textContent.trim()).toBe('Test Radio');
  });

  it('should display custom value', () => {
    component.value = 'test-value';
    expect(component.value).toBe('test-value');
  });

  it('should display custom name', () => {
    component.name = 'test-name';
    expect(component.name).toBe('test-name');
  });

  it('should apply default variant classes', () => {
    component.variant = 'default';
    fixture.detectChanges();
    
    const radioElement = fixture.debugElement.query(By.css('[role="radio"]'));
    expect(radioElement.nativeElement.className).toContain('border-gray-300');
    expect(radioElement.nativeElement.className).toContain('bg-white');
  });

  it('should apply primary variant classes', () => {
    component.variant = 'primary';
    fixture.detectChanges();
    
    const radioElement = fixture.debugElement.query(By.css('[role="radio"]'));
    expect(radioElement.nativeElement.className).toContain('border-blue-300');
    expect(radioElement.nativeElement.className).toContain('bg-white');
  });

  it('should apply success variant classes', () => {
    component.variant = 'success';
    fixture.detectChanges();
    
    const radioElement = fixture.debugElement.query(By.css('[role="radio"]'));
    expect(radioElement.nativeElement.className).toContain('border-green-300');
    expect(radioElement.nativeElement.className).toContain('bg-white');
  });

  it('should apply warning variant classes', () => {
    component.variant = 'warning';
    fixture.detectChanges();
    
    const radioElement = fixture.debugElement.query(By.css('[role="radio"]'));
    expect(radioElement.nativeElement.className).toContain('border-yellow-300');
    expect(radioElement.nativeElement.className).toContain('bg-white');
  });

  it('should apply danger variant classes', () => {
    component.variant = 'danger';
    fixture.detectChanges();
    
    const radioElement = fixture.debugElement.query(By.css('[role="radio"]'));
    expect(radioElement.nativeElement.className).toContain('border-red-300');
    expect(radioElement.nativeElement.className).toContain('bg-white');
  });

  it('should apply small size classes', () => {
    component.size = 'sm';
    fixture.detectChanges();
    
    const radioElement = fixture.debugElement.query(By.css('[role="radio"]'));
    expect(radioElement.nativeElement.className).toContain('w-4');
    expect(radioElement.nativeElement.className).toContain('h-4');
  });

  it('should apply medium size classes', () => {
    component.size = 'md';
    fixture.detectChanges();
    
    const radioElement = fixture.debugElement.query(By.css('[role="radio"]'));
    expect(radioElement.nativeElement.className).toContain('w-5');
    expect(radioElement.nativeElement.className).toContain('h-5');
  });

  it('should apply large size classes', () => {
    component.size = 'lg';
    fixture.detectChanges();
    
    const radioElement = fixture.debugElement.query(By.css('[role="radio"]'));
    expect(radioElement.nativeElement.className).toContain('w-6');
    expect(radioElement.nativeElement.className).toContain('h-6');
  });

  it('should be disabled when disabled is true', () => {
    component.disabled = true;
    fixture.detectChanges();
    
    const radioElement = fixture.debugElement.query(By.css('[role="radio"]'));
    expect(radioElement.nativeElement.getAttribute('aria-disabled')).toBe('true');
  });

  it('should not be disabled when disabled is false', () => {
    component.disabled = false;
    fixture.detectChanges();
    
    const radioElement = fixture.debugElement.query(By.css('[role="radio"]'));
    expect(radioElement.nativeElement.getAttribute('aria-disabled')).toBe('false');
  });

  it('should be required when required is true', () => {
    component.required = true;
    fixture.detectChanges();
    
    const radioElement = fixture.debugElement.query(By.css('[role="radio"]'));
    expect(radioElement.nativeElement.getAttribute('aria-required')).toBe('true');
  });

  it('should not be required when required is false', () => {
    component.required = false;
    fixture.detectChanges();
    
    const radioElement = fixture.debugElement.query(By.css('[role="radio"]'));
    expect(radioElement.nativeElement.getAttribute('aria-required')).toBe('false');
  });

  it('should display helper text when provided', () => {
    component.helperText = 'Helper text';
    fixture.detectChanges();
    
    const helperElement = fixture.debugElement.query(By.css('[role="note"]'));
    expect(helperElement).toBeTruthy();
    expect(helperElement.nativeElement.textContent.trim()).toBe('Helper text');
  });

  it('should display error text when provided', () => {
    component.errorText = 'Error text';
    fixture.detectChanges();
    
    const errorElement = fixture.debugElement.query(By.css('[role="alert"]'));
    expect(errorElement).toBeTruthy();
    expect(errorElement.nativeElement.textContent.trim()).toBe('Error text');
  });

  it('should not display helper text when error text is provided', () => {
    component.helperText = 'Helper text';
    component.errorText = 'Error text';
    fixture.detectChanges();
    
    const helperElement = fixture.debugElement.query(By.css('[role="note"]'));
    expect(helperElement).toBeFalsy();
  });

  it('should show radio dot when checked', () => {
    component.checked = true;
    fixture.detectChanges();
    
    const dotElement = fixture.debugElement.query(By.css('.w-1\\/2.h-1\\/2.bg-blue-600.rounded-full'));
    expect(dotElement).toBeTruthy();
  });

  it('should not show radio dot when not checked', () => {
    component.checked = false;
    fixture.detectChanges();
    
    const dotElement = fixture.debugElement.query(By.css('.w-1\\/2.h-1\\/2.bg-blue-600.rounded-full'));
    expect(dotElement).toBeFalsy();
  });

  it('should emit change event when selected', () => {
    spyOn(component.change, 'emit');
    component.value = 'test-value';
    component.onSelect();
    expect(component.change.emit).toHaveBeenCalledWith('test-value');
  });

  it('should not emit change event when disabled', () => {
    spyOn(component.change, 'emit');
    component.disabled = true;
    component.onSelect();
    expect(component.change.emit).not.toHaveBeenCalled();
  });

  it('should set checked to true when selected', () => {
    component.checked = false;
    component.onSelect();
    expect(component.checked).toBe(true);
  });

  it('should not set checked to true when disabled', () => {
    component.checked = false;
    component.disabled = true;
    component.onSelect();
    expect(component.checked).toBe(false);
  });

  it('should set focused state on focus', () => {
    component.isFocused = false;
    component.onFocus();
    expect(component.isFocused).toBe(true);
  });

  it('should clear focused state on blur', () => {
    component.isFocused = true;
    component.onBlur();
    expect(component.isFocused).toBe(false);
  });

  it('should handle Enter key press', () => {
    spyOn(component, 'onSelect');
    const event = new KeyboardEvent('keydown', { key: 'Enter' });
    component.onKeyDown(event);
    expect(component.onSelect).toHaveBeenCalled();
  });

  it('should handle Space key press', () => {
    spyOn(component, 'onSelect');
    const event = new KeyboardEvent('keydown', { key: ' ' });
    component.onKeyDown(event);
    expect(component.onSelect).toHaveBeenCalled();
  });

  it('should not handle other key presses', () => {
    spyOn(component, 'onSelect');
    const event = new KeyboardEvent('keydown', { key: 'a' });
    component.onKeyDown(event);
    expect(component.onSelect).not.toHaveBeenCalled();
  });

  it('should implement ControlValueAccessor', () => {
    expect(component.writeValue).toBeDefined();
    expect(component.registerOnChange).toBeDefined();
    expect(component.registerOnTouched).toBeDefined();
    expect(component.setDisabledState).toBeDefined();
  });

  it('should handle ControlValueAccessor writeValue', () => {
    component.value = 'test-value';
    component.writeValue('test-value');
    expect(component.checked).toBe(true);
    
    component.writeValue('other-value');
    expect(component.checked).toBe(false);
  });

  it('should handle ControlValueAccessor setDisabledState', () => {
    component.setDisabledState(true);
    expect(component.disabled).toBe(true);
    
    component.setDisabledState(false);
    expect(component.disabled).toBe(false);
  });

  it('should have correct aria attributes when checked', () => {
    component.checked = true;
    fixture.detectChanges();
    
    const radioElement = fixture.debugElement.query(By.css('[role="radio"]'));
    expect(radioElement.nativeElement.getAttribute('aria-checked')).toBe('true');
  });

  it('should have correct aria attributes when not checked', () => {
    component.checked = false;
    fixture.detectChanges();
    
    const radioElement = fixture.debugElement.query(By.css('[role="radio"]'));
    expect(radioElement.nativeElement.getAttribute('aria-checked')).toBe('false');
  });

  it('should have correct tabindex when disabled', () => {
    component.disabled = true;
    fixture.detectChanges();
    
    const radioElement = fixture.debugElement.query(By.css('[role="radio"]'));
    expect(radioElement.nativeElement.getAttribute('tabindex')).toBeNull();
  });

  it('should have correct tabindex when not disabled', () => {
    component.disabled = false;
    fixture.detectChanges();
    
    const radioElement = fixture.debugElement.query(By.css('[role="radio"]'));
    expect(radioElement.nativeElement.getAttribute('tabindex')).toBe('0');
  });

  it('should have correct base classes', () => {
    const radioElement = fixture.debugElement.query(By.css('[role="radio"]'));
    expect(radioElement.nativeElement.className).toContain('relative');
    expect(radioElement.nativeElement.className).toContain('flex-shrink-0');
    expect(radioElement.nativeElement.className).toContain('border-2');
    expect(radioElement.nativeElement.className).toContain('rounded-full');
    expect(radioElement.nativeElement.className).toContain('transition-all');
    expect(radioElement.nativeElement.className).toContain('duration-200');
    expect(radioElement.nativeElement.className).toContain('ease-in-out');
    expect(radioElement.nativeElement.className).toContain('focus:outline-none');
    expect(radioElement.nativeElement.className).toContain('focus:ring-2');
    expect(radioElement.nativeElement.className).toContain('focus:ring-offset-2');
  });

  it('should have correct label classes', () => {
    component.label = 'Test Label';
    fixture.detectChanges();
    
    const labelElement = fixture.debugElement.query(By.css('span'));
    expect(labelElement.nativeElement.className).toContain('select-none');
    expect(labelElement.nativeElement.className).toContain('transition-colors');
    expect(labelElement.nativeElement.className).toContain('duration-200');
  });

  it('should show required asterisk when required', () => {
    component.required = true;
    fixture.detectChanges();
    
    const asteriskElement = fixture.debugElement.query(By.css('.text-red-500.ml-1'));
    expect(asteriskElement).toBeTruthy();
    expect(asteriskElement.nativeElement.textContent.trim()).toBe('*');
  });

  it('should not show required asterisk when not required', () => {
    component.required = false;
    fixture.detectChanges();
    
    const asteriskElement = fixture.debugElement.query(By.css('.text-red-500.ml-1'));
    expect(asteriskElement).toBeFalsy();
  });

  it('should have correct helper classes', () => {
    component.helperText = 'Helper text';
    fixture.detectChanges();
    
    const helperElement = fixture.debugElement.query(By.css('[role="note"]'));
    expect(helperElement.nativeElement.className).toContain('mt-1');
    expect(helperElement.nativeElement.className).toContain('text-sm');
    expect(helperElement.nativeElement.className).toContain('text-gray-500');
  });

  it('should have correct error classes', () => {
    component.errorText = 'Error text';
    fixture.detectChanges();
    
    const errorElement = fixture.debugElement.query(By.css('[role="alert"]'));
    expect(errorElement.nativeElement.className).toContain('mt-1');
    expect(errorElement.nativeElement.className).toContain('text-sm');
    expect(errorElement.nativeElement.className).toContain('text-red-600');
  });

  it('should have correct error icon', () => {
    component.errorText = 'Error text';
    fixture.detectChanges();
    
    const iconElement = fixture.debugElement.query(By.css('svg'));
    expect(iconElement).toBeTruthy();
    expect(iconElement.nativeElement.getAttribute('viewBox')).toBe('0 0 20 20');
  });
});


