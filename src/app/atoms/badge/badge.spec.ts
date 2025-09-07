import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DebugElement } from '@angular/core';
import { By } from '@angular/platform-browser';
import { BadgeComponent } from './badge.component';

describe('BadgeComponent', () => {
  let component: BadgeComponent;
  let fixture: ComponentFixture<BadgeComponent>;
  let badgeElement: DebugElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BadgeComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(BadgeComponent);
    component = fixture.componentInstance;
    component.label = 'Test Badge';
    fixture.detectChanges();
    badgeElement = fixture.debugElement.query(By.css('span'));
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render badge element', () => {
    expect(badgeElement.nativeElement.tagName).toBe('SPAN');
  });

  it('should display label text', () => {
    const labelElement = fixture.debugElement.query(By.css('.badge-label'));
    expect(labelElement.nativeElement.textContent.trim()).toBe('Test Badge');
  });

  it('should have default values', () => {
    expect(component.variant).toBe('default');
    expect(component.size).toBe('md');
    expect(component.style).toBe('solid');
    expect(component.disabled).toBe(false);
    expect(component.clickable).toBe(false);
    expect(component.removable).toBe(false);
  });

  it('should apply primary variant classes', () => {
    component.variant = 'primary';
    fixture.detectChanges();
    const classes = badgeElement.nativeElement.className;
    expect(classes).toContain('text-blue-900');
    expect(classes).toContain('bg-blue-100');
  });

  it('should apply secondary variant classes', () => {
    component.variant = 'secondary';
    fixture.detectChanges();
    const classes = badgeElement.nativeElement.className;
    expect(classes).toContain('text-gray-900');
    expect(classes).toContain('bg-gray-100');
  });

  it('should apply success variant classes', () => {
    component.variant = 'success';
    fixture.detectChanges();
    const classes = badgeElement.nativeElement.className;
    expect(classes).toContain('text-green-900');
    expect(classes).toContain('bg-green-100');
  });

  it('should apply warning variant classes', () => {
    component.variant = 'warning';
    fixture.detectChanges();
    const classes = badgeElement.nativeElement.className;
    expect(classes).toContain('text-yellow-900');
    expect(classes).toContain('bg-yellow-100');
  });

  it('should apply danger variant classes', () => {
    component.variant = 'danger';
    fixture.detectChanges();
    const classes = badgeElement.nativeElement.className;
    expect(classes).toContain('text-red-900');
    expect(classes).toContain('bg-red-100');
  });

  it('should apply info variant classes', () => {
    component.variant = 'info';
    fixture.detectChanges();
    const classes = badgeElement.nativeElement.className;
    expect(classes).toContain('text-cyan-900');
    expect(classes).toContain('bg-cyan-100');
  });

  it('should apply small size classes', () => {
    component.size = 'sm';
    fixture.detectChanges();
    const classes = badgeElement.nativeElement.className;
    expect(classes).toContain('px-2');
    expect(classes).toContain('py-0.5');
    expect(classes).toContain('text-xs');
  });

  it('should apply medium size classes', () => {
    component.size = 'md';
    fixture.detectChanges();
    const classes = badgeElement.nativeElement.className;
    expect(classes).toContain('px-2.5');
    expect(classes).toContain('py-1');
    expect(classes).toContain('text-sm');
  });

  it('should apply large size classes', () => {
    component.size = 'lg';
    fixture.detectChanges();
    const classes = badgeElement.nativeElement.className;
    expect(classes).toContain('px-3');
    expect(classes).toContain('py-1.5');
    expect(classes).toContain('text-base');
  });

  it('should apply solid style classes', () => {
    component.style = 'solid';
    component.variant = 'primary';
    fixture.detectChanges();
    const classes = badgeElement.nativeElement.className;
    expect(classes).toContain('text-white');
    expect(classes).toContain('bg-blue-600');
  });

  it('should apply outline style classes', () => {
    component.style = 'outline';
    component.variant = 'primary';
    fixture.detectChanges();
    const classes = badgeElement.nativeElement.className;
    expect(classes).toContain('text-blue-700');
    expect(classes).toContain('bg-transparent');
    expect(classes).toContain('border');
    expect(classes).toContain('border-blue-300');
  });

  it('should apply soft style classes', () => {
    component.style = 'soft';
    component.variant = 'primary';
    fixture.detectChanges();
    const classes = badgeElement.nativeElement.className;
    expect(classes).toContain('text-blue-700');
    expect(classes).toContain('bg-blue-50');
  });

  it('should apply clickable classes when clickable is true', () => {
    component.clickable = true;
    fixture.detectChanges();
    const classes = badgeElement.nativeElement.className;
    expect(classes).toContain('cursor-pointer');
    expect(classes).toContain('hover:scale-105');
    expect(classes).toContain('active:scale-95');
  });

  it('should apply disabled classes when disabled is true', () => {
    component.disabled = true;
    fixture.detectChanges();
    const classes = badgeElement.nativeElement.className;
    expect(classes).toContain('opacity-50');
    expect(classes).toContain('cursor-not-allowed');
    expect(classes).toContain('pointer-events-none');
  });

  it('should display remove button when removable is true', () => {
    component.removable = true;
    fixture.detectChanges();
    const removeButton = fixture.debugElement.query(By.css('.badge-remove-btn'));
    expect(removeButton).toBeTruthy();
  });

  it('should not display remove button when removable is false', () => {
    component.removable = false;
    fixture.detectChanges();
    const removeButton = fixture.debugElement.query(By.css('.badge-remove-btn'));
    expect(removeButton).toBeFalsy();
  });

  it('should display left icon when icon and iconPosition are set', () => {
    component.icon = 'check';
    component.iconPosition = 'left';
    fixture.detectChanges();
    const leftIcon = fixture.debugElement.query(By.css('svg'));
    expect(leftIcon).toBeTruthy();
  });

  it('should display right icon when icon and iconPosition are set', () => {
    component.icon = 'check';
    component.iconPosition = 'right';
    fixture.detectChanges();
    const rightIcon = fixture.debugElement.query(By.css('svg'));
    expect(rightIcon).toBeTruthy();
  });

  it('should emit click event when clicked and clickable', () => {
    spyOn(component.click, 'emit');
    component.clickable = true;
    fixture.detectChanges();
    
    badgeElement.triggerEventHandler('click', new Event('click'));
    expect(component.click.emit).toHaveBeenCalled();
  });

  it('should not emit click event when clicked and not clickable', () => {
    spyOn(component.click, 'emit');
    component.clickable = false;
    fixture.detectChanges();
    
    badgeElement.triggerEventHandler('click', new Event('click'));
    expect(component.click.emit).not.toHaveBeenCalled();
  });

  it('should not emit click event when clicked and disabled', () => {
    spyOn(component.click, 'emit');
    component.clickable = true;
    component.disabled = true;
    fixture.detectChanges();
    
    badgeElement.triggerEventHandler('click', new Event('click'));
    expect(component.click.emit).not.toHaveBeenCalled();
  });

  it('should emit remove event when remove button is clicked', () => {
    spyOn(component.remove, 'emit');
    component.removable = true;
    fixture.detectChanges();
    
    const removeButton = fixture.debugElement.query(By.css('.badge-remove-btn'));
    removeButton.triggerEventHandler('click', new Event('click'));
    expect(component.remove.emit).toHaveBeenCalled();
  });

  it('should not emit remove event when remove button is clicked and disabled', () => {
    spyOn(component.remove, 'emit');
    component.removable = true;
    component.disabled = true;
    fixture.detectChanges();
    
    const removeButton = fixture.debugElement.query(By.css('.badge-remove-btn'));
    removeButton.triggerEventHandler('click', new Event('click'));
    expect(component.remove.emit).not.toHaveBeenCalled();
  });

  it('should have correct aria attributes when clickable', () => {
    component.clickable = true;
    fixture.detectChanges();
    
    expect(badgeElement.nativeElement.getAttribute('role')).toBe('button');
    expect(badgeElement.nativeElement.getAttribute('tabindex')).toBe('0');
    expect(badgeElement.nativeElement.getAttribute('aria-label')).toBe('Test Badge');
  });

  it('should have correct aria attributes when not clickable', () => {
    component.clickable = false;
    fixture.detectChanges();
    
    expect(badgeElement.nativeElement.getAttribute('role')).toBeNull();
    expect(badgeElement.nativeElement.getAttribute('tabindex')).toBeNull();
    expect(badgeElement.nativeElement.getAttribute('aria-label')).toBe('Test Badge');
  });

  it('should have correct remove button aria attributes', () => {
    component.removable = true;
    fixture.detectChanges();
    
    const removeButton = fixture.debugElement.query(By.css('.badge-remove-btn'));
    expect(removeButton.nativeElement.getAttribute('aria-label')).toBe('Remove Test Badge');
  });

  it('should handle keyboard events when clickable', () => {
    spyOn(component.click, 'emit');
    component.clickable = true;
    fixture.detectChanges();
    
    const enterEvent = new KeyboardEvent('keydown', { key: 'Enter' });
    badgeElement.triggerEventHandler('keydown', enterEvent);
    expect(component.click.emit).toHaveBeenCalled();
    
    const spaceEvent = new KeyboardEvent('keydown', { key: ' ' });
    badgeElement.triggerEventHandler('keydown', spaceEvent);
    expect(component.click.emit).toHaveBeenCalledTimes(2);
  });

  it('should not handle keyboard events when not clickable', () => {
    spyOn(component.click, 'emit');
    component.clickable = false;
    fixture.detectChanges();
    
    const enterEvent = new KeyboardEvent('keydown', { key: 'Enter' });
    badgeElement.triggerEventHandler('keydown', enterEvent);
    expect(component.click.emit).not.toHaveBeenCalled();
  });

  it('should have all required base classes', () => {
    const classes = badgeElement.nativeElement.className;
    expect(classes).toContain('inline-flex');
    expect(classes).toContain('items-center');
    expect(classes).toContain('gap-1');
    expect(classes).toContain('font-medium');
    expect(classes).toContain('rounded-full');
    expect(classes).toContain('transition-all');
    expect(classes).toContain('duration-200');
    expect(classes).toContain('ease-in-out');
    expect(classes).toContain('focus:outline-none');
  });

  it('should get correct icon path for known icons', () => {
    expect(component.getIconPath('close')).toBe('M6 18L18 6M6 6l12 12');
    expect(component.getIconPath('check')).toBe('M5 13l4 4L19 7');
    expect(component.getIconPath('warning')).toBe('M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.34 16.5c-.77.833.192 2.5 1.732 2.5z');
  });

  it('should return default icon path for unknown icons', () => {
    expect(component.getIconPath('unknown')).toBe('M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z');
  });
});