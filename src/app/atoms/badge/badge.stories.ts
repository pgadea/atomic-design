import type { Meta, StoryObj } from '@storybook/angular';
import { BadgeComponent } from './badge.component';

const meta: Meta<BadgeComponent> = {
  title: 'Atoms/Badge',
  component: BadgeComponent,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
# Badge Component

A versatile badge component with multiple variants, sizes, styles, and interactive features. Built with Tailwind CSS for consistent styling and accessibility.

## Features
- **7 Variants**: Default, Primary, Secondary, Success, Warning, Danger, Info
- **3 Sizes**: Small, Medium, Large
- **3 Styles**: Solid, Outline, Soft
- **Interactive**: Clickable and removable badges
- **Icon Support**: Left or right positioned icons
- **Accessibility**: ARIA labels and keyboard navigation

## Usage
\`\`\`html
<app-badge 
  label="New"
  variant="success"
  size="md"
  style="solid"
  clickable="true"
  (click)="onBadgeClick()">
</app-badge>
\`\`\`
        `
      }
    }
  },
  tags: ['autodocs'],
  argTypes: {
    label: {
      control: 'text',
      description: 'Text content of the badge'
    },
    variant: {
      control: 'select',
      options: ['default', 'primary', 'secondary', 'success', 'warning', 'danger', 'info'],
      description: 'Color variant of the badge'
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
      description: 'Size of the badge'
    },
    style: {
      control: 'select',
      options: ['solid', 'outline', 'soft'],
      description: 'Visual style of the badge'
    },
    disabled: {
      control: 'boolean',
      description: 'Whether the badge is disabled'
    },
    clickable: {
      control: 'boolean',
      description: 'Whether the badge is clickable'
    },
    removable: {
      control: 'boolean',
      description: 'Whether the badge has a remove button'
    },
    icon: {
      control: 'select',
      options: ['close', 'check', 'warning', 'info', 'error', 'success'],
      description: 'Icon name to display in the badge'
    },
    iconPosition: {
      control: 'select',
      options: ['left', 'right'],
      description: 'Position of the icon relative to the text'
    },
    click: {
      description: 'Event emitted when badge is clicked'
    },
    remove: {
      description: 'Event emitted when remove button is clicked'
    }
  },
};

export default meta;
type Story = StoryObj<BadgeComponent>;

// Basic Variants
export const Default: Story = {
  args: {
    label: 'Default',
    variant: 'default',
    size: 'md',
    style: 'solid',
    click: () => console.log('Default badge clicked')
  },
};

export const Primary: Story = {
  args: {
    label: 'Primary',
    variant: 'primary',
    size: 'md',
    style: 'solid',
    click: () => console.log('Primary badge clicked')
  },
};

export const Secondary: Story = {
  args: {
    label: 'Secondary',
    variant: 'secondary',
    size: 'md',
    style: 'solid',
    click: () => console.log('Secondary badge clicked')
  },
};

export const Success: Story = {
  args: {
    label: 'Success',
    variant: 'success',
    size: 'md',
    style: 'solid',
    click: () => console.log('Success badge clicked')
  },
};

export const Warning: Story = {
  args: {
    label: 'Warning',
    variant: 'warning',
    size: 'md',
    style: 'solid',
    click: () => console.log('Warning badge clicked')
  },
};

export const Danger: Story = {
  args: {
    label: 'Danger',
    variant: 'danger',
    size: 'md',
    style: 'solid',
    click: () => console.log('Danger badge clicked')
  },
};

export const Info: Story = {
  args: {
    label: 'Info',
    variant: 'info',
    size: 'md',
    style: 'solid',
    click: () => console.log('Info badge clicked')
  },
};

// Size Variants
export const Small: Story = {
  args: {
    label: 'Small',
    variant: 'primary',
    size: 'sm',
    style: 'solid',
    click: () => console.log('Small badge clicked')
  },
};

export const Medium: Story = {
  args: {
    label: 'Medium',
    variant: 'primary',
    size: 'md',
    style: 'solid',
    click: () => console.log('Medium badge clicked')
  },
};

