import type { Meta, StoryObj } from '@storybook/angular';
import { IconComponent } from './icon.component';

const meta: Meta<IconComponent> = {
  title: 'Atoms/Icon',
  component: IconComponent,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
# Icon Component

A versatile icon component with multiple variants, sizes, styles, and animations. Built with SVG icons and Tailwind CSS for consistent styling and accessibility.

## Features
- **7 Variants**: Default, Primary, Secondary, Success, Warning, Danger, Info
- **7 Sizes**: Extra Small, Small, Medium, Large, Extra Large, 2XL, 3XL
- **3 Styles**: Outline, Solid, Duotone
- **6 Animations**: Spin, Pulse, Bounce, Shake, Flip, Custom Rotation
- **50+ Icons**: Comprehensive icon library covering all use cases
- **Clickable**: Optional click functionality with keyboard support
- **Accessibility**: ARIA labels and keyboard navigation

## Usage
\`\`\`html
<app-icon 
  name="home"
  variant="primary"
  size="lg"
  style="outline"
  clickable="true"
  (click)="onIconClick()">
</app-icon>
\`\`\`
        `
      }
    }
  },
  tags: ['autodocs'],
  argTypes: {
    name: {
      control: 'select',
      options: [
        'home', 'menu', 'close', 'arrow-right', 'arrow-left', 'arrow-up', 'arrow-down',
        'chevron-right', 'chevron-left', 'chevron-up', 'chevron-down', 'plus', 'minus',
        'check', 'x', 'edit', 'trash', 'download', 'upload', 'search', 'filter',
        'mail', 'phone', 'message', 'notification', 'user', 'user-circle', 'user-group',
        'lock', 'key', 'image', 'video', 'music', 'file', 'folder', 'clock', 'calendar',
        'calendar-days', 'stopwatch', 'location', 'map', 'globe', 'heart', 'star',
        'thumbs-up', 'thumbs-down', 'share', 'settings', 'cog', 'wrench', 'tools',
        'check-circle', 'x-circle', 'exclamation-circle', 'information-circle',
        'question-mark-circle', 'sun', 'moon', 'cloud', 'rain', 'snow', 'credit-card',
        'currency-dollar', 'chart-bar', 'trending-up', 'trending-down', 'computer',
        'smartphone', 'tablet', 'wifi', 'bluetooth', 'coffee', 'pizza', 'cake',
        'trophy', 'medal', 'fire', 'bolt'
      ],
      description: 'Name of the icon to display'
    },
    variant: {
      control: 'select',
      options: ['default', 'primary', 'secondary', 'success', 'warning', 'danger', 'info'],
      description: 'Color variant of the icon'
    },
    size: {
      control: 'select',
      options: ['xs', 'sm', 'md', 'lg', 'xl', '2xl', '3xl'],
      description: 'Size of the icon'
    },
    style: {
      control: 'select',
      options: ['outline', 'solid', 'duotone'],
      description: 'Visual style of the icon'
    },
    disabled: {
      control: 'boolean',
      description: 'Whether the icon is disabled'
    },
    clickable: {
      control: 'boolean',
      description: 'Whether the icon is clickable'
    },
    animated: {
      control: 'boolean',
      description: 'Whether the icon has animations enabled'
    },
    spin: {
      control: 'boolean',
      description: 'Whether the icon spins continuously'
    },
    pulse: {
      control: 'boolean',
      description: 'Whether the icon pulses'
    },
    bounce: {
      control: 'boolean',
      description: 'Whether the icon bounces'
    },
    shake: {
      control: 'boolean',
      description: 'Whether the icon shakes'
    },
    flip: {
      control: 'boolean',
      description: 'Whether the icon flips'
    },
    rotate: {
      control: { type: 'range', min: 0, max: 360, step: 15 },
      description: 'Custom rotation angle in degrees'
    },
    click: {
      description: 'Event emitted when icon is clicked'
    }
  },
};

export default meta;
type Story = StoryObj<IconComponent>;

// Basic Variants
export const Default: Story = {
  args: {
    name: 'home',
    variant: 'default',
    size: 'md',
    style: 'outline',
    click: () => console.log('Icon clicked')
  },
};

export const Primary: Story = {
  args: {
    name: 'star',
    variant: 'primary',
    size: 'md',
    style: 'outline',
    click: () => console.log('Primary icon clicked')
  },
};

