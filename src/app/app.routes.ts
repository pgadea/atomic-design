import { Routes } from '@angular/router';
import { ProductListingPageComponent } from './pages/product-listing-page/product-listing-page';
import { HomePageComponent } from './pages/home-page/home-page';
import { ComponentShowcasePageComponent } from './pages/component-showcase-page/component-showcase-page';
import { BlogPageComponent } from './pages/blog-page/blog-page';
import { DashboardPageComponent } from './pages/dashboard-page/dashboard-page';
import { LoginPageComponent } from './pages/login-page/login-page';
import { RegisterPageComponent } from './pages/register-page/register-page';
import { ProductCatalogPageComponent } from './pages/product-catalog-page/product-catalog-page';
import { UserProfileSettingsPageComponent } from './pages/user-profile-settings-page/user-profile-settings-page';
import { ShoppingCartPageComponent } from './pages/shopping-cart-page/shopping-cart-page';
import { AnalyticsDashboardPageComponent } from './pages/analytics-dashboard-page/analytics-dashboard-page';

export const routes: Routes = [
  {
    path: '',
    component: HomePageComponent
  },
  {
    path: 'login',
    component: LoginPageComponent
  },
  {
    path: 'register',
    component: RegisterPageComponent
  },
  {
    path: 'products',
    component: ProductListingPageComponent
  },
  {
    path: 'catalog',
    component: ProductCatalogPageComponent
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
    path: 'dashboard',
    component: DashboardPageComponent
  },
  {
    path: 'profile',
    component: UserProfileSettingsPageComponent
  },
  {
    path: 'cart',
    component: ShoppingCartPageComponent
  },
  {
    path: 'analytics',
    component: AnalyticsDashboardPageComponent
  },
  {
    path: '**',
    redirectTo: '/'
  }
];
