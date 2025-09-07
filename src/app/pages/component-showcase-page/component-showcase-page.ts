import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

// Atoms
import { AvatarComponent } from '../../atoms/avatar/avatar';
import { DividerComponent } from '../../atoms/divider/divider';
import { ProgressBarComponent } from '../../atoms/progress-bar/progress-bar';
import { ButtonComponent } from '../../atoms/button/button.component';
import { BadgeComponent } from '../../atoms/badge/badge.component';
import { CardComponent } from '../../atoms/card/card.component';
import { CheckboxComponent } from '../../atoms/checkbox/checkbox.component';
import { IconComponent } from '../../atoms/icon/icon.component';
import { InputComponent } from '../../atoms/input/input.component';
import { LabelComponent } from '../../atoms/label/label.component';
import { RadioComponent } from '../../atoms/radio/radio.component';
import { BlogCardComponent } from '../../atoms/blog-card/blog-card.component';
import { TagComponent } from '../../atoms/tag/tag.component';
import { SwitchComponent } from '../../atoms/switch/switch.component';
import { TextareaComponent } from '../../atoms/textarea/textarea.component';

// Molecules
import { AlertComponent } from '../../molecules/alert/alert';
import { BreadcrumbComponent, BreadcrumbItem } from '../../molecules/breadcrumb/breadcrumb';
import { PaginationComponent } from '../../molecules/pagination/pagination';
import { ToastComponent } from '../../molecules/toast/toast';
import { ModalComponent } from '../../molecules/modal/modal';
import { FormFieldComponent } from '../../molecules/form-field/form-field';
import { CardTitleComponent } from '../../molecules/card-title/card-title';
import { SearchBoxComponent } from '../../molecules/search-box/search-box';
import { BlogFilterComponent } from '../../molecules/blog-filter/blog-filter.component';

// Organisms
import { FooterComponent, FooterLink, FooterSection } from '../../organisms/footer/footer';
import { DataTableComponent, TableColumn, TableRow } from '../../organisms/data-table/data-table';
import { ProductCard, ProductData } from '../../organisms/product-card/product-card';
import { HeaderNavbarComponent } from '../../organisms/header-navbar/header-navbar';
import { UserProfileComponent } from '../../organisms/user-profile/user-profile.component';
import { BlogListComponent } from '../../organisms/blog-list/blog-list.component';
import { StatsCardComponent } from '../../organisms/stats-card/stats-card';
import { SettingsPanelComponent } from '../../molecules/settings-panel/settings-panel.component';

// Templates
import { DashboardLayoutComponent, SidebarItem } from '../../templates/dashboard-layout/dashboard-layout';
import { ProductListingTemplateComponent } from '../../templates/product-listing/product-listing';
import { BlogLayoutComponent } from '../../templates/blog-layout/blog-layout.component';



