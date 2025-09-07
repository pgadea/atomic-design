import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DebugElement } from '@angular/core';
import { By } from '@angular/platform-browser';
import { TagComponent } from './tag.component';

describe('TagComponent', () => {
  let component: TagComponent;
  let fixture: ComponentFixture<TagComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TagComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(TagComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render tag element', () => {
    const tagElement = fixture.debugElement.query(By.css('span'));
    expect(tagElement).toBeTruthy();
  });

  it('should have default values', () => {
    expect(component.text).toBe('');
    expect(component.variant).toBe('primary');
    expect(component.removable).toBe(false);
  });

  it('should display custom text', () => {
    component.text = 'Test Tag';
    fixture.detectChanges();
    
    const tagElement = fixture.debugElement.query(By.css('span'));
    expect(tagElement.nativeElement.textContent.trim()).toBe('Test Tag');
  });

  it('should apply primary variant classes', () => {
    component.variant = 'primary';
    fixture.detectChanges();
    
    const tagElement = fixture.debugElement.query(By.css('span'));
    expect(tagElement.nativeElement.className).toContain('bg-blue-100');
    expect(tagElement.nativeElement.className).toContain('text-blue-800');
    expect(tagElement.nativeElement.className).toContain('hover:bg-blue-200');
  });

  it('should apply secondary variant classes', () => {
    component.variant = 'secondary';
    fixture.detectChanges();
    
    const tagElement = fixture.debugElement.query(By.css('span'));
    expect(tagElement.nativeElement.className).toContain('bg-gray-100');
    expect(tagElement.nativeElement.className).toContain('text-gray-800');
    expect(tagElement.nativeElement.className).toContain('hover:bg-gray-200');
  });

  it('should apply success variant classes', () => {
    component.variant = 'success';
    fixture.detectChanges();
    
    const tagElement = fixture.debugElement.query(By.css('span'));
    expect(tagElement.nativeElement.className).toContain('bg-green-100');
    expect(tagElement.nativeElement.className).toContain('text-green-800');
    expect(tagElement.nativeElement.className).toContain('hover:bg-green-200');
  });

  it('should apply warning variant classes', () => {
    component.variant = 'warning';
    fixture.detectChanges();
    
    const tagElement = fixture.debugElement.query(By.css('span'));
    expect(tagElement.nativeElement.className).toContain('bg-yellow-100');
    expect(tagElement.nativeElement.className).toContain('text-yellow-800');
    expect(tagElement.nativeElement.className).toContain('hover:bg-yellow-200');
  });

  it('should apply danger variant classes', () => {
    component.variant = 'danger';
    fixture.detectChanges();
    
    const tagElement = fixture.debugElement.query(By.css('span'));
    expect(tagElement.nativeElement.className).toContain('bg-red-100');
    expect(tagElement.nativeElement.className).toContain('text-red-800');
    expect(tagElement.nativeElement.className).toContain('hover:bg-red-200');
  });

  it('should apply info variant classes', () => {
    component.variant = 'info';
    fixture.detectChanges();
    
    const tagElement = fixture.debugElement.query(By.css('span'));
    expect(tagElement.nativeElement.className).toContain('bg-cyan-100');
    expect(tagElement.nativeElement.className).toContain('text-cyan-800');
    expect(tagElement.nativeElement.className).toContain('hover:bg-cyan-200');
  });

  it('should display remove icon when removable is true', () => {
    component.removable = true;
    fixture.detectChanges();
    
    const removeIcon = fixture.debugElement.query(By.css('svg'));
    expect(removeIcon).toBeTruthy();
    expect(removeIcon.nativeElement.getAttribute('viewBox')).toBe('0 0 20 20');
  });

  it('should not display remove icon when removable is false', () => {
    component.removable = false;
    fixture.detectChanges();
    
    const removeIcon = fixture.debugElement.query(By.css('svg'));
    expect(removeIcon).toBeFalsy();
  });

  it('should have correct base classes', () => {
    const tagElement = fixture.debugElement.query(By.css('span'));
    expect(tagElement.nativeElement.className).toContain('inline-flex');
    expect(tagElement.nativeElement.className).toContain('items-center');
    expect(tagElement.nativeElement.className).toContain('px-3');
    expect(tagElement.nativeElement.className).toContain('py-1');
    expect(tagElement.nativeElement.className).toContain('rounded-full');
    expect(tagElement.nativeElement.className).toContain('text-xs');
    expect(tagElement.nativeElement.className).toContain('font-medium');
    expect(tagElement.nativeElement.className).toContain('cursor-pointer');
    expect(tagElement.nativeElement.className).toContain('transition-colors');
    expect(tagElement.nativeElement.className).toContain('duration-200');
  });

  it('should have correct remove icon classes', () => {
    component.removable = true;
    fixture.detectChanges();
    
    const removeIcon = fixture.debugElement.query(By.css('svg'));
    expect(removeIcon.nativeElement.className.baseVal).toContain('w-3');
    expect(removeIcon.nativeElement.className.baseVal).toContain('h-3');
    expect(removeIcon.nativeElement.className.baseVal).toContain('ml-1');
    expect(removeIcon.nativeElement.className.baseVal).toContain('cursor-pointer');
    expect(removeIcon.nativeElement.className.baseVal).toContain('hover:text-red-600');
  });

  it('should handle tag click', () => {
    spyOn(component, 'onTagClick');
    const tagElement = fixture.debugElement.query(By.css('span'));
    tagElement.nativeElement.click();
    expect(component.onTagClick).toHaveBeenCalled();
  });

  it('should handle remove click', () => {
    spyOn(component, 'onRemove');
    component.removable = true;
    fixture.detectChanges();
    
    const removeIcon = fixture.debugElement.query(By.css('svg'));
    const event = new Event('click');
    removeIcon.nativeElement.dispatchEvent(event);
    expect(component.onRemove).toHaveBeenCalledWith(event);
  });

  it('should stop propagation on remove click', () => {
    component.removable = true;
    fixture.detectChanges();
    
    const removeIcon = fixture.debugElement.query(By.css('svg'));
    const event = new Event('click');
    spyOn(event, 'stopPropagation');
    
    component.onRemove(event);
    expect(event.stopPropagation).toHaveBeenCalled();
  });

  it('should handle empty text', () => {
    component.text = '';
    fixture.detectChanges();
    
    const tagElement = fixture.debugElement.query(By.css('span'));
    expect(tagElement.nativeElement.textContent.trim()).toBe('');
  });

  it('should handle long text', () => {
    component.text = 'This is a very long tag text for testing purposes';
    fixture.detectChanges();
    
    const tagElement = fixture.debugElement.query(By.css('span'));
    expect(tagElement.nativeElement.textContent.trim()).toBe('This is a very long tag text for testing purposes');
  });

  it('should handle special characters in text', () => {
    component.text = 'Tag with @#$%^&*() characters';
    fixture.detectChanges();
    
    const tagElement = fixture.debugElement.query(By.css('span'));
    expect(tagElement.nativeElement.textContent.trim()).toBe('Tag with @#$%^&*() characters');
  });

  it('should handle numeric text', () => {
    component.text = '12345';
    fixture.detectChanges();
    
    const tagElement = fixture.debugElement.query(By.css('span'));
    expect(tagElement.nativeElement.textContent.trim()).toBe('12345');
  });

  it('should handle all variants correctly', () => {
    const variants = ['primary', 'secondary', 'success', 'warning', 'danger', 'info'] as const;
    
    variants.forEach(variant => {
      component.variant = variant;
      fixture.detectChanges();
      
      const tagElement = fixture.debugElement.query(By.css('span'));
      expect(tagElement.nativeElement.className).toContain(`bg-${variant === 'primary' ? 'blue' : variant === 'secondary' ? 'gray' : variant === 'success' ? 'green' : variant === 'warning' ? 'yellow' : variant === 'danger' ? 'red' : 'cyan'}-100`);
    });
  });

  it('should have correct remove icon path', () => {
    component.removable = true;
    fixture.detectChanges();
    
    const pathElement = fixture.debugElement.query(By.css('path'));
    expect(pathElement).toBeTruthy();
    expect(pathElement.nativeElement.getAttribute('fill-rule')).toBe('evenodd');
    expect(pathElement.nativeElement.getAttribute('clip-rule')).toBe('evenodd');
  });

  it('should handle multiple clicks correctly', () => {
    spyOn(component, 'onTagClick');
    const tagElement = fixture.debugElement.query(By.css('span'));
    
    tagElement.nativeElement.click();
    tagElement.nativeElement.click();
    tagElement.nativeElement.click();
    
    expect(component.onTagClick).toHaveBeenCalledTimes(3);
  });

  it('should handle multiple remove clicks correctly', () => {
    spyOn(component, 'onRemove');
    component.removable = true;
    fixture.detectChanges();
    
    const removeIcon = fixture.debugElement.query(By.css('svg'));
    
    removeIcon.triggerEventHandler('click', new Event('click'));
    removeIcon.triggerEventHandler('click', new Event('click'));
    removeIcon.triggerEventHandler('click', new Event('click'));
    
    expect(component.onRemove).toHaveBeenCalledTimes(3);
  });

  it('should maintain correct structure with removable icon', () => {
    component.text = 'Test Tag';
    component.removable = true;
    fixture.detectChanges();
    
    const tagElement = fixture.debugElement.query(By.css('span'));
    const removeIcon = fixture.debugElement.query(By.css('svg'));
    
    expect(tagElement.nativeElement.textContent.trim()).toBe('Test Tag');
    expect(removeIcon).toBeTruthy();
  });

  it('should maintain correct structure without removable icon', () => {
    component.text = 'Test Tag';
    component.removable = false;
    fixture.detectChanges();
    
    const tagElement = fixture.debugElement.query(By.css('span'));
    const removeIcon = fixture.debugElement.query(By.css('svg'));
    
    expect(tagElement.nativeElement.textContent.trim()).toBe('Test Tag');
    expect(removeIcon).toBeFalsy();
  });
});