export const Success: Story = {
  args: {
    name: 'check-circle',
    variant: 'success',
    size: 'md',
    style: 'outline',
    click: () => console.log('Success icon clicked')
  },
};

export const Warning: Story = {
  args: {
    name: 'exclamation-circle',
    variant: 'warning',
    size: 'md',
    style: 'outline',
    click: () => console.log('Warning icon clicked')
  },
};

export const Danger: Story = {
  args: {
    name: 'x-circle',
    variant: 'danger',
    size: 'md',
    style: 'outline',
    click: () => console.log('Danger icon clicked')
  },
};

// Size Variants
export const ExtraSmall: Story = {
  args: {
    name: 'home',
    variant: 'primary',
    size: 'xs',
    style: 'outline',
    click: () => console.log('XS icon clicked')
  },
};

export const Small: Story = {
  args: {
    name: 'home',
    variant: 'primary',
    size: 'sm',
    style: 'outline',
    click: () => console.log('Small icon clicked')
  },
};

export const Medium: Story = {
  args: {
    name: 'home',
    variant: 'primary',
    size: 'md',
    style: 'outline',
    click: () => console.log('Medium icon clicked')
  },
};

export const Large: Story = {
  args: {
    name: 'home',
    variant: 'primary',
    size: 'lg',
    style: 'outline',
    click: () => console.log('Large icon clicked')
  },
};

export const ExtraLarge: Story = {
  args: {
    name: 'home',
    variant: 'primary',
    size: 'xl',
    style: 'outline',
    click: () => console.log('XL icon clicked')
  },
};

export const TwoXL: Story = {
  args: {
    name: 'home',
    variant: 'primary',
    size: '2xl',
    style: 'outline',
    click: () => console.log('2XL icon clicked')
  },
};

export const ThreeXL: Story = {
  args: {
    name: 'home',
    variant: 'primary',
    size: '3xl',
    style: 'outline',
    click: () => console.log('3XL icon clicked')
  },
};

// Style Variants
export const Outline: Story = {
  args: {
    name: 'heart',
    variant: 'danger',
    size: 'lg',
    style: 'outline',
    click: () => console.log('Outline icon clicked')
  },
};

export const Solid: Story = {
  args: {
    name: 'heart',
    variant: 'danger',
    size: 'lg',
    style: 'solid',
    click: () => console.log('Solid icon clicked')
  },
};

export const Duotone: Story = {
  args: {
    name: 'heart',
    variant: 'danger',
    size: 'lg',
    style: 'duotone',
    click: () => console.log('Duotone icon clicked')
  },
};

// Animation Variants
export const Spinning: Story = {
  args: {
    name: 'settings',
    variant: 'primary',
    size: 'lg',
    style: 'outline',
    spin: true,
    click: () => console.log('Spinning icon clicked')
  },
};

export const Pulsing: Story = {
  args: {
    name: 'notification',
    variant: 'warning',
    size: 'lg',
    style: 'outline',
    pulse: true,
    click: () => console.log('Pulsing icon clicked')
  },
};

export const Bouncing: Story = {
  args: {
    name: 'arrow-up',
    variant: 'success',
    size: 'lg',
    style: 'outline',
    bounce: true,
    click: () => console.log('Bouncing icon clicked')
  },
};

export const Shaking: Story = {
  args: {
    name: 'exclamation-circle',
    variant: 'danger',
    size: 'lg',
    style: 'outline',
    shake: true,
    click: () => console.log('Shaking icon clicked')
  },
};

export const Flipping: Story = {
  args: {
    name: 'arrow-right',
    variant: 'primary',
    size: 'lg',
    style: 'outline',
    flip: true,
    click: () => console.log('Flipping icon clicked')
  },
};

export const CustomRotation: Story = {
  args: {
    name: 'arrow-right',
    variant: 'primary',
    size: 'lg',
    style: 'outline',
    rotate: 45,
    click: () => console.log('Rotated icon clicked')
  },
};

// State Variants
export const Clickable: Story = {
  args: {
    name: 'edit',
    variant: 'primary',
    size: 'lg',
    style: 'outline',
    clickable: true,
    click: () => console.log('Clickable icon clicked')
  },
};

