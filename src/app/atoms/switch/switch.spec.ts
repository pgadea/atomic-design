import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DebugElement } from '@angular/core';
import { By } from '@angular/platform-browser';
import { SwitchComponent } from './switch.component';

describe('SwitchComponent', () => {
  let component: SwitchComponent;
  let fixture: ComponentFixture<SwitchComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SwitchComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(SwitchComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render switch element', () => {
    const switchElement = fixture.debugElement.query(By.css('label'));
    expect(switchElement).toBeTruthy();
  });

  it('should render hidden input', () => {
    const inputElement = fixture.debugElement.query(By.css('input[type="checkbox"]'));
    expect(inputElement).toBeTruthy();
    expect(inputElement.nativeElement.className).toContain('sr-only');
  });

  it('should render switch track', () => {
    const trackElement = fixture.debugElement.query(By.css('.block.w-14.h-8.rounded-full'));
    expect(trackElement).toBeTruthy();
  });

  it('should render switch thumb', () => {
    const thumbElement = fixture.debugElement.query(By.css('.absolute.left-1.top-1.bg-white.w-6.h-6.rounded-full'));
    expect(thumbElement).toBeTruthy();
  });

  it('should have default values', () => {
    expect(component.checked).toBe(false);
    expect(component.label).toBe('');
    expect(component.disabled).toBe(false);
    expect(component.variant).toBe('primary');
  });

  it('should display custom label', () => {
    component.label = 'Test Switch';
    fixture.detectChanges();
    
    const labelElement = fixture.debugElement.query(By.css('span'));
    expect(labelElement.nativeElement.textContent.trim()).toBe('Test Switch');
  });

  it('should be checked when checked is true', () => {
    component.checked = true;
    fixture.detectChanges();
    
    const inputElement = fixture.debugElement.query(By.css('input[type="checkbox"]'));
    expect(inputElement.nativeElement.checked).toBe(true);
  });

  it('should not be checked when checked is false', () => {
    component.checked = false;
    fixture.detectChanges();
    
    const inputElement = fixture.debugElement.query(By.css('input[type="checkbox"]'));
    expect(inputElement.nativeElement.checked).toBe(false);
  });

  it('should be disabled when disabled is true', () => {
    component.disabled = true;
    fixture.detectChanges();
    
    const inputElement = fixture.debugElement.query(By.css('input[type="checkbox"]'));
    expect(inputElement.nativeElement.disabled).toBe(true);
  });

  it('should not be disabled when disabled is false', () => {
    component.disabled = false;
    fixture.detectChanges();
    
    const inputElement = fixture.debugElement.query(By.css('input[type="checkbox"]'));
    expect(inputElement.nativeElement.disabled).toBe(false);
  });

  it('should apply primary variant classes when checked', () => {
    component.checked = true;
    component.variant = 'primary';
    fixture.detectChanges();
    
    const trackElement = fixture.debugElement.query(By.css('.block.w-14.h-8.rounded-full'));
    expect(trackElement.nativeElement.className).toContain('bg-blue-500');
  });

  it('should apply success variant classes when checked', () => {
    component.checked = true;
    component.variant = 'success';
    fixture.detectChanges();
    
    const trackElement = fixture.debugElement.query(By.css('.block.w-14.h-8.rounded-full'));
    expect(trackElement.nativeElement.className).toContain('bg-green-500');
  });

  it('should apply warning variant classes when checked', () => {
    component.checked = true;
    component.variant = 'warning';
    fixture.detectChanges();
    
    const trackElement = fixture.debugElement.query(By.css('.block.w-14.h-8.rounded-full'));
    expect(trackElement.nativeElement.className).toContain('bg-yellow-500');
  });

  it('should apply danger variant classes when checked', () => {
    component.checked = true;
    component.variant = 'danger';
    fixture.detectChanges();
    
    const trackElement = fixture.debugElement.query(By.css('.block.w-14.h-8.rounded-full'));
    expect(trackElement.nativeElement.className).toContain('bg-red-500');
  });

  it('should apply gray background when not checked', () => {
    component.checked = false;
    fixture.detectChanges();
    
    const trackElement = fixture.debugElement.query(By.css('.block.w-14.h-8.rounded-full'));
    expect(trackElement.nativeElement.className).toContain('bg-gray-300');
  });

  it('should apply gray background when disabled', () => {
    component.disabled = true;
    fixture.detectChanges();
    
    const trackElement = fixture.debugElement.query(By.css('.block.w-14.h-8.rounded-full'));
    expect(trackElement.nativeElement.className).toContain('bg-gray-300');
  });

  it('should apply transform class when checked', () => {
    component.checked = true;
    fixture.detectChanges();
    
    const thumbElement = fixture.debugElement.query(By.css('.absolute.left-1.top-1.bg-white.w-6.h-6.rounded-full'));
    expect(thumbElement.nativeElement.className).toContain('transform');
    expect(thumbElement.nativeElement.className).toContain('translate-x-6');
  });

  it('should not apply translate-x-6 class when not checked', () => {
    component.checked = false;
    fixture.detectChanges();
    
    const thumbElement = fixture.debugElement.query(By.css('.absolute.left-1.top-1.bg-white.w-6.h-6.rounded-full'));
    expect(thumbElement.nativeElement.className).not.toContain('translate-x-6');
  });

  it('should apply disabled label classes when disabled', () => {
    component.disabled = true;
    fixture.detectChanges();
    
    const labelElement = fixture.debugElement.query(By.css('span'));
    expect(labelElement.nativeElement.className).toContain('text-gray-400');
  });

  it('should apply normal label classes when not disabled', () => {
    component.disabled = false;
    fixture.detectChanges();
    
    const labelElement = fixture.debugElement.query(By.css('span'));
    expect(labelElement.nativeElement.className).toContain('text-gray-700');
  });

  it('should emit toggle event when toggled', () => {
    spyOn(component.toggle, 'emit');
    component.checked = false;
    component.onToggle();
    expect(component.toggle.emit).toHaveBeenCalledWith(true);
  });

  it('should not emit toggle event when disabled', () => {
    spyOn(component.toggle, 'emit');
    component.disabled = true;
    component.onToggle();
    expect(component.toggle.emit).not.toHaveBeenCalled();
  });

  it('should toggle checked state when toggled', () => {
    component.checked = false;
    component.onToggle();
    expect(component.checked).toBe(true);
    
    component.onToggle();
    expect(component.checked).toBe(false);
  });

  it('should not toggle checked state when disabled', () => {
    component.checked = false;
    component.disabled = true;
    component.onToggle();
    expect(component.checked).toBe(false);
  });

  it('should have correct base classes', () => {
    const switchElement = fixture.debugElement.query(By.css('label'));
    expect(switchElement.nativeElement.className).toContain('flex');
    expect(switchElement.nativeElement.className).toContain('items-center');
    expect(switchElement.nativeElement.className).toContain('cursor-pointer');
  });

  it('should have correct track classes', () => {
    const trackElement = fixture.debugElement.query(By.css('.block.w-14.h-8.rounded-full'));
    expect(trackElement.nativeElement.className).toContain('block');
    expect(trackElement.nativeElement.className).toContain('w-14');
    expect(trackElement.nativeElement.className).toContain('h-8');
    expect(trackElement.nativeElement.className).toContain('rounded-full');
    expect(trackElement.nativeElement.className).toContain('transition-colors');
    expect(trackElement.nativeElement.className).toContain('duration-200');
    expect(trackElement.nativeElement.className).toContain('ease-in-out');
  });

  it('should have correct thumb classes', () => {
    const thumbElement = fixture.debugElement.query(By.css('.absolute.left-1.top-1.bg-white.w-6.h-6.rounded-full'));
    expect(thumbElement.nativeElement.className).toContain('absolute');
    expect(thumbElement.nativeElement.className).toContain('left-1');
    expect(thumbElement.nativeElement.className).toContain('top-1');
    expect(thumbElement.nativeElement.className).toContain('bg-white');
    expect(thumbElement.nativeElement.className).toContain('w-6');
    expect(thumbElement.nativeElement.className).toContain('h-6');
    expect(thumbElement.nativeElement.className).toContain('rounded-full');
    expect(thumbElement.nativeElement.className).toContain('transition-transform');
    expect(thumbElement.nativeElement.className).toContain('duration-200');
    expect(thumbElement.nativeElement.className).toContain('ease-in-out');
  });

  it('should have correct label classes', () => {
    const labelElement = fixture.debugElement.query(By.css('span'));
    expect(labelElement.nativeElement.className).toContain('ml-3');
    expect(labelElement.nativeElement.className).toContain('text-sm');
    expect(labelElement.nativeElement.className).toContain('font-medium');
  });

  it('should handle multiple toggles correctly', () => {
    spyOn(component.toggle, 'emit');
    component.checked = false;
    
    component.onToggle();
    expect(component.checked).toBe(true);
    expect(component.toggle.emit).toHaveBeenCalledWith(true);
    
    component.onToggle();
    expect(component.checked).toBe(false);
    expect(component.toggle.emit).toHaveBeenCalledWith(false);
  });

  it('should handle different variants correctly', () => {
    const variants = ['primary', 'success', 'warning', 'danger'] as const;
    
    variants.forEach(variant => {
      component.variant = variant;
      component.checked = true;
      fixture.detectChanges();
      
      const trackElement = fixture.debugElement.query(By.css('.block.w-14.h-8.rounded-full'));
      expect(trackElement.nativeElement.className).toContain(`bg-${variant === 'primary' ? 'blue' : variant === 'success' ? 'green' : variant === 'warning' ? 'yellow' : 'red'}-500`);
    });
  });

  it('should handle empty label', () => {
    component.label = '';
    fixture.detectChanges();
    
    const labelElement = fixture.debugElement.query(By.css('span'));
    expect(labelElement.nativeElement.textContent.trim()).toBe('');
  });

  it('should handle long label', () => {
    component.label = 'This is a very long label for testing purposes';
    fixture.detectChanges();
    
    const labelElement = fixture.debugElement.query(By.css('span'));
    expect(labelElement.nativeElement.textContent.trim()).toBe('This is a very long label for testing purposes');
  });
});
