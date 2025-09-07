import type { Meta, StoryObj } from '@storybook/angular';
import { HeaderNavbarComponent, MenuItem, UserProfile, Notification } from './header-navbar';

const meta: Meta<HeaderNavbarComponent> = {
  title: 'Organisms/HeaderNavbar',
  component: HeaderNavbarComponent,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: `
# Header Navbar Component

A comprehensive header navigation component with brand, menu items, search, notifications, and user profile functionality. Built with Tailwind CSS for consistent styling and accessibility.

## Features
- **Brand Section**: Company logo and name
- **Navigation Menu**: Main navigation with dropdown support
- **Search Functionality**: Integrated search box
- **Notifications**: Notification center with unread count
- **User Profile**: User menu with profile information
- **Mobile Responsive**: Collapsible mobile menu
- **Multiple Variants**: Default, transparent, and dark themes
- **Sticky Support**: Optional sticky positioning
- **Accessibility**: Proper ARIA labels and keyboard navigation

## Usage
\`\`\`html
<app-header-navbar 
  [brand]="brand"
  [brandIcon]="brandIcon"
  [menu]="menu"
  [user]="user"
  [notifications]="notifications"
  [showSearch]="true"
  [showNotifications]="true"
  [showUserMenu]="true"
  [variant]="'default'"
  [sticky]="false"
  [shadow]="true"
  (navigate)="onNavigate($event)"
  (search)="onSearch($event)"
  (notificationClick)="onNotificationClick($event)"
  (userAction)="onUserAction($event)"
  (menuClick)="onMenuClick($event)">
</app-header-navbar>
\`\`\`
        `
      }
    }
  },
  tags: ['autodocs'],
  argTypes: {
    brand: {
      control: 'text',
      description: 'Brand name or logo text'
    },
    brandIcon: {
      control: 'text',
      description: 'Icon name for the brand'
    },
    menu: {
      control: 'object',
      description: 'Array of menu items'
    },
    user: {
      control: 'object',
      description: 'User profile information'
    },
    notifications: {
      control: 'object',
      description: 'Array of notifications'
    },
    showSearch: {
      control: 'boolean',
      description: 'Whether to show the search functionality'
    },
    showNotifications: {
      control: 'boolean',
      description: 'Whether to show notifications'
    },
    showUserMenu: {
      control: 'boolean',
      description: 'Whether to show the user menu'
    },
    variant: {
      control: 'select',
      options: ['default', 'transparent', 'dark'],
      description: 'Visual variant of the navbar'
    },
    sticky: {
      control: 'boolean',
      description: 'Whether the navbar should be sticky'
    },
    shadow: {
      control: 'boolean',
      description: 'Whether to show shadow'
    },
    navigate: {
      description: 'Event emitted when navigation occurs'
    },
    search: {
      description: 'Event emitted when search is performed'
    },
    notificationClick: {
      description: 'Event emitted when a notification is clicked'
    },
    userAction: {
      description: 'Event emitted when a user action is performed'
    },
    menuClick: {
      description: 'Event emitted when a menu item is clicked'
    }
  },
};

export default meta;
type Story = StoryObj<HeaderNavbarComponent>;

