import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductCard, ProductData } from './product-card';

describe('ProductCard', () => {
  let component: ProductCard;
  let fixture: ComponentFixture<ProductCard>;

  const mockProduct: ProductData = {
    id: '1',
    name: 'Test Product',
    description: 'A test product for unit testing',
    price: 99.99,
    originalPrice: 129.99,
    currency: 'USD',
    image: 'https://example.com/test-image.jpg',
    rating: 4.5,
    reviewCount: 100,
    category: 'test',
    tags: ['test', 'mock'],
    inStock: true,
    stockCount: 10,
    discount: 23,
    isNew: true,
    isFeatured: false,
    isWishlisted: false,
    isInCart: false
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductCard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProductCard);
    component = fixture.componentInstance;
    component.product = mockProduct;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display product information', () => {
    expect(component.product).toEqual(mockProduct);
    expect(component.product.name).toBe('Test Product');
    expect(component.product.price).toBe(99.99);
  });

  it('should calculate discount percentage correctly', () => {
    expect(component.discountPercentage).toBe(23);
  });

  it('should determine if product is discounted', () => {
    expect(component.isDiscounted).toBe(true);
  });

  it('should determine stock status correctly', () => {
    expect(component.stockStatus).toBe('in-stock');
    expect(component.stockText).toBe('In Stock');
  });
});
