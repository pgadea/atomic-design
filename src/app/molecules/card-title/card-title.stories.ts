import type { Meta, StoryObj } from '@storybook/angular';
import { CardTitleComponent } from './card-title';

const meta: Meta<CardTitleComponent> = {
  title: 'Molecules/CardTitle',
  component: CardTitleComponent,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
# Card Title Component

A versatile card title component with support for icons, actions, and various styling options. Built with Tailwind CSS for consistent styling.

## Features
- **Multiple Variants**: Different color themes for different contexts
- **Icon Support**: Left or right positioned icons
- **Action Buttons**: Optional action buttons in the title
- **Clickable Titles**: Optional clickable functionality
- **Loading States**: Built-in loading indicators
- **Responsive Design**: Adapts to different screen sizes
- **Accessibility**: Proper ARIA labels and keyboard navigation

## Usage
\`\`\`html
<app-card-title 
  [title]="title"
  [subtitle]="subtitle"
  [icon]="icon"
  [iconPosition]="'left'"
  [variant]="'default'"
  [size]="'md'"
  [showDivider]="false"
  [clickable]="false"
  [disabled]="false"
  [loading]="false"
  [actions]="actions"
  (titleClick)="onTitleClick()"
  (actionClick)="onActionClick($event)">
</app-card-title>
\`\`\`
        `
      }
    }
  },
  tags: ['autodocs'],
  argTypes: {
    title: {
      control: 'text',
      description: 'Main title text'
    },
    subtitle: {
      control: 'text',
      description: 'Optional subtitle text'
    },
    icon: {
      control: 'text',
      description: 'Icon name to display'
    },
    iconPosition: {
      control: 'select',
      options: ['left', 'right'],
      description: 'Position of the icon relative to the text'
    },
    variant: {
      control: 'select',
      options: ['default', 'primary', 'secondary', 'success', 'warning', 'danger', 'info'],
      description: 'Visual variant of the title'
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg', 'xl'],
      description: 'Size of the title'
    },
    showDivider: {
      control: 'boolean',
      description: 'Whether to show a divider below the title'
    },
    clickable: {
      control: 'boolean',
      description: 'Whether the title is clickable'
    },
    disabled: {
      control: 'boolean',
      description: 'Whether the title is disabled'
    },
    loading: {
      control: 'boolean',
      description: 'Whether the title is in loading state'
    },
    actions: {
      control: 'object',
      description: 'Array of action buttons'
    },
    titleClick: {
      description: 'Event emitted when title is clicked'
    },
    actionClick: {
      description: 'Event emitted when an action button is clicked'
    }
  },
};

export default meta;
type Story = StoryObj<CardTitleComponent>;

// Sample actions
const sampleActions = [
  {
    label: 'Edit',
    icon: 'edit',
    variant: 'outline' as const,
    size: 'sm' as const
  },
  {
    label: 'Delete',
    icon: 'trash',
    variant: 'danger' as const,
    size: 'sm' as const
  }
];

// Basic Examples
export const Default: Story = {
  args: {
    title: 'Default Title',
    subtitle: 'Optional subtitle text',
    icon: undefined,
    iconPosition: 'left',
    variant: 'default',
    size: 'md',
    showDivider: false,
    clickable: false,
    disabled: false,
    loading: false,
    actions: undefined,
    titleClick: () => console.log('Title clicked'),
    actionClick: ({ action, index }: { action: any, index: number }) => console.log('Action clicked:', action, index)
  },
};

export const WithIcon: Story = {
  args: {
    title: 'Title with Icon',
    subtitle: 'This title has an icon',
    icon: 'star',
    iconPosition: 'left',
    variant: 'default',
    size: 'md',
    showDivider: false,
    clickable: false,
    disabled: false,
    loading: false,
    actions: undefined,
    titleClick: () => console.log('Title clicked'),
    actionClick: ({ action, index }: { action: any, index: number }) => console.log('Action clicked:', action, index)
  },
};

export const WithActions: Story = {
  args: {
    title: 'Title with Actions',
    subtitle: 'This title has action buttons',
    icon: 'settings',
    iconPosition: 'left',
    variant: 'default',
    size: 'md',
    showDivider: false,
    clickable: false,
    disabled: false,
    loading: false,
    actions: sampleActions,
    titleClick: () => console.log('Title clicked'),
    actionClick: ({ action, index }: { action: any, index: number }) => console.log('Action clicked:', action, index)
  },
};

export const Clickable: Story = {
  args: {
    title: 'Clickable Title',
    subtitle: 'Click this title to interact',
    icon: 'chevron-right',
    iconPosition: 'right',
    variant: 'primary',
    size: 'md',
    showDivider: false,
    clickable: true,
    disabled: false,
    loading: false,
    actions: undefined,
    titleClick: () => console.log('Title clicked'),
    actionClick: ({ action, index }: { action: any, index: number }) => console.log('Action clicked:', action, index)
  },
};