@Component({
  selector: 'app-component-showcase-page',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    // Atoms
    AvatarComponent,
    DividerComponent,
    ProgressBarComponent,
    ButtonComponent,
    BadgeComponent,
    CardComponent,
    CheckboxComponent,
    IconComponent,
    InputComponent,
    LabelComponent,
    RadioComponent,
    BlogCardComponent,
    TagComponent,
    SwitchComponent,
    TextareaComponent,
    // Molecules
    AlertComponent,
    BreadcrumbComponent,
    PaginationComponent,
    ToastComponent,
    ModalComponent,
    FormFieldComponent,
    CardTitleComponent,
    SearchBoxComponent,
    BlogFilterComponent,
    SettingsPanelComponent,
    // Organisms
    FooterComponent,
    DataTableComponent,
    ProductCard,
    HeaderNavbarComponent,
    UserProfileComponent,
    BlogListComponent,
    StatsCardComponent,
    // Templates
    DashboardLayoutComponent,
    ProductListingTemplateComponent,
    BlogLayoutComponent
  ],
  template: `
    <div class="showcase-page">
      <header class="showcase-header">
        <h1>Atomic Design Component Library</h1>
        <p>A comprehensive showcase of all atomic design components</p>
      </header>

      <!-- Navigation Section -->
      <section class="navigation-section">
        <h2>Component Library</h2>
        <div class="navigation-buttons">
          <a routerLink="/login" class="nav-button login">Login Page</a>
          <a routerLink="/register" class="nav-button register">Register Page</a>
          <a routerLink="/showcase" class="nav-button showcase">Component Showcase</a>
          <a routerLink="/products" class="nav-button products">Product Listing Page</a>
          <a routerLink="/catalog" class="nav-button catalog">Product Catalog</a>
          <a routerLink="/cart" class="nav-button cart">Shopping Cart</a>
          <a routerLink="/analytics" class="nav-button analytics">Analytics Dashboard</a>
          <a routerLink="/blog" class="nav-button blog">Blog Page</a>
          <a routerLink="/dashboard" class="nav-button dashboard">Dashboard</a>
          <a routerLink="/profile" class="nav-button profile">Profile & Settings</a>
          <a routerLink="/" class="nav-button home">Home</a>
        </div>
      </section>

      <!-- Atoms Section -->
      <section class="showcase-section">
        <h2>Atoms</h2>
        
        <div class="showcase-subsection">
          <h3>Avatar</h3>
          <div class="showcase-grid">
            <div class="showcase-item">
              <h4>Default</h4>
              <app-avatar name="John Doe" size="md"></app-avatar>
            </div>
            <div class="showcase-item">
              <h4>With Image</h4>
              <app-avatar name="Jane Smith" imageUrl="https://picsum.photos/100/100?random=1" size="lg"></app-avatar>
            </div>
            <div class="showcase-item">
              <h4>Different Sizes</h4>
              <div class="showcase-flex">
                <app-avatar name="Small" size="sm"></app-avatar>
                <app-avatar name="Medium" size="md"></app-avatar>
                <app-avatar name="Large" size="lg"></app-avatar>
                <app-avatar name="Extra Large" size="xl"></app-avatar>
              </div>
            </div>
            <div class="showcase-item">
              <h4>Variants</h4>
              <div class="showcase-flex">
                <app-avatar name="Primary" variant="primary"></app-avatar>
                <app-avatar name="Success" variant="success"></app-avatar>
                <app-avatar name="Warning" variant="warning"></app-avatar>
                <app-avatar name="Danger" variant="danger"></app-avatar>
              </div>
            </div>
            <div class="showcase-item">
              <h4>Multiple Images</h4>
              <div class="showcase-flex">
                <app-avatar name="Alex Johnson" imageUrl="https://picsum.photos/80/80?random=2" size="md"></app-avatar>
                <app-avatar name="Sarah Wilson" imageUrl="https://picsum.photos/80/80?random=3" size="md"></app-avatar>
                <app-avatar name="Mike Brown" imageUrl="https://picsum.photos/80/80?random=4" size="md"></app-avatar>
              </div>
            </div>
          </div>
        </div>

        <div class="showcase-subsection">
          <h3>Button</h3>
          <div class="showcase-grid">
            <div class="showcase-item">
              <h4>Variants</h4>
              <div class="showcase-flex">
                <app-button label="Primary" variant="primary" (pressed)="onButtonClick('Primary')"></app-button>
                <app-button label="Secondary" variant="secondary" (pressed)="onButtonClick('Secondary')"></app-button>
                <app-button label="Outline" variant="outline" (pressed)="onButtonClick('Outline')"></app-button>
                <app-button label="Ghost" variant="ghost" (pressed)="onButtonClick('Ghost')"></app-button>
                <app-button label="Danger" variant="danger" (pressed)="onButtonClick('Danger')"></app-button>
                <app-button label="Success" variant="success" (pressed)="onButtonClick('Success')"></app-button>
                <app-button label="Warning" variant="warning" (pressed)="onButtonClick('Warning')"></app-button>
              </div>
            </div>
            <div class="showcase-item">
              <h4>Sizes</h4>
              <div class="showcase-flex">
                <app-button label="Small" size="sm" (pressed)="onButtonClick('Small')"></app-button>
                <app-button label="Medium" size="md" (pressed)="onButtonClick('Medium')"></app-button>
                <app-button label="Large" size="lg" (pressed)="onButtonClick('Large')"></app-button>
                <app-button label="Extra Large" size="xl" (pressed)="onButtonClick('Extra Large')"></app-button>
              </div>
            </div>
            <div class="showcase-item">
              <h4>States</h4>
              <div class="showcase-flex">
                <app-button label="Normal" (pressed)="onButtonClick('Normal')"></app-button>
                <app-button label="Disabled" [disabled]="true"></app-button>
                <app-button label="Loading" [loading]="true"></app-button>
              </div>
            </div>
          </div>
        </div>

        <div class="showcase-subsection">
          <h3>Badge</h3>
          <div class="showcase-grid">
            <div class="showcase-item">
              <h4>Variants</h4>
              <div class="showcase-flex">
                <app-badge label="Default"></app-badge>
                <app-badge label="Primary" variant="primary"></app-badge>
                <app-badge label="Success" variant="success"></app-badge>
                <app-badge label="Warning" variant="warning"></app-badge>
                <app-badge label="Danger" variant="danger"></app-badge>
              </div>
            </div>
            <div class="showcase-item">
              <h4>Sizes</h4>
              <div class="showcase-flex">
                <app-badge label="Small" size="sm"></app-badge>
                <app-badge label="Medium" size="md"></app-badge>
                <app-badge label="Large" size="lg"></app-badge>
              </div>
            </div>
          </div>
        </div>

        <div class="showcase-subsection">
          <h3>Card</h3>
          <div class="showcase-grid">
            <div class="showcase-item">
              <h4>Basic Card</h4>
              <app-card>
                <div slot="header">Card Header</div>
                <div slot="content">
                  <p>This is the card content. It can contain any HTML elements.</p>
                </div>
                <div slot="footer">Card Footer</div>
              </app-card>
            </div>
            <div class="showcase-item">
              <h4>Card with Image</h4>
              <app-card>
                <div slot="image">
                  <img src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500" alt="Card image" style="width: 100%; height: 200px; object-fit: cover;">
                </div>
                <div slot="content">
                  <h4>Card with Image</h4>
                  <p>This card has an image in the header area.</p>
                </div>
              </app-card>
            </div>
          </div>
        </div>

        <div class="showcase-subsection">
          <h3>Input</h3>
          <div class="showcase-grid">
            <div class="showcase-item">
              <h4>Variants</h4>
              <div class="showcase-flex" style="flex-direction: column; gap: 1rem;">
                <app-input placeholder="Default input" variant="default"></app-input>
                <app-input placeholder="Outline input" variant="outline"></app-input>
                <app-input placeholder="Filled input" variant="filled"></app-input>
                <app-input placeholder="Underline input" variant="underline"></app-input>
              </div>
            </div>
            <div class="showcase-item">
              <h4>Sizes</h4>
              <div class="showcase-flex" style="flex-direction: column; gap: 1rem;">
                <app-input placeholder="Small input" size="sm"></app-input>
                <app-input placeholder="Medium input" size="md"></app-input>
                <app-input placeholder="Large input" size="lg"></app-input>
              </div>
            </div>
            <div class="showcase-item">
              <h4>States</h4>
              <div class="showcase-flex" style="flex-direction: column; gap: 1rem;">
                <app-input placeholder="Normal input"></app-input>
                <app-input placeholder="Disabled input" [disabled]="true"></app-input>
                <app-input placeholder="Error input" state="error" errorText="This field is required"></app-input>
              </div>
            </div>
          </div>
        </div>

        <div class="showcase-subsection">
          <h3>Checkbox & Radio</h3>
          <div class="showcase-grid">
            <div class="showcase-item">
              <h4>Checkbox</h4>
              <div class="showcase-flex" style="flex-direction: column; gap: 1rem;">
                <app-checkbox label="Default checkbox"></app-checkbox>
                <app-checkbox label="Checked checkbox" [(ngModel)]="checkboxChecked"></app-checkbox>
                <app-checkbox label="Disabled checkbox" [disabled]="true"></app-checkbox>
                <app-checkbox label="Disabled checked" [(ngModel)]="checkboxCheckedDisabled" [disabled]="true"></app-checkbox>
              </div>
            </div>
            <div class="showcase-item">
              <h4>Radio</h4>
              <div class="showcase-flex" style="flex-direction: column; gap: 1rem;">
                <app-radio name="demo" label="Option 1" value="1"></app-radio>
                <app-radio name="demo" label="Option 2" value="2" [(ngModel)]="radioValue"></app-radio>
                <app-radio name="demo" label="Option 3" value="3" [disabled]="true"></app-radio>
              </div>
            </div>
          </div>
        </div>

        <div class="showcase-subsection">
          <h3>Label</h3>
          <div class="showcase-grid">
            <div class="showcase-item">
              <h4>Label Variants</h4>
              <div class="showcase-flex" style="flex-direction: column; gap: 1rem;">
                <app-label text="Default Label"></app-label>
                <app-label text="Required Label" [required]="true"></app-label>
                <app-label text="Disabled Label" [disabled]="true"></app-label>
              </div>
            </div>
          </div>
        </div>

        <div class="showcase-subsection">
          <h3>Icon</h3>
          <div class="showcase-grid">
            <div class="showcase-item">
              <h4>Icon Examples</h4>
              <div class="showcase-flex">
                <app-icon name="home" size="md"></app-icon>
                <app-icon name="user" size="md"></app-icon>
                <app-icon name="settings" size="md"></app-icon>
                <app-icon name="search" size="md"></app-icon>
                <app-icon name="heart" size="md"></app-icon>
              </div>
            </div>
          </div>
        </div>

        <div class="showcase-subsection">
          <h3>Divider</h3>
          <div class="showcase-grid">
            <div class="showcase-item">
              <h4>Horizontal</h4>
              <p>Content above</p>
              <app-divider></app-divider>
              <p>Content below</p>
            </div>
            <div class="showcase-item">
              <h4>With Text</h4>
              <app-divider text="OR"></app-divider>
            </div>
            <div class="showcase-item">
              <h4>Variants</h4>
              <app-divider variant="primary"></app-divider>
              <app-divider variant="success"></app-divider>
              <app-divider variant="warning"></app-divider>
              <app-divider variant="danger"></app-divider>
            </div>
          </div>
        </div>

        <div class="showcase-subsection">
          <h3>Progress Bar</h3>
          <div class="showcase-grid">
            <div class="showcase-item">
              <h4>Default</h4>
              <app-progress-bar [progress]="75"></app-progress-bar>
            </div>
            <div class="showcase-item">
              <h4>With Label</h4>
              <app-progress-bar [progress]="60" [showLabel]="true"></app-progress-bar>
            </div>
            <div class="showcase-item">
              <h4>Animated</h4>
              <app-progress-bar [progress]="45" [animated]="true"></app-progress-bar>
            </div>
            <div class="showcase-item">
              <h4>Variants</h4>
              <app-progress-bar [progress]="30" variant="success"></app-progress-bar>
              <app-progress-bar [progress]="60" variant="warning"></app-progress-bar>
              <app-progress-bar [progress]="90" variant="danger"></app-progress-bar>
            </div>
          </div>
        </div>

        <div class="showcase-subsection">
          <h3>Blog Card</h3>
          <div class="showcase-grid">
            <div class="showcase-item">
              <h4>Default Blog Card</h4>
              <app-blog-card
                title="Getting Started with Angular 20: A Complete Guide"
                excerpt="Learn the fundamentals of Angular 20 and build your first application with modern development practices."
                imageUrl="https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=500"
                category="Development"
                author="John Doe"
                [date]="sampleBlogDate1"
              ></app-blog-card>
            </div>
            <div class="showcase-item">
              <h4>Blog Card with Placeholder</h4>
              <app-blog-card
                title="Designing Beautiful User Interfaces with Tailwind CSS"
                excerpt="Master the art of creating stunning UIs using Tailwind CSS utility classes and design principles."
                category="Design"
                author="Jane Smith"
                [date]="sampleBlogDate2"
              ></app-blog-card>
            </div>
          </div>
        </div>

        <div class="showcase-subsection">
          <h3>Tag</h3>
          <div class="showcase-grid">
            <div class="showcase-item">
              <h4>Tag Variants</h4>
              <div class="showcase-flex">
                <app-tag text="Primary" variant="primary"></app-tag>
                <app-tag text="Secondary" variant="secondary"></app-tag>
                <app-tag text="Success" variant="success"></app-tag>
                <app-tag text="Warning" variant="warning"></app-tag>
                <app-tag text="Danger" variant="danger"></app-tag>
                <app-tag text="Info" variant="info"></app-tag>
              </div>
            </div>
            <div class="showcase-item">
              <h4>Removable Tags</h4>
              <div class="showcase-flex">
                <app-tag text="Angular" variant="primary" [removable]="true"></app-tag>
                <app-tag text="TypeScript" variant="success" [removable]="true"></app-tag>
                <app-tag text="Tailwind" variant="info" [removable]="true"></app-tag>
              </div>
            </div>
          </div>
        </div>

        <div class="showcase-subsection">
          <h3>Switch</h3>
          <div class="showcase-grid">
            <div class="showcase-item">
              <h4>Switch Variants</h4>
              <div class="showcase-flex" style="flex-direction: column; gap: 1rem;">
                <app-switch label="Primary Switch" [checked]="true" (toggle)="onSwitchToggle($event)"></app-switch>
                <app-switch label="Success Switch" variant="success" (toggle)="onSwitchToggle($event)"></app-switch>
                <app-switch label="Warning Switch" variant="warning" (toggle)="onSwitchToggle($event)"></app-switch>
                <app-switch label="Danger Switch" variant="danger" (toggle)="onSwitchToggle($event)"></app-switch>
              </div>
            </div>
            <div class="showcase-item">
              <h4>Switch States</h4>
              <div class="showcase-flex" style="flex-direction: column; gap: 1rem;">
                <app-switch label="Unchecked Switch" [checked]="false" (toggle)="onSwitchToggle($event)"></app-switch>
                <app-switch label="Disabled Switch" [checked]="true" [disabled]="true"></app-switch>
                <app-switch label="Disabled Unchecked" [checked]="false" [disabled]="true"></app-switch>
              </div>
            </div>
          </div>
        </div>

        <div class="showcase-subsection">
          <h3>Textarea</h3>
          <div class="showcase-grid">
            <div class="showcase-item">
              <h4>Textarea Variants</h4>
              <div class="showcase-flex" style="flex-direction: column; gap: 1rem;">
                <app-textarea 
                  label="Default Textarea" 
                  placeholder="Enter your message here..."
                  [rows]="4"
                ></app-textarea>
                <app-textarea 
                  label="Outline Textarea" 
                  variant="outline"
                  placeholder="Outline style textarea..."
                  [rows]="3"
                ></app-textarea>
                <app-textarea 
                  label="Filled Textarea" 
                  variant="filled"
                  placeholder="Filled style textarea..."
                  [rows]="5"
                ></app-textarea>
              </div>
            </div>
            <div class="showcase-item">
              <h4>Textarea States</h4>
              <div class="showcase-flex" style="flex-direction: column; gap: 1rem;">
                <app-textarea 
                  label="Required Textarea" 
                  [required]="true"
                  placeholder="This field is required..."
                ></app-textarea>
                <app-textarea 
                  label="Disabled Textarea" 
                  [disabled]="true"
                  placeholder="This textarea is disabled..."
                ></app-textarea>
                <app-textarea 
                  label="Error Textarea" 
                  errorText="This field has an error"
                  placeholder="Textarea with error..."
                ></app-textarea>
                <app-textarea 
                  label="With Helper Text" 
                  helperText="This is helpful information about the field"
                  placeholder="Textarea with helper text..."
                ></app-textarea>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Molecules Section -->
      <section class="showcase-section">
        <h2>Molecules</h2>
        
        <div class="showcase-subsection">
          <h3>Alert</h3>
          <div class="showcase-grid">
            <div class="showcase-item">
              <h4>Info</h4>
              <app-alert 
                type="info" 
                title="Information" 
                message="This is an informational message."
                [dismissible]="true"
                (dismiss)="onAlertDismiss()"
              ></app-alert>
            </div>
            <div class="showcase-item">
              <h4>Success</h4>
              <app-alert 
                type="success" 
                title="Success!" 
                message="Operation completed successfully."
              ></app-alert>
            </div>
            <div class="showcase-item">
              <h4>Warning</h4>
              <app-alert 
                type="warning" 
                title="Warning" 
                message="Please review your input before proceeding."
              ></app-alert>
            </div>
            <div class="showcase-item">
              <h4>Error</h4>
              <app-alert 
                type="error" 
                title="Error" 
                message="Something went wrong. Please try again."
              ></app-alert>
            </div>
          </div>
        </div>

        <div class="showcase-subsection">
          <h3>Search Box</h3>
          <div class="showcase-grid">
            <div class="showcase-item">
              <h4>Default Search</h4>
              <app-search-box 
                placeholder="Search products..."
                (search)="onSearch($event)"
              ></app-search-box>
            </div>
            <div class="showcase-item">
              <h4>Search Variants</h4>
              <div class="showcase-flex" style="flex-direction: column; gap: 1rem;">
                <app-search-box placeholder="Outline search" variant="outline"></app-search-box>
                <app-search-box placeholder="Filled search" variant="filled"></app-search-box>
                <app-search-box placeholder="Minimal search" variant="minimal"></app-search-box>
              </div>
            </div>
          </div>
        </div>

        <div class="showcase-subsection">
          <h3>Form Field</h3>
          <div class="showcase-grid">
            <div class="showcase-item">
              <h4>Form Field with Input</h4>
              <app-form-field label="Email Address" [required]="true">
                <app-input placeholder="Enter your email" type="email"></app-input>
              </app-form-field>
            </div>
            <div class="showcase-item">
              <h4>Form Field with Error</h4>
              <app-form-field label="Password" [required]="true" errorMessage="Password is required">
                <app-input placeholder="Enter password" type="password" state="error" errorText="Password is required"></app-input>
              </app-form-field>
            </div>
          </div>
        </div>

        <div class="showcase-subsection">
          <h3>Card Title</h3>
          <div class="showcase-grid">
            <div class="showcase-item">
              <h4>Card Title Examples</h4>
              <app-card-title title="Product Name" subtitle="Product description goes here"></app-card-title>
              <app-card-title title="User Profile" subtitle="Manage your account settings" icon="user"></app-card-title>
            </div>
          </div>
        </div>

        <div class="showcase-subsection">
          <h3>Breadcrumb</h3>
          <div class="showcase-item">
            <app-breadcrumb [items]="breadcrumbItems" (itemClick)="onBreadcrumbClick($event)"></app-breadcrumb>
          </div>
        </div>

        <div class="showcase-subsection">
          <h3>Pagination</h3>
          <div class="showcase-item">
            <app-pagination 
              [currentPage]="currentPage"
              [totalPages]="10"
              [totalItems]="100"
              [itemsPerPage]="10"
              (pageChange)="onPageChange($event)"
            ></app-pagination>
          </div>
        </div>

        <div class="showcase-subsection">
          <h3>Toast</h3>
          <div class="showcase-grid">
            <div class="showcase-item">
              <h4>Toast Examples</h4>
              <div class="showcase-flex" style="flex-direction: column; gap: 1rem;">
                <app-toast 
                  message="Success message" 
                  type="success" 
                  (close)="onToastClose()"
                ></app-toast>
                <app-toast 
                  message="Error message" 
                  type="error" 
                  (close)="onToastClose()"
                ></app-toast>
              </div>
            </div>
          </div>
        </div>

        <div class="showcase-subsection">
          <h3>Modal</h3>
          <div class="showcase-grid">
            <div class="showcase-item">
              <h4>Modal Trigger</h4>
              <app-button label="Open Modal" (pressed)="openModal()"></app-button>
              <app-modal 
                [isOpen]="modalVisible" 
                title="Sample Modal"
                (close)="closeModal()"
              >
                <div slot="content">
                  <p>This is the modal content. You can put any content here.</p>
                </div>
                <div slot="footer">
                  <app-button label="Cancel" variant="secondary" (pressed)="closeModal()"></app-button>
                  <app-button label="Confirm" (pressed)="closeModal()"></app-button>
                </div>
              </app-modal>
            </div>
          </div>
        </div>

                 <div class="showcase-subsection">
           <h3>Blog Filter</h3>
           <div class="showcase-grid">
             <div class="showcase-item">
               <h4>Blog Filter Component</h4>
               <app-blog-filter
                 (filterChange)="onBlogFilterChange($event)"
               ></app-blog-filter>
             </div>
           </div>
         </div>

         <div class="showcase-subsection">
           <h3>Settings Panel</h3>
           <div class="showcase-grid">
             <div class="showcase-item">
               <h4>Settings Panel Component</h4>
               <app-settings-panel
                 [categories]="settingsCategories"
                 [activeCategory]="'General'"
                 (settingChange)="onSettingChange($event)"
                 (save)="onSettingsSave()"
                 (reset)="onSettingsReset()"
               ></app-settings-panel>
             </div>
           </div>
         </div>
       </section>

      <!-- Organisms Section -->
      <section class="showcase-section">
        <h2>Organisms</h2>
        
        <div class="showcase-subsection">
          <h3>Product Card</h3>
          <div class="showcase-grid">
            <div class="showcase-item">
              <h4>Default Product Card</h4>
              <app-product-card 
                [product]="sampleProduct"
                (addToCart)="onAddToCart($event)"
                (addToWishlist)="onAddToWishlist($event)"
              ></app-product-card>
            </div>
            <div class="showcase-item">
              <h4>Compact Product Card</h4>
              <app-product-card 
                [product]="sampleProduct"
                [variant]="{size: 'sm', layout: 'vertical', style: 'compact'}"
                (addToCart)="onAddToCart($event)"
              ></app-product-card>
            </div>
            <div class="showcase-item">
              <h4>Different Product Types</h4>
              <div class="grid grid-cols-2 gap-4">
                <app-product-card 
                  [product]="sampleProducts[1]"
                  [variant]="{size: 'sm', layout: 'vertical', style: 'compact'}"
                  (addToCart)="onAddToCart($event)"
                ></app-product-card>
                <app-product-card 
                  [product]="sampleProducts[2]"
                  [variant]="{size: 'sm', layout: 'vertical', style: 'compact'}"
                  (addToCart)="onAddToCart($event)"
                ></app-product-card>
              </div>
            </div>
          </div>
        </div>

        <div class="showcase-subsection">
          <h3>Data Table</h3>
          <div class="showcase-item">
            <app-data-table 
              [columns]="tableColumns"
              [data]="tableData"
              [showSearch]="true"
              [showFilters]="true"
              [filters]="tableFilters"
              (rowClick)="onTableRowClick($event)"
            ></app-data-table>
          </div>
        </div>

        <div class="showcase-subsection">
          <h3>Header Navbar</h3>
          <div class="showcase-item">
            <app-header-navbar 
              [brand]="'Atomic Design'"
              [menu]="navbarItems"
              (menuClick)="onNavbarClick($event)"
            ></app-header-navbar>
          </div>
        </div>

        <div class="showcase-subsection">
          <h3>User Profile</h3>
          <div class="showcase-item">
            <app-user-profile 
              [userData]="sampleUser"
              (save)="onProfileAction($event)"
            ></app-user-profile>
          </div>
        </div>

        <div class="showcase-subsection">
          <h3>Footer</h3>
          <div class="showcase-item">
            <app-footer 
              companyName="Atomic Design Co."
              description="Building beautiful, scalable component libraries with atomic design principles."
              [sections]="footerSections"
              [socialLinks]="socialLinks"
              [legalLinks]="legalLinks"
            ></app-footer>
          </div>
        </div>

                 <div class="showcase-subsection">
           <h3>Blog List</h3>
           <div class="showcase-item">
             <app-blog-list
               [blogPosts]="sampleBlogPosts"
               [hasMorePosts]="true"
               [viewMode]="'grid'"
               (postClick)="onBlogPostClick($event)"
               (viewModeChange)="onBlogViewModeChange($event)"
               (loadMore)="onBlogLoadMore()"
             ></app-blog-list>
           </div>
         </div>

         <div class="showcase-subsection">
           <h3>Stats Card</h3>
           <div class="showcase-grid">
             <div class="showcase-item">
               <h4>Revenue Stats</h4>
               <app-stats-card
                 [data]="revenueStats"
               ></app-stats-card>
             </div>
             <div class="showcase-item">
               <h4>User Growth</h4>
               <app-stats-card
                 [data]="userStats"
               ></app-stats-card>
             </div>
             <div class="showcase-item">
               <h4>System Status</h4>
               <app-stats-card
                 [data]="systemStats"
               ></app-stats-card>
             </div>
           </div>
         </div>
       </section>

      <!-- Templates Section -->
      <section class="showcase-section">
        <h2>Templates</h2>
        
        <div class="showcase-subsection">
          <h3>Dashboard Layout</h3>
          <div class="showcase-item">
            <app-dashboard-layout
              title="Admin Panel"
              pageTitle="Component Showcase"
              [sidebarItems]="sidebarItems"
              [sidebarCollapsed]="sidebarCollapsed"
              userName="John Doe"
              userRole="Administrator"
              (navClick)="onNavClick($event)"
              (logout)="onLogout()"
              (sidebarToggle)="onSidebarToggle($event)"
            >
              <div header-actions>
                <app-button label="New Item" variant="primary" (pressed)="onButtonClick('New Item')"></app-button>
                <app-button label="Export" variant="secondary" (pressed)="onButtonClick('Export')"></app-button>
              </div>
              
              <div class="dashboard-content-demo">
                <h3>Dashboard Content Area</h3>
                <p>This is where your main content would go. The layout provides a consistent structure with sidebar navigation and header actions.</p>
                
                <div class="demo-cards">
                  <div class="demo-card">
                    <h4>Card 1</h4>
                    <p>Sample content for demonstration.</p>
                  </div>
                  <div class="demo-card">
                    <h4>Card 2</h4>
                    <p>More sample content here.</p>
                  </div>
                  <div class="demo-card">
                    <h4>Card 3</h4>
                    <p>Additional content for the layout.</p>
                  </div>
                </div>
              </div>
            </app-dashboard-layout>
          </div>
        </div>

        <div class="showcase-subsection">
          <h3>Product Listing Template</h3>
          <div class="showcase-item">
            <p class="mb-4 text-gray-600">This template demonstrates a complete product listing page with filtering, sorting, and grid layout.</p>
            <app-product-listing-template 
              [products]="sampleProducts"
              (filterChange)="onFilterChange($event)"
              (sortChange)="onSortChange($event)"
            ></app-product-listing-template>
          </div>
        </div>

        <div class="showcase-subsection">
          <h3>Blog Layout Template</h3>
          <div class="showcase-item">
            <app-blog-layout
              [blogPosts]="sampleBlogPosts"
              [featuredPosts]="sampleBlogPosts.slice(0, 1)"
              [hasMorePosts]="true"
              (postClick)="onBlogPostClick($event)"
              (filterChange)="onBlogFilterChange($event)"
              (subscribe)="onBlogSubscribe()"
              (tagClick)="onBlogTagClick($event)"
            ></app-blog-layout>
          </div>
        </div>

        <div class="showcase-subsection">
          <h3>Dashboard Page</h3>
          <div class="showcase-item">
            <p class="mb-4 text-gray-600">This is a comprehensive dashboard page with various widgets, charts, and dashboard elements.</p>
            <div class="dashboard-preview">
              <div class="preview-header">
                <h4>Dashboard Overview</h4>
                <p>Navigate to <code>/dashboard</code> to see the full dashboard</p>
              </div>
              <div class="preview-stats">
                <div class="preview-stat">
                  <div class="stat-icon">📊</div>
                  <div class="stat-info">
                    <h5>Stats Cards</h5>
                    <p>Revenue, Users, Orders, Uptime</p>
                  </div>
                </div>
                <div class="preview-stat">
                  <div class="stat-icon">👥</div>
                  <div class="stat-info">
                    <h5>Recent Activity</h5>
                    <p>Team member activities</p>
                  </div>
                </div>
                <div class="preview-stat">
                  <div class="stat-icon">⚡</div>
                  <div class="stat-info">
                    <h5>Quick Actions</h5>
                    <p>Common tasks and shortcuts</p>
                  </div>
                </div>
                <div class="preview-stat">
                  <div class="stat-icon">📋</div>
                  <div class="stat-info">
                    <h5>Projects Table</h5>
                    <p>Project status and progress</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

                 <div class="showcase-subsection">
           <h3>Shopping Cart & Checkout</h3>
           <div class="showcase-item">
             <p class="mb-4 text-gray-600">A complete e-commerce shopping cart with multi-step checkout process.</p>
             <div class="cart-preview">
               <div class="preview-header">
                 <h4>Shopping Cart Features</h4>
                 <p>Navigate to <code>/cart</code> to see the full shopping cart</p>
               </div>
               <div class="preview-features">
                 <div class="preview-feature">
                   <div class="feature-icon">🛒</div>
                   <div class="feature-info">
                     <h5>Cart Management</h5>
                     <p>Add, remove, update quantities</p>
                   </div>
                 </div>
                 <div class="preview-feature">
                   <div class="feature-icon">🚚</div>
                   <div class="feature-info">
                     <h5>Shipping Address</h5>
                     <p>Multi-step checkout process</p>
                   </div>
                 </div>
                 <div class="preview-feature">
                   <div class="feature-icon">💳</div>
                   <div class="feature-info">
                     <h5>Payment Methods</h5>
                     <p>Credit card, PayPal, Apple Pay</p>
                   </div>
                 </div>
                 <div class="preview-feature">
                   <div class="feature-icon">🎫</div>
                   <div class="feature-info">
                     <h5>Promo Codes</h5>
                     <p>Discount and savings tracking</p>
                   </div>
                 </div>
               </div>
             </div>
           </div>
         </div>

         <div class="showcase-subsection">
           <h3>Analytics & Reports Dashboard</h3>
           <div class="showcase-item">
             <p class="mb-4 text-gray-600">A comprehensive analytics dashboard with interactive charts, KPIs, and data visualization.</p>
             <div class="analytics-preview">
               <div class="preview-header">
                 <h4>Analytics Dashboard Features</h4>
                 <p>Navigate to <code>/analytics</code> to see the full analytics dashboard</p>
               </div>
               <div class="preview-features">
                 <div class="preview-feature">
                   <div class="feature-icon">📊</div>
                   <div class="feature-info">
                     <h5>Interactive Charts</h5>
                     <p>Revenue trends, user growth, performance metrics</p>
                   </div>
                 </div>
                 <div class="preview-feature">
                   <div class="feature-icon">🎯</div>
                   <div class="feature-info">
                     <h5>KPI Cards</h5>
                     <p>Key performance indicators with trend analysis</p>
                   </div>
                 </div>
                 <div class="preview-feature">
                   <div class="feature-icon">📈</div>
                   <div class="feature-info">
                     <h5>Data Tables</h5>
                     <p>Product performance, geographic data, traffic sources</p>
                   </div>
                 </div>
                 <div class="preview-feature">
                   <div class="feature-icon">🔍</div>
                   <div class="feature-info">
                     <h5>Advanced Filters</h5>
                     <p>Date ranges, metrics, grouping options</p>
                   </div>
                 </div>
               </div>
             </div>
           </div>
         </div>
      </section>

      <!-- Comprehensive Component Showcase -->
      <section class="showcase-section">
        <h2>Complete Component Library</h2>
        <p>Explore all available components in our atomic design system</p>
        
        <!-- Login Form Components -->
        <div class="showcase-subsection">
          <h3>Login Form Components</h3>
          <p>Components commonly used in authentication forms</p>
          
          <div class="showcase-grid">
            <div class="showcase-item">
              <h4>Form Fields</h4>
              <div class="showcase-flex">
                <app-form-field>
                  <app-label text="Email Address" [required]="true"></app-label>
                  <app-input placeholder="Enter your email" type="email"></app-input>
                </app-form-field>
              </div>
            </div>
            
            <div class="showcase-item">
              <h4>Password Field</h4>
              <div class="showcase-flex">
                <app-form-field>
                  <app-label text="Password" [required]="true"></app-label>
                  <app-input placeholder="Enter password" type="password"></app-input>
                </app-form-field>
              </div>
            </div>
            
            <div class="showcase-item">
              <h4>Remember Me</h4>
              <div class="showcase-flex">
                <app-checkbox label="Remember me"></app-checkbox>
              </div>
            </div>
            
            <div class="showcase-item">
              <h4>Login Button</h4>
              <div class="showcase-flex">
                <app-button label="Sign In" variant="primary" size="lg"></app-button>
              </div>
            </div>
          </div>
        </div>

        <!-- Interactive Components -->
        <div class="showcase-subsection">
          <h3>Interactive Components</h3>
          <p>Components with user interactions and state management</p>
          
          <div class="showcase-grid">
            <div class="showcase-item">
              <h4>Switches & Toggles</h4>
              <div class="showcase-flex">
                <app-switch label="Notifications"></app-switch>
                <app-switch label="Dark Mode"></app-switch>
              </div>
            </div>
            
            <div class="showcase-item">
              <h4>Radio Buttons</h4>
              <div class="showcase-flex">
                <app-radio label="Option 1"></app-radio>
                <app-radio label="Option 2"></app-radio>
                <app-radio label="Option 3"></app-radio>
              </div>
            </div>
            
            <div class="showcase-item">
              <h4>Textarea</h4>
              <div class="showcase-flex">
                <app-textarea placeholder="Enter your message"></app-textarea>
              </div>
            </div>
            
            <div class="showcase-item">
              <h4>Search Box</h4>
              <div class="showcase-flex">
                <app-search-box placeholder="Search components..."></app-search-box>
              </div>
            </div>
          </div>
        </div>

        <!-- Layout Components -->
        <div class="showcase-subsection">
          <h3>Layout Components</h3>
          <p>Components for structuring and organizing content</p>
          
          <div class="showcase-grid">
            <div class="showcase-item">
              <h4>Dividers</h4>
              <div class="showcase-flex">
                <app-divider></app-divider>
                <app-divider variant="primary"></app-divider>
                <app-divider variant="success"></app-divider>
              </div>
            </div>
            
            <div class="showcase-item">
              <h4>Progress Bars</h4>
              <div class="showcase-flex">
                <app-progress-bar [progress]="25" [showLabel]="true"></app-progress-bar>
                <app-progress-bar [progress]="50" [showLabel]="true"></app-progress-bar>
                <app-progress-bar [progress]="75" [showLabel]="true"></app-progress-bar>
              </div>
            </div>
            
            <div class="showcase-item">
              <h4>Cards</h4>
              <div class="showcase-flex">
                <app-card>
                  <app-card-title title="Sample Card" subtitle="This is a sample card"></app-card-title>
                  <p>Card content goes here</p>
                </app-card>
              </div>
            </div>
          </div>
        </div>

        <!-- Navigation Components -->
        <div class="showcase-subsection">
          <h3>Navigation Components</h3>
          <p>Components for site navigation and user guidance</p>
          
          <div class="showcase-grid">
            <div class="showcase-item">
              <h4>Breadcrumbs</h4>
              <div class="showcase-flex">
                <app-breadcrumb [items]="breadcrumbItems"></app-breadcrumb>
              </div>
            </div>
            
            <div class="showcase-item">
              <h4>Pagination</h4>
              <div class="showcase-flex">
                <app-pagination [currentPage]="1" [totalPages]="10"></app-pagination>
              </div>
            </div>
            
            <div class="showcase-item">
              <h4>Tags</h4>
              <div class="showcase-flex">
                <app-tag text="Design" variant="primary"></app-tag>
                <app-tag text="Development" variant="success"></app-tag>
                <app-tag text="UI/UX" variant="warning"></app-tag>
              </div>
            </div>
          </div>
        </div>

        <!-- Feedback Components -->
        <div class="showcase-subsection">
          <h3>Feedback Components</h3>
          <p>Components for user feedback and system status</p>
          
          <div class="showcase-grid">
            <div class="showcase-item">
              <h4>Alerts</h4>
              <div class="showcase-flex">
                <app-alert message="This is an info message" type="info"></app-alert>
                <app-alert message="Operation completed successfully" type="success"></app-alert>
                <app-alert message="Please check your input" type="warning"></app-alert>
                <app-alert message="An error occurred" type="error"></app-alert>
              </div>
            </div>
            
            <div class="showcase-item">
              <h4>Toast Notifications</h4>
              <div class="showcase-flex">
                <app-toast message="Success message" type="success" [isVisible]="true"></app-toast>
              </div>
            </div>
            
            <div class="showcase-item">
              <h4>Modal</h4>
              <div class="showcase-flex">
                <app-button label="Open Modal" variant="secondary" (pressed)="openSampleModal()"></app-button>
                <app-modal [isOpen]="showSampleModal" (close)="closeSampleModal()" title="Sample Modal">
                  <p>This is a sample modal content. You can put any content here.</p>
                  <div class="modal-actions">
                    <app-button label="Cancel" variant="secondary" (pressed)="closeSampleModal()"></app-button>
                    <app-button label="Confirm" variant="primary" (pressed)="closeSampleModal()"></app-button>
                  </div>
                </app-modal>
              </div>
            </div>
          </div>
        </div>

        <!-- Component Overview -->
        <div class="showcase-subsection">
          <h3>Component Overview</h3>
          <p>Our atomic design system includes the following categories:</p>
          
          <div class="showcase-grid">
            <div class="showcase-item">
              <h4>Atoms</h4>
              <ul>
                <li>Buttons - Various variants and sizes</li>
                <li>Inputs - Text, email, password types</li>
                <li>Labels - With required indicators</li>
                <li>Icons - Multiple sizes and names</li>
                <li>Checkboxes - Toggle states</li>
                <li>Switches - On/off toggles</li>
                <li>Radio buttons - Single selection</li>
                <li>Textarea - Multi-line input</li>
                <li>Badges - Status indicators</li>
                <li>Avatars - User profile images</li>
                <li>Cards - Content containers</li>
                <li>Dividers - Visual separators</li>
                <li>Progress bars - Status indicators</li>
              </ul>
            </div>
            
            <div class="showcase-item">
              <h4>Molecules</h4>
              <ul>
                <li>Form fields - Label + input combinations</li>
                <li>Search boxes - Search functionality</li>
                <li>Alerts - User notifications</li>
                <li>Toast - Temporary messages</li>
                <li>Modal - Overlay dialogs</li>
                <li>Breadcrumbs - Navigation paths</li>
                <li>Pagination - Page navigation</li>
                <li>Card titles - Card headers</li>
                <li>Settings panels - Configuration UI</li>
              </ul>
            </div>
            
            <div class="showcase-item">
              <h4>Organisms</h4>
              <ul>
                <li>Product cards - Product displays</li>
                <li>User profiles - User information</li>
                <li>Header navigation - Site navigation</li>
                <li>Footer - Site footer</li>
                <li>Data tables - Tabular data</li>
                <li>Stats cards - Metric displays</li>
                <li>Blog lists - Blog post collections</li>
              </ul>
            </div>
            
            <div class="showcase-item">
              <h4>Templates</h4>
              <ul>
                <li>Dashboard layout - Admin interface</li>
                <li>Product listing - Product pages</li>
                <li>Blog layout - Blog pages</li>
                <li>User dashboard - User interface</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  `,
  styles: [`
    .showcase-page {
      max-width: 1200px;
      margin: 0 auto;
      padding: 2rem;
    }

    .navigation-section {
      margin-bottom: 3rem;
      text-align: center;
    }

    .navigation-section h2 {
      font-size: 1.5rem;
      color: #1f2937;
      margin-bottom: 1.5rem;
    }

    .navigation-buttons {
      display: flex;
      gap: 1rem;
      justify-content: center;
      flex-wrap: wrap;
    }

    .nav-button {
      display: inline-block;
      padding: 0.75rem 1.5rem;
      border-radius: 0.5rem;
      text-decoration: none;
      color: white;
      font-weight: 600;
      transition: all 0.3s ease;
      cursor: pointer;
    }

    .nav-button:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
    }

    .nav-button.login {
      background: #ef4444;
    }

    .nav-button.register {
      background: #8b5cf6;
    }

    .nav-button.showcase {
      background: #06b6d4;
    }

    .nav-button.products {
      background: #3b82f6;
    }

    .nav-button.catalog {
      background: #10b981;
    }

    .nav-button.cart {
      background: #ef4444;
    }

    .nav-button.analytics {
      background: #8b5cf6;
    }

    .nav-button.blog {
      background: #f59e0b;
    }

    .nav-button.dashboard {
      background: #6366f1;
    }

    .nav-button.profile {
      background: #06b6d4;
    }

    .nav-button.home {
      background: #6b7280;
    }

    .showcase-header {
      text-align: center;
      margin-bottom: 3rem;
      padding: 2rem;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      border-radius: 0.5rem;
    }

    .showcase-header h1 {
      font-size: 2.5rem;
      margin: 0 0 1rem 0;
    }

    .showcase-header p {
      font-size: 1.125rem;
      margin: 0;
      opacity: 0.9;
    }

    .showcase-section {
      margin-bottom: 4rem;
    }

    .showcase-section h2 {
      font-size: 2rem;
      color: #1f2937;
      margin-bottom: 2rem;
      padding-bottom: 0.5rem;
      border-bottom: 2px solid #e5e7eb;
    }

    .showcase-subsection {
      margin-bottom: 3rem;
    }

    .showcase-subsection h3 {
      font-size: 1.5rem;
      color: #374151;
      margin-bottom: 1.5rem;
    }

    .showcase-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 2rem;
    }

    .showcase-item {
      padding: 1.5rem;
      background: white;
      border: 1px solid #e5e7eb;
      border-radius: 0.5rem;
      box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1);
      overflow: hidden;
    }

    .showcase-item h4 {
      font-size: 1rem;
      color: #6b7280;
      margin: 0 0 1rem 0;
      text-transform: uppercase;
      letter-spacing: 0.05em;
    }

    .showcase-flex {
      display: flex;
      gap: 1rem;
      align-items: center;
      flex-wrap: wrap;
    }

    .dashboard-content-demo {
      padding: 2rem;
    }

    .dashboard-content-demo h3 {
      margin-bottom: 1rem;
    }

    .demo-cards {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 1rem;
      margin-top: 2rem;
    }

    .demo-card {
      padding: 1.5rem;
      background: white;
      border: 1px solid #e5e7eb;
      border-radius: 0.5rem;
      box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1);
    }

    .demo-card h4 {
      margin: 0 0 0.5rem 0;
      color: #374151;
    }

    .demo-card p {
      margin: 0;
      color: #6b7280;
    }

    @media (max-width: 768px) {
      .showcase-page {
        padding: 1rem;
      }

      .showcase-header h1 {
        font-size: 2rem;
      }

      .showcase-grid {
        grid-template-columns: 1fr;
      }

      .showcase-flex {
        gap: 0.5rem;
      }

             .showcase-item {
         padding: 1rem;
       }
     }

     /* Dashboard Preview Styles */
     .dashboard-preview {
       background: #f8fafc;
       border-radius: 0.5rem;
       padding: 1.5rem;
       border: 1px solid #e5e7eb;
     }

     .preview-header {
       text-align: center;
       margin-bottom: 1.5rem;
     }

     .preview-header h4 {
       margin: 0 0 0.5rem 0;
       color: #1f2937;
       font-size: 1.25rem;
     }

     .preview-header p {
       margin: 0;
       color: #6b7280;
       font-size: 0.875rem;
     }

     .preview-header code {
       background: #e5e7eb;
       padding: 0.25rem 0.5rem;
       border-radius: 0.25rem;
       font-family: monospace;
       color: #374151;
     }

     .preview-stats {
       display: grid;
       grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
       gap: 1rem;
     }

     .preview-stat {
       display: flex;
       align-items: center;
       gap: 1rem;
       padding: 1rem;
       background: white;
       border-radius: 0.5rem;
       border: 1px solid #e5e7eb;
       transition: transform 0.2s ease, box-shadow 0.2s ease;
     }

     .preview-stat:hover {
       transform: translateY(-2px);
       box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
     }

     .stat-icon {
       font-size: 2rem;
       width: 60px;
       height: 60px;
       display: flex;
       align-items: center;
       justify-content: center;
       background: #f3f4f6;
       border-radius: 0.5rem;
     }

     .stat-info h5 {
       margin: 0 0 0.25rem 0;
       color: #1f2937;
       font-size: 1rem;
       font-weight: 600;
     }

     .stat-info p {
       margin: 0;
       color: #6b7280;
       font-size: 0.875rem;
     }

     /* Cart Preview Styles */
     .cart-preview {
       background: #f8fafc;
       border-radius: 0.5rem;
       padding: 1.5rem;
       border: 1px solid #e5e7eb;
     }

     .preview-features {
       display: grid;
       grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
       gap: 1rem;
     }

     .preview-feature {
       display: flex;
       align-items: center;
       gap: 1rem;
       padding: 1rem;
       background: white;
       border-radius: 0.5rem;
       border: 1px solid #e5e7eb;
       transition: transform 0.2s ease, box-shadow 0.2s ease;
     }

     .preview-feature:hover {
       transform: translateY(-2px);
       box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
     }

     .feature-icon {
       font-size: 2rem;
       width: 60px;
       height: 60px;
       display: flex;
       align-items: center;
       justify-content: center;
       background: #f3f4f6;
       border-radius: 0.5rem;
     }

     .feature-info h5 {
       margin: 0 0 0.25rem 0;
       color: #1f2937;
       font-size: 1rem;
       font-weight: 600;
     }

     .feature-info p {
       margin: 0;
       color: #6b7280;
       font-size: 0.875rem;
     }

     /* Analytics Preview Styles */
     .analytics-preview {
       background: #f8fafc;
       border-radius: 0.5rem;
       padding: 1.5rem;
       border: 1px solid #e5e7eb;
     }
   `]
})
export class ComponentShowcasePageComponent {
  currentPage = 1;
  sidebarCollapsed = false;
  modalVisible = false;
  checkboxChecked = true;
  checkboxCheckedDisabled = true;
  radioValue = '2';
  sampleBlogDate1 = new Date('2024-01-15');
  sampleBlogDate2 = new Date('2024-01-12');

