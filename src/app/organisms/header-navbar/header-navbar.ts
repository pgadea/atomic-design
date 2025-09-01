import { Component, EventEmitter, Input, Output, HostListener } from '@angular/core';
import { IconComponent } from '../../atoms/icon/icon.component';
import { LabelComponent } from '../../atoms/label/label.component';
import { SearchBoxComponent } from '../../molecules/search-box/search-box';
import { BadgeComponent } from '../../atoms/badge/badge.component';
import { NgFor, NgIf } from '@angular/common';

export interface MenuItem {
  label: string;
  route?: string;
  icon?: string;
  badge?: string;
  disabled?: boolean;
  children?: MenuItem[];
}

export interface UserProfile {
  name: string;
  email: string;
  avatar?: string;
  role?: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  timestamp: Date;
  read: boolean;
}

@Component({
  selector: 'app-header-navbar',
  standalone: true,
  imports: [
    IconComponent, 
    LabelComponent, 
    SearchBoxComponent, 
    BadgeComponent,
    NgFor, 
    NgIf
  ],
  templateUrl: './header-navbar.component.html',
  styleUrls: ['./header-navbar.component.scss']
})
export class HeaderNavbarComponent {
  @Input() brand = 'Atomic Lab';
  @Input() brandIcon = 'bolt';
  @Input() menu: MenuItem[] = [
    { label: 'Home', route: '/', icon: 'home' },
    { label: 'Products', route: '/products', icon: 'shopping_bag' },
    { label: 'About', route: '/about', icon: 'info' },
    { 
      label: 'Resources', 
      icon: 'library_books',
      children: [
        { label: 'Documentation', route: '/docs', icon: 'description' },
        { label: 'Tutorials', route: '/tutorials', icon: 'school' },
        { label: 'API Reference', route: '/api', icon: 'code' }
      ]
    }
  ];
  
  @Input() user?: UserProfile;
  @Input() notifications: Notification[] = [];
  @Input() showSearch = true;
  @Input() showNotifications = true;
  @Input() showUserMenu = true;
  @Input() variant: 'default' | 'transparent' | 'dark' = 'default';
  @Input() sticky = false;
  @Input() shadow = true;

  @Output() navigate = new EventEmitter<string>();
  @Output() search = new EventEmitter<string>();
  @Output() notificationClick = new EventEmitter<Notification>();
  @Output() userAction = new EventEmitter<{action: string, data?: any}>();
  @Output() menuClick = new EventEmitter<MenuItem>();

  mobileOpen = false;
  userMenuOpen = false;
  notificationsOpen = false;
  searchOpen = false;
  dropdownOpen: string | null = null;

  get unreadNotificationsCount(): number {
    return this.notifications.filter(n => !n.read).length;
  }

  get classes(): string {
    const baseClasses = [
      'w-full',
      'transition-all',
      'duration-300',
      'ease-in-out'
    ];

    if (this.sticky) {
      baseClasses.push('sticky', 'top-0', 'z-50');
    }

    if (this.shadow) {
      baseClasses.push('shadow-sm');
    }

    const variantClasses = this.getVariantClasses();
    
    return [...baseClasses, ...variantClasses].join(' ');
  }

  private getVariantClasses(): string[] {
    switch (this.variant) {
      case 'transparent':
        return ['bg-transparent'];
      case 'dark':
        return ['bg-gray-900', 'text-white'];
      default:
        return ['bg-white/90', 'backdrop-blur', 'border-b', 'border-gray-200'];
    }
  }

  onNav(route?: string) {
    if (route) {
      this.navigate.emit(route);
    }
    this.mobileOpen = false;
    this.dropdownOpen = null;
  }

  onSearch(query: string) {
    this.search.emit(query);
  }

  onNotificationClick(notification: Notification) {
    this.notificationClick.emit(notification);
    this.notificationsOpen = false;
  }

  onUserAction(action: string, data?: any) {
    this.userAction.emit({ action, data });
    this.userMenuOpen = false;
  }

  onMenuClick(item: MenuItem) {
    this.menuClick.emit(item);
    if (item.children) {
      this.toggleDropdown(item.label);
    } else {
      this.onNav(item.route);
    }
  }

  toggleMobile() {
    this.mobileOpen = !this.mobileOpen;
  }

  toggleUserMenu() {
    this.userMenuOpen = !this.userMenuOpen;
    this.notificationsOpen = false;
  }

  toggleNotifications() {
    this.notificationsOpen = !this.notificationsOpen;
    this.userMenuOpen = false;
  }

  toggleSearch() {
    this.searchOpen = !this.searchOpen;
  }

  toggleDropdown(menuLabel: string | null) {
    this.dropdownOpen = this.dropdownOpen === menuLabel ? null : menuLabel;
  }

  closeAllDropdowns() {
    this.mobileOpen = false;
    this.userMenuOpen = false;
    this.notificationsOpen = false;
    this.searchOpen = false;
    this.dropdownOpen = null;
  }

  formatNotificationTime(timestamp: Date): string {
    const now = new Date();
    const diff = now.getTime() - timestamp.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return `${days}d ago`;
  }

  // Close dropdowns when clicking outside
  @HostListener('document:click', ['$event'])
  onDocumentClick(event: Event) {
    const target = event.target as HTMLElement;
    if (!target.closest('.header-navbar')) {
      this.closeAllDropdowns();
    }
  }
}