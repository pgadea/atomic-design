import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductListingTemplateComponent } from './product-listing';

describe('ProductListingTemplateComponent', () => {
  let component: ProductListingTemplateComponent;
  let fixture: ComponentFixture<ProductListingTemplateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductListingTemplateComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProductListingTemplateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
