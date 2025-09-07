import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DebugElement } from '@angular/core';
import { By } from '@angular/platform-browser';
import { DividerComponent } from './divider';

describe('DividerComponent', () => {
  let component: DividerComponent;
  let fixture: ComponentFixture<DividerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DividerComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(DividerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render divider element', () => {
    const dividerElement = fixture.debugElement.query(By.css('.divider'));
    expect(dividerElement).toBeTruthy();
  });

  it('should have default values', () => {
    expect(component.orientation).toBe('horizontal');
    expect(component.variant).toBe('default');
    expect(component.text).toBe('');
  });

  it('should apply horizontal orientation classes', () => {
    component.orientation = 'horizontal';
    fixture.detectChanges();
    
    const dividerElement = fixture.debugElement.query(By.css('.divider'));
    expect(dividerElement.nativeElement.className).toContain('divider--horizontal');
  });

  it('should apply vertical orientation classes', () => {
    component.orientation = 'vertical';
    fixture.detectChanges();
    
    const dividerElement = fixture.debugElement.query(By.css('.divider'));
    expect(dividerElement.nativeElement.className).toContain('divider--vertical');
  });

  it('should apply default variant classes', () => {
    component.variant = 'default';
    fixture.detectChanges();
    
    const dividerElement = fixture.debugElement.query(By.css('.divider'));
    expect(dividerElement.nativeElement.className).toContain('divider--default');
  });

  it('should apply solid variant classes', () => {
    component.variant = 'solid';
    fixture.detectChanges();
    
    const dividerElement = fixture.debugElement.query(By.css('.divider'));
    expect(dividerElement.nativeElement.className).toContain('divider--solid');
  });

  it('should apply dashed variant classes', () => {
    component.variant = 'dashed';
    fixture.detectChanges();
    
    const dividerElement = fixture.debugElement.query(By.css('.divider'));
    expect(dividerElement.nativeElement.className).toContain('divider--dashed');
  });

  it('should apply dotted variant classes', () => {
    component.variant = 'dotted';
    fixture.detectChanges();
    
    const dividerElement = fixture.debugElement.query(By.css('.divider'));
    expect(dividerElement.nativeElement.className).toContain('divider--dotted');
  });

  it('should apply primary variant classes', () => {
    component.variant = 'primary';
    fixture.detectChanges();
    
    const dividerElement = fixture.debugElement.query(By.css('.divider'));
    expect(dividerElement.nativeElement.className).toContain('divider--primary');
  });

  it('should apply secondary variant classes', () => {
    component.variant = 'secondary';
    fixture.detectChanges();
    
    const dividerElement = fixture.debugElement.query(By.css('.divider'));
    expect(dividerElement.nativeElement.className).toContain('divider--secondary');
  });

  it('should apply success variant classes', () => {
    component.variant = 'success';
    fixture.detectChanges();
    
    const dividerElement = fixture.debugElement.query(By.css('.divider'));
    expect(dividerElement.nativeElement.className).toContain('divider--success');
  });

  it('should apply warning variant classes', () => {
    component.variant = 'warning';
    fixture.detectChanges();
    
    const dividerElement = fixture.debugElement.query(By.css('.divider'));
    expect(dividerElement.nativeElement.className).toContain('divider--warning');
  });

  it('should apply danger variant classes', () => {
    component.variant = 'danger';
    fixture.detectChanges();
    
    const dividerElement = fixture.debugElement.query(By.css('.divider'));
    expect(dividerElement.nativeElement.className).toContain('divider--danger');
  });

  it('should display text when provided', () => {
    component.text = 'OR';
    fixture.detectChanges();
    
    const textElement = fixture.debugElement.query(By.css('.divider__text'));
    expect(textElement).toBeTruthy();
    expect(textElement.nativeElement.textContent.trim()).toBe('OR');
  });

  it('should not display text when not provided', () => {
    component.text = '';
    fixture.detectChanges();
    
    const textElement = fixture.debugElement.query(By.css('.divider__text'));
    expect(textElement).toBeFalsy();
  });

  it('should apply with-text class when text is provided', () => {
    component.text = 'OR';
    fixture.detectChanges();
    
    const dividerElement = fixture.debugElement.query(By.css('.divider'));
    expect(dividerElement.nativeElement.className).toContain('divider--with-text');
  });

  it('should not apply with-text class when text is not provided', () => {
    component.text = '';
    fixture.detectChanges();
    
    const dividerElement = fixture.debugElement.query(By.css('.divider'));
    expect(dividerElement.nativeElement.className).not.toContain('divider--with-text');
  });

  it('should have correct text classes', () => {
    component.text = 'OR';
    fixture.detectChanges();
    
    const textElement = fixture.debugElement.query(By.css('.divider__text'));
    expect(textElement.nativeElement.className).toContain('divider__text');
  });

  it('should combine orientation and variant classes correctly', () => {
    component.orientation = 'vertical';
    component.variant = 'primary';
    fixture.detectChanges();
    
    const dividerElement = fixture.debugElement.query(By.css('.divider'));
    expect(dividerElement.nativeElement.className).toContain('divider--vertical');
    expect(dividerElement.nativeElement.className).toContain('divider--primary');
  });

  it('should combine all classes correctly when text is provided', () => {
    component.orientation = 'horizontal';
    component.variant = 'success';
    component.text = 'OR';
    fixture.detectChanges();
    
    const dividerElement = fixture.debugElement.query(By.css('.divider'));
    expect(dividerElement.nativeElement.className).toContain('divider--horizontal');
    expect(dividerElement.nativeElement.className).toContain('divider--success');
    expect(dividerElement.nativeElement.className).toContain('divider--with-text');
  });

  it('should have correct base divider class', () => {
    const dividerElement = fixture.debugElement.query(By.css('.divider'));
    expect(dividerElement.nativeElement.className).toContain('divider');
  });

  it('should handle multiple text values', () => {
    component.text = 'Custom Divider Text';
    fixture.detectChanges();
    
    const textElement = fixture.debugElement.query(By.css('.divider__text'));
    expect(textElement.nativeElement.textContent.trim()).toBe('Custom Divider Text');
  });

  it('should handle empty text value', () => {
    component.text = '';
    fixture.detectChanges();
    
    const textElement = fixture.debugElement.query(By.css('.divider__text'));
    expect(textElement).toBeFalsy();
  });

  it('should handle null text value', () => {
    component.text = null as any;
    fixture.detectChanges();
    
    const textElement = fixture.debugElement.query(By.css('.divider__text'));
    expect(textElement).toBeFalsy();
  });

  it('should handle undefined text value', () => {
    component.text = undefined as any;
    fixture.detectChanges();
    
    const textElement = fixture.debugElement.query(By.css('.divider__text'));
    expect(textElement).toBeFalsy();
  });
});


