import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DebugElement } from '@angular/core';
import { By } from '@angular/platform-browser';

import { ButtonComponent, ButtonVariant, ButtonSize } from './button.component';

describe('ButtonComponent', () => {
  let component: ButtonComponent;
  let fixture: ComponentFixture<ButtonComponent>;
  let buttonElement: DebugElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ButtonComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ButtonComponent);
    component = fixture.componentInstance;
    buttonElement = fixture.debugElement.query(By.css('button'));
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render button element', () => {
    expect(buttonElement).toBeTruthy();
    expect(buttonElement.nativeElement.tagName).toBe('BUTTON');
  });

  it('should display default label', () => {
    expect(buttonElement.nativeElement.textContent.trim()).toBe('Click');
  });

  it('should display custom label', () => {
    component.label = 'Custom Button';
    fixture.detectChanges();
    expect(buttonElement.nativeElement.textContent.trim()).toBe('Custom Button');
  });

  it('should have default variant classes', () => {
    const classes = buttonElement.nativeElement.className;
    expect(classes).toContain('bg-blue-600');
    expect(classes).toContain('text-white');
    expect(classes).toContain('border-blue-600');
  });

  it('should apply secondary variant classes', () => {
    component.variant = 'secondary';
    fixture.detectChanges();
    const classes = buttonElement.nativeElement.className;
    expect(classes).toContain('bg-gray-100');
    expect(classes).toContain('text-gray-900');
    expect(classes).toContain('border-gray-200');
  });

  it('should apply outline variant classes', () => {
    component.variant = 'outline';
    fixture.detectChanges();
    const classes = buttonElement.nativeElement.className;
    expect(classes).toContain('bg-transparent');
    expect(classes).toContain('text-blue-600');
    expect(classes).toContain('border-blue-600');
  });

  it('should apply danger variant classes', () => {
    component.variant = 'danger';
    fixture.detectChanges();
    const classes = buttonElement.nativeElement.className;
    expect(classes).toContain('bg-red-600');
    expect(classes).toContain('text-white');
    expect(classes).toContain('border-red-600');
  });

  it('should apply success variant classes', () => {
    component.variant = 'success';
    fixture.detectChanges();
    const classes = buttonElement.nativeElement.className;
    expect(classes).toContain('bg-green-600');
    expect(classes).toContain('text-white');
    expect(classes).toContain('border-green-600');
  });

  it('should apply warning variant classes', () => {
    component.variant = 'warning';
    fixture.detectChanges();
    const classes = buttonElement.nativeElement.className;
    expect(classes).toContain('bg-yellow-500');
    expect(classes).toContain('text-white');
    expect(classes).toContain('border-yellow-500');
  });

  it('should apply ghost variant classes', () => {
    component.variant = 'ghost';
    fixture.detectChanges();
    const classes = buttonElement.nativeElement.className;
    expect(classes).toContain('bg-transparent');
    expect(classes).toContain('text-gray-700');
    expect(classes).toContain('border-transparent');
  });

  it('should have default size classes', () => {
    const classes = buttonElement.nativeElement.className;
    expect(classes).toContain('px-4');
    expect(classes).toContain('py-2');
    expect(classes).toContain('text-sm');
  });

  it('should apply small size classes', () => {
    component.size = 'sm';
    fixture.detectChanges();
    const classes = buttonElement.nativeElement.className;
    expect(classes).toContain('px-3');
    expect(classes).toContain('py-1.5');
    expect(classes).toContain('text-sm');
  });

  it('should apply large size classes', () => {
    component.size = 'lg';
    fixture.detectChanges();
    const classes = buttonElement.nativeElement.className;
    expect(classes).toContain('px-6');
    expect(classes).toContain('py-3');
    expect(classes).toContain('text-base');
  });

  it('should apply extra large size classes', () => {
    component.size = 'xl';
    fixture.detectChanges();
    const classes = buttonElement.nativeElement.className;
    expect(classes).toContain('px-8');
    expect(classes).toContain('py-4');
    expect(classes).toContain('text-lg');
  });

  it('should have correct button type', () => {
    expect(buttonElement.nativeElement.type).toBe('button');
  });

  it('should apply custom button type', () => {
    component.type = 'submit';
    fixture.detectChanges();
    expect(buttonElement.nativeElement.type).toBe('submit');
  });

  it('should not be disabled by default', () => {
    expect(buttonElement.nativeElement.disabled).toBeFalsy();
    expect(component.disabled).toBeFalsy();
  });

  it('should be disabled when disabled property is true', () => {
    component.disabled = true;
    fixture.detectChanges();
    expect(buttonElement.nativeElement.disabled).toBeTruthy();
    expect(component.disabled).toBeTruthy();
  });

  it('should apply disabled classes when disabled', () => {
    component.disabled = true;
    fixture.detectChanges();
    const classes = buttonElement.nativeElement.className;
    expect(classes).toContain('disabled:opacity-50');
    expect(classes).toContain('disabled:cursor-not-allowed');
  });

  it('should not be loading by default', () => {
    expect(component.loading).toBeFalsy();
  });

  it('should be loading when loading property is true', () => {
    component.loading = true;
    fixture.detectChanges();
    expect(component.loading).toBeTruthy();
  });

  it('should not be full width by default', () => {
    const classes = buttonElement.nativeElement.className;
    expect(classes).not.toContain('w-full');
  });

  it('should be full width when fullWidth property is true', () => {
    component.fullWidth = true;
    fixture.detectChanges();
    const classes = buttonElement.nativeElement.className;
    expect(classes).toContain('w-full');
  });

  it('should emit pressed event when clicked', () => {
    spyOn(component.pressed, 'emit');
    buttonElement.nativeElement.click();
    expect(component.pressed.emit).toHaveBeenCalled();
  });

  it('should not emit pressed event when disabled', () => {
    component.disabled = true;
    fixture.detectChanges();
    spyOn(component.pressed, 'emit');
    buttonElement.nativeElement.click();
    expect(component.pressed.emit).not.toHaveBeenCalled();
  });

  it('should not emit pressed event when loading', () => {
    component.loading = true;
    fixture.detectChanges();
    spyOn(component.pressed, 'emit');
    buttonElement.nativeElement.click();
    expect(component.pressed.emit).not.toHaveBeenCalled();
  });

  it('should have correct icon classes for different sizes', () => {
    component.icon = 'plus';
    component.size = 'sm';
    fixture.detectChanges();
    expect(component.iconClasses).toBe('w-4 h-4');

    component.size = 'md';
    fixture.detectChanges();
    expect(component.iconClasses).toBe('w-4 h-4');

    component.size = 'lg';
    fixture.detectChanges();
    expect(component.iconClasses).toBe('w-5 h-5');

    component.size = 'xl';
    fixture.detectChanges();
    expect(component.iconClasses).toBe('w-6 h-6');
  });

  it('should return correct icon path for known icons', () => {
    expect(component.getIconPath('plus')).toBe('M12 4v16m8-8H4');
    expect(component.getIconPath('minus')).toBe('M20 12H4');
    expect(component.getIconPath('check')).toBe('M5 13l4 4L19 7');
    expect(component.getIconPath('x')).toBe('M6 18L18 6M6 6l12 12');
  });

  it('should return default icon path for unknown icons', () => {
    expect(component.getIconPath('unknown')).toBe('M12 4v16m8-8H4');
  });

  it('should have correct default icon position', () => {
    expect(component.iconPosition).toBe('left');
  });

  it('should apply correct icon position', () => {
    component.iconPosition = 'right';
    fixture.detectChanges();
    expect(component.iconPosition).toBe('right');
  });

  it('should have all required base classes', () => {
    const classes = buttonElement.nativeElement.className;
    expect(classes).toContain('inline-flex');
    expect(classes).toContain('items-center');
    expect(classes).toContain('justify-center');
    expect(classes).toContain('font-medium');
    expect(classes).toContain('rounded-lg');
    expect(classes).toContain('border');
    expect(classes).toContain('transition-all');
    expect(classes).toContain('duration-200');
    expect(classes).toContain('ease-in-out');
    expect(classes).toContain('focus:outline-none');
    expect(classes).toContain('focus:ring-2');
    expect(classes).toContain('focus:ring-offset-2');
    expect(classes).toContain('disabled:opacity-50');
    expect(classes).toContain('disabled:cursor-not-allowed');
    expect(classes).toContain('disabled:pointer-events-none');
    expect(classes).toContain('active:scale-95');
    expect(classes).toContain('transform');
  });

  it('should handle onClick method correctly', () => {
    spyOn(component.pressed, 'emit');
    const mockEvent = new MouseEvent('click');
    component.onClick(mockEvent);
    expect(component.pressed.emit).toHaveBeenCalledWith(mockEvent);
  });

  it('should not handle onClick when disabled', () => {
    component.disabled = true;
    spyOn(component.pressed, 'emit');
    const mockEvent = new MouseEvent('click');
    component.onClick(mockEvent);
    expect(component.pressed.emit).not.toHaveBeenCalled();
  });

  it('should not handle onClick when loading', () => {
    component.loading = true;
    spyOn(component.pressed, 'emit');
    const mockEvent = new MouseEvent('click');
    component.onClick(mockEvent);
    expect(component.pressed.emit).not.toHaveBeenCalled();
  });
});
