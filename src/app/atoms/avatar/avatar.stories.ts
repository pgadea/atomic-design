import type { Meta, StoryObj } from '@storybook/angular';
import { AvatarComponent } from './avatar';

const meta: Meta<AvatarComponent> = {
  title: 'Atoms/Avatar',
  component: AvatarComponent,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
# Avatar Component

A versatile avatar component that displays user profile images or initials as fallback. Built with Tailwind CSS for consistent styling and accessibility.

## Features
- **6 Variants**: Default, Primary, Secondary, Success, Warning, Danger
- **4 Sizes**: Small, Medium, Large, Extra Large
- **Image Support**: Automatic fallback to initials when image fails
- **Initials Generation**: Automatic initials from name
- **Error Handling**: Graceful fallback when image fails to load
- **Accessibility**: Proper alt text and ARIA attributes

## Usage
\`\`\`html
<app-avatar 
  name="John Doe"
  imageUrl="https://example.com/avatar.jpg"
  size="md"
  variant="primary">
</app-avatar>
\`\`\`
        `
      }
    }
  },
  tags: ['autodocs'],
  argTypes: {
    name: {
      control: 'text',
      description: 'Full name of the user (used for initials fallback)'
    },
    imageUrl: {
      control: 'text',
      description: 'URL of the user profile image'
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg', 'xl'],
      description: 'Size of the avatar'
    },
    variant: {
      control: 'select',
      options: ['default', 'primary', 'secondary', 'success', 'warning', 'danger'],
      description: 'Color variant of the avatar (used when no image)'
    }
  },
};

export default meta;
type Story = StoryObj<AvatarComponent>;

// Basic Variants
export const Default: Story = {
  args: {
    name: 'John Doe',
    imageUrl: '',
    size: 'md',
    variant: 'default'
  },
};

export const Primary: Story = {
  args: {
    name: 'Jane Smith',
    imageUrl: '',
    size: 'md',
    variant: 'primary'
  },
};

export const Secondary: Story = {
  args: {
    name: 'Bob Johnson',
    imageUrl: '',
    size: 'md',
    variant: 'secondary'
  },
};

export const Success: Story = {
  args: {
    name: 'Alice Brown',
    imageUrl: '',
    size: 'md',
    variant: 'success'
  },
};

export const Warning: Story = {
  args: {
    name: 'Charlie Wilson',
    imageUrl: '',
    size: 'md',
    variant: 'warning'
  },
};

export const Danger: Story = {
  args: {
    name: 'Diana Davis',
    imageUrl: '',
    size: 'md',
    variant: 'danger'
  },
};

// Size Variants
export const Small: Story = {
  args: {
    name: 'Small Avatar',
    imageUrl: '',
    size: 'sm',
    variant: 'primary'
  },
};

export const Medium: Story = {
  args: {
    name: 'Medium Avatar',
    imageUrl: '',
    size: 'md',
    variant: 'primary'
  },
};

export const Large: Story = {
  args: {
    name: 'Large Avatar',
    imageUrl: '',
    size: 'lg',
    variant: 'primary'
  },
};

export const ExtraLarge: Story = {
  args: {
    name: 'Extra Large Avatar',
    imageUrl: '',
    size: 'xl',
    variant: 'primary'
  },
};

// Image Variants
export const WithImage: Story = {
  args: {
    name: 'John Doe',
    imageUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    size: 'md',
    variant: 'primary'
  },
};

export const WithImageSmall: Story = {
  args: {
    name: 'Jane Smith',
    imageUrl: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
    size: 'sm',
    variant: 'primary'
  },
};

export const WithImageLarge: Story = {
  args: {
    name: 'Bob Johnson',
    imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    size: 'lg',
    variant: 'primary'
  },
};

export const WithImageExtraLarge: Story = {
  args: {
    name: 'Alice Brown',
    imageUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
    size: 'xl',
    variant: 'primary'
  },
};

// Initials Examples
export const SingleName: Story = {
  args: {
    name: 'Madonna',
    imageUrl: '',
    size: 'md',
    variant: 'primary'
  },
};

export const ThreeNames: Story = {
  args: {
    name: 'John Michael Doe',
    imageUrl: '',
    size: 'md',
    variant: 'primary'
  },
};

export const LongName: Story = {
  args: {
    name: 'Christopher Alexander Johnson',
    imageUrl: '',
    size: 'md',
    variant: 'primary'
  },
};

export const NoName: Story = {
  args: {
    name: '',
    imageUrl: '',
    size: 'md',
    variant: 'primary'
  },
};

