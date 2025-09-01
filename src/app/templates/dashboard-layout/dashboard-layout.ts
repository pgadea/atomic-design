import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface SidebarItem {
  label: string;
  icon: string;
  url: string;
  active?: boolean;
}

@Component({
  selector: 'app-dashboard-layout',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="dashboard-layout">
      <!-- Sidebar -->
      <aside 
        class="dashboard-sidebar"
        [class.dashboard-sidebar--collapsed]="sidebarCollapsed"
      >
        <div class="dashboard-sidebar__header">
          <h2 class="dashboard-sidebar__title" *ngIf="!sidebarCollapsed">
            {{ title }}
          </h2>
          <button 
            class="dashboard-sidebar__toggle"
            (click)="toggleSidebar()"
            aria-label="Toggle sidebar"
          >
            <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path 
                *ngIf="!sidebarCollapsed"
                fill-rule="evenodd" 
                d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 15a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" 
                clip-rule="evenodd"
              ></path>
              <path 
                *ngIf="sidebarCollapsed"
                fill-rule="evenodd" 
                d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" 
                clip-rule="evenodd"
              ></path>
            </svg>
          </button>
        </div>

        <nav class="dashboard-sidebar__nav">
          <ul class="dashboard-sidebar__list">
            <li 
              *ngFor="let item of sidebarItems"
              class="dashboard-sidebar__item"
            >
              <a 
                [href]="item.url"
                class="dashboard-sidebar__link"
                [class.dashboard-sidebar__link--active]="item.active"
                (click)="onNavClick($event, item)"
              >
                <svg class="dashboard-sidebar__icon" fill="currentColor" viewBox="0 0 20 20">
                  <path *ngIf="item.icon === 'home'" fill-rule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clip-rule="evenodd"></path>
                  <path *ngIf="item.icon === 'dashboard'" fill-rule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clip-rule="evenodd"></path>
                  <path *ngIf="item.icon === 'users'" fill-rule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clip-rule="evenodd"></path>
                  <path *ngIf="item.icon === 'settings'" fill-rule="evenodd" d="M11.49 3.17c-.38-1.56-2.6-1.56-2.98 0a1.532 1.532 0 01-2.286.948c-1.372-.836-2.942.734-2.106 2.106.54.886.061 2.042-.947 2.287-1.561.379-1.561 2.6 0 2.978a1.532 1.532 0 01.947 2.287c-.836 1.372.734 2.942 2.106 2.106a1.532 1.532 0 012.287.947c.379 1.561 2.6 1.561 2.978 0a1.533 1.533 0 012.287-.947c1.372.836 2.942-.734 2.106-2.106a1.533 1.533 0 01.947-2.287c1.561-.379 1.561-2.6 0-2.978a1.532 1.532 0 01-.947-2.287c.836-1.372-.734-2.942-2.106-2.106a1.532 1.532 0 01-2.287-.947zM10 13a3 3 0 100-6 3 3 0 000 6z" clip-rule="evenodd"></path>
                  <path *ngIf="item.icon === 'analytics'" fill-rule="evenodd" d="M3 3a1 1 0 000 2v8a2 2 0 002 2h2.586l-1.293 1.293a1 1 0 101.414 1.414L10 15.414l2.293 2.293a1 1 0 001.414-1.414L12.414 15H15a2 2 0 002-2V5a1 1 0 100-2H3zm11.707 4.707a1 1 0 00-1.414-1.414L10 9.586 8.707 8.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path>
                </svg>
                <span *ngIf="!sidebarCollapsed" class="dashboard-sidebar__label">
                  {{ item.label }}
                </span>
              </a>
            </li>
          </ul>
        </nav>

        <!-- User section -->
        <div class="dashboard-sidebar__user" *ngIf="!sidebarCollapsed">
          <div class="dashboard-sidebar__user-info">
            <div class="dashboard-sidebar__user-avatar">
              <img 
                *ngIf="userAvatar"
                [src]="userAvatar" 
                [alt]="userName"
                class="dashboard-sidebar__user-image"
              />
              <div *ngIf="!userAvatar" class="dashboard-sidebar__user-placeholder">
                {{ getUserInitials() }}
              </div>
            </div>
            <div class="dashboard-sidebar__user-details">
              <p class="dashboard-sidebar__user-name">{{ userName }}</p>
              <p class="dashboard-sidebar__user-role">{{ userRole }}</p>
            </div>
          </div>
          <button 
            class="dashboard-sidebar__logout"
            (click)="onLogout()"
            title="Logout"
          >
            <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M3 3a1 1 0 00-1 1v12a1 1 0 102 0V4a1 1 0 00-1-1zm10.293 9.293a1 1 0 001.414 1.414l3-3a1 1 0 000-1.414l-3-3a1 1 0 10-1.414 1.414L14.586 9H7a1 1 0 100 2h7.586l-1.293 1.293z" clip-rule="evenodd"></path>
            </svg>
          </button>
        </div>
      </aside>

      <!-- Main content -->
      <main class="dashboard-main">
        <!-- Top header -->
        <header class="dashboard-header">
          <div class="dashboard-header__content">
            <h1 class="dashboard-header__title">{{ pageTitle }}</h1>
            <div class="dashboard-header__actions">
              <ng-content select="[header-actions]"></ng-content>
            </div>
          </div>
        </header>

        <!-- Page content -->
        <div class="dashboard-content">
          <ng-content></ng-content>
        </div>
      </main>
    </div>
  `,
  styles: [`
    .dashboard-layout {
      display: flex;
      min-height: 100vh;
    }

    .dashboard-sidebar {
      width: 280px;
      background-color: #1f2937;
      color: #f9fafb;
      display: flex;
      flex-direction: column;
      transition: width 0.3s ease;
      flex-shrink: 0;
    }

    .dashboard-sidebar--collapsed {
      width: 64px;
    }

    .dashboard-sidebar__header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 1.5rem;
      border-bottom: 1px solid #374151;
    }

    .dashboard-sidebar__title {
      font-size: 1.25rem;
      font-weight: 700;
      margin: 0;
      color: white;
    }

    .dashboard-sidebar__toggle {
      background: none;
      border: none;
      color: #9ca3af;
      cursor: pointer;
      padding: 0.5rem;
      border-radius: 0.375rem;
      transition: all 0.2s;
    }

    .dashboard-sidebar__toggle:hover {
      background-color: #374151;
      color: white;
    }

    .dashboard-sidebar__nav {
      flex: 1;
      padding: 1rem 0;
    }

    .dashboard-sidebar__list {
      list-style: none;
      margin: 0;
      padding: 0;
    }

    .dashboard-sidebar__item {
      margin: 0.25rem 0;
    }

    .dashboard-sidebar__link {
      display: flex;
      align-items: center;
      padding: 0.75rem 1.5rem;
      color: #d1d5db;
      text-decoration: none;
      transition: all 0.2s;
      border-radius: 0.375rem;
      margin: 0 0.5rem;
    }

    .dashboard-sidebar__link:hover {
      background-color: #374151;
      color: white;
    }

    .dashboard-sidebar__link--active {
      background-color: #3b82f6;
      color: white;
    }

    .dashboard-sidebar__icon {
      width: 1.25rem;
      height: 1.25rem;
      flex-shrink: 0;
    }

    .dashboard-sidebar__label {
      margin-left: 0.75rem;
      font-weight: 500;
    }

    .dashboard-sidebar__user {
      padding: 1rem 1.5rem;
      border-top: 1px solid #374151;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    .dashboard-sidebar__user-info {
      display: flex;
      align-items: center;
      gap: 0.75rem;
    }

    .dashboard-sidebar__user-avatar {
      width: 2.5rem;
      height: 2.5rem;
      border-radius: 50%;
      overflow: hidden;
      flex-shrink: 0;
    }

    .dashboard-sidebar__user-image {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .dashboard-sidebar__user-placeholder {
      width: 100%;
      height: 100%;
      background-color: #3b82f6;
      color: white;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 600;
      font-size: 0.875rem;
    }

    .dashboard-sidebar__user-details {
      min-width: 0;
    }

    .dashboard-sidebar__user-name {
      font-weight: 600;
      margin: 0;
      font-size: 0.875rem;
      color: white;
    }

    .dashboard-sidebar__user-role {
      margin: 0;
      font-size: 0.75rem;
      color: #9ca3af;
    }

    .dashboard-sidebar__logout {
      background: none;
      border: none;
      color: #9ca3af;
      cursor: pointer;
      padding: 0.5rem;
      border-radius: 0.375rem;
      transition: all 0.2s;
    }

    .dashboard-sidebar__logout:hover {
      background-color: #374151;
      color: white;
    }

    .dashboard-main {
      flex: 1;
      display: flex;
      flex-direction: column;
      background-color: #f9fafb;
    }

    .dashboard-header {
      background-color: white;
      border-bottom: 1px solid #e5e7eb;
      padding: 1rem 2rem;
    }

    .dashboard-header__content {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .dashboard-header__title {
      font-size: 1.5rem;
      font-weight: 600;
      margin: 0;
      color: #111827;
    }

    .dashboard-header__actions {
      display: flex;
      gap: 1rem;
    }

    .dashboard-content {
      flex: 1;
      padding: 2rem;
    }

    @media (max-width: 768px) {
      .dashboard-sidebar {
        position: fixed;
        top: 0;
        left: 0;
        height: 100vh;
        z-index: 50;
        transform: translateX(-100%);
        transition: transform 0.3s ease;
      }

      .dashboard-sidebar--collapsed {
        transform: translateX(0);
      }

      .dashboard-content {
        padding: 1rem;
      }
    }
  `]
})
export class DashboardLayoutComponent {
  @Input() title: string = 'Dashboard';
  @Input() pageTitle: string = 'Dashboard';
  @Input() sidebarItems: SidebarItem[] = [];
  @Input() sidebarCollapsed: boolean = false;
  @Input() userName: string = 'User Name';
  @Input() userRole: string = 'User Role';
  @Input() userAvatar: string = '';

  @Output() navClick = new EventEmitter<SidebarItem>();
  @Output() logout = new EventEmitter<void>();
  @Output() sidebarToggle = new EventEmitter<boolean>();

  toggleSidebar(): void {
    this.sidebarCollapsed = !this.sidebarCollapsed;
    this.sidebarToggle.emit(this.sidebarCollapsed);
  }

  onNavClick(event: Event, item: SidebarItem): void {
    event.preventDefault();
    this.navClick.emit(item);
  }

  onLogout(): void {
    this.logout.emit();
  }

  getUserInitials(): string {
    if (!this.userName) return '?';
    return this.userName
      .split(' ')
      .map(word => word.charAt(0))
      .join('')
      .toUpperCase()
      .slice(0, 2);
  }
}