export const WithDivider: Story = {
  args: {
    title: 'Title with Divider',
    subtitle: 'This title has a divider below',
    icon: 'minus',
    iconPosition: 'left',
    variant: 'default',
    size: 'md',
    showDivider: true,
    clickable: false,
    disabled: false,
    loading: false,
    actions: undefined,
    titleClick: () => console.log('Title clicked'),
    actionClick: ({ action, index }: { action: any, index: number }) => console.log('Action clicked:', action, index)
  },
};

export const Loading: Story = {
  args: {
    title: 'Loading Title',
    subtitle: 'This title is in loading state',
    icon: 'loader',
    iconPosition: 'left',
    variant: 'default',
    size: 'md',
    showDivider: false,
    clickable: false,
    disabled: false,
    loading: true,
    actions: undefined,
    titleClick: () => console.log('Title clicked'),
    actionClick: ({ action, index }: { action: any, index: number }) => console.log('Action clicked:', action, index)
  },
};

export const Disabled: Story = {
  args: {
    title: 'Disabled Title',
    subtitle: 'This title is disabled',
    icon: 'lock',
    iconPosition: 'left',
    variant: 'secondary',
    size: 'md',
    showDivider: false,
    clickable: true,
    disabled: true,
    loading: false,
    actions: undefined,
    titleClick: () => console.log('Title clicked'),
    actionClick: ({ action, index }: { action: any, index: number }) => console.log('Action clicked:', action, index)
  },
};

// Size Examples
export const Small: Story = {
  args: {
    title: 'Small Title',
    subtitle: 'Small size variant',
    icon: 'star',
    iconPosition: 'left',
    variant: 'default',
    size: 'sm',
    showDivider: false,
    clickable: false,
    disabled: false,
    loading: false,
    actions: undefined,
    titleClick: () => console.log('Title clicked'),
    actionClick: ({ action, index }: { action: any, index: number }) => console.log('Action clicked:', action, index)
  },
};

export const Large: Story = {
  args: {
    title: 'Large Title',
    subtitle: 'Large size variant',
    icon: 'star',
    iconPosition: 'left',
    variant: 'default',
    size: 'lg',
    showDivider: false,
    clickable: false,
    disabled: false,
    loading: false,
    actions: undefined,
    titleClick: () => console.log('Title clicked'),
    actionClick: ({ action, index }: { action: any, index: number }) => console.log('Action clicked:', action, index)
  },
};

export const ExtraLarge: Story = {
  args: {
    title: 'Extra Large Title',
    subtitle: 'Extra large size variant',
    icon: 'star',
    iconPosition: 'left',
    variant: 'default',
    size: 'xl',
    showDivider: false,
    clickable: false,
    disabled: false,
    loading: false,
    actions: undefined,
    titleClick: () => console.log('Title clicked'),
    actionClick: ({ action, index }: { action: any, index: number }) => console.log('Action clicked:', action, index)
  },
};

// Variant Examples
export const Primary: Story = {
  args: {
    title: 'Primary Title',
    subtitle: 'Primary variant',
    icon: 'star',
    iconPosition: 'left',
    variant: 'primary',
    size: 'md',
    showDivider: false,
    clickable: false,
    disabled: false,
    loading: false,
    actions: undefined,
    titleClick: () => console.log('Title clicked'),
    actionClick: ({ action, index }: { action: any, index: number }) => console.log('Action clicked:', action, index)
  },
};

export const Success: Story = {
  args: {
    title: 'Success Title',
    subtitle: 'Success variant',
    icon: 'check-circle',
    iconPosition: 'left',
    variant: 'success',
    size: 'md',
    showDivider: false,
    clickable: false,
    disabled: false,
    loading: false,
    actions: undefined,
    titleClick: () => console.log('Title clicked'),
    actionClick: ({ action, index }: { action: any, index: number }) => console.log('Action clicked:', action, index)
  },
};

export const Warning: Story = {
  args: {
    title: 'Warning Title',
    subtitle: 'Warning variant',
    icon: 'alert-triangle',
    iconPosition: 'left',
    variant: 'warning',
    size: 'md',
    showDivider: false,
    clickable: false,
    disabled: false,
    loading: false,
    actions: undefined,
    titleClick: () => console.log('Title clicked'),
    actionClick: ({ action, index }: { action: any, index: number }) => console.log('Action clicked:', action, index)
  },
};

export const Danger: Story = {
  args: {
    title: 'Danger Title',
    subtitle: 'Danger variant',
    icon: 'x-circle',
    iconPosition: 'left',
    variant: 'danger',
    size: 'md',
    showDivider: false,
    clickable: false,
    disabled: false,
    loading: false,
    actions: undefined,
    titleClick: () => console.log('Title clicked'),
    actionClick: ({ action, index }: { action: any, index: number }) => console.log('Action clicked:', action, index)
  },
};

