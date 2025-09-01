import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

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

// Molecules
import { AlertComponent } from '../../molecules/alert/alert';
import { BreadcrumbComponent, BreadcrumbItem } from '../../molecules/breadcrumb/breadcrumb';
import { PaginationComponent } from '../../molecules/pagination/pagination';
import { ToastComponent } from '../../molecules/toast/toast';
import { ModalComponent } from '../../molecules/modal/modal';
import { FormFieldComponent } from '../../molecules/form-field/form-field';
import { CardTitleComponent } from '../../molecules/card-title/card-title';
import { SearchBoxComponent } from '../../molecules/search-box/search-box';

// Organisms
import { FooterComponent, FooterLink, FooterSection } from '../../organisms/footer/footer';
import { DataTableComponent, TableColumn, TableRow } from '../../organisms/data-table/data-table';
import { ProductCard, ProductData } from '../../organisms/product-card/product-card';
import { HeaderNavbarComponent } from '../../organisms/header-navbar/header-navbar';
import { UserProfileComponent } from '../../organisms/user-profile/user-profile.component';

// Templates
import { DashboardLayoutComponent, SidebarItem } from '../../templates/dashboard-layout/dashboard-layout';
import { ProductListingTemplateComponent } from '../../templates/product-listing/product-listing';

@Component({
  selector: 'app-component-showcase-page',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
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
    // Molecules
    AlertComponent,
    BreadcrumbComponent,
    PaginationComponent,
    ToastComponent,
    ModalComponent,
    FormFieldComponent,
    CardTitleComponent,
    SearchBoxComponent,
    // Organisms
    FooterComponent,
    DataTableComponent,
    ProductCard,
    HeaderNavbarComponent,
    UserProfileComponent,
    // Templates
    DashboardLayoutComponent,
    ProductListingTemplateComponent
  ],
  template: `
    <div class="showcase-page">
      <header class="showcase-header">
        <h1>Atomic Design Component Library</h1>
        <p>A comprehensive showcase of all atomic design components</p>
      </header>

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
              <app-avatar name="Jane Smith" imageUrl="https://via.placeholder.com/100" size="lg"></app-avatar>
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
                  <img src="https://via.placeholder.com/300x200" alt="Card image" style="width: 100%; height: 200px; object-fit: cover;">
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
            <app-product-listing-template 
              [products]="sampleProducts"
              (filterChange)="onFilterChange($event)"
              (sortChange)="onSortChange($event)"
            ></app-product-listing-template>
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
  `]
})
export class ComponentShowcasePageComponent {
  currentPage = 1;
  sidebarCollapsed = false;
  modalVisible = false;
  checkboxChecked = true;
  checkboxCheckedDisabled = true;
  radioValue = '2';

  // Sample data for components
  sampleProduct: ProductData = {
    id: '1',
    name: 'Sample Product',
    description: 'This is a sample product description for demonstration purposes.',
    price: 99.99,
    originalPrice: 129.99,
    currency: 'USD',
    image: 'https://via.placeholder.com/300x200',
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
    { ...this.sampleProduct, id: '2', name: 'Product 2' },
    { ...this.sampleProduct, id: '3', name: 'Product 3' }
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

  onSortChange(sort: any): void {
    console.log('Sort changed:', sort);
  }
}