export const Large: Story = {
  args: {
    label: 'Large',
    variant: 'primary',
    size: 'lg',
    style: 'solid',
    click: () => console.log('Large badge clicked')
  },
};

// Style Variants
export const Solid: Story = {
  args: {
    label: 'Solid',
    variant: 'primary',
    size: 'md',
    style: 'solid',
    click: () => console.log('Solid badge clicked')
  },
};

export const Outline: Story = {
  args: {
    label: 'Outline',
    variant: 'primary',
    size: 'md',
    style: 'outline',
    click: () => console.log('Outline badge clicked')
  },
};

export const Soft: Story = {
  args: {
    label: 'Soft',
    variant: 'primary',
    size: 'md',
    style: 'soft',
    click: () => console.log('Soft badge clicked')
  },
};

// Interactive Variants
export const Clickable: Story = {
  args: {
    label: 'Clickable',
    variant: 'primary',
    size: 'md',
    style: 'solid',
    clickable: true,
    click: () => console.log('Clickable badge clicked')
  },
};

export const Removable: Story = {
  args: {
    label: 'Removable',
    variant: 'primary',
    size: 'md',
    style: 'solid',
    removable: true,
    remove: () => console.log('Badge removed')
  },
};

export const ClickableAndRemovable: Story = {
  args: {
    label: 'Click & Remove',
    variant: 'primary',
    size: 'md',
    style: 'solid',
    clickable: true,
    removable: true,
    click: () => console.log('Badge clicked'),
    remove: () => console.log('Badge removed')
  },
};

// Icon Variants
export const WithLeftIcon: Story = {
  args: {
    label: 'With Icon',
    variant: 'success',
    size: 'md',
    style: 'solid',
    icon: 'check',
    iconPosition: 'left',
    click: () => console.log('Badge with left icon clicked')
  },
};

export const WithRightIcon: Story = {
  args: {
    label: 'With Icon',
    variant: 'warning',
    size: 'md',
    style: 'solid',
    icon: 'warning',
    iconPosition: 'right',
    click: () => console.log('Badge with right icon clicked')
  },
};

// State Variants
export const Disabled: Story = {
  args: {
    label: 'Disabled',
    variant: 'primary',
    size: 'md',
    style: 'solid',
    disabled: true,
    click: () => console.log('Disabled badge clicked (should not fire)')
  },
};

// Badge Collections
export const StatusBadges: Story = {
  render: () => ({
    template: `
      <div class="flex flex-wrap gap-2">
        <app-badge label="Active" variant="success" size="sm" (click)="onClick('active')"></app-badge>
        <app-badge label="Pending" variant="warning" size="sm" (click)="onClick('pending')"></app-badge>
        <app-badge label="Inactive" variant="default" size="sm" (click)="onClick('inactive')"></app-badge>
        <app-badge label="Error" variant="danger" size="sm" (click)="onClick('error')"></app-badge>
        <app-badge label="New" variant="info" size="sm" (click)="onClick('new')"></app-badge>
      </div>
    `,
    props: {
      onClick: (status: string) => console.log(`${status} status clicked`)
    }
  }),
  parameters: {
    docs: {
      description: {
        story: 'Common status badges for different states.'
      }
    }
  }
};

export const NotificationBadges: Story = {
  render: () => ({
    template: `
      <div class="flex flex-wrap gap-2">
        <app-badge label="3" variant="danger" size="sm" (click)="onClick('notifications')"></app-badge>
        <app-badge label="12" variant="primary" size="sm" (click)="onClick('messages')"></app-badge>
        <app-badge label="5" variant="warning" size="sm" (click)="onClick('alerts')"></app-badge>
        <app-badge label="99+" variant="info" size="sm" (click)="onClick('updates')"></app-badge>
      </div>
    `,
    props: {
      onClick: (type: string) => console.log(`${type} badge clicked`)
    }
  }),
  parameters: {
    docs: {
      description: {
        story: 'Notification badges with counts.'
      }
    }
  }
};