  // Sample data for components
  sampleProduct: ProductData = {
    id: '1',
    name: 'Sample Product',
    description: 'This is a sample product description for demonstration purposes.',
    price: 99.99,
    originalPrice: 129.99,
    currency: 'USD',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500',
    rating: 4.5,
    reviewCount: 128,
    category: 'Electronics',
    tags: ['New', 'Featured'],
    inStock: true,
    stockCount: 15,
    discount: 23,
    isNew: true,
    isFeatured: true
  };

  sampleProducts: ProductData[] = [
    this.sampleProduct,
    { 
      ...this.sampleProduct, 
      id: '2', 
      name: 'Wireless Headphones',
      description: 'Premium wireless headphones with noise cancellation.',
      price: 199.99,
      originalPrice: 249.99,
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500',
      category: 'Audio',
      tags: ['Wireless', 'Premium']
    },
    { 
      ...this.sampleProduct, 
      id: '3', 
      name: 'Smart Watch',
      description: 'Feature-rich smartwatch with health monitoring.',
      price: 299.99,
      originalPrice: 349.99,
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500',
      category: 'Wearables',
      tags: ['Smart', 'Health']
    },
    { 
      ...this.sampleProduct, 
      id: '4', 
      name: 'Laptop',
      description: 'High-performance laptop for work and gaming.',
      price: 1299.99,
      originalPrice: 1499.99,
      image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500',
      category: 'Computers',
      tags: ['High-Performance', 'Gaming']
    },
    { 
      ...this.sampleProduct, 
      id: '5', 
      name: 'Camera',
      description: 'Professional DSLR camera for photography enthusiasts.',
      price: 899.99,
      originalPrice: 1099.99,
      image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500',
      category: 'Photography',
      tags: ['Professional', 'DSLR']
    },
    { 
      ...this.sampleProduct, 
      id: '6', 
      name: 'Gaming Console',
      description: 'Next-generation gaming console for immersive gameplay.',
      price: 499.99,
      originalPrice: 599.99,
      image: 'https://images.unsplash.com/photo-1486401899868-0e435ed85128?w=500',
      category: 'Gaming',
      tags: ['Next-Gen', 'Immersive']
    }
  ];

