import { Routes } from '@angular/router';
import { ProductListingPageComponent } from './pages/product-listing-page/product-listing-page';
import { HomePageComponent } from './pages/home-page/home-page';
import { ComponentShowcasePageComponent } from './pages/component-showcase-page/component-showcase-page';
import { BlogPageComponent } from './pages/blog-page/blog-page';

export const routes: Routes = [
  {
    path: '',
    component: HomePageComponent
  },
  {
    path: 'products',
    component: ProductListingPageComponent
  },
  {
    path: 'showcase',
    component: ComponentShowcasePageComponent
  },
  {
    path: 'blog',
    component: BlogPageComponent
  },
  {
    path: '**',
    redirectTo: '/'
  }
];
