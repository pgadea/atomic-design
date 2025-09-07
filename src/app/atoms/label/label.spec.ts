import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DebugElement } from '@angular/core';
import { By } from '@angular/platform-browser';

import { LabelComponent, LabelVariant, LabelSize, LabelWeight } from './label.component';

describe('LabelComponent', () => {
  let component: LabelComponent;
  let fixture: ComponentFixture<LabelComponent>;
  let labelElement: DebugElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LabelComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LabelComponent);
    component = fixture.componentInstance;
    labelElement = fixture.debugElement.query(By.css('label'));
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render label element', () => {
    expect(labelElement).toBeTruthy();
    expect(labelElement.nativeElement.tagName).toBe('LABEL');
  });

  it('should display default text', () => {
    expect(labelElement.nativeElement.textContent.trim()).toBe('Label');
  });

  it('should display custom text', () => {
    component.text = 'Custom Label';
    fixture.detectChanges();
    expect(labelElement.nativeElement.textContent.trim()).toBe('Custom Label');
  });

  it('should have default variant', () => {
    expect(component.variant).toBe('default');
  });

  it('should apply primary variant classes', () => {
    component.variant = 'primary';
    fixture.detectChanges();
    const classes = labelElement.nativeElement.className;
    expect(classes).toContain('text-blue-600');
  });

  it('should apply secondary variant classes', () => {
    component.variant = 'secondary';
    fixture.detectChanges();
    const classes = labelElement.nativeElement.className;
    expect(classes).toContain('text-gray-600');
  });

  it('should apply success variant classes', () => {
    component.variant = 'success';
    fixture.detectChanges();
    const classes = labelElement.nativeElement.className;
    expect(classes).toContain('text-green-600');
  });

  it('should apply warning variant classes', () => {
    component.variant = 'warning';
    fixture.detectChanges();
    const classes = labelElement.nativeElement.className;
    expect(classes).toContain('text-yellow-600');
  });

  it('should apply danger variant classes', () => {
    component.variant = 'danger';
    fixture.detectChanges();
    const classes = labelElement.nativeElement.className;
    expect(classes).toContain('text-red-600');
  });

  it('should apply info variant classes', () => {
    component.variant = 'info';
    fixture.detectChanges();
    const classes = labelElement.nativeElement.className;
    expect(classes).toContain('text-blue-500');
  });

  it('should have default size', () => {
    expect(component.size).toBe('md');
  });

  it('should apply extra small size classes', () => {
    component.size = 'xs';
    fixture.detectChanges();
    const classes = labelElement.nativeElement.className;
    expect(classes).toContain('text-xs');
    expect(classes).toContain('leading-4');
  });

  it('should apply small size classes', () => {
    component.size = 'sm';
    fixture.detectChanges();
    const classes = labelElement.nativeElement.className;
    expect(classes).toContain('text-sm');
    expect(classes).toContain('leading-5');
  });

  it('should apply large size classes', () => {
    component.size = 'lg';
    fixture.detectChanges();
    const classes = labelElement.nativeElement.className;
    expect(classes).toContain('text-base');
    expect(classes).toContain('leading-6');
  });

  it('should apply extra large size classes', () => {
    component.size = 'xl';
    fixture.detectChanges();
    const classes = labelElement.nativeElement.className;
    expect(classes).toContain('text-lg');
    expect(classes).toContain('leading-7');
  });

  it('should have default weight', () => {
    expect(component.weight).toBe('medium');
  });

  it('should apply normal weight classes', () => {
    component.weight = 'normal';
    fixture.detectChanges();
    const classes = labelElement.nativeElement.className;
    expect(classes).toContain('font-normal');
  });

  it('should apply semibold weight classes', () => {
    component.weight = 'semibold';
    fixture.detectChanges();
    const classes = labelElement.nativeElement.className;
    expect(classes).toContain('font-semibold');
  });

  it('should apply bold weight classes', () => {
    component.weight = 'bold';
    fixture.detectChanges();
    const classes = labelElement.nativeElement.className;
    expect(classes).toContain('font-bold');
  });

  it('should not be required by default', () => {
    expect(component.required).toBeFalsy();
  });

  it('should be required when required property is true', () => {
    component.required = true;
    fixture.detectChanges();
    expect(component.required).toBeTruthy();
  });

  it('should not be disabled by default', () => {
    expect(component.disabled).toBeFalsy();
  });

  it('should be disabled when disabled property is true', () => {
    component.disabled = true;
    fixture.detectChanges();
    expect(component.disabled).toBeTruthy();
    const classes = labelElement.nativeElement.className;
    expect(classes).toContain('text-gray-400');
    expect(classes).toContain('cursor-not-allowed');
  });

  it('should not be optional by default', () => {
    expect(component.optional).toBeFalsy();
  });

  it('should be optional when optional property is true', () => {
    component.optional = true;
    fixture.detectChanges();
    expect(component.optional).toBeTruthy();
  });

  it('should show asterisk by default', () => {
    expect(component.showAsterisk).toBeTruthy();
  });

  it('should not show asterisk when showAsterisk is false', () => {
    component.showAsterisk = false;
    fixture.detectChanges();
    expect(component.showAsterisk).toBeFalsy();
  });

  it('should display asterisk when required and showAsterisk is true', () => {
    component.required = true;
    component.showAsterisk = true;
    fixture.detectChanges();
    expect(component.displayText).toBe('Label *');
  });

  it('should display optional text when optional is true', () => {
    component.optional = true;
    fixture.detectChanges();
    expect(component.displayText).toBe('Label (optional)');
  });

  it('should display both asterisk and optional when both are true', () => {
    component.required = true;
    component.optional = true;
    fixture.detectChanges();
    expect(component.displayText).toBe('Label * (optional)');
  });

  it('should not display asterisk when showAsterisk is false', () => {
    component.required = true;
    component.showAsterisk = false;
    fixture.detectChanges();
    expect(component.displayText).toBe('Label');
  });

  it('should apply error state classes when errorText is provided', () => {
    component.errorText = 'This field is required';
    fixture.detectChanges();
    const classes = labelElement.nativeElement.className;
    expect(classes).toContain('text-red-600');
  });

  it('should have all required base classes', () => {
    const classes = labelElement.nativeElement.className;
    expect(classes).toContain('block');
    expect(classes).toContain('transition-colors');
    expect(classes).toContain('duration-200');
    expect(classes).toContain('ease-in-out');
    expect(classes).toContain('select-none');
  });

  it('should generate correct helper ID', () => {
    component.for = 'test-input';
    expect(component.getHelperId()).toBe('test-input-helper');
    
    component.for = undefined;
    expect(component.getHelperId()).toBe('label-helper');
  });

  it('should generate correct error ID', () => {
    component.for = 'test-input';
    expect(component.getErrorId()).toBe('test-input-error');
    
    component.for = undefined;
    expect(component.getErrorId()).toBe('label-error');
  });

  it('should return correct aria-describedby for helper text', () => {
    component.for = 'test-input';
    component.helperText = 'Helper text';
    expect(component.getAriaDescribedBy()).toBe('test-input-helper');
  });

  it('should return correct aria-describedby for error text', () => {
    component.for = 'test-input';
    component.errorText = 'Error text';
    expect(component.getAriaDescribedBy()).toBe('test-input-error');
  });

  it('should return undefined aria-describedby when no helper or error text', () => {
    component.for = 'test-input';
    component.helperText = undefined;
    component.errorText = undefined;
    expect(component.getAriaDescribedBy()).toBeUndefined();
  });

  it('should prioritize error text over helper text in aria-describedby', () => {
    component.for = 'test-input';
    component.helperText = 'Helper text';
    component.errorText = 'Error text';
    expect(component.getAriaDescribedBy()).toBe('test-input-error');
  });

  it('should have correct asterisk classes', () => {
    expect(component.asteriskClasses).toBe('text-red-500 ml-1');
  });

  it('should have correct optional classes', () => {
    expect(component.optionalClasses).toBe('text-gray-500 ml-1 font-normal');
  });

  it('should have correct helper classes for default variant', () => {
    expect(component.helperClasses).toContain('mt-1 text-sm');
    expect(component.helperClasses).toContain('text-gray-500');
  });

  it('should have correct helper classes for error state', () => {
    component.errorText = 'Error message';
    expect(component.helperClasses).toContain('mt-1 text-sm');
    expect(component.helperClasses).toContain('text-red-600');
  });

  it('should have correct helper classes for disabled state', () => {
    component.disabled = true;
    expect(component.helperClasses).toContain('mt-1 text-sm');
    expect(component.helperClasses).toContain('text-gray-400');
  });

  it('should have correct helper classes for primary variant', () => {
    component.variant = 'primary';
    expect(component.helperClasses).toContain('mt-1 text-sm');
    expect(component.helperClasses).toContain('text-blue-600');
  });

  it('should have correct helper classes for success variant', () => {
    component.variant = 'success';
    expect(component.helperClasses).toContain('mt-1 text-sm');
    expect(component.helperClasses).toContain('text-green-600');
  });

  it('should have correct helper classes for warning variant', () => {
    component.variant = 'warning';
    expect(component.helperClasses).toContain('mt-1 text-sm');
    expect(component.helperClasses).toContain('text-yellow-600');
  });

  it('should have correct helper classes for danger variant', () => {
    component.variant = 'danger';
    expect(component.helperClasses).toContain('mt-1 text-sm');
    expect(component.helperClasses).toContain('text-red-600');
  });

  it('should have correct helper classes for info variant', () => {
    component.variant = 'info';
    expect(component.helperClasses).toContain('mt-1 text-sm');
    expect(component.helperClasses).toContain('text-blue-500');
  });
});
