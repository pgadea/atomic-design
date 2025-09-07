import type { Meta, StoryObj } from '@storybook/angular';
import { DividerComponent } from './divider';

const meta: Meta<DividerComponent> = {
  title: 'Atoms/Divider',
  component: DividerComponent,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
# Divider Component

A versatile divider component for separating content sections. Built with Tailwind CSS for consistent styling.

## Features
- **Multiple Orientations**: Horizontal and vertical dividers
- **Various Variants**: Different styles including solid, dashed, dotted, and colored variants
- **Text Support**: Optional text label in the center of the divider
- **Responsive Design**: Adapts to different screen sizes
- **Accessibility**: Proper semantic structure

## Usage
\`\`\`html
<app-divider 
  [orientation]="'horizontal'"
  [variant]="'default'"
  [text]="'OR'">
</app-divider>
\`\`\`
        `
      }
    }
  },
  tags: ['autodocs'],
  argTypes: {
    orientation: {
      control: 'select',
      options: ['horizontal', 'vertical'],
      description: 'Orientation of the divider'
    },
    variant: {
      control: 'select',
      options: ['default', 'solid', 'dashed', 'dotted', 'primary', 'secondary', 'success', 'warning', 'danger'],
      description: 'Visual variant of the divider'
    },
    text: {
      control: 'text',
      description: 'Optional text to display in the center of the divider'
    }
  },
};

export default meta;
type Story = StoryObj<DividerComponent>;

// Basic Examples
export const Default: Story = {
  args: {
    orientation: 'horizontal',
    variant: 'default',
    text: ''
  },
};

export const WithText: Story = {
  args: {
    orientation: 'horizontal',
    variant: 'default',
    text: 'OR'
  },
};

export const Vertical: Story = {
  args: {
    orientation: 'vertical',
    variant: 'default',
    text: ''
  },
  render: () => ({
    template: `
      <div class="flex items-center h-32">
        <span class="text-sm text-gray-600">Left Content</span>
        <app-divider [orientation]="'vertical'" [variant]="'default'" [text]="''"></app-divider>
        <span class="text-sm text-gray-600">Right Content</span>
      </div>
    `,
    props: {}
  })
};

export const Solid: Story = {
  args: {
    orientation: 'horizontal',
    variant: 'solid',
    text: ''
  },
};

export const Dashed: Story = {
  args: {
    orientation: 'horizontal',
    variant: 'dashed',
    text: ''
  },
};

export const Dotted: Story = {
  args: {
    orientation: 'horizontal',
    variant: 'dotted',
    text: ''
  },
};

export const Primary: Story = {
  args: {
    orientation: 'horizontal',
    variant: 'primary',
    text: ''
  },
};

export const Secondary: Story = {
  args: {
    orientation: 'horizontal',
    variant: 'secondary',
    text: ''
  },
};

export const Success: Story = {
  args: {
    orientation: 'horizontal',
    variant: 'success',
    text: ''
  },
};

export const Warning: Story = {
  args: {
    orientation: 'horizontal',
    variant: 'warning',
    text: ''
  },
};

export const Danger: Story = {
  args: {
    orientation: 'horizontal',
    variant: 'danger',
    text: ''
  },
};

// Use Case Examples
export const FormSection: Story = {
  render: () => ({
    template: `
      <div class="w-80 space-y-4">
        <div class="p-4 bg-gray-50 rounded-lg">
          <h3 class="font-medium text-gray-900 mb-2">Personal Information</h3>
          <p class="text-sm text-gray-600">Enter your personal details below.</p>
        </div>
        <app-divider [orientation]="'horizontal'" [variant]="'default'" [text]="''"></app-divider>
        <div class="p-4 bg-gray-50 rounded-lg">
          <h3 class="font-medium text-gray-900 mb-2">Contact Information</h3>
          <p class="text-sm text-gray-600">Enter your contact details below.</p>
        </div>
      </div>
    `,
    props: {}
  }),
  parameters: {
    docs: {
      description: {
        story: 'Example of using dividers to separate form sections.'
      }
    }
  }
};