// Use Case Examples
export const DashboardCard: Story = {
  render: () => ({
    template: `
      <div class="bg-white rounded-lg shadow-md p-6 w-80">
        <app-card-title 
          [title]="title"
          [subtitle]="subtitle"
          [icon]="icon"
          [iconPosition]="'left'"
          [variant]="'primary'"
          [size]="'lg'"
          [showDivider]="true"
          [clickable]="false"
          [disabled]="false"
          [loading]="false"
          [actions]="actions"
          (titleClick)="onTitleClick()"
          (actionClick)="onActionClick($event)">
        </app-card-title>
        <div class="mt-4">
          <p class="text-gray-600">Dashboard card content goes here.</p>
        </div>
      </div>
    `,
    props: {
      title: 'Dashboard Overview',
      subtitle: 'Key metrics and insights',
      icon: 'bar-chart',
      actions: [
        {
          label: 'View Details',
          icon: 'arrow-right',
          variant: 'outline' as const,
          size: 'sm' as const
        }
      ],
      onTitleClick: () => console.log('Dashboard title clicked'),
      onActionClick: ({ action, index }: { action: any, index: number }) => {
        console.log('Dashboard action clicked:', action, index);
        alert(`Action clicked: ${action.label}`);
      }
    }
  }),
  parameters: {
    docs: {
      description: {
        story: 'Example of a card title in a dashboard card context.'
      }
    }
  }
};

export const SettingsPanel: Story = {
  render: () => ({
    template: `
      <div class="bg-white rounded-lg shadow-md p-6 w-80">
        <app-card-title 
          [title]="title"
          [subtitle]="subtitle"
          [icon]="icon"
          [iconPosition]="'left'"
          [variant]="'default'"
          [size]="'md'"
          [showDivider]="false"
          [clickable]="false"
          [disabled]="false"
          [loading]="false"
          [actions]="actions"
          (titleClick)="onTitleClick()"
          (actionClick)="onActionClick($event)">
        </app-card-title>
        <div class="mt-4 space-y-3">
          <div class="flex items-center justify-between">
            <span class="text-sm text-gray-600">Notifications</span>
            <input type="checkbox" class="rounded">
          </div>
          <div class="flex items-center justify-between">
            <span class="text-sm text-gray-600">Email Updates</span>
            <input type="checkbox" class="rounded">
          </div>
        </div>
      </div>
    `,
    props: {
      title: 'Notification Settings',
      subtitle: 'Manage your notification preferences',
      icon: 'bell',
      actions: [
        {
          label: 'Save',
          icon: 'save',
          variant: 'primary' as const,
          size: 'sm' as const
        },
        {
          label: 'Reset',
          icon: 'refresh-cw',
          variant: 'outline' as const,
          size: 'sm' as const
        }
      ],
      onTitleClick: () => console.log('Settings title clicked'),
      onActionClick: ({ action, index }: { action: any, index: number }) => {
        console.log('Settings action clicked:', action, index);
        alert(`Action clicked: ${action.label}`);
      }
    }
  }),
  parameters: {
    docs: {
      description: {
        story: 'Example of a card title in a settings panel context.'
      }
    }
  }
};

export const StatusCard: Story = {
  render: () => ({
    template: `
      <div class="bg-white rounded-lg shadow-md p-6 w-80">
        <app-card-title 
          [title]="title"
          [subtitle]="subtitle"
          [icon]="icon"
          [iconPosition]="'left'"
          [variant]="'success'"
          [size]="'md'"
          [showDivider]="false"
          [clickable]="false"
          [disabled]="false"
          [loading]="false"
          [actions]="actions"
          (titleClick)="onTitleClick()"
          (actionClick)="onActionClick($event)">
        </app-card-title>
        <div class="mt-4">
          <div class="flex items-center space-x-2">
            <div class="w-3 h-3 bg-green-500 rounded-full"></div>
            <span class="text-sm text-green-600 font-medium">All systems operational</span>
          </div>
        </div>
      </div>
    `,
    props: {
      title: 'System Status',
      subtitle: 'Current system health',
      icon: 'check-circle',
      actions: [
        {
          label: 'View Logs',
          icon: 'file-text',
          variant: 'outline' as const,
          size: 'sm' as const
        }
      ],
      onTitleClick: () => console.log('Status title clicked'),
      onActionClick: ({ action, index }: { action: any, index: number }) => {
        console.log('Status action clicked:', action, index);
        alert(`Action clicked: ${action.label}`);
      }
    }
  }),
  parameters: {
    docs: {
      description: {
        story: 'Example of a card title in a status card context.'
      }
    }
  }
};

