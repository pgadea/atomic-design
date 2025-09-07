import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DebugElement } from '@angular/core';
import { By } from '@angular/platform-browser';

import { IconComponent, IconVariant, IconSize, IconStyle } from './icon.component';

describe('IconComponent', () => {
  let component: IconComponent;
  let fixture: ComponentFixture<IconComponent>;
  let iconElement: DebugElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IconComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IconComponent);
    component = fixture.componentInstance;
    iconElement = fixture.debugElement.query(By.css('svg'));
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render SVG element', () => {
    expect(iconElement).toBeTruthy();
    expect(iconElement.nativeElement.tagName).toBe('svg');
  });

  it('should have default name', () => {
    expect(component.name).toBe('home');
  });

  it('should apply custom name', () => {
    component.name = 'search';
    fixture.detectChanges();
    expect(component.name).toBe('search');
  });

  it('should have default variant', () => {
    expect(component.variant).toBe('default');
  });

  it('should apply primary variant classes', () => {
    component.variant = 'primary';
    fixture.detectChanges();
    const classes = iconElement.nativeElement.className.baseVal;
    expect(classes).toContain('text-blue-600');
  });

  it('should apply secondary variant classes', () => {
    component.variant = 'secondary';
    fixture.detectChanges();
    const classes = iconElement.nativeElement.className.baseVal;
    expect(classes).toContain('text-gray-600');
  });

  it('should apply success variant classes', () => {
    component.variant = 'success';
    fixture.detectChanges();
    const classes = iconElement.nativeElement.className.baseVal;
    expect(classes).toContain('text-green-600');
  });

  it('should apply warning variant classes', () => {
    component.variant = 'warning';
    fixture.detectChanges();
    const classes = iconElement.nativeElement.className.baseVal;
    expect(classes).toContain('text-yellow-600');
  });

  it('should apply danger variant classes', () => {
    component.variant = 'danger';
    fixture.detectChanges();
    const classes = iconElement.nativeElement.className.baseVal;
    expect(classes).toContain('text-red-600');
  });

  it('should apply info variant classes', () => {
    component.variant = 'info';
    fixture.detectChanges();
    const classes = iconElement.nativeElement.className.baseVal;
    expect(classes).toContain('text-blue-500');
  });

  it('should have default size', () => {
    expect(component.size).toBe('md');
  });

  it('should apply extra small size classes', () => {
    component.size = 'xs';
    fixture.detectChanges();
    const classes = iconElement.nativeElement.className.baseVal;
    expect(classes).toContain('w-3');
    expect(classes).toContain('h-3');
  });

  it('should apply small size classes', () => {
    component.size = 'sm';
    fixture.detectChanges();
    const classes = iconElement.nativeElement.className.baseVal;
    expect(classes).toContain('w-4');
    expect(classes).toContain('h-4');
  });

  it('should apply large size classes', () => {
    component.size = 'lg';
    fixture.detectChanges();
    const classes = iconElement.nativeElement.className.baseVal;
    expect(classes).toContain('w-6');
    expect(classes).toContain('h-6');
  });

  it('should apply extra large size classes', () => {
    component.size = 'xl';
    fixture.detectChanges();
    const classes = iconElement.nativeElement.className.baseVal;
    expect(classes).toContain('w-8');
    expect(classes).toContain('h-8');
  });

  it('should apply 2xl size classes', () => {
    component.size = '2xl';
    fixture.detectChanges();
    const classes = iconElement.nativeElement.className.baseVal;
    expect(classes).toContain('w-10');
    expect(classes).toContain('h-10');
  });

  it('should apply 3xl size classes', () => {
    component.size = '3xl';
    fixture.detectChanges();
    const classes = iconElement.nativeElement.className.baseVal;
    expect(classes).toContain('w-12');
    expect(classes).toContain('h-12');
  });

  it('should have default style', () => {
    expect(component.style).toBe('outline');
  });

  it('should apply solid style classes', () => {
    component.style = 'solid';
    fixture.detectChanges();
    const classes = iconElement.nativeElement.className.baseVal;
    expect(classes).toContain('fill-current');
  });

  it('should apply duotone style classes', () => {
    component.style = 'duotone';
    fixture.detectChanges();
    const classes = iconElement.nativeElement.className.baseVal;
    expect(classes).toContain('fill-current');
    expect(classes).toContain('opacity-75');
  });

  it('should not be disabled by default', () => {
    expect(component.disabled).toBeFalsy();
  });

  it('should be disabled when disabled property is true', () => {
    component.disabled = true;
    fixture.detectChanges();
    expect(component.disabled).toBeTruthy();
    const classes = iconElement.nativeElement.className.baseVal;
    expect(classes).toContain('opacity-50');
    expect(classes).toContain('cursor-not-allowed');
  });

  it('should not be clickable by default', () => {
    expect(component.clickable).toBeFalsy();
  });

  it('should be clickable when clickable property is true', () => {
    component.clickable = true;
    fixture.detectChanges();
    expect(component.clickable).toBeTruthy();
    const classes = iconElement.nativeElement.className.baseVal;
    expect(classes).toContain('cursor-pointer');
    expect(classes).toContain('hover:scale-110');
    expect(classes).toContain('active:scale-95');
  });

  it('should not be animated by default', () => {
    expect(component.animated).toBeFalsy();
  });

  it('should apply spin animation when spin is true', () => {
    component.spin = true;
    fixture.detectChanges();
    expect(component.spin).toBeTruthy();
    const classes = iconElement.nativeElement.className.baseVal;
    expect(classes).toContain('animate-spin');
  });

  it('should apply pulse animation when pulse is true', () => {
    component.pulse = true;
    fixture.detectChanges();
    expect(component.pulse).toBeTruthy();
    const classes = iconElement.nativeElement.className.baseVal;
    expect(classes).toContain('animate-pulse');
  });

  it('should apply bounce animation when bounce is true', () => {
    component.bounce = true;
    fixture.detectChanges();
    expect(component.bounce).toBeTruthy();
    const classes = iconElement.nativeElement.className.baseVal;
    expect(classes).toContain('animate-bounce');
  });

  it('should apply shake animation when shake is true', () => {
    component.shake = true;
    fixture.detectChanges();
    expect(component.shake).toBeTruthy();
    const classes = iconElement.nativeElement.className.baseVal;
    expect(classes).toContain('animate-shake');
  });

  it('should apply flip animation when flip is true', () => {
    component.flip = true;
    fixture.detectChanges();
    expect(component.flip).toBeTruthy();
    const classes = iconElement.nativeElement.className.baseVal;
    expect(classes).toContain('animate-flip');
  });

  it('should emit click event when clicked and clickable', () => {
    component.clickable = true;
    fixture.detectChanges();
    spyOn(component.click, 'emit');
    component.onIconClick(new Event('click'));
    expect(component.click.emit).toHaveBeenCalled();
  });

  it('should not emit click event when not clickable', () => {
    component.clickable = false;
    fixture.detectChanges();
    spyOn(component.click, 'emit');
    component.onIconClick(new Event('click'));
    expect(component.click.emit).not.toHaveBeenCalled();
  });

  it('should not emit click event when disabled', () => {
    component.clickable = true;
    component.disabled = true;
    fixture.detectChanges();
    spyOn(component.click, 'emit');
    component.onIconClick(new Event('click'));
    expect(component.click.emit).not.toHaveBeenCalled();
  });

  it('should return correct icon path for known icons', () => {
    expect(component.getIconPath('home')).toBe('M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6');
    expect(component.getIconPath('search')).toBe('M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z');
    expect(component.getIconPath('plus')).toBe('M12 4v16m8-8H4');
  });

  it('should return default icon path for unknown icons', () => {
    expect(component.getIconPath('unknown')).toBe('M12 6v6m0 0v6m0-6h6m-6 0H6');
  });

  it('should return correct stroke width for outline style', () => {
    component.style = 'outline';
    expect(component.strokeWidth).toBe('2');
  });

  it('should return correct stroke width for solid style', () => {
    component.style = 'solid';
    expect(component.strokeWidth).toBe('0');
  });

  it('should return correct stroke width for duotone style', () => {
    component.style = 'duotone';
    expect(component.strokeWidth).toBe('1.5');
  });

  it('should return correct fill rule for solid style', () => {
    component.style = 'solid';
    expect(component.fillRule).toBe('nonzero');
  });

  it('should return correct fill rule for non-solid style', () => {
    component.style = 'outline';
    expect(component.fillRule).toBe('evenodd');
  });

  it('should have all required base classes', () => {
    const classes = iconElement.nativeElement.className.baseVal;
    expect(classes).toContain('inline-block');
    expect(classes).toContain('transition-all');
    expect(classes).toContain('duration-200');
    expect(classes).toContain('ease-in-out');
    expect(classes).toContain('select-none');
  });

  it('should handle onIconClick method correctly', () => {
    component.clickable = true;
    spyOn(component.click, 'emit');
    const mockEvent = new Event('click');
    component.onIconClick(mockEvent);
    expect(component.click.emit).toHaveBeenCalled();
  });

  it('should not handle onIconClick when not clickable', () => {
    component.clickable = false;
    spyOn(component.click, 'emit');
    const mockEvent = new Event('click');
    component.onIconClick(mockEvent);
    expect(component.click.emit).not.toHaveBeenCalled();
  });

  it('should not handle onIconClick when disabled', () => {
    component.clickable = true;
    component.disabled = true;
    spyOn(component.click, 'emit');
    const mockEvent = new Event('click');
    component.onIconClick(mockEvent);
    expect(component.click.emit).not.toHaveBeenCalled();
  });

  it('should handle onKeyDown method correctly for Enter key', () => {
    component.clickable = true;
    spyOn(component.click, 'emit');
    const mockEvent = new KeyboardEvent('keydown', { key: 'Enter' });
    component.onKeyDown(mockEvent);
    expect(component.click.emit).toHaveBeenCalled();
  });

  it('should handle onKeyDown method correctly for Space key', () => {
    component.clickable = true;
    spyOn(component.click, 'emit');
    const mockEvent = new KeyboardEvent('keydown', { key: ' ' });
    component.onKeyDown(mockEvent);
    expect(component.click.emit).toHaveBeenCalled();
  });

  it('should not handle onKeyDown for other keys', () => {
    component.clickable = true;
    spyOn(component.click, 'emit');
    const mockEvent = new KeyboardEvent('keydown', { key: 'Escape' });
    component.onKeyDown(mockEvent);
    expect(component.click.emit).not.toHaveBeenCalled();
  });

  it('should not handle onKeyDown when not clickable', () => {
    component.clickable = false;
    spyOn(component.click, 'emit');
    const mockEvent = new KeyboardEvent('keydown', { key: 'Enter' });
    component.onKeyDown(mockEvent);
    expect(component.click.emit).not.toHaveBeenCalled();
  });

  it('should not handle onKeyDown when disabled', () => {
    component.clickable = true;
    component.disabled = true;
    spyOn(component.click, 'emit');
    const mockEvent = new KeyboardEvent('keydown', { key: 'Enter' });
    component.onKeyDown(mockEvent);
    expect(component.click.emit).not.toHaveBeenCalled();
  });
});