export const LoginForm: Story = {
  render: () => ({
    template: `
      <div class="w-80 space-y-4">
        <div class="space-y-4">
          <input type="email" placeholder="Email" class="w-full px-3 py-2 border border-gray-300 rounded-md">
          <input type="password" placeholder="Password" class="w-full px-3 py-2 border border-gray-300 rounded-md">
          <button class="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700">Sign In</button>
        </div>
        <app-divider [orientation]="'horizontal'" [variant]="'default'" [text]="'OR'"></app-divider>
        <div class="space-y-2">
          <button class="w-full bg-white border border-gray-300 text-gray-700 py-2 px-4 rounded-md hover:bg-gray-50">Continue with Google</button>
          <button class="w-full bg-white border border-gray-300 text-gray-700 py-2 px-4 rounded-md hover:bg-gray-50">Continue with Facebook</button>
        </div>
      </div>
    `,
    props: {}
  }),
  parameters: {
    docs: {
      description: {
        story: 'Example of using a divider with text in a login form.'
      }
    }
  }
};

export const ContentSections: Story = {
  render: () => ({
    template: `
      <div class="w-96 space-y-6">
        <div>
          <h2 class="text-xl font-semibold text-gray-900 mb-2">Article Title</h2>
          <p class="text-gray-600">This is the introduction paragraph of the article. It provides an overview of what the article will cover.</p>
        </div>
        <app-divider [orientation]="'horizontal'" [variant]="'primary'" [text]="''"></app-divider>
        <div>
          <h3 class="text-lg font-medium text-gray-900 mb-2">Section 1</h3>
          <p class="text-gray-600">This is the first section of the article. It contains detailed information about the topic.</p>
        </div>
        <app-divider [orientation]="'horizontal'" [variant]="'secondary'" [text]="''"></app-divider>
        <div>
          <h3 class="text-lg font-medium text-gray-900 mb-2">Section 2</h3>
          <p class="text-gray-600">This is the second section of the article. It continues the discussion with more details.</p>
        </div>
      </div>
    `,
    props: {}
  }),
  parameters: {
    docs: {
      description: {
        story: 'Example of using colored dividers to separate content sections.'
      }
    }
  }
};

export const NavigationMenu: Story = {
  render: () => ({
    template: `
      <div class="w-64 bg-white border border-gray-200 rounded-lg shadow-lg">
        <nav class="p-4 space-y-2">
          <a href="#" class="block px-3 py-2 text-gray-700 hover:bg-gray-100 rounded-md">Dashboard</a>
          <a href="#" class="block px-3 py-2 text-gray-700 hover:bg-gray-100 rounded-md">Projects</a>
          <a href="#" class="block px-3 py-2 text-gray-700 hover:bg-gray-100 rounded-md">Tasks</a>
          <app-divider [orientation]="'horizontal'" [variant]="'default'" [text]="''"></app-divider>
          <a href="#" class="block px-3 py-2 text-gray-700 hover:bg-gray-100 rounded-md">Settings</a>
          <a href="#" class="block px-3 py-2 text-gray-700 hover:bg-gray-100 rounded-md">Profile</a>
          <app-divider [orientation]="'horizontal'" [variant]="'default'" [text]="''"></app-divider>
          <a href="#" class="block px-3 py-2 text-gray-700 hover:bg-gray-100 rounded-md">Help</a>
          <a href="#" class="block px-3 py-2 text-gray-700 hover:bg-gray-100 rounded-md">Logout</a>
        </nav>
      </div>
    `,
    props: {}
  }),
  parameters: {
    docs: {
      description: {
        story: 'Example of using dividers to group navigation menu items.'
      }
    }
  }
};

