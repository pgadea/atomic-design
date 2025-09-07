import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DebugElement } from '@angular/core';
import { By } from '@angular/platform-browser';
import { BlogCardComponent } from './blog-card.component';

describe('BlogCardComponent', () => {
  let component: BlogCardComponent;
  let fixture: ComponentFixture<BlogCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BlogCardComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(BlogCardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render blog card element', () => {
    const cardElement = fixture.debugElement.query(By.css('.bg-white.rounded-lg.shadow-md'));
    expect(cardElement).toBeTruthy();
  });

  it('should display default values', () => {
    expect(component.title).toBe('');
    expect(component.excerpt).toBe('');
    expect(component.imageUrl).toBe('');
    expect(component.category).toBe('');
    expect(component.author).toBe('');
    expect(component.date).toBeInstanceOf(Date);
  });

  it('should display custom title', () => {
    component.title = 'Test Blog Post';
    fixture.detectChanges();
    
    const titleElement = fixture.debugElement.query(By.css('h3'));
    expect(titleElement.nativeElement.textContent.trim()).toBe('Test Blog Post');
  });

  it('should display custom excerpt', () => {
    component.excerpt = 'This is a test excerpt for the blog post.';
    fixture.detectChanges();
    
    const excerptElement = fixture.debugElement.query(By.css('p.text-gray-600'));
    expect(excerptElement.nativeElement.textContent.trim()).toBe('This is a test excerpt for the blog post.');
  });

  it('should display custom category', () => {
    component.category = 'Technology';
    fixture.detectChanges();
    
    const categoryElement = fixture.debugElement.query(By.css('.text-blue-600.bg-blue-100'));
    expect(categoryElement.nativeElement.textContent.trim()).toBe('Technology');
  });

  it('should display custom author', () => {
    component.author = 'John Doe';
    fixture.detectChanges();
    
    const authorElement = fixture.debugElement.query(By.css('.text-sm.text-gray-700'));
    expect(authorElement.nativeElement.textContent.trim()).toBe('John Doe');
  });

  it('should display custom date', () => {
    const testDate = new Date('2023-12-25');
    component.date = testDate;
    fixture.detectChanges();
    
    const dateElement = fixture.debugElement.query(By.css('.text-xs.text-gray-500'));
    expect(dateElement.nativeElement.textContent.trim()).toBe('Dec 25, 2023');
  });

  it('should display image when imageUrl is provided', () => {
    component.imageUrl = 'https://example.com/image.jpg';
    component.title = 'Test Title';
    fixture.detectChanges();
    
    const imageElement = fixture.debugElement.query(By.css('img'));
    expect(imageElement).toBeTruthy();
    expect(imageElement.nativeElement.src).toBe('https://example.com/image.jpg');
    expect(imageElement.nativeElement.alt).toBe('Test Title');
  });

  it('should display placeholder when imageUrl is not provided', () => {
    component.imageUrl = '';
    fixture.detectChanges();
    
    const placeholderElement = fixture.debugElement.query(By.css('svg'));
    expect(placeholderElement).toBeTruthy();
    expect(placeholderElement.nativeElement.getAttribute('viewBox')).toBe('0 0 20 20');
  });

  it('should have correct image classes', () => {
    component.imageUrl = 'https://example.com/image.jpg';
    fixture.detectChanges();
    
    const imageElement = fixture.debugElement.query(By.css('img'));
    expect(imageElement.nativeElement.className).toContain('w-full');
    expect(imageElement.nativeElement.className).toContain('h-full');
    expect(imageElement.nativeElement.className).toContain('object-cover');
  });

  it('should have correct title classes', () => {
    component.title = 'Test Title';
    fixture.detectChanges();
    
    const titleElement = fixture.debugElement.query(By.css('h3'));
    expect(titleElement.nativeElement.className).toContain('text-xl');
    expect(titleElement.nativeElement.className).toContain('font-semibold');
    expect(titleElement.nativeElement.className).toContain('text-gray-900');
    expect(titleElement.nativeElement.className).toContain('line-clamp-2');
  });

  it('should have correct excerpt classes', () => {
    component.excerpt = 'Test excerpt';
    fixture.detectChanges();
    
    const excerptElement = fixture.debugElement.query(By.css('p.text-gray-600'));
    expect(excerptElement.nativeElement.className).toContain('text-gray-600');
    expect(excerptElement.nativeElement.className).toContain('text-sm');
    expect(excerptElement.nativeElement.className).toContain('line-clamp-3');
  });

  it('should have correct category classes', () => {
    component.category = 'Technology';
    fixture.detectChanges();
    
    const categoryElement = fixture.debugElement.query(By.css('.text-blue-600.bg-blue-100'));
    expect(categoryElement.nativeElement.className).toContain('text-xs');
    expect(categoryElement.nativeElement.className).toContain('font-medium');
    expect(categoryElement.nativeElement.className).toContain('text-blue-600');
    expect(categoryElement.nativeElement.className).toContain('bg-blue-100');
    expect(categoryElement.nativeElement.className).toContain('px-2');
    expect(categoryElement.nativeElement.className).toContain('py-1');
    expect(categoryElement.nativeElement.className).toContain('rounded-full');
  });

  it('should have correct author classes', () => {
    component.author = 'John Doe';
    fixture.detectChanges();
    
    const authorElement = fixture.debugElement.query(By.css('.text-sm.text-gray-700'));
    expect(authorElement.nativeElement.className).toContain('text-sm');
    expect(authorElement.nativeElement.className).toContain('text-gray-700');
  });

  it('should have correct date classes', () => {
    component.date = new Date();
    fixture.detectChanges();
    
    const dateElement = fixture.debugElement.query(By.css('.text-xs.text-gray-500'));
    expect(dateElement.nativeElement.className).toContain('text-xs');
    expect(dateElement.nativeElement.className).toContain('text-gray-500');
  });

  it('should have correct card classes', () => {
    const cardElement = fixture.debugElement.query(By.css('.bg-white.rounded-lg.shadow-md'));
    expect(cardElement.nativeElement.className).toContain('bg-white');
    expect(cardElement.nativeElement.className).toContain('rounded-lg');
    expect(cardElement.nativeElement.className).toContain('shadow-md');
    expect(cardElement.nativeElement.className).toContain('overflow-hidden');
    expect(cardElement.nativeElement.className).toContain('hover:shadow-lg');
    expect(cardElement.nativeElement.className).toContain('transition-shadow');
    expect(cardElement.nativeElement.className).toContain('duration-300');
  });

  it('should have correct aspect ratio container', () => {
    const aspectElement = fixture.debugElement.query(By.css('.aspect-video.bg-gray-200'));
    expect(aspectElement).toBeTruthy();
    expect(aspectElement.nativeElement.className).toContain('aspect-video');
    expect(aspectElement.nativeElement.className).toContain('bg-gray-200');
  });

  it('should have correct content padding', () => {
    const contentElement = fixture.debugElement.query(By.css('.p-6'));
    expect(contentElement).toBeTruthy();
    expect(contentElement.nativeElement.className).toContain('p-6');
  });

  it('should have correct read more button', () => {
    const buttonElement = fixture.debugElement.query(By.css('button'));
    expect(buttonElement).toBeTruthy();
    expect(buttonElement.nativeElement.textContent.trim()).toBe('Read More →');
    expect(buttonElement.nativeElement.className).toContain('text-blue-600');
    expect(buttonElement.nativeElement.className).toContain('hover:text-blue-800');
    expect(buttonElement.nativeElement.className).toContain('text-sm');
    expect(buttonElement.nativeElement.className).toContain('font-medium');
  });

  it('should have correct author avatar placeholder', () => {
    const avatarElement = fixture.debugElement.query(By.css('.w-8.h-8.bg-gray-300.rounded-full'));
    expect(avatarElement).toBeTruthy();
    expect(avatarElement.nativeElement.className).toContain('w-8');
    expect(avatarElement.nativeElement.className).toContain('h-8');
    expect(avatarElement.nativeElement.className).toContain('bg-gray-300');
    expect(avatarElement.nativeElement.className).toContain('rounded-full');
    expect(avatarElement.nativeElement.className).toContain('mr-3');
  });

  it('should have correct flex layout for author section', () => {
    const authorSection = fixture.debugElement.query(By.css('.flex.items-center'));
    expect(authorSection).toBeTruthy();
    expect(authorSection.nativeElement.className).toContain('flex');
    expect(authorSection.nativeElement.className).toContain('items-center');
  });

  it('should have correct flex layout for bottom section', () => {
    const bottomSection = fixture.debugElement.query(By.css('.flex.items-center.justify-between'));
    expect(bottomSection).toBeTruthy();
    expect(bottomSection.nativeElement.className).toContain('flex');
    expect(bottomSection.nativeElement.className).toContain('items-center');
    expect(bottomSection.nativeElement.className).toContain('justify-between');
  });

  it('should have correct flex layout for category and date', () => {
    const categoryDateSection = fixture.debugElement.query(By.css('.flex.items-center.mb-3'));
    expect(categoryDateSection).toBeTruthy();
    expect(categoryDateSection.nativeElement.className).toContain('flex');
    expect(categoryDateSection.nativeElement.className).toContain('items-center');
    expect(categoryDateSection.nativeElement.className).toContain('mb-3');
  });

  it('should have correct margin classes', () => {
    component.title = 'Test Title';
    component.excerpt = 'Test excerpt';
    fixture.detectChanges();
    
    const titleElement = fixture.debugElement.query(By.css('h3'));
    expect(titleElement.nativeElement.className).toContain('mb-2');
    
    const excerptElement = fixture.debugElement.query(By.css('p.text-gray-600'));
    expect(excerptElement.nativeElement.className).toContain('mb-4');
  });

  it('should have correct date margin', () => {
    component.date = new Date();
    fixture.detectChanges();
    
    const dateElement = fixture.debugElement.query(By.css('.text-xs.text-gray-500'));
    expect(dateElement.nativeElement.className).toContain('ml-auto');
  });
});


