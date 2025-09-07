import type { Meta, StoryObj } from '@storybook/angular';
import { ProgressBarComponent } from './progress-bar';

const meta: Meta<ProgressBarComponent> = {
  title: 'Atoms/ProgressBar',
  component: ProgressBarComponent,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
# Progress Bar Component

A versatile progress bar component with multiple variants, sizes, and states. Built with Tailwind CSS for consistent styling and accessibility.

## Features
- **6 Variants**: Default, Primary, Secondary, Success, Warning, Danger
- **3 Sizes**: Small, Medium, Large
- **Animation**: Optional shimmer animation for loading states
- **Label**: Optional progress percentage display
- **Accessibility**: Proper ARIA attributes for screen readers

## Usage
\`\`\`html
<app-progress-bar 
  [progress]="75"
  variant="success"
  size="md"
  showLabel="true"
  animated="false">
</app-progress-bar>
\`\`\`
        `
      }
    }
  },
  tags: ['autodocs'],
  argTypes: {
    progress: {
      control: { type: 'range', min: 0, max: 100, step: 1 },
      description: 'Progress percentage (0-100)'
    },
    variant: {
      control: 'select',
      options: ['default', 'primary', 'secondary', 'success', 'warning', 'danger'],
      description: 'Color variant of the progress bar'
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
      description: 'Size of the progress bar'
    },
    showLabel: {
      control: 'boolean',
      description: 'Whether to show the progress percentage label'
    },
    animated: {
      control: 'boolean',
      description: 'Whether to show shimmer animation'
    }
  },
};

export default meta;
type Story = StoryObj<ProgressBarComponent>;

// Basic Variants
export const Default: Story = {
  args: {
    progress: 50,
    variant: 'default',
    size: 'md',
    showLabel: false,
    animated: false
  },
};

export const Primary: Story = {
  args: {
    progress: 60,
    variant: 'primary',
    size: 'md',
    showLabel: false,
    animated: false
  },
};

export const Secondary: Story = {
  args: {
    progress: 70,
    variant: 'secondary',
    size: 'md',
    showLabel: false,
    animated: false
  },
};

export const Success: Story = {
  args: {
    progress: 80,
    variant: 'success',
    size: 'md',
    showLabel: false,
    animated: false
  },
};

export const Warning: Story = {
  args: {
    progress: 90,
    variant: 'warning',
    size: 'md',
    showLabel: false,
    animated: false
  },
};

export const Danger: Story = {
  args: {
    progress: 100,
    variant: 'danger',
    size: 'md',
    showLabel: false,
    animated: false
  },
};

// Size Variants
export const Small: Story = {
  args: {
    progress: 50,
    variant: 'primary',
    size: 'sm',
    showLabel: false,
    animated: false
  },
};

export const Medium: Story = {
  args: {
    progress: 50,
    variant: 'primary',
    size: 'md',
    showLabel: false,
    animated: false
  },
};

export const Large: Story = {
  args: {
    progress: 50,
    variant: 'primary',
    size: 'lg',
    showLabel: false,
    animated: false
  },
};

// With Labels
export const WithLabel: Story = {
  args: {
    progress: 75,
    variant: 'success',
    size: 'md',
    showLabel: true,
    animated: false
  },
};

export const WithLabelSmall: Story = {
  args: {
    progress: 25,
    variant: 'warning',
    size: 'sm',
    showLabel: true,
    animated: false
  },
};

export const WithLabelLarge: Story = {
  args: {
    progress: 90,
    variant: 'primary',
    size: 'lg',
    showLabel: true,
    animated: false
  },
};

// Animated Variants
export const Animated: Story = {
  args: {
    progress: 50,
    variant: 'primary',
    size: 'md',
    showLabel: false,
    animated: true
  },
};

export const AnimatedWithLabel: Story = {
  args: {
    progress: 75,
    variant: 'success',
    size: 'md',
    showLabel: true,
    animated: true
  },
};

// Progress Examples
export const LowProgress: Story = {
  args: {
    progress: 15,
    variant: 'danger',
    size: 'md',
    showLabel: true,
    animated: false
  },
};

export const MediumProgress: Story = {
  args: {
    progress: 50,
    variant: 'warning',
    size: 'md',
    showLabel: true,
    animated: false
  },
};

export const HighProgress: Story = {
  args: {
    progress: 85,
    variant: 'success',
    size: 'md',
    showLabel: true,
    animated: false
  },
};

export const CompleteProgress: Story = {
  args: {
    progress: 100,
    variant: 'success',
    size: 'md',
    showLabel: true,
    animated: false
  },
};

// Progress Collections
export const UploadProgress: Story = {
  render: () => ({
    template: `
      <div class="space-y-4 w-80">
        <div>
          <div class="flex justify-between text-sm text-gray-600 mb-1">
            <span>Document.pdf</span>
            <span>75%</span>
          </div>
          <app-progress-bar 
            [progress]="75"
            variant="primary"
            size="md"
            animated="true">
          </app-progress-bar>
        </div>
        <div>
          <div class="flex justify-between text-sm text-gray-600 mb-1">
            <span>Image.jpg</span>
            <span>45%</span>
          </div>
          <app-progress-bar 
            [progress]="45"
            variant="success"
            size="md"
            animated="true">
          </app-progress-bar>
        </div>
        <div>
          <div class="flex justify-between text-sm text-gray-600 mb-1">
            <span>Video.mp4</span>
            <span>90%</span>
          </div>
          <app-progress-bar 
            [progress]="90"
            variant="warning"
            size="md"
            animated="true">
          </app-progress-bar>
        </div>
      </div>
    `
  }),
  parameters: {
    docs: {
      description: {
        story: 'Example file upload progress indicators.'
      }
    }
  }
};