// Avatar Collections
export const UserList: Story = {
  render: () => ({
    template: `
      <div class="space-y-4">
        <div class="flex items-center space-x-3">
          <app-avatar 
            name="John Doe"
            imageUrl="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face"
            size="md"
            variant="primary">
          </app-avatar>
          <div>
            <div class="font-medium">John Doe</div>
            <div class="text-sm text-gray-500">Software Engineer</div>
          </div>
        </div>
        <div class="flex items-center space-x-3">
          <app-avatar 
            name="Jane Smith"
            imageUrl=""
            size="md"
            variant="success">
          </app-avatar>
          <div>
            <div class="font-medium">Jane Smith</div>
            <div class="text-sm text-gray-500">Product Manager</div>
          </div>
        </div>
        <div class="flex items-center space-x-3">
          <app-avatar 
            name="Bob Johnson"
            imageUrl="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face"
            size="md"
            variant="primary">
          </app-avatar>
          <div>
            <div class="font-medium">Bob Johnson</div>
            <div class="text-sm text-gray-500">Designer</div>
          </div>
        </div>
      </div>
    `
  }),
  parameters: {
    docs: {
      description: {
        story: 'Example user list with avatars, names, and roles.'
      }
    }
  }
};

export const TeamMembers: Story = {
  render: () => ({
    template: `
      <div class="flex -space-x-2">
        <app-avatar 
          name="Alice Brown"
          imageUrl="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face"
          size="md"
          variant="primary">
        </app-avatar>
        <app-avatar 
          name="Charlie Wilson"
          imageUrl=""
          size="md"
          variant="success">
        </app-avatar>
        <app-avatar 
          name="Diana Davis"
          imageUrl="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face"
          size="md"
          variant="warning">
        </app-avatar>
        <app-avatar 
          name="Edward Miller"
          imageUrl=""
          size="md"
          variant="danger">
        </app-avatar>
        <div class="flex items-center justify-center w-10 h-10 rounded-full bg-gray-200 border-2 border-white">
          <span class="text-sm font-medium text-gray-600">+3</span>
        </div>
      </div>
    `
  }),
  parameters: {
    docs: {
      description: {
        story: 'Overlapping team member avatars with count indicator.'
      }
    }
  }
};

export const SizeComparison: Story = {
  render: () => ({
    template: `
      <div class="flex items-center space-x-4">
        <div class="text-center">
          <app-avatar name="Small" size="sm" variant="primary"></app-avatar>
          <div class="text-xs mt-1">Small</div>
        </div>
        <div class="text-center">
          <app-avatar name="Medium" size="md" variant="primary"></app-avatar>
          <div class="text-xs mt-1">Medium</div>
        </div>
        <div class="text-center">
          <app-avatar name="Large" size="lg" variant="primary"></app-avatar>
          <div class="text-xs mt-1">Large</div>
        </div>
        <div class="text-center">
          <app-avatar name="XL" size="xl" variant="primary"></app-avatar>
          <div class="text-xs mt-1">Extra Large</div>
        </div>
      </div>
    `
  }),
  parameters: {
    docs: {
      description: {
        story: 'Visual comparison of all avatar sizes.'
      }
    }
  }
};

export const VariantShowcase: Story = {
  render: () => ({
    template: `
      <div class="flex space-x-4">
        <div class="text-center">
          <app-avatar name="Default" variant="default"></app-avatar>
          <div class="text-xs mt-1">Default</div>
        </div>
        <div class="text-center">
          <app-avatar name="Primary" variant="primary"></app-avatar>
          <div class="text-xs mt-1">Primary</div>
        </div>
        <div class="text-center">
          <app-avatar name="Secondary" variant="secondary"></app-avatar>
          <div class="text-xs mt-1">Secondary</div>
        </div>
        <div class="text-center">
          <app-avatar name="Success" variant="success"></app-avatar>
          <div class="text-xs mt-1">Success</div>
        </div>
        <div class="text-center">
          <app-avatar name="Warning" variant="warning"></app-avatar>
          <div class="text-xs mt-1">Warning</div>
        </div>
        <div class="text-center">
          <app-avatar name="Danger" variant="danger"></app-avatar>
          <div class="text-xs mt-1">Danger</div>
        </div>
      </div>
    `
  }),
  parameters: {
    docs: {
      description: {
        story: 'Complete showcase of all avatar variants.'
      }
    }
  }
};

export const ImageFallback: Story = {
  render: () => ({
    template: `
      <div class="space-y-4">
        <div class="text-center">
          <app-avatar 
            name="John Doe"
            imageUrl="https://invalid-url.com/avatar.jpg"
            size="lg"
            variant="primary">
          </app-avatar>
          <div class="text-sm mt-2">Invalid image URL - shows initials</div>
        </div>
        <div class="text-center">
          <app-avatar 
            name="Jane Smith"
            imageUrl=""
            size="lg"
            variant="success">
          </app-avatar>
          <div class="text-sm mt-2">No image URL - shows initials</div>
        </div>
        <div class="text-center">
          <app-avatar 
            name="Bob Johnson"
            imageUrl="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face"
            size="lg"
            variant="primary">
          </app-avatar>
          <div class="text-sm mt-2">Valid image URL - shows image</div>
        </div>
      </div>
    `
  }),
  parameters: {
    docs: {
      description: {
        story: 'Examples showing image fallback behavior when images fail to load or are not provided.'
      }
    }
  }
};