export const TagBadges: Story = {
  render: () => ({
    template: `
      <div class="flex flex-wrap gap-2">
        <app-badge 
          label="React" 
          variant="primary" 
          size="sm" 
          removable="true"
          (remove)="onRemove('react')">
        </app-badge>
        <app-badge 
          label="Angular" 
          variant="success" 
          size="sm" 
          removable="true"
          (remove)="onRemove('angular')">
        </app-badge>
        <app-badge 
          label="Vue" 
          variant="info" 
          size="sm" 
          removable="true"
          (remove)="onRemove('vue')">
        </app-badge>
        <app-badge 
          label="TypeScript" 
          variant="warning" 
          size="sm" 
          removable="true"
          (remove)="onRemove('typescript')">
        </app-badge>
      </div>
    `,
    props: {
      onRemove: (tag: string) => console.log(`${tag} tag removed`)
    }
  }),
  parameters: {
    docs: {
      description: {
        story: 'Removable tag badges for filtering and categorization.'
      }
    }
  }
};

export const SizeComparison: Story = {
  render: () => ({
    template: `
      <div class="flex items-center gap-4">
        <app-badge label="Small" size="sm" variant="primary" (click)="onClick('sm')"></app-badge>
        <app-badge label="Medium" size="md" variant="primary" (click)="onClick('md')"></app-badge>
        <app-badge label="Large" size="lg" variant="primary" (click)="onClick('lg')"></app-badge>
      </div>
    `,
    props: {
      onClick: (size: string) => console.log(`${size} size badge clicked`)
    }
  }),
  parameters: {
    docs: {
      description: {
        story: 'Visual comparison of all badge sizes.'
      }
    }
  }
};

export const StyleShowcase: Story = {
  render: () => ({
    template: `
      <div class="space-y-4">
        <div class="flex gap-2">
          <app-badge label="Solid" style="solid" variant="primary" (click)="onClick('solid')"></app-badge>
          <app-badge label="Outline" style="outline" variant="primary" (click)="onClick('outline')"></app-badge>
          <app-badge label="Soft" style="soft" variant="primary" (click)="onClick('soft')"></app-badge>
        </div>
        <div class="flex gap-2">
          <app-badge label="Solid" style="solid" variant="success" (click)="onClick('solid-success')"></app-badge>
          <app-badge label="Outline" style="outline" variant="success" (click)="onClick('outline-success')"></app-badge>
          <app-badge label="Soft" style="soft" variant="success" (click)="onClick('soft-success')"></app-badge>
        </div>
        <div class="flex gap-2">
          <app-badge label="Solid" style="solid" variant="danger" (click)="onClick('solid-danger')"></app-badge>
          <app-badge label="Outline" style="outline" variant="danger" (click)="onClick('outline-danger')"></app-badge>
          <app-badge label="Soft" style="soft" variant="danger" (click)="onClick('soft-danger')"></app-badge>
        </div>
      </div>
    `,
    props: {
      onClick: (style: string) => console.log(`${style} badge clicked`)
    }
  }),
  parameters: {
    docs: {
      description: {
        story: 'Showcase of different badge styles across multiple variants.'
      }
    }
  }
};

export const VariantShowcase: Story = {
  render: () => ({
    template: `
      <div class="flex flex-wrap gap-2">
        <app-badge label="Default" variant="default" (click)="onClick('default')"></app-badge>
        <app-badge label="Primary" variant="primary" (click)="onClick('primary')"></app-badge>
        <app-badge label="Secondary" variant="secondary" (click)="onClick('secondary')"></app-badge>
        <app-badge label="Success" variant="success" (click)="onClick('success')"></app-badge>
        <app-badge label="Warning" variant="warning" (click)="onClick('warning')"></app-badge>
        <app-badge label="Danger" variant="danger" (click)="onClick('danger')"></app-badge>
        <app-badge label="Info" variant="info" (click)="onClick('info')"></app-badge>
      </div>
    `,
    props: {
      onClick: (variant: string) => console.log(`${variant} variant badge clicked`)
    }
  }),
  parameters: {
    docs: {
      description: {
        story: 'Complete showcase of all badge variants.'
      }
    }
  }
};
