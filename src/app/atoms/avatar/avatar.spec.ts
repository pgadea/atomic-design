import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DebugElement } from '@angular/core';
import { By } from '@angular/platform-browser';
import { AvatarComponent } from './avatar';

describe('AvatarComponent', () => {
  let component: AvatarComponent;
  let fixture: ComponentFixture<AvatarComponent>;
  let avatarElement: DebugElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AvatarComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(AvatarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    avatarElement = fixture.debugElement.query(By.css('.avatar'));
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render avatar element', () => {
    expect(avatarElement.nativeElement.tagName).toBe('DIV');
  });

  it('should have default values', () => {
    expect(component.name).toBe('');
    expect(component.imageUrl).toBe('');
    expect(component.size).toBe('md');
    expect(component.variant).toBe('default');
    expect(component.hasValidImage).toBe(false);
  });

  it('should display initials when no image is provided', () => {
    component.name = 'John Doe';
    fixture.detectChanges();
    
    const initialsElement = fixture.debugElement.query(By.css('.avatar__initials'));
    expect(initialsElement).toBeTruthy();
    expect(initialsElement.nativeElement.textContent.trim()).toBe('JD');
  });

  it('should display question mark when no name is provided', () => {
    component.name = '';
    fixture.detectChanges();
    
    const initialsElement = fixture.debugElement.query(By.css('.avatar__initials'));
    expect(initialsElement).toBeTruthy();
    expect(initialsElement.nativeElement.textContent.trim()).toBe('?');
  });

  it('should display initials for single name', () => {
    component.name = 'John';
    fixture.detectChanges();
    
    const initialsElement = fixture.debugElement.query(By.css('.avatar__initials'));
    expect(initialsElement).toBeTruthy();
    expect(initialsElement.nativeElement.textContent.trim()).toBe('J');
  });

  it('should display initials for multiple names', () => {
    component.name = 'John Michael Doe';
    fixture.detectChanges();
    
    const initialsElement = fixture.debugElement.query(By.css('.avatar__initials'));
    expect(initialsElement).toBeTruthy();
    expect(initialsElement.nativeElement.textContent.trim()).toBe('JM');
  });

  it('should display image when valid imageUrl is provided', () => {
    component.imageUrl = 'https://example.com/avatar.jpg';
    component.name = 'John Doe';
    // Manually set hasValidImage to true to simulate successful image load
    component.hasValidImage = true;
    fixture.detectChanges();
    
    const imageElement = fixture.debugElement.query(By.css('.avatar__image'));
    expect(imageElement).toBeTruthy();
    expect(imageElement.nativeElement.src).toBe('https://example.com/avatar.jpg');
    expect(imageElement.nativeElement.alt).toBe('John Doe avatar');
  });

  it('should not display image when imageUrl is empty', () => {
    component.imageUrl = '';
    component.name = 'John Doe';
    fixture.detectChanges();
    
    const imageElement = fixture.debugElement.query(By.css('.avatar__image'));
    expect(imageElement).toBeFalsy();
    
    const initialsElement = fixture.debugElement.query(By.css('.avatar__initials'));
    expect(initialsElement).toBeTruthy();
  });

  it('should not display image when imageUrl is whitespace only', () => {
    component.imageUrl = '   ';
    component.name = 'John Doe';
    fixture.detectChanges();
    
    const imageElement = fixture.debugElement.query(By.css('.avatar__image'));
    expect(imageElement).toBeFalsy();
    
    const initialsElement = fixture.debugElement.query(By.css('.avatar__initials'));
    expect(initialsElement).toBeTruthy();
  });

  it('should apply small size classes', () => {
    component.size = 'sm';
    fixture.detectChanges();
    
    expect(avatarElement.nativeElement.className).toContain('avatar--sm');
  });

  it('should apply medium size classes', () => {
    component.size = 'md';
    fixture.detectChanges();
    
    expect(avatarElement.nativeElement.className).toContain('avatar--md');
  });

  it('should apply large size classes', () => {
    component.size = 'lg';
    fixture.detectChanges();
    
    expect(avatarElement.nativeElement.className).toContain('avatar--lg');
  });

  it('should apply extra large size classes', () => {
    component.size = 'xl';
    fixture.detectChanges();
    
    expect(avatarElement.nativeElement.className).toContain('avatar--xl');
  });

  it('should apply primary variant classes', () => {
    component.variant = 'primary';
    fixture.detectChanges();
    
    expect(avatarElement.nativeElement.className).toContain('avatar--primary');
  });

  it('should apply secondary variant classes', () => {
    component.variant = 'secondary';
    fixture.detectChanges();
    
    expect(avatarElement.nativeElement.className).toContain('avatar--secondary');
  });

  it('should apply success variant classes', () => {
    component.variant = 'success';
    fixture.detectChanges();
    
    expect(avatarElement.nativeElement.className).toContain('avatar--success');
  });

  it('should apply warning variant classes', () => {
    component.variant = 'warning';
    fixture.detectChanges();
    
    expect(avatarElement.nativeElement.className).toContain('avatar--warning');
  });

  it('should apply danger variant classes', () => {
    component.variant = 'danger';
    fixture.detectChanges();
    
    expect(avatarElement.nativeElement.className).toContain('avatar--danger');
  });

  it('should apply has-image class when hasValidImage is true', () => {
    component.imageUrl = 'https://example.com/avatar.jpg';
    component.hasValidImage = true; // Manually set to true
    fixture.detectChanges();
    
    expect(avatarElement.nativeElement.className).toContain('avatar--has-image');
  });

  it('should not apply has-image class when hasValidImage is false', () => {
    component.imageUrl = '';
    fixture.detectChanges();
    
    expect(avatarElement.nativeElement.className).not.toContain('avatar--has-image');
  });

  it('should handle image error', () => {
    component.imageUrl = 'https://example.com/invalid.jpg';
    component.name = 'John Doe';
    component.hasValidImage = true; // Start with image visible
    fixture.detectChanges();
    
    const imageElement = fixture.debugElement.query(By.css('.avatar__image'));
    expect(imageElement).toBeTruthy();
    
    // Simulate image error
    component.onImageError();
    fixture.detectChanges();
    
    expect(component.hasValidImage).toBe(false);
    const initialsElement = fixture.debugElement.query(By.css('.avatar__initials'));
    expect(initialsElement).toBeTruthy();
  });

  it('should handle image load', () => {
    component.imageUrl = 'https://example.com/avatar.jpg';
    component.name = 'John Doe';
    fixture.detectChanges();
    
    // Simulate image load
    component.onImageLoad();
    fixture.detectChanges();
    
    expect(component.hasValidImage).toBe(true);
  });

  it('should update hasValidImage when imageUrl changes', () => {
    component.imageUrl = '';
    fixture.detectChanges();
    expect(component.hasValidImage).toBe(false);
    
    component.imageUrl = 'https://example.com/avatar.jpg';
    // Manually trigger ngOnChanges to simulate the change detection
    component.ngOnChanges({ imageUrl: { currentValue: 'https://example.com/avatar.jpg', previousValue: '', firstChange: false, isFirstChange: () => false } });
    fixture.detectChanges();
    // hasValidImage should be true when imageUrl is provided (not empty)
    expect(component.hasValidImage).toBe(true);
  });

  it('should have all required base classes', () => {
    expect(avatarElement.nativeElement.className).toContain('avatar');
  });

  it('should get correct initials for various names', () => {
    expect(component.getInitials()).toBe('?');
    
    component.name = 'John';
    expect(component.getInitials()).toBe('J');
    
    component.name = 'John Doe';
    expect(component.getInitials()).toBe('JD');
    
    component.name = 'John Michael Doe';
    expect(component.getInitials()).toBe('JM');
    
    component.name = 'John Michael Alexander Doe';
    expect(component.getInitials()).toBe('JM');
  });
});