export const Disabled: Story = {
  args: {
    name: 'trash',
    variant: 'danger',
    size: 'lg',
    style: 'outline',
    disabled: true,
    click: () => console.log('Disabled icon clicked (should not fire)')
  },
};

// Icon Categories
export const NavigationIcons: Story = {
  render: () => ({
    template: `
      <div class="flex space-x-4">
        <app-icon name="home" variant="primary" size="lg" (click)="onClick('home')"></app-icon>
        <app-icon name="menu" variant="primary" size="lg" (click)="onClick('menu')"></app-icon>
        <app-icon name="arrow-right" variant="primary" size="lg" (click)="onClick('arrow-right')"></app-icon>
        <app-icon name="arrow-left" variant="primary" size="lg" (click)="onClick('arrow-left')"></app-icon>
        <app-icon name="chevron-up" variant="primary" size="lg" (click)="onClick('chevron-up')"></app-icon>
        <app-icon name="chevron-down" variant="primary" size="lg" (click)="onClick('chevron-down')"></app-icon>
      </div>
    `,
    props: {
      onClick: (iconName: string) => console.log(`${iconName} clicked`)
    }
  }),
  parameters: {
    docs: {
      description: {
        story: 'Common navigation icons for menus, arrows, and directional indicators.'
      }
    }
  }
};

export const ActionIcons: Story = {
  render: () => ({
    template: `
      <div class="flex space-x-4">
        <app-icon name="plus" variant="success" size="lg" (click)="onClick('plus')"></app-icon>
        <app-icon name="edit" variant="primary" size="lg" (click)="onClick('edit')"></app-icon>
        <app-icon name="trash" variant="danger" size="lg" (click)="onClick('trash')"></app-icon>
        <app-icon name="download" variant="info" size="lg" (click)="onClick('download')"></app-icon>
        <app-icon name="upload" variant="info" size="lg" (click)="onClick('upload')"></app-icon>
        <app-icon name="search" variant="secondary" size="lg" (click)="onClick('search')"></app-icon>
      </div>
    `,
    props: {
      onClick: (iconName: string) => console.log(`${iconName} clicked`)
    }
  }),
  parameters: {
    docs: {
      description: {
        story: 'Common action icons for CRUD operations and user interactions.'
      }
    }
  }
};

export const StatusIcons: Story = {
  render: () => ({
    template: `
      <div class="flex space-x-4">
        <app-icon name="check-circle" variant="success" size="lg" (click)="onClick('check-circle')"></app-icon>
        <app-icon name="x-circle" variant="danger" size="lg" (click)="onClick('x-circle')"></app-icon>
        <app-icon name="exclamation-circle" variant="warning" size="lg" (click)="onClick('exclamation-circle')"></app-icon>
        <app-icon name="information-circle" variant="info" size="lg" (click)="onClick('information-circle')"></app-icon>
        <app-icon name="question-mark-circle" variant="secondary" size="lg" (click)="onClick('question-mark-circle')"></app-icon>
      </div>
    `,
    props: {
      onClick: (iconName: string) => console.log(`${iconName} clicked`)
    }
  }),
  parameters: {
    docs: {
      description: {
        story: 'Status and feedback icons for notifications and alerts.'
      }
    }
  }
};

export const SocialIcons: Story = {
  render: () => ({
    template: `
      <div class="flex space-x-4">
        <app-icon name="heart" variant="danger" size="lg" (click)="onClick('heart')"></app-icon>
        <app-icon name="star" variant="warning" size="lg" (click)="onClick('star')"></app-icon>
        <app-icon name="thumbs-up" variant="success" size="lg" (click)="onClick('thumbs-up')"></app-icon>
        <app-icon name="thumbs-down" variant="danger" size="lg" (click)="onClick('thumbs-down')"></app-icon>
        <app-icon name="share" variant="primary" size="lg" (click)="onClick('share')"></app-icon>
      </div>
    `,
    props: {
      onClick: (iconName: string) => console.log(`${iconName} clicked`)
    }
  }),
  parameters: {
    docs: {
      description: {
        story: 'Social interaction icons for likes, ratings, and sharing.'
      }
    }
  }
};

