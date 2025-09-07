import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DebugElement } from '@angular/core';
import { By } from '@angular/platform-browser';
import { ProgressBarComponent } from './progress-bar';

describe('ProgressBarComponent', () => {
  let component: ProgressBarComponent;
  let fixture: ComponentFixture<ProgressBarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProgressBarComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(ProgressBarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render progress bar element', () => {
    const progressBarElement = fixture.debugElement.query(By.css('.progress-bar'));
    expect(progressBarElement).toBeTruthy();
  });

  it('should render progress bar container', () => {
    const containerElement = fixture.debugElement.query(By.css('.progress-bar__container'));
    expect(containerElement).toBeTruthy();
  });

  it('should render progress bar fill', () => {
    const fillElement = fixture.debugElement.query(By.css('.progress-bar__fill'));
    expect(fillElement).toBeTruthy();
  });

  it('should have default values', () => {
    expect(component.progress).toBe(0);
    expect(component.variant).toBe('default');
    expect(component.size).toBe('md');
    expect(component.showLabel).toBe(false);
    expect(component.animated).toBe(false);
  });

  it('should display custom progress value', () => {
    component.progress = 75;
    fixture.detectChanges();
    
    const fillElement = fixture.debugElement.query(By.css('.progress-bar__fill'));
    expect(fillElement.nativeElement.style.width).toBe('75%');
  });

  it('should display progress label when showLabel is true', () => {
    component.progress = 50;
    component.showLabel = true;
    fixture.detectChanges();
    
    const labelElement = fixture.debugElement.query(By.css('.progress-bar__label'));
    expect(labelElement).toBeTruthy();
    expect(labelElement.nativeElement.textContent.trim()).toBe('50%');
  });

  it('should not display progress label when showLabel is false', () => {
    component.showLabel = false;
    fixture.detectChanges();
    
    const labelElement = fixture.debugElement.query(By.css('.progress-bar__label'));
    expect(labelElement).toBeFalsy();
  });

  it('should apply default variant classes', () => {
    component.variant = 'default';
    fixture.detectChanges();
    
    const fillElement = fixture.debugElement.query(By.css('.progress-bar__fill'));
    expect(fillElement.nativeElement.className).toContain('progress-bar__fill--default');
  });

  it('should apply primary variant classes', () => {
    component.variant = 'primary';
    fixture.detectChanges();
    
    const fillElement = fixture.debugElement.query(By.css('.progress-bar__fill'));
    expect(fillElement.nativeElement.className).toContain('progress-bar__fill--primary');
  });

  it('should apply secondary variant classes', () => {
    component.variant = 'secondary';
    fixture.detectChanges();
    
    const fillElement = fixture.debugElement.query(By.css('.progress-bar__fill'));
    expect(fillElement.nativeElement.className).toContain('progress-bar__fill--secondary');
  });

  it('should apply success variant classes', () => {
    component.variant = 'success';
    fixture.detectChanges();
    
    const fillElement = fixture.debugElement.query(By.css('.progress-bar__fill'));
    expect(fillElement.nativeElement.className).toContain('progress-bar__fill--success');
  });

  it('should apply warning variant classes', () => {
    component.variant = 'warning';
    fixture.detectChanges();
    
    const fillElement = fixture.debugElement.query(By.css('.progress-bar__fill'));
    expect(fillElement.nativeElement.className).toContain('progress-bar__fill--warning');
  });

  it('should apply danger variant classes', () => {
    component.variant = 'danger';
    fixture.detectChanges();
    
    const fillElement = fixture.debugElement.query(By.css('.progress-bar__fill'));
    expect(fillElement.nativeElement.className).toContain('progress-bar__fill--danger');
  });

  it('should apply small size classes', () => {
    component.size = 'sm';
    fixture.detectChanges();
    
    const fillElement = fixture.debugElement.query(By.css('.progress-bar__fill'));
    expect(fillElement.nativeElement.className).toContain('progress-bar__fill--sm');
  });

  it('should apply medium size classes', () => {
    component.size = 'md';
    fixture.detectChanges();
    
    const fillElement = fixture.debugElement.query(By.css('.progress-bar__fill'));
    expect(fillElement.nativeElement.className).toContain('progress-bar__fill--md');
  });

  it('should apply large size classes', () => {
    component.size = 'lg';
    fixture.detectChanges();
    
    const fillElement = fixture.debugElement.query(By.css('.progress-bar__fill'));
    expect(fillElement.nativeElement.className).toContain('progress-bar__fill--lg');
  });

  it('should apply animated classes when animated is true', () => {
    component.animated = true;
    fixture.detectChanges();
    
    const fillElement = fixture.debugElement.query(By.css('.progress-bar__fill'));
    expect(fillElement.nativeElement.className).toContain('progress-bar__fill--animated');
  });

  it('should not apply animated classes when animated is false', () => {
    component.animated = false;
    fixture.detectChanges();
    
    const fillElement = fixture.debugElement.query(By.css('.progress-bar__fill'));
    expect(fillElement.nativeElement.className).not.toContain('progress-bar__fill--animated');
  });

  it('should combine variant and size classes correctly', () => {
    component.variant = 'success';
    component.size = 'lg';
    fixture.detectChanges();
    
    const fillElement = fixture.debugElement.query(By.css('.progress-bar__fill'));
    expect(fillElement.nativeElement.className).toContain('progress-bar__fill--success');
    expect(fillElement.nativeElement.className).toContain('progress-bar__fill--lg');
  });

  it('should combine all classes correctly', () => {
    component.variant = 'primary';
    component.size = 'sm';
    component.animated = true;
    fixture.detectChanges();
    
    const fillElement = fixture.debugElement.query(By.css('.progress-bar__fill'));
    expect(fillElement.nativeElement.className).toContain('progress-bar__fill--primary');
    expect(fillElement.nativeElement.className).toContain('progress-bar__fill--sm');
    expect(fillElement.nativeElement.className).toContain('progress-bar__fill--animated');
  });

  it('should have correct base classes', () => {
    const progressBarElement = fixture.debugElement.query(By.css('.progress-bar'));
    expect(progressBarElement.nativeElement.className).toContain('progress-bar');
    
    const containerElement = fixture.debugElement.query(By.css('.progress-bar__container'));
    expect(containerElement.nativeElement.className).toContain('progress-bar__container');
    
    const fillElement = fixture.debugElement.query(By.css('.progress-bar__fill'));
    expect(fillElement.nativeElement.className).toContain('progress-bar__fill');
  });

  it('should have correct label classes when shown', () => {
    component.showLabel = true;
    fixture.detectChanges();
    
    const labelElement = fixture.debugElement.query(By.css('.progress-bar__label'));
    expect(labelElement.nativeElement.className).toContain('progress-bar__label');
  });

  it('should handle progress value of 0', () => {
    component.progress = 0;
    fixture.detectChanges();
    
    const fillElement = fixture.debugElement.query(By.css('.progress-bar__fill'));
    expect(fillElement.nativeElement.style.width).toBe('0%');
  });

  it('should handle progress value of 100', () => {
    component.progress = 100;
    fixture.detectChanges();
    
    const fillElement = fixture.debugElement.query(By.css('.progress-bar__fill'));
    expect(fillElement.nativeElement.style.width).toBe('100%');
  });

  it('should handle negative progress value', () => {
    component.progress = -10;
    fixture.detectChanges();
    
    const fillElement = fixture.debugElement.query(By.css('.progress-bar__fill'));
    expect(fillElement.nativeElement.style.width).toBe('0%');
  });

  it('should handle progress value greater than 100', () => {
    component.progress = 150;
    fixture.detectChanges();
    
    const fillElement = fixture.debugElement.query(By.css('.progress-bar__fill'));
    expect(fillElement.nativeElement.style.width).toBe('150%');
  });

  it('should display correct label text for different progress values', () => {
    component.showLabel = true;
    
    component.progress = 25;
    fixture.detectChanges();
    let labelElement = fixture.debugElement.query(By.css('.progress-bar__label'));
    expect(labelElement.nativeElement.textContent.trim()).toBe('25%');
    
    component.progress = 75.5;
    fixture.detectChanges();
    labelElement = fixture.debugElement.query(By.css('.progress-bar__label'));
    expect(labelElement.nativeElement.textContent.trim()).toBe('75.5%');
  });

  it('should handle decimal progress values', () => {
    component.progress = 33.33;
    fixture.detectChanges();
    
    const fillElement = fixture.debugElement.query(By.css('.progress-bar__fill'));
    expect(fillElement.nativeElement.style.width).toBe('33.33%');
  });
});