  sampleBlogPosts = [
    {
      id: 1,
      title: 'Getting Started with Angular 20: A Complete Guide',
      excerpt: 'Learn the fundamentals of Angular 20 and build your first application with modern development practices.',
      content: 'Full content here...',
      imageUrl: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=500',
      category: 'Development',
      author: 'John Doe',
      date: new Date('2024-01-15'),
      tags: ['Angular', 'TypeScript', 'Web Development'],
      readTime: 8
    },
    {
      id: 2,
      title: 'Designing Beautiful User Interfaces with Tailwind CSS',
      excerpt: 'Master the art of creating stunning UIs using Tailwind CSS utility classes and design principles.',
      content: 'Full content here...',
      imageUrl: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=500',
      category: 'Design',
      author: 'Jane Smith',
      date: new Date('2024-01-12'),
      tags: ['CSS', 'Design', 'UI/UX'],
      readTime: 6
    }
  ];

  sampleUser = {
    name: 'John Doe',
    email: 'john@example.com',
    role: 'Administrator',
    department: 'Engineering'
  };

  // Breadcrumb data
  breadcrumbItems: BreadcrumbItem[] = [
    { label: 'Home', url: '/' },
    { label: 'Components', url: '/components' },
    { label: 'Showcase', active: true }
  ];