export const TaskProgress: Story = {
  render: () => ({
    template: `
      <div class="space-y-4 w-80">
        <div>
          <div class="flex justify-between text-sm text-gray-600 mb-1">
            <span>Database Migration</span>
            <span>100%</span>
          </div>
          <app-progress-bar 
            [progress]="100"
            variant="success"
            size="md">
          </app-progress-bar>
        </div>
        <div>
          <div class="flex justify-between text-sm text-gray-600 mb-1">
            <span>API Testing</span>
            <span>75%</span>
          </div>
          <app-progress-bar 
            [progress]="75"
            variant="primary"
            size="md">
          </app-progress-bar>
        </div>
        <div>
          <div class="flex justify-between text-sm text-gray-600 mb-1">
            <span>UI Implementation</span>
            <span>50%</span>
          </div>
          <app-progress-bar 
            [progress]="50"
            variant="warning"
            size="md">
          </app-progress-bar>
        </div>
        <div>
          <div class="flex justify-between text-sm text-gray-600 mb-1">
            <span>Documentation</span>
            <span>25%</span>
          </div>
          <app-progress-bar 
            [progress]="25"
            variant="danger"
            size="md">
          </app-progress-bar>
        </div>
      </div>
    `
  }),
  parameters: {
    docs: {
      description: {
        story: 'Example task progress indicators for project management.'
      }
    }
  }
};

export const SizeComparison: Story = {
  render: () => ({
    template: `
      <div class="space-y-4 w-80">
        <div>
          <label class="block text-sm text-gray-600 mb-1">Small</label>
          <app-progress-bar [progress]="50" variant="primary" size="sm"></app-progress-bar>
        </div>
        <div>
          <label class="block text-sm text-gray-600 mb-1">Medium</label>
          <app-progress-bar [progress]="50" variant="primary" size="md"></app-progress-bar>
        </div>
        <div>
          <label class="block text-sm text-gray-600 mb-1">Large</label>
          <app-progress-bar [progress]="50" variant="primary" size="lg"></app-progress-bar>
        </div>
      </div>
    `
  }),
  parameters: {
    docs: {
      description: {
        story: 'Visual comparison of all progress bar sizes.'
      }
    }
  }
};

export const VariantShowcase: Story = {
  render: () => ({
    template: `
      <div class="space-y-4 w-80">
        <div>
          <label class="block text-sm text-gray-600 mb-1">Default</label>
          <app-progress-bar [progress]="60" variant="default"></app-progress-bar>
        </div>
        <div>
          <label class="block text-sm text-gray-600 mb-1">Primary</label>
          <app-progress-bar [progress]="60" variant="primary"></app-progress-bar>
        </div>
        <div>
          <label class="block text-sm text-gray-600 mb-1">Secondary</label>
          <app-progress-bar [progress]="60" variant="secondary"></app-progress-bar>
        </div>
        <div>
          <label class="block text-sm text-gray-600 mb-1">Success</label>
          <app-progress-bar [progress]="60" variant="success"></app-progress-bar>
        </div>
        <div>
          <label class="block text-sm text-gray-600 mb-1">Warning</label>
          <app-progress-bar [progress]="60" variant="warning"></app-progress-bar>
        </div>
        <div>
          <label class="block text-sm text-gray-600 mb-1">Danger</label>
          <app-progress-bar [progress]="60" variant="danger"></app-progress-bar>
        </div>
      </div>
    `
  }),
  parameters: {
    docs: {
      description: {
        story: 'Complete showcase of all progress bar variants.'
      }
    }
  }
};

export const LoadingStates: Story = {
  render: () => ({
    template: `
      <div class="space-y-4 w-80">
        <div>
          <div class="flex justify-between text-sm text-gray-600 mb-1">
            <span>Loading...</span>
            <span>Indeterminate</span>
          </div>
          <app-progress-bar 
            [progress]="50"
            variant="primary"
            size="md"
            animated="true">
          </app-progress-bar>
        </div>
        <div>
          <div class="flex justify-between text-sm text-gray-600 mb-1">
            <span>Processing...</span>
            <span>75%</span>
          </div>
          <app-progress-bar 
            [progress]="75"
            variant="success"
            size="md"
            animated="true">
          </app-progress-bar>
        </div>
        <div>
          <div class="flex justify-between text-sm text-gray-600 mb-1">
            <span>Almost done...</span>
            <span>95%</span>
          </div>
          <app-progress-bar 
            [progress]="95"
            variant="warning"
            size="md"
            animated="true">
          </app-progress-bar>
        </div>
      </div>
    `
  }),
  parameters: {
    docs: {
      description: {
        story: 'Example loading states with animated progress bars.'
      }
    }
  }
};