export const VariantComparison: Story = {
  render: () => ({
    template: `
      <div class="space-y-6 w-80">
        <div>
          <h4 class="text-sm font-medium text-gray-700 mb-2">Default</h4>
          <app-card-title 
            [title]="'Default Title'"
            [subtitle]="'Default variant'"
            [icon]="'star'"
            [iconPosition]="'left'"
            [variant]="'default'"
            [size]="'md'"
            [showDivider]="false"
            [clickable]="false"
            [disabled]="false"
            [loading]="false"
            (titleClick)="onTitleClick()"
            (actionClick)="onActionClick($event)">
          </app-card-title>
        </div>
        <div>
          <h4 class="text-sm font-medium text-gray-700 mb-2">Primary</h4>
          <app-card-title 
            [title]="'Primary Title'"
            [subtitle]="'Primary variant'"
            [icon]="'star'"
            [iconPosition]="'left'"
            [variant]="'primary'"
            [size]="'md'"
            [showDivider]="false"
            [clickable]="false"
            [disabled]="false"
            [loading]="false"
            (titleClick)="onTitleClick()"
            (actionClick)="onActionClick($event)">
          </app-card-title>
        </div>
        <div>
          <h4 class="text-sm font-medium text-gray-700 mb-2">Success</h4>
          <app-card-title 
            [title]="'Success Title'"
            [subtitle]="'Success variant'"
            [icon]="'check-circle'"
            [iconPosition]="'left'"
            [variant]="'success'"
            [size]="'md'"
            [showDivider]="false"
            [clickable]="false"
            [disabled]="false"
            [loading]="false"
            (titleClick)="onTitleClick()"
            (actionClick)="onActionClick($event)">
          </app-card-title>
        </div>
        <div>
          <h4 class="text-sm font-medium text-gray-700 mb-2">Warning</h4>
          <app-card-title 
            [title]="'Warning Title'"
            [subtitle]="'Warning variant'"
            [icon]="'alert-triangle'"
            [iconPosition]="'left'"
            [variant]="'warning'"
            [size]="'md'"
            [showDivider]="false"
            [clickable]="false"
            [disabled]="false"
            [loading]="false"
            (titleClick)="onTitleClick()"
            (actionClick)="onActionClick($event)">
          </app-card-title>
        </div>
        <div>
          <h4 class="text-sm font-medium text-gray-700 mb-2">Danger</h4>
          <app-card-title 
            [title]="'Danger Title'"
            [subtitle]="'Danger variant'"
            [icon]="'x-circle'"
            [iconPosition]="'left'"
            [variant]="'danger'"
            [size]="'md'"
            [showDivider]="false"
            [clickable]="false"
            [disabled]="false"
            [loading]="false"
            (titleClick)="onTitleClick()"
            (actionClick)="onActionClick($event)">
          </app-card-title>
        </div>
      </div>
    `,
    props: {
      onTitleClick: () => console.log('Variant comparison - title clicked'),
      onActionClick: ({ action, index }: { action: any, index: number }) => console.log('Variant comparison - action clicked:', action, index)
    }
  }),
  parameters: {
    docs: {
      description: {
        story: 'Comparison of different card title variants side by side.'
      }
    }
  }
};

export const InteractiveExample: Story = {
  render: () => ({
    template: `
      <div class="space-y-6 w-80">
        <div class="p-4 bg-gray-50 rounded-lg">
          <h4 class="font-medium text-gray-900 mb-2">Interactive Card Title</h4>
          <p class="text-sm text-gray-600">Click the title or action buttons to see interactions.</p>
        </div>
        <app-card-title 
          [title]="title"
          [subtitle]="subtitle"
          [icon]="icon"
          [iconPosition]="'left'"
          [variant]="'primary'"
          [size]="'lg'"
          [showDivider]="true"
          [clickable]="true"
          [disabled]="false"
          [loading]="false"
          [actions]="actions"
          (titleClick)="onTitleClick()"
          (actionClick)="onActionClick($event)">
        </app-card-title>
      </div>
    `,
    props: {
      title: 'Interactive Title',
      subtitle: 'Click me or the buttons below',
      icon: 'mouse-pointer',
      actions: [
        {
          label: 'Edit',
          icon: 'edit',
          variant: 'outline' as const,
          size: 'sm' as const
        },
        {
          label: 'Delete',
          icon: 'trash',
          variant: 'danger' as const,
          size: 'sm' as const
        }
      ],
      onTitleClick: () => {
        console.log('Interactive title clicked');
        alert('Title clicked!');
      },
      onActionClick: ({ action, index }: { action: any, index: number }) => {
        console.log('Interactive action clicked:', action, index);
        alert(`Action clicked: ${action.label}`);
      }
    }
  }),
  parameters: {
    docs: {
      description: {
        story: 'Interactive example demonstrating all card title functionality with user feedback.'
      }
    }
  }
};
