import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DebugElement } from '@angular/core';
import { By } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';

import { CheckboxComponent, CheckboxVariant, CheckboxSize } from './checkbox.component';

describe('CheckboxComponent', () => {
  let component: CheckboxComponent;
  let fixture: ComponentFixture<CheckboxComponent>;
  let checkboxElement: DebugElement;
  let inputElement: DebugElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CheckboxComponent, FormsModule]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CheckboxComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    checkboxElement = fixture.debugElement.query(By.css('[role="checkbox"]'));
    inputElement = fixture.debugElement.query(By.css('input[type="checkbox"]'));
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render checkbox element', () => {
    expect(checkboxElement).toBeTruthy();
    expect(checkboxElement.nativeElement.getAttribute('role')).toBe('checkbox');
  });

  it('should render hidden input element', () => {
    expect(inputElement).toBeTruthy();
    expect(inputElement.nativeElement.type).toBe('checkbox');
  });

  it('should have default value', () => {
    expect(component.value).toBeFalsy();
  });

  it('should display custom value', () => {
    component.value = true;
    fixture.detectChanges();
    expect(component.value).toBeTruthy();
  });

  it('should have default variant', () => {
    expect(component.variant).toBe('default');
  });

  it('should apply primary variant classes', () => {
    component.variant = 'primary';
    fixture.detectChanges();
    const classes = checkboxElement.nativeElement.className;
    expect(classes).toContain('border-blue-500');
    expect(classes).toContain('focus:ring-blue-500');
  });

  it('should apply success variant classes', () => {
    component.variant = 'success';
    fixture.detectChanges();
    const classes = checkboxElement.nativeElement.className;
    expect(classes).toContain('border-green-500');
    expect(classes).toContain('focus:ring-green-500');
  });

  it('should apply warning variant classes', () => {
    component.variant = 'warning';
    fixture.detectChanges();
    const classes = checkboxElement.nativeElement.className;
    expect(classes).toContain('border-yellow-500');
    expect(classes).toContain('focus:ring-yellow-500');
  });

  it('should apply danger variant classes', () => {
    component.variant = 'danger';
    fixture.detectChanges();
    const classes = checkboxElement.nativeElement.className;
    expect(classes).toContain('border-red-500');
    expect(classes).toContain('focus:ring-red-500');
  });

  it('should have default size', () => {
    expect(component.size).toBe('md');
  });

  it('should apply small size classes', () => {
    component.size = 'sm';
    fixture.detectChanges();
    const classes = checkboxElement.nativeElement.className;
    expect(classes).toContain('w-4');
    expect(classes).toContain('h-4');
  });

  it('should apply large size classes', () => {
    component.size = 'lg';
    fixture.detectChanges();
    const classes = checkboxElement.nativeElement.className;
    expect(classes).toContain('w-6');
    expect(classes).toContain('h-6');
  });

  it('should not be disabled by default', () => {
    expect(component.disabled).toBeFalsy();
    expect(inputElement.nativeElement.disabled).toBeFalsy();
  });

  it('should be disabled when disabled property is true', () => {
    component.disabled = true;
    fixture.detectChanges();
    expect(component.disabled).toBeTruthy();
    expect(inputElement.nativeElement.disabled).toBeTruthy();
  });

  it('should not be required by default', () => {
    expect(component.required).toBeFalsy();
    expect(inputElement.nativeElement.required).toBeFalsy();
  });

  it('should be required when required property is true', () => {
    component.required = true;
    fixture.detectChanges();
    expect(component.required).toBeTruthy();
    expect(inputElement.nativeElement.required).toBeTruthy();
  });

  it('should not be indeterminate by default', () => {
    expect(component.indeterminate).toBeFalsy();
    expect(inputElement.nativeElement.indeterminate).toBeFalsy();
  });

  it('should be indeterminate when indeterminate property is true', () => {
    component.indeterminate = true;
    fixture.detectChanges();
    expect(component.indeterminate).toBeTruthy();
    expect(inputElement.nativeElement.indeterminate).toBeTruthy();
  });

  it('should have default label', () => {
    expect(component.label).toBe('');
  });

  it('should display custom label', () => {
    component.label = 'Custom Label';
    fixture.detectChanges();
    const labelElement = fixture.debugElement.query(By.css('label'));
    expect(labelElement.nativeElement.textContent.trim()).toBe('Custom Label');
  });

  it('should have default helper text', () => {
    expect(component.helperText).toBe('');
  });

  it('should display custom helper text', () => {
    component.helperText = 'Helper text';
    fixture.detectChanges();
    const helperElement = fixture.debugElement.query(By.css('[role="note"]'));
    expect(helperElement.nativeElement.textContent.trim()).toBe('Helper text');
  });

  it('should have default error text', () => {
    expect(component.errorText).toBe('');
  });

  it('should display custom error text', () => {
    component.errorText = 'Error text';
    fixture.detectChanges();
    const errorElement = fixture.debugElement.query(By.css('[role="alert"]'));
    expect(errorElement.nativeElement.textContent.trim()).toBe('Error text');
  });

  it('should emit change event on input change', () => {
    spyOn(component.change, 'emit');
    inputElement.nativeElement.checked = true;
    inputElement.nativeElement.dispatchEvent(new Event('change'));
    expect(component.change.emit).toHaveBeenCalledWith(true);
  });

  it('should toggle value when clicked', () => {
    component.value = false;
    fixture.detectChanges();
    checkboxElement.nativeElement.click();
    expect(component.value).toBeTruthy();
  });

  it('should not toggle value when disabled', () => {
    component.value = false;
    component.disabled = true;
    fixture.detectChanges();
    checkboxElement.nativeElement.click();
    expect(component.value).toBeFalsy();
  });

  it('should have correct checkbox state classes when unchecked', () => {
    component.value = false;
    fixture.detectChanges();
    const classes = checkboxElement.nativeElement.className;
    expect(classes).toContain('checkbox-unchecked');
  });

  it('should have correct checkbox state classes when checked', () => {
    component.value = true;
    fixture.detectChanges();
    const classes = checkboxElement.nativeElement.className;
    expect(classes).toContain('checkbox-checked');
  });

  it('should have correct checkbox state classes when disabled', () => {
    component.disabled = true;
    fixture.detectChanges();
    const classes = checkboxElement.nativeElement.className;
    expect(classes).toContain('checkbox-disabled');
  });

  it('should have correct checkbox state classes when indeterminate', () => {
    component.indeterminate = true;
    fixture.detectChanges();
    const classes = checkboxElement.nativeElement.className;
    expect(classes).toContain('checkbox-checked');
  });

  it('should have all required base classes', () => {
    const classes = checkboxElement.nativeElement.className;
    expect(classes).toContain('relative');
    expect(classes).toContain('flex-shrink-0');
    expect(classes).toContain('border-2');
    expect(classes).toContain('rounded');
    expect(classes).toContain('transition-all');
    expect(classes).toContain('duration-200');
    expect(classes).toContain('ease-in-out');
    expect(classes).toContain('focus:outline-none');
    expect(classes).toContain('focus:ring-2');
    expect(classes).toContain('focus:ring-offset-2');
  });

  it('should generate correct checkbox ID', () => {
    component.id = 'test-checkbox';
    fixture.detectChanges();
    expect(inputElement.nativeElement.id).toBe('test-checkbox');
    
    component.id = '';
    fixture.detectChanges();
    expect(inputElement.nativeElement.id).toMatch(/^checkbox-/);
  });

  it('should handle ControlValueAccessor writeValue', () => {
    component.writeValue(true);
    expect(component.value).toBeTruthy();
    
    component.writeValue(false);
    expect(component.value).toBeFalsy();
  });

  it('should handle ControlValueAccessor setDisabledState', () => {
    component.setDisabledState(true);
    expect(component.disabled).toBeTruthy();
    
    component.setDisabledState(false);
    expect(component.disabled).toBeFalsy();
  });

  it('should handle ControlValueAccessor registerOnChange', () => {
    const onChangeSpy = jasmine.createSpy('onChange');
    component.registerOnChange(onChangeSpy);
    component.onToggle();
    expect(onChangeSpy).toHaveBeenCalledWith(true);
  });

  it('should handle ControlValueAccessor registerOnTouched', () => {
    const onTouchedSpy = jasmine.createSpy('onTouched');
    component.registerOnTouched(onTouchedSpy);
    component.onToggle();
    expect(onTouchedSpy).toHaveBeenCalled();
  });

  it('should handle onInputChange method correctly', () => {
    spyOn(component.change, 'emit');
    const mockEvent = { target: { checked: true } } as any;
    component.onInputChange(mockEvent);
    expect(component.value).toBeTruthy();
    expect(component.change.emit).toHaveBeenCalledWith(true);
  });

  it('should handle onFocus method correctly', () => {
    component.onFocus();
    expect(component.isFocused).toBeTruthy();
  });

  it('should handle onBlur method correctly', () => {
    component.onBlur();
    expect(component.isFocused).toBeFalsy();
  });

  it('should have correct aria attributes', () => {
    component.id = 'test-checkbox';
    component.label = 'Test Label';
    component.required = true;
    component.disabled = false;
    fixture.detectChanges();
    
    expect(inputElement.nativeElement.getAttribute('id')).toBe('test-checkbox');
    expect(checkboxElement.nativeElement.getAttribute('aria-required')).toBe('true');
    expect(checkboxElement.nativeElement.getAttribute('aria-disabled')).toBe('false');
  });

  it('should have correct aria attributes when disabled', () => {
    component.disabled = true;
    fixture.detectChanges();
    
    expect(checkboxElement.nativeElement.getAttribute('aria-disabled')).toBe('true');
  });

    it('should have correct aria attributes when indeterminate', () => {
      component.indeterminate = true;
      fixture.detectChanges();
      
      expect(checkboxElement.nativeElement.getAttribute('aria-checked')).toBe('mixed');
    });

    it('should have correct aria attributes when checked', () => {
      component.value = true;
      fixture.detectChanges();
      
      expect(checkboxElement.nativeElement.getAttribute('aria-checked')).toBe('true');
    });

    it('should have correct aria attributes when unchecked', () => {
      component.value = false;
      fixture.detectChanges();
      
      expect(checkboxElement.nativeElement.getAttribute('aria-checked')).toBe('false');
    });
});