export const StatusIndicators: Story = {
  render: () => ({
    template: `
      <div class="w-80 space-y-4">
        <div class="flex items-center justify-between">
          <span class="text-sm text-gray-600">Task 1</span>
          <app-divider [orientation]="'horizontal'" [variant]="'success'" [text]="''"></app-divider>
          <span class="text-sm text-green-600 font-medium">Completed</span>
        </div>
        <div class="flex items-center justify-between">
          <span class="text-sm text-gray-600">Task 2</span>
          <app-divider [orientation]="'horizontal'" [variant]="'warning'" [text]="''"></app-divider>
          <span class="text-sm text-yellow-600 font-medium">In Progress</span>
        </div>
        <div class="flex items-center justify-between">
          <span class="text-sm text-gray-600">Task 3</span>
          <app-divider [orientation]="'horizontal'" [variant]="'danger'" [text]="''"></app-divider>
          <span class="text-sm text-red-600 font-medium">Failed</span>
        </div>
      </div>
    `,
    props: {}
  }),
  parameters: {
    docs: {
      description: {
        story: 'Example of using colored dividers as status indicators.'
      }
    }
  }
};

export const VariantComparison: Story = {
  render: () => ({
    template: `
      <div class="w-80 space-y-6">
        <div>
          <h4 class="text-sm font-medium text-gray-700 mb-2">Default</h4>
          <app-divider [orientation]="'horizontal'" [variant]="'default'" [text]="''"></app-divider>
        </div>
        <div>
          <h4 class="text-sm font-medium text-gray-700 mb-2">Solid</h4>
          <app-divider [orientation]="'horizontal'" [variant]="'solid'" [text]="''"></app-divider>
        </div>
        <div>
          <h4 class="text-sm font-medium text-gray-700 mb-2">Dashed</h4>
          <app-divider [orientation]="'horizontal'" [variant]="'dashed'" [text]="''"></app-divider>
        </div>
        <div>
          <h4 class="text-sm font-medium text-gray-700 mb-2">Dotted</h4>
          <app-divider [orientation]="'horizontal'" [variant]="'dotted'" [text]="''"></app-divider>
        </div>
        <div>
          <h4 class="text-sm font-medium text-gray-700 mb-2">Primary</h4>
          <app-divider [orientation]="'horizontal'" [variant]="'primary'" [text]="''"></app-divider>
        </div>
        <div>
          <h4 class="text-sm font-medium text-gray-700 mb-2">Success</h4>
          <app-divider [orientation]="'horizontal'" [variant]="'success'" [text]="''"></app-divider>
        </div>
        <div>
          <h4 class="text-sm font-medium text-gray-700 mb-2">Warning</h4>
          <app-divider [orientation]="'horizontal'" [variant]="'warning'" [text]="''"></app-divider>
        </div>
        <div>
          <h4 class="text-sm font-medium text-gray-700 mb-2">Danger</h4>
          <app-divider [orientation]="'horizontal'" [variant]="'danger'" [text]="''"></app-divider>
        </div>
      </div>
    `,
    props: {}
  }),
  parameters: {
    docs: {
      description: {
        story: 'Comparison of all divider variants side by side.'
      }
    }
  }
};

export const ResponsiveExample: Story = {
  render: () => ({
    template: `
      <div class="w-full">
        <div class="mb-4 p-4 bg-gray-50 rounded-lg">
          <h4 class="font-medium text-gray-900 mb-2">Responsive Divider</h4>
          <p class="text-sm text-gray-600">This example shows how the divider adapts to different screen sizes and contexts.</p>
        </div>
        <div class="space-y-4">
          <div class="flex flex-col md:flex-row items-center space-y-2 md:space-y-0 md:space-x-4">
            <span class="text-sm text-gray-600">Left Content</span>
            <app-divider [orientation]="'horizontal'" [variant]="'default'" [text]="'OR'"></app-divider>
            <span class="text-sm text-gray-600">Right Content</span>
          </div>
        </div>
      </div>
    `,
    props: {}
  }),
  parameters: {
    docs: {
      description: {
        story: 'Example demonstrating responsive design behavior across different screen sizes.'
      }
    }
  }
};
