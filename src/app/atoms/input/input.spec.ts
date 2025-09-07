import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DebugElement } from '@angular/core';
import { By } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';

import { InputComponent, InputVariant, InputSize, InputState } from './input.component';

describe('InputComponent', () => {
  let component: InputComponent;
  let fixture: ComponentFixture<InputComponent>;
  let inputElement: DebugElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InputComponent, FormsModule]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InputComponent);
    component = fixture.componentInstance;
    inputElement = fixture.debugElement.query(By.css('input'));
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render input element', () => {
    expect(inputElement).toBeTruthy();
    expect(inputElement.nativeElement.tagName).toBe('INPUT');
  });

  it('should have default placeholder', () => {
    expect(inputElement.nativeElement.placeholder).toBe('Type here...');
  });

  it('should display custom placeholder', () => {
    component.placeholder = 'Enter your name';
    fixture.detectChanges();
    expect(inputElement.nativeElement.placeholder).toBe('Enter your name');
  });

  it('should have default type', () => {
    expect(inputElement.nativeElement.type).toBe('text');
  });

  it('should apply custom type', () => {
    component.type = 'email';
    fixture.detectChanges();
    expect(inputElement.nativeElement.type).toBe('email');
  });

  it('should have default value', () => {
    expect(inputElement.nativeElement.value).toBe('');
  });

  it('should display custom value', () => {
    component.value = 'test value';
    fixture.detectChanges();
    expect(inputElement.nativeElement.value).toBe('test value');
  });

  it('should have default variant classes', () => {
    const classes = inputElement.nativeElement.className;
    expect(classes).toContain('border');
    expect(classes).toContain('border-gray-300');
    expect(classes).toContain('rounded-lg');
    expect(classes).toContain('bg-white');
  });

  it('should apply outline variant classes', () => {
    component.variant = 'outline';
    fixture.detectChanges();
    const classes = inputElement.nativeElement.className;
    expect(classes).toContain('border-2');
    expect(classes).toContain('border-gray-300');
  });

  it('should apply filled variant classes', () => {
    component.variant = 'filled';
    fixture.detectChanges();
    const classes = inputElement.nativeElement.className;
    expect(classes).toContain('bg-gray-50');
    expect(classes).toContain('border-transparent');
  });

  it('should apply underline variant classes', () => {
    component.variant = 'underline';
    fixture.detectChanges();
    const classes = inputElement.nativeElement.className;
    expect(classes).toContain('border-b-2');
    expect(classes).toContain('bg-transparent');
    expect(classes).toContain('rounded-none');
  });

  it('should have default size classes', () => {
    const classes = inputElement.nativeElement.className;
    expect(classes).toContain('px-3');
    expect(classes).toContain('py-2');
    expect(classes).toContain('text-sm');
  });

  it('should apply small size classes', () => {
    component.size = 'sm';
    fixture.detectChanges();
    const classes = inputElement.nativeElement.className;
    expect(classes).toContain('px-3');
    expect(classes).toContain('py-1.5');
    expect(classes).toContain('text-sm');
  });

  it('should apply large size classes', () => {
    component.size = 'lg';
    fixture.detectChanges();
    const classes = inputElement.nativeElement.className;
    expect(classes).toContain('px-4');
    expect(classes).toContain('py-2.5');
    expect(classes).toContain('text-base');
  });

  it('should apply extra large size classes', () => {
    component.size = 'xl';
    fixture.detectChanges();
    const classes = inputElement.nativeElement.className;
    expect(classes).toContain('px-4');
    expect(classes).toContain('py-3');
    expect(classes).toContain('text-lg');
  });

  it('should not be disabled by default', () => {
    expect(inputElement.nativeElement.disabled).toBeFalsy();
    expect(component.disabled).toBeFalsy();
  });

  it('should be disabled when disabled property is true', () => {
    component.disabled = true;
    fixture.detectChanges();
    expect(inputElement.nativeElement.disabled).toBeTruthy();
    expect(component.disabled).toBeTruthy();
  });

  it('should not be readonly by default', () => {
    expect(inputElement.nativeElement.readOnly).toBeFalsy();
    expect(component.readonly).toBeFalsy();
  });

  it('should be readonly when readonly property is true', () => {
    component.readonly = true;
    fixture.detectChanges();
    expect(inputElement.nativeElement.readOnly).toBeTruthy();
    expect(component.readonly).toBeTruthy();
  });

  it('should not be required by default', () => {
    expect(inputElement.nativeElement.required).toBeFalsy();
    expect(component.required).toBeFalsy();
  });

  it('should be required when required property is true', () => {
    component.required = true;
    fixture.detectChanges();
    expect(inputElement.nativeElement.required).toBeTruthy();
    expect(component.required).toBeTruthy();
  });

  it('should apply success state classes', () => {
    component.state = 'success';
    fixture.detectChanges();
    const classes = inputElement.nativeElement.className;
    expect(classes).toContain('border-green-500');
    expect(classes).toContain('focus:ring-green-500');
  });

  it('should apply warning state classes', () => {
    component.state = 'warning';
    fixture.detectChanges();
    const classes = inputElement.nativeElement.className;
    expect(classes).toContain('border-yellow-500');
    expect(classes).toContain('focus:ring-yellow-500');
  });

  it('should apply error state classes', () => {
    component.state = 'error';
    fixture.detectChanges();
    const classes = inputElement.nativeElement.className;
    expect(classes).toContain('border-red-500');
    expect(classes).toContain('focus:ring-red-500');
  });

  it('should emit valueChange event on input', () => {
    spyOn(component.valueChange, 'emit');
    inputElement.nativeElement.value = 'test';
    inputElement.nativeElement.dispatchEvent(new Event('input'));
    expect(component.valueChange.emit).toHaveBeenCalledWith('test');
  });

  it('should emit focus event on focus', () => {
    spyOn(component.focus, 'emit');
    inputElement.nativeElement.dispatchEvent(new Event('focus'));
    expect(component.focus.emit).toHaveBeenCalled();
  });

  it('should emit blur event on blur', () => {
    spyOn(component.blur, 'emit');
    inputElement.nativeElement.dispatchEvent(new Event('blur'));
    expect(component.blur.emit).toHaveBeenCalled();
  });

  it('should emit enter event on Enter key', () => {
    spyOn(component.enter, 'emit');
    const event = new KeyboardEvent('keydown', { key: 'Enter' });
    inputElement.nativeElement.dispatchEvent(event);
    expect(component.enter.emit).toHaveBeenCalledWith(event);
  });

  it('should clear value when clearValue is called', () => {
    component.value = 'test';
    component.clearValue();
    expect(component.value).toBe('');
  });

  it('should toggle password visibility', () => {
    component.type = 'password';
    component.showPasswordToggle = true;
    expect(component.showPassword).toBeFalsy();
    
    component.togglePassword();
    expect(component.showPassword).toBeTruthy();
    
    component.togglePassword();
    expect(component.showPassword).toBeFalsy();
  });

  it('should return correct input type for password', () => {
    component.type = 'password';
    component.showPassword = false;
    expect(component.inputType).toBe('password');
    
    component.showPassword = true;
    expect(component.inputType).toBe('text');
  });

  it('should return correct input type for non-password', () => {
    component.type = 'email';
    expect(component.inputType).toBe('email');
  });

  it('should have all required base classes', () => {
    const classes = inputElement.nativeElement.className;
    expect(classes).toContain('w-full');
    expect(classes).toContain('transition-all');
    expect(classes).toContain('duration-200');
    expect(classes).toContain('ease-in-out');
    expect(classes).toContain('focus:outline-none');
    expect(classes).toContain('disabled:opacity-50');
    expect(classes).toContain('disabled:cursor-not-allowed');
    expect(classes).toContain('readonly:bg-gray-50');
    expect(classes).toContain('readonly:cursor-default');
  });

  it('should handle ControlValueAccessor writeValue', () => {
    component.writeValue('test value');
    expect(component.value).toBe('test value');
  });

  it('should handle ControlValueAccessor setDisabledState', () => {
    component.setDisabledState(true);
    expect(component.disabled).toBeTruthy();
    
    component.setDisabledState(false);
    expect(component.disabled).toBeFalsy();
  });

  it('should return correct icon path for known icons', () => {
    expect(component.getIconPath('search')).toBe('M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z');
    expect(component.getIconPath('mail')).toBe('M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z');
  });

  it('should return default icon path for unknown icons', () => {
    expect(component.getIconPath('unknown')).toBe('M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z');
  });

  it('should generate correct helper ID', () => {
    component.id = 'test-input';
    expect(component.getHelperId()).toBe('test-input-helper');
    
    component.id = undefined;
    expect(component.getHelperId()).toBe('input-helper');
  });

  it('should generate correct error ID', () => {
    component.id = 'test-input';
    expect(component.getErrorId()).toBe('test-input-error');
    
    component.id = undefined;
    expect(component.getErrorId()).toBe('input-error');
  });

  it('should return correct aria-describedby', () => {
    component.id = 'test-input';
    component.helperText = 'Helper text';
    expect(component.getAriaDescribedBy()).toBe('test-input-helper');
    
    component.errorText = 'Error text';
    expect(component.getAriaDescribedBy()).toBe('test-input-error');
    
    component.helperText = undefined;
    component.errorText = undefined;
    expect(component.getAriaDescribedBy()).toBeUndefined();
  });
});