  // Table data
  tableColumns: TableColumn[] = [
    { key: 'id', label: 'ID', sortable: true, width: '80px' },
    { key: 'name', label: 'Name', sortable: true },
    { key: 'email', label: 'Email', sortable: true },
    { key: 'role', label: 'Role', sortable: true },
    { key: 'status', label: 'Status', sortable: true }
  ];

  tableData: TableRow[] = [
    { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Admin', status: 'Active' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'User', status: 'Active' },
    { id: 3, name: 'Bob Johnson', email: 'bob@example.com', role: 'Editor', status: 'Inactive' },
    { id: 4, name: 'Alice Brown', email: 'alice@example.com', role: 'User', status: 'Active' },
    { id: 5, name: 'Charlie Wilson', email: 'charlie@example.com', role: 'Admin', status: 'Active' }
  ];

  tableFilters = [
    { label: 'Active', value: 'Active' },
    { label: 'Inactive', value: 'Inactive' },
    { label: 'Admin', value: 'Admin' },
    { label: 'User', value: 'User' }
  ];

  // Footer data
  footerSections: FooterSection[] = [
    {
      title: 'Product',
      links: [
        { label: 'Features', url: '#' },
        { label: 'Pricing', url: '#' },
        { label: 'Documentation', url: '#' }
      ]
    },
    {
      title: 'Company',
      links: [
        { label: 'About', url: '#' },
        { label: 'Blog', url: '#' },
        { label: 'Careers', url: '#' }
      ]
    },
    {
      title: 'Support',
      links: [
        { label: 'Help Center', url: '#' },
        { label: 'Contact', url: '#' },
        { label: 'Status', url: '#' }
      ]
    }
  ];

  socialLinks: FooterLink[] = [
    { label: 'Facebook', url: '#' },
    { label: 'Twitter', url: '#' },
    { label: 'LinkedIn', url: '#' },
    { label: 'Instagram', url: '#' }
  ];

  legalLinks: FooterLink[] = [
    { label: 'Privacy Policy', url: '#' },
    { label: 'Terms of Service', url: '#' },
    { label: 'Cookie Policy', url: '#' }
  ];

  // Sidebar data
  sidebarItems: SidebarItem[] = [
    { label: 'Dashboard', icon: 'dashboard', url: '/dashboard', active: true },
    { label: 'Users', icon: 'users', url: '/users' },
    { label: 'Analytics', icon: 'analytics', url: '/analytics' },
    { label: 'Settings', icon: 'settings', url: '/settings' }
  ];

  // Navbar data
  navbarItems = [
    { label: 'Home', route: '/' },
    { label: 'Products', route: '/products' },
    { label: 'About', route: '/about' },
    { label: 'Contact', route: '/contact' }
  ];

  // Event handlers
  onButtonClick(label: string): void {
    console.log('Button clicked:', label);
  }

  onAlertDismiss(): void {
    console.log('Alert dismissed');
  }

  onSearch(query: string): void {
    console.log('Search query:', query);
  }

  onBreadcrumbClick(event: {item: BreadcrumbItem, index: number}): void {
    console.log('Breadcrumb clicked:', event);
  }

  onPageChange(page: number): void {
    this.currentPage = page;
    console.log('Page changed to:', page);
  }

  onTableRowClick(event: {row: TableRow, index: number}): void {
    console.log('Table row clicked:', event);
  }

  onNavClick(item: SidebarItem): void {
    console.log('Navigation clicked:', item);
  }

  onLogout(): void {
    console.log('Logout clicked');
  }

  onSidebarToggle(collapsed: boolean): void {
    this.sidebarCollapsed = collapsed;
    console.log('Sidebar toggled:', collapsed);
  }

  onAddToCart(product: ProductData): void {
    console.log('Add to cart:', product);
  }

  onAddToWishlist(product: ProductData): void {
    console.log('Add to wishlist:', product);
  }

  onNavbarClick(item: any): void {
    console.log('Navbar clicked:', item);
  }

  onProfileAction(action: any): void {
    console.log('Profile action:', action);
  }

  onToastClose(): void {
    console.log('Toast closed');
  }

  openModal(): void {
    this.modalVisible = true;
  }

  closeModal(): void {
    this.modalVisible = false;
  }

  onFilterChange(filters: any): void {
    console.log('Filters changed:', filters);
  }

  onBlogFilterChange(filters: any): void {
    console.log('Blog filters changed:', filters);
  }

  onBlogPostClick(post: any): void {
    console.log('Blog post clicked:', post);
  }

  onBlogViewModeChange(mode: any): void {
    console.log('Blog view mode changed:', mode);
  }

  onBlogLoadMore(): void {
    console.log('Blog load more clicked');
  }

  onBlogSubscribe(): void {
    console.log('Blog subscribe clicked');
  }

  onBlogTagClick(tag: string): void {
    console.log('Blog tag clicked:', tag);
  }

  onSwitchToggle(checked: boolean): void {
    console.log('Switch toggled:', checked);
  }

  onSortChange(sort: any): void {
    console.log('Sort changed:', sort);
  }

  // Settings Panel data
  settingsCategories = [
    {
      name: 'General',
      icon: 'settings',
      settings: [
        {
          id: 'notifications',
          type: 'toggle' as const,
          label: 'Enable Notifications',
          description: 'Receive push notifications for important updates',
          value: true,
          placeholder: '',
          required: false,
          disabled: false
        },
        {
          id: 'theme',
          type: 'select' as const,
          label: 'Theme',
          description: 'Choose your preferred color scheme',
          value: 'light',
          options: [
            { label: 'Light', value: 'light' },
            { label: 'Dark', value: 'dark' },
            { label: 'Auto', value: 'auto' }
          ],
          placeholder: '',
          required: false,
          disabled: false
        },
        {
          id: 'language',
          type: 'radio' as const,
          label: 'Language',
          description: 'Select your preferred language',
          value: 'en',
          options: [
            { label: 'English', value: 'en' },
            { label: 'Spanish', value: 'es' },
            { label: 'French', value: 'fr' }
          ],
          placeholder: '',
          required: false,
          disabled: false
        }
      ]
    },
    {
      name: 'Privacy',
      icon: 'shield',
      settings: [
        {
          id: 'dataCollection',
          type: 'toggle' as const,
          label: 'Data Collection',
          description: 'Allow us to collect usage data for improvements',
          value: false,
          placeholder: '',
          required: false,
          disabled: false
        },
        {
          id: 'analytics',
          type: 'checkbox' as const,
          label: 'Analytics',
          description: 'Select which analytics to enable',
          value: ['performance', 'errors'],
          options: [
            { label: 'Performance', value: 'performance' },
            { label: 'Errors', value: 'errors' },
            { label: 'User Behavior', value: 'behavior' }
          ],
          placeholder: '',
          required: false,
          disabled: false
        }
      ]
    }
  ];

  // Stats Card data
  revenueStats = {
    title: 'Total Revenue',
    value: '$24,780',
    change: { value: 12.5, isPositive: true, period: 'vs last month' },
    icon: 'dollar-sign',
    color: 'success' as const,
    trend: 'up' as const
  };

  userStats = {
    title: 'Active Users',
    value: '1,847',
    change: { value: 8.2, isPositive: true, period: 'vs last month' },
    icon: 'users',
    color: 'primary' as const,
    trend: 'up' as const
  };

  systemStats = {
    title: 'System Uptime',
    value: '98.2%',
    change: { value: 0.3, isPositive: true, period: 'vs last month' },
    icon: 'activity',
    color: 'info' as const,
    trend: 'stable' as const
  };

  // Settings Panel event handlers
  onSettingChange(event: { id: string; value: any }): void {
    console.log('Setting changed:', event);
  }

  onSettingsSave(): void {
    console.log('Settings saved');
  }

  onSettingsReset(): void {
    console.log('Settings reset to defaults');
  }

  // Additional properties for comprehensive showcase
  showSampleModal = false;
  sampleTableColumns = [
    { key: 'name', label: 'Name' },
    { key: 'email', label: 'Email' },
    { key: 'role', label: 'Role' }
  ];
  sampleTableRows = [
    { name: 'John Doe', email: 'john@example.com', role: 'Admin' },
    { name: 'Jane Smith', email: 'jane@example.com', role: 'User' }
  ];
  sampleBlogPost = {
    id: 1,
    title: 'Sample Blog Post',
    excerpt: 'This is a sample blog post for demonstration',
    author: 'John Doe',
    date: '2024-01-15',
    tags: ['Design', 'Development']
  };

  // Additional methods for comprehensive showcase
  openSampleModal(): void {
    this.showSampleModal = true;
  }

  closeSampleModal(): void {
    this.showSampleModal = false;
  }
}