export const SizeComparison: Story = {
  render: () => ({
    template: `
      <div class="flex items-center space-x-4">
        <div class="text-center">
          <app-icon name="home" variant="primary" size="xs" (click)="onClick('xs')"></app-icon>
          <div class="text-xs mt-1">XS</div>
        </div>
        <div class="text-center">
          <app-icon name="home" variant="primary" size="sm" (click)="onClick('sm')"></app-icon>
          <div class="text-xs mt-1">SM</div>
        </div>
        <div class="text-center">
          <app-icon name="home" variant="primary" size="md" (click)="onClick('md')"></app-icon>
          <div class="text-xs mt-1">MD</div>
        </div>
        <div class="text-center">
          <app-icon name="home" variant="primary" size="lg" (click)="onClick('lg')"></app-icon>
          <div class="text-xs mt-1">LG</div>
        </div>
        <div class="text-center">
          <app-icon name="home" variant="primary" size="xl" (click)="onClick('xl')"></app-icon>
          <div class="text-xs mt-1">XL</div>
        </div>
        <div class="text-center">
          <app-icon name="home" variant="primary" size="2xl" (click)="onClick('2xl')"></app-icon>
          <div class="text-xs mt-1">2XL</div>
        </div>
        <div class="text-center">
          <app-icon name="home" variant="primary" size="3xl" (click)="onClick('3xl')"></app-icon>
          <div class="text-xs mt-1">3XL</div>
        </div>
      </div>
    `,
    props: {
      onClick: (size: string) => console.log(`${size} size icon clicked`)
    }
  }),
  parameters: {
    docs: {
      description: {
        story: 'Visual comparison of all icon sizes from extra small to 3XL.'
      }
    }
  }
};

export const VariantShowcase: Story = {
  render: () => ({
    template: `
      <div class="flex space-x-4">
        <div class="text-center">
          <app-icon name="star" variant="default" size="lg" (click)="onClick('default')"></app-icon>
          <div class="text-xs mt-1">Default</div>
        </div>
        <div class="text-center">
          <app-icon name="star" variant="primary" size="lg" (click)="onClick('primary')"></app-icon>
          <div class="text-xs mt-1">Primary</div>
        </div>
        <div class="text-center">
          <app-icon name="star" variant="secondary" size="lg" (click)="onClick('secondary')"></app-icon>
          <div class="text-xs mt-1">Secondary</div>
        </div>
        <div class="text-center">
          <app-icon name="star" variant="success" size="lg" (click)="onClick('success')"></app-icon>
          <div class="text-xs mt-1">Success</div>
        </div>
        <div class="text-center">
          <app-icon name="star" variant="warning" size="lg" (click)="onClick('warning')"></app-icon>
          <div class="text-xs mt-1">Warning</div>
        </div>
        <div class="text-center">
          <app-icon name="star" variant="danger" size="lg" (click)="onClick('danger')"></app-icon>
          <div class="text-xs mt-1">Danger</div>
        </div>
        <div class="text-center">
          <app-icon name="star" variant="info" size="lg" (click)="onClick('info')"></app-icon>
          <div class="text-xs mt-1">Info</div>
        </div>
      </div>
    `,
    props: {
      onClick: (variant: string) => console.log(`${variant} variant icon clicked`)
    }
  }),
  parameters: {
    docs: {
      description: {
        story: 'Complete showcase of all icon color variants.'
      }
    }
  }
};

export const StyleComparison: Story = {
  render: () => ({
    template: `
      <div class="flex space-x-4">
        <div class="text-center">
          <app-icon name="heart" variant="danger" size="lg" style="outline" (click)="onClick('outline')"></app-icon>
          <div class="text-xs mt-1">Outline</div>
        </div>
        <div class="text-center">
          <app-icon name="heart" variant="danger" size="lg" style="solid" (click)="onClick('solid')"></app-icon>
          <div class="text-xs mt-1">Solid</div>
        </div>
        <div class="text-center">
          <app-icon name="heart" variant="danger" size="lg" style="duotone" (click)="onClick('duotone')"></app-icon>
          <div class="text-xs mt-1">Duotone</div>
        </div>
      </div>
    `,
    props: {
      onClick: (style: string) => console.log(`${style} style icon clicked`)
    }
  }),
  parameters: {
    docs: {
      description: {
        story: 'Comparison of different icon styles: outline, solid, and duotone.'
      }
    }
  }
};
