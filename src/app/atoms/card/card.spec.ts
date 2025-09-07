import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DebugElement } from '@angular/core';
import { By } from '@angular/platform-browser';
import { CardComponent } from './card.component';

describe('CardComponent', () => {
  let component: CardComponent;
  let fixture: ComponentFixture<CardComponent>;
  let cardElement: DebugElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CardComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(CardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    cardElement = fixture.debugElement.query(By.css('div'));
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render card element', () => {
    expect(cardElement.nativeElement.tagName).toBe('DIV');
  });

  it('should have default values', () => {
    expect(component.title).toBe('');
    expect(component.subtitle).toBe('');
    expect(component.variant).toBe('default');
    expect(component.size).toBe('md');
    expect(component.clickable).toBe(false);
    expect(component.disabled).toBe(false);
    expect(component.loading).toBe(false);
    expect(component.showHeader).toBe(true);
    expect(component.showFooter).toBe(false);
    expect(component.footerContent).toBe('');
  });

  it('should display title when provided', () => {
    component.title = 'Test Title';
    fixture.detectChanges();
    
    const titleElement = fixture.debugElement.query(By.css('.card-title'));
    expect(titleElement).toBeTruthy();
    expect(titleElement.nativeElement.textContent.trim()).toBe('Test Title');
  });

  it('should display subtitle when provided', () => {
    component.subtitle = 'Test Subtitle';
    fixture.detectChanges();
    
    const subtitleElement = fixture.debugElement.query(By.css('.card-subtitle'));
    expect(subtitleElement).toBeTruthy();
    expect(subtitleElement.nativeElement.textContent.trim()).toBe('Test Subtitle');
  });

  it('should display image when provided', () => {
    component.image = 'https://example.com/image.jpg';
    component.imageAlt = 'Test Image';
    fixture.detectChanges();
    
    const imageElement = fixture.debugElement.query(By.css('img'));
    expect(imageElement).toBeTruthy();
    expect(imageElement.nativeElement.src).toBe('https://example.com/image.jpg');
    expect(imageElement.nativeElement.alt).toBe('Test Image');
  });

  it('should not display image when not provided', () => {
    component.image = '';
    fixture.detectChanges();
    
    const imageElement = fixture.debugElement.query(By.css('img'));
    expect(imageElement).toBeFalsy();
  });

  it('should display footer when showFooter is true', () => {
    component.showFooter = true;
    component.footerContent = 'Footer Content';
    fixture.detectChanges();
    
    const footerElement = fixture.debugElement.query(By.css('.card-footer'));
    expect(footerElement).toBeTruthy();
    
    const footerContentElement = fixture.debugElement.query(By.css('.card-footer-content'));
    expect(footerContentElement).toBeTruthy();
    expect(footerContentElement.nativeElement.textContent.trim()).toBe('Footer Content');
  });

  it('should not display footer when showFooter is false', () => {
    component.showFooter = false;
    fixture.detectChanges();
    
    const footerElement = fixture.debugElement.query(By.css('.card-footer'));
    expect(footerElement).toBeFalsy();
  });

  it('should apply elevated variant classes', () => {
    component.variant = 'elevated';
    fixture.detectChanges();
    
    const classes = cardElement.nativeElement.className;
    expect(classes).toContain('bg-white');
    expect(classes).toContain('shadow-lg');
    expect(classes).toContain('hover:shadow-xl');
  });

  it('should apply outlined variant classes', () => {
    component.variant = 'outlined';
    fixture.detectChanges();
    
    const classes = cardElement.nativeElement.className;
    expect(classes).toContain('bg-white');
    expect(classes).toContain('border-2');
    expect(classes).toContain('border-gray-300');
  });

  it('should apply filled variant classes', () => {
    component.variant = 'filled';
    fixture.detectChanges();
    
    const classes = cardElement.nativeElement.className;
    expect(classes).toContain('bg-gray-50');
    expect(classes).toContain('border');
    expect(classes).toContain('border-gray-200');
  });

  it('should apply small size classes', () => {
    component.size = 'sm';
    fixture.detectChanges();
    
    const classes = cardElement.nativeElement.className;
    expect(classes).toContain('rounded-lg');
  });

  it('should apply medium size classes', () => {
    component.size = 'md';
    fixture.detectChanges();
    
    const classes = cardElement.nativeElement.className;
    expect(classes).toContain('rounded-xl');
  });

  it('should apply large size classes', () => {
    component.size = 'lg';
    fixture.detectChanges();
    
    const classes = cardElement.nativeElement.className;
    expect(classes).toContain('rounded-2xl');
  });

  it('should apply clickable classes when clickable is true', () => {
    component.clickable = true;
    fixture.detectChanges();
    
    const classes = cardElement.nativeElement.className;
    expect(classes).toContain('cursor-pointer');
    expect(classes).toContain('hover:scale-105');
  });

  it('should apply disabled classes when disabled is true', () => {
    component.disabled = true;
    fixture.detectChanges();
    
    const classes = cardElement.nativeElement.className;
    expect(classes).toContain('opacity-50');
    expect(classes).toContain('cursor-not-allowed');
    expect(classes).toContain('pointer-events-none');
  });

  it('should apply loading classes when loading is true', () => {
    component.loading = true;
    fixture.detectChanges();
    
    const classes = cardElement.nativeElement.className;
    expect(classes).toContain('animate-pulse');
  });

  it('should display loading overlay when loading is true', () => {
    component.loading = true;
    fixture.detectChanges();
    
    const loadingOverlay = fixture.debugElement.query(By.css('.card-loading-overlay'));
    expect(loadingOverlay).toBeTruthy();
    
    const loadingSpinner = fixture.debugElement.query(By.css('.card-loading-spinner'));
    expect(loadingSpinner).toBeTruthy();
  });

  it('should not display loading overlay when loading is false', () => {
    component.loading = false;
    fixture.detectChanges();
    
    const loadingOverlay = fixture.debugElement.query(By.css('.card-loading-overlay'));
    expect(loadingOverlay).toBeFalsy();
  });

  it('should emit click event when clicked and clickable', () => {
    spyOn(component.click, 'emit');
    component.clickable = true;
    fixture.detectChanges();
    
    cardElement.triggerEventHandler('click', new Event('click'));
    expect(component.click.emit).toHaveBeenCalled();
  });

  it('should not emit click event when clicked and not clickable', () => {
    spyOn(component.click, 'emit');
    component.clickable = false;
    fixture.detectChanges();
    
    cardElement.triggerEventHandler('click', new Event('click'));
    expect(component.click.emit).not.toHaveBeenCalled();
  });

  it('should not emit click event when clicked and disabled', () => {
    spyOn(component.click, 'emit');
    component.clickable = true;
    component.disabled = true;
    fixture.detectChanges();
    
    cardElement.triggerEventHandler('click', new Event('click'));
    expect(component.click.emit).not.toHaveBeenCalled();
  });

  it('should not emit click event when clicked and loading', () => {
    spyOn(component.click, 'emit');
    component.clickable = true;
    component.loading = true;
    fixture.detectChanges();
    
    cardElement.triggerEventHandler('click', new Event('click'));
    expect(component.click.emit).not.toHaveBeenCalled();
  });

  it('should have correct aria attributes when clickable', () => {
    component.clickable = true;
    fixture.detectChanges();
    
    expect(cardElement.nativeElement.getAttribute('role')).toBe('button');
    expect(cardElement.nativeElement.getAttribute('tabindex')).toBe('0');
  });

  it('should have correct aria attributes when not clickable', () => {
    component.clickable = false;
    fixture.detectChanges();
    
    expect(cardElement.nativeElement.getAttribute('role')).toBeNull();
    expect(cardElement.nativeElement.getAttribute('tabindex')).toBeNull();
  });

  it('should handle keyboard events when clickable', () => {
    spyOn(component.click, 'emit');
    component.clickable = true;
    fixture.detectChanges();
    
    const enterEvent = new KeyboardEvent('keydown', { key: 'Enter' });
    cardElement.triggerEventHandler('keydown', enterEvent);
    expect(component.click.emit).toHaveBeenCalled();
    
    const spaceEvent = new KeyboardEvent('keydown', { key: ' ' });
    cardElement.triggerEventHandler('keydown', spaceEvent);
    expect(component.click.emit).toHaveBeenCalledTimes(2);
  });

  it('should not handle keyboard events when not clickable', () => {
    spyOn(component.click, 'emit');
    component.clickable = false;
    fixture.detectChanges();
    
    const enterEvent = new KeyboardEvent('keydown', { key: 'Enter' });
    cardElement.triggerEventHandler('keydown', enterEvent);
    expect(component.click.emit).not.toHaveBeenCalled();
  });

  it('should have all required base classes', () => {
    const classes = cardElement.nativeElement.className;
    expect(classes).toContain('card');
    expect(classes).toContain('overflow-hidden');
    expect(classes).toContain('transition-all');
    expect(classes).toContain('duration-300');
    expect(classes).toContain('ease-in-out');
  });

  it('should not show header when showHeader is false', () => {
    component.showHeader = false;
    component.title = 'Test Title';
    fixture.detectChanges();
    
    const headerElement = fixture.debugElement.query(By.css('.card-header'));
    expect(headerElement).toBeFalsy();
  });

  it('should not show header when no title or subtitle', () => {
    component.showHeader = true;
    component.title = '';
    component.subtitle = '';
    fixture.detectChanges();
    
    const headerElement = fixture.debugElement.query(By.css('.card-header'));
    expect(headerElement).toBeFalsy();
  });
});