// Sample data
const sampleMenu: MenuItem[] = [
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

const sampleUser: UserProfile = {
  name: 'John Doe',
  email: 'john.doe@example.com',
  avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face',
  role: 'Administrator'
};

const sampleNotifications: Notification[] = [
  {
    id: '1',
    title: 'New Message',
    message: 'You have received a new message from Sarah.',
    type: 'info',
    timestamp: new Date(Date.now() - 5 * 60000), // 5 minutes ago
    read: false
  },
  {
    id: '2',
    title: 'Task Completed',
    message: 'Your project "Website Redesign" has been completed.',
    type: 'success',
    timestamp: new Date(Date.now() - 2 * 3600000), // 2 hours ago
    read: false
  },
  {
    id: '3',
    title: 'System Update',
    message: 'A new system update is available for download.',
    type: 'warning',
    timestamp: new Date(Date.now() - 24 * 3600000), // 1 day ago
    read: true
  },
  {
    id: '4',
    title: 'Payment Failed',
    message: 'Your last payment could not be processed.',
    type: 'error',
    timestamp: new Date(Date.now() - 3 * 24 * 3600000), // 3 days ago
    read: true
  }
];

// Basic Examples
export const Default: Story = {
  args: {
    brand: 'Atomic Lab',
    brandIcon: 'bolt',
    menu: sampleMenu,
    user: sampleUser,
    notifications: sampleNotifications,
    showSearch: true,
    showNotifications: true,
    showUserMenu: true,
    variant: 'default',
    sticky: false,
    shadow: true,
    navigate: (route: string) => console.log('Navigate to:', route),
    search: (query: string) => console.log('Search for:', query),
    notificationClick: (notification: Notification) => console.log('Notification clicked:', notification),
    userAction: ({ action, data }: { action: string, data?: any }) => console.log('User action:', action, data),
    menuClick: (item: MenuItem) => console.log('Menu clicked:', item)
  },
};

export const Transparent: Story = {
  args: {
    brand: 'Atomic Lab',
    brandIcon: 'bolt',
    menu: sampleMenu,
    user: sampleUser,
    notifications: sampleNotifications,
    showSearch: true,
    showNotifications: true,
    showUserMenu: true,
    variant: 'transparent',
    sticky: false,
    shadow: false,
    navigate: (route: string) => console.log('Navigate to:', route),
    search: (query: string) => console.log('Search for:', query),
    notificationClick: (notification: Notification) => console.log('Notification clicked:', notification),
    userAction: ({ action, data }: { action: string, data?: any }) => console.log('User action:', action, data),
    menuClick: (item: MenuItem) => console.log('Menu clicked:', item)
  },
};

export const Dark: Story = {
  args: {
    brand: 'Atomic Lab',
    brandIcon: 'bolt',
    menu: sampleMenu,
    user: sampleUser,
    notifications: sampleNotifications,
    showSearch: true,
    showNotifications: true,
    showUserMenu: true,
    variant: 'dark',
    sticky: false,
    shadow: true,
    navigate: (route: string) => console.log('Navigate to:', route),
    search: (query: string) => console.log('Search for:', query),
    notificationClick: (notification: Notification) => console.log('Notification clicked:', notification),
    userAction: ({ action, data }: { action: string, data?: any }) => console.log('User action:', action, data),
    menuClick: (item: MenuItem) => console.log('Menu clicked:', item)
  },
};

export const Sticky: Story = {
  args: {
    brand: 'Atomic Lab',
    brandIcon: 'bolt',
    menu: sampleMenu,
    user: sampleUser,
    notifications: sampleNotifications,
    showSearch: true,
    showNotifications: true,
    showUserMenu: true,
    variant: 'default',
    sticky: true,
    shadow: true,
    navigate: (route: string) => console.log('Navigate to:', route),
    search: (query: string) => console.log('Search for:', query),
    notificationClick: (notification: Notification) => console.log('Notification clicked:', notification),
    userAction: ({ action, data }: { action: string, data?: any }) => console.log('User action:', action, data),
    menuClick: (item: MenuItem) => console.log('Menu clicked:', item)
  },
};

export const NoUser: Story = {
  args: {
    brand: 'Atomic Lab',
    brandIcon: 'bolt',
    menu: sampleMenu,
    user: undefined,
    notifications: [],
    showSearch: true,
    showNotifications: false,
    showUserMenu: false,
    variant: 'default',
    sticky: false,
    shadow: true,
    navigate: (route: string) => console.log('Navigate to:', route),
    search: (query: string) => console.log('Search for:', query),
    notificationClick: (notification: Notification) => console.log('Notification clicked:', notification),
    userAction: ({ action, data }: { action: string, data?: any }) => console.log('User action:', action, data),
    menuClick: (item: MenuItem) => console.log('Menu clicked:', item)
  },
};

export const NoSearch: Story = {
  args: {
    brand: 'Atomic Lab',
    brandIcon: 'bolt',
    menu: sampleMenu,
    user: sampleUser,
    notifications: sampleNotifications,
    showSearch: false,
    showNotifications: true,
    showUserMenu: true,
    variant: 'default',
    sticky: false,
    shadow: true,
    navigate: (route: string) => console.log('Navigate to:', route),
    search: (query: string) => console.log('Search for:', query),
    notificationClick: (notification: Notification) => console.log('Notification clicked:', notification),
    userAction: ({ action, data }: { action: string, data?: any }) => console.log('User action:', action, data),
    menuClick: (item: MenuItem) => console.log('Menu clicked:', item)
  },
};

export const NoNotifications: Story = {
  args: {
    brand: 'Atomic Lab',
    brandIcon: 'bolt',
    menu: sampleMenu,
    user: sampleUser,
    notifications: [],
    showSearch: true,
    showNotifications: false,
    showUserMenu: true,
    variant: 'default',
    sticky: false,
    shadow: true,
    navigate: (route: string) => console.log('Navigate to:', route),
    search: (query: string) => console.log('Search for:', query),
    notificationClick: (notification: Notification) => console.log('Notification clicked:', notification),
    userAction: ({ action, data }: { action: string, data?: any }) => console.log('User action:', action, data),
    menuClick: (item: MenuItem) => console.log('Menu clicked:', item)
  },
};

// Use Case Examples
export const Ecommerce: Story = {
  render: () => ({
    template: `
      <app-header-navbar 
        [brand]="brand"
        [brandIcon]="brandIcon"
        [menu]="menu"
        [user]="user"
        [notifications]="notifications"
        [showSearch]="true"
        [showNotifications]="true"
        [showUserMenu]="true"
        [variant]="'default'"
        [sticky]="true"
        [shadow]="true"
        (navigate)="onNavigate($event)"
        (search)="onSearch($event)"
        (notificationClick)="onNotificationClick($event)"
        (userAction)="onUserAction($event)"
        (menuClick)="onMenuClick($event)">
      </app-header-navbar>
    `,
    props: {
      brand: 'ShopEasy',
      brandIcon: 'shopping_bag',
      menu: [
        { label: 'Home', route: '/', icon: 'home' },
        { label: 'Categories', route: '/categories', icon: 'category' },
        { label: 'Deals', route: '/deals', icon: 'local_offer' },
        { label: 'New Arrivals', route: '/new', icon: 'fiber_new' },
        { 
          label: 'Account', 
          icon: 'account_circle',
          children: [
            { label: 'My Orders', route: '/orders', icon: 'receipt' },
            { label: 'Wishlist', route: '/wishlist', icon: 'favorite' },
            { label: 'Addresses', route: '/addresses', icon: 'location_on' },
            { label: 'Payment Methods', route: '/payment', icon: 'credit_card' }
          ]
        }
      ],
      user: {
        name: 'Sarah Johnson',
        email: 'sarah.johnson@example.com',
        avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=32&h=32&fit=crop&crop=face',
        role: 'Premium Member'
      },
      notifications: [
        {
          id: '1',
          title: 'Order Shipped',
          message: 'Your order #12345 has been shipped and is on its way.',
          type: 'success',
          timestamp: new Date(Date.now() - 30 * 60000),
          read: false
        },
        {
          id: '2',
          title: 'Price Drop Alert',
          message: 'The item in your wishlist is now 20% off!',
          type: 'info',
          timestamp: new Date(Date.now() - 2 * 3600000),
          read: false
        }
      ],
      onNavigate: (route: string) => console.log('Ecommerce navigate to:', route),
      onSearch: (query: string) => console.log('Ecommerce search for:', query),
      onNotificationClick: (notification: Notification) => console.log('Ecommerce notification clicked:', notification),
      onUserAction: ({ action, data }: { action: string, data?: any }) => console.log('Ecommerce user action:', action, data),
      onMenuClick: (item: MenuItem) => console.log('Ecommerce menu clicked:', item)
    }
  }),
  parameters: {
    docs: {
      description: {
        story: 'Example of an e-commerce website header with shopping-focused navigation.'
      }
    }
  }
};

export const SaaS: Story = {
  render: () => ({
    template: `
      <app-header-navbar 
        [brand]="brand"
        [brandIcon]="brandIcon"
        [menu]="menu"
        [user]="user"
        [notifications]="notifications"
        [showSearch]="true"
        [showNotifications]="true"
        [showUserMenu]="true"
        [variant]="'default'"
        [sticky]="true"
        [shadow]="true"
        (navigate)="onNavigate($event)"
        (search)="onSearch($event)"
        (notificationClick)="onNotificationClick($event)"
        (userAction)="onUserAction($event)"
        (menuClick)="onMenuClick($event)">
      </app-header-navbar>
    `,
    props: {
      brand: 'CloudFlow',
      brandIcon: 'cloud',
      menu: [
        { label: 'Dashboard', route: '/dashboard', icon: 'dashboard' },
        { label: 'Projects', route: '/projects', icon: 'folder' },
        { label: 'Team', route: '/team', icon: 'group' },
        { label: 'Analytics', route: '/analytics', icon: 'analytics' },
        { 
          label: 'Resources', 
          icon: 'library_books',
          children: [
            { label: 'Documentation', route: '/docs', icon: 'description' },
            { label: 'API Reference', route: '/api', icon: 'code' },
            { label: 'Tutorials', route: '/tutorials', icon: 'school' },
            { label: 'Support', route: '/support', icon: 'help' }
          ]
        }
      ],
      user: {
        name: 'Mike Chen',
        email: 'mike.chen@example.com',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=32&h=32&fit=crop&crop=face',
        role: 'Project Manager'
      },
      notifications: [
        {
          id: '1',
          title: 'Project Update',
          message: 'New tasks have been assigned to your project.',
          type: 'info',
          timestamp: new Date(Date.now() - 15 * 60000),
          read: false
        },
        {
          id: '2',
          title: 'Team Invitation',
          message: 'You have been invited to join the Design Team.',
          type: 'success',
          timestamp: new Date(Date.now() - 1 * 3600000),
          read: false
        }
      ],
      onNavigate: (route: string) => console.log('SaaS navigate to:', route),
      onSearch: (query: string) => console.log('SaaS search for:', query),
      onNotificationClick: (notification: Notification) => console.log('SaaS notification clicked:', notification),
      onUserAction: ({ action, data }: { action: string, data?: any }) => console.log('SaaS user action:', action, data),
      onMenuClick: (item: MenuItem) => console.log('SaaS menu clicked:', item)
    }
  }),
  parameters: {
    docs: {
      description: {
        story: 'Example of a SaaS application header with project management focused navigation.'
      }
    }
  }
};

export const Blog: Story = {
  render: () => ({
    template: `
      <app-header-navbar 
        [brand]="brand"
        [brandIcon]="brandIcon"
        [menu]="menu"
        [user]="user"
        [notifications]="notifications"
        [showSearch]="true"
        [showNotifications]="true"
        [showUserMenu]="true"
        [variant]="'transparent'"
        [sticky]="false"
        [shadow]="false"
        (navigate)="onNavigate($event)"
        (search)="onSearch($event)"
        (notificationClick)="onNotificationClick($event)"
        (userAction)="onUserAction($event)"
        (menuClick)="onMenuClick($event)">
      </app-header-navbar>
    `,
    props: {
      brand: 'TechBlog',
      brandIcon: 'article',
      menu: [
        { label: 'Home', route: '/', icon: 'home' },
        { label: 'Categories', route: '/categories', icon: 'category' },
        { label: 'Latest', route: '/latest', icon: 'fiber_new' },
        { label: 'Popular', route: '/popular', icon: 'trending_up' },
        { 
          label: 'Topics', 
          icon: 'topic',
          children: [
            { label: 'Web Development', route: '/topic/web-dev', icon: 'code' },
            { label: 'Mobile Apps', route: '/topic/mobile', icon: 'phone_android' },
            { label: 'AI & ML', route: '/topic/ai', icon: 'psychology' },
            { label: 'DevOps', route: '/topic/devops', icon: 'settings' }
          ]
        }
      ],
      user: {
        name: 'Alex Writer',
        email: 'alex.writer@example.com',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=32&h=32&fit=crop&crop=face',
        role: 'Content Writer'
      },
      notifications: [
        {
          id: '1',
          title: 'New Comment',
          message: 'Someone commented on your latest article.',
          type: 'info',
          timestamp: new Date(Date.now() - 45 * 60000),
          read: false
        },
        {
          id: '2',
          title: 'Article Published',
          message: 'Your article "React Best Practices" has been published.',
          type: 'success',
          timestamp: new Date(Date.now() - 3 * 3600000),
          read: true
        }
      ],
      onNavigate: (route: string) => console.log('Blog navigate to:', route),
      onSearch: (query: string) => console.log('Blog search for:', query),
      onNotificationClick: (notification: Notification) => console.log('Blog notification clicked:', notification),
      onUserAction: ({ action, data }: { action: string, data?: any }) => console.log('Blog user action:', action, data),
      onMenuClick: (item: MenuItem) => console.log('Blog menu clicked:', item)
    }
  }),
  parameters: {
    docs: {
      description: {
        story: 'Example of a blog website header with content-focused navigation and transparent variant.'
      }
    }
  }
};

export const Portfolio: Story = {
  render: () => ({
    template: `
      <app-header-navbar 
        [brand]="brand"
        [brandIcon]="brandIcon"
        [menu]="menu"
        [user]="user"
        [notifications]="notifications"
        [showSearch]="false"
        [showNotifications]="false"
        [showUserMenu]="false"
        [variant]="'dark'"
        [sticky]="true"
        [shadow]="true"
        (navigate)="onNavigate($event)"
        (search)="onSearch($event)"
        (notificationClick)="onNotificationClick($event)"
        (userAction)="onUserAction($event)"
        (menuClick)="onMenuClick($event)">
      </app-header-navbar>
    `,
    props: {
      brand: 'Alex Johnson',
      brandIcon: 'palette',
      menu: [
        { label: 'Home', route: '/', icon: 'home' },
        { label: 'Portfolio', route: '/portfolio', icon: 'work' },
        { label: 'About', route: '/about', icon: 'person' },
        { label: 'Services', route: '/services', icon: 'build' },
        { label: 'Contact', route: '/contact', icon: 'email' }
      ],
      user: undefined,
      notifications: [],
      onNavigate: (route: string) => console.log('Portfolio navigate to:', route),
      onSearch: (query: string) => console.log('Portfolio search for:', query),
      onNotificationClick: (notification: Notification) => console.log('Portfolio notification clicked:', notification),
      onUserAction: ({ action, data }: { action: string, data?: any }) => console.log('Portfolio user action:', action, data),
      onMenuClick: (item: MenuItem) => console.log('Portfolio menu clicked:', item)
    }
  }),
  parameters: {
    docs: {
      description: {
        story: 'Example of a portfolio website header with minimal navigation and dark variant.'
      }
    }
  }
};

export const InteractiveExample: Story = {
  render: () => ({
    template: `
      <div class="min-h-screen bg-gray-50">
        <app-header-navbar 
          [brand]="brand"
          [brandIcon]="brandIcon"
          [menu]="menu"
          [user]="user"
          [notifications]="notifications"
          [showSearch]="true"
          [showNotifications]="true"
          [showUserMenu]="true"
          [variant]="'default'"
          [sticky]="true"
          [shadow]="true"
          (navigate)="onNavigate($event)"
          (search)="onSearch($event)"
          (notificationClick)="onNotificationClick($event)"
          (userAction)="onUserAction($event)"
          (menuClick)="onMenuClick($event)">
        </app-header-navbar>
        <div class="p-8">
          <h1 class="text-2xl font-bold text-gray-900 mb-4">Interactive Header Example</h1>
          <p class="text-gray-600 mb-4">This example demonstrates all the interactive features of the header navbar:</p>
          <ul class="list-disc list-inside text-gray-600 space-y-2">
            <li>Click menu items to navigate</li>
            <li>Use the search functionality</li>
            <li>Click notifications to view details</li>
            <li>Access user menu for profile actions</li>
            <li>Try the mobile menu on smaller screens</li>
          </ul>
        </div>
      </div>
    `,
    props: {
      brand: 'Interactive Demo',
      brandIcon: 'touch_app',
      menu: sampleMenu,
      user: sampleUser,
      notifications: sampleNotifications,
      onNavigate: (route: string) => {
        console.log('Interactive navigate to:', route);
        alert(`Navigating to: ${route}`);
      },
      onSearch: (query: string) => {
        console.log('Interactive search for:', query);
        alert(`Searching for: ${query}`);
      },
      onNotificationClick: (notification: Notification) => {
        console.log('Interactive notification clicked:', notification);
        alert(`Notification: ${notification.title}\n${notification.message}`);
      },
      onUserAction: ({ action, data }: { action: string, data?: any }) => {
        console.log('Interactive user action:', action, data);
        alert(`User action: ${action}`);
      },
      onMenuClick: (item: MenuItem) => {
        console.log('Interactive menu clicked:', item);
        if (item.children) {
          alert(`Dropdown menu: ${item.label}`);
        } else {
          alert(`Menu item: ${item.label}`);
        }
      }
    }
  }),
  parameters: {
    docs: {
      description: {
        story: 'Interactive example demonstrating all header navbar functionality with user feedback.'
      }
    }
  }
};
