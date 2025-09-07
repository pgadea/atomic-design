import type { Meta, StoryObj } from '@storybook/angular';
import { LabelComponent } from './label.component';

const meta: Meta<LabelComponent> = {
  title: 'Atoms/Label',
  component: LabelComponent,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
# Label Component

A versatile label component with multiple variants, sizes, weights, and states. Built with Tailwind CSS for consistent styling and accessibility.

## Features
- **7 Variants**: Default, Primary, Secondary, Success, Warning, Danger, Info
- **5 Sizes**: Extra Small, Small, Medium, Large, Extra Large
- **4 Weights**: Normal, Medium, Semibold, Bold
- **Required/Optional**: Built-in required asterisk and optional indicators
- **Helper Text**: Support for helper and error text
- **Accessibility**: Proper ARIA attributes and form associations

## Usage
\`\`\`html
<app-label 
  text="Email Address"
  for="email-input"
  variant="primary"
  size="md"
  weight="medium"
  required="true"
  helperText="We'll never share your email">
</app-label>
\`\`\`
        `
      }
    }
  },
  tags: ['autodocs'],
  argTypes: {
    text: {
      control: 'text',
      description: 'The text content of the label'
    },
    for: {
      control: 'text',
      description: 'ID of the form element this label is associated with'
    },
    variant: {
      control: 'select',
      options: ['default', 'primary', 'secondary', 'success', 'warning', 'danger', 'info'],
      description: 'Color variant of the label'
    },
    size: {
      control: 'select',
      options: ['xs', 'sm', 'md', 'lg', 'xl'],
      description: 'Size of the label text'
    },
    weight: {
      control: 'select',
      options: ['normal', 'medium', 'semibold', 'bold'],
      description: 'Font weight of the label'
    },
    required: {
      control: 'boolean',
      description: 'Whether the field is required (shows asterisk)'
    },
    disabled: {
      control: 'boolean',
      description: 'Whether the label is disabled'
    },
    optional: {
      control: 'boolean',
      description: 'Whether to show (optional) text'
    },
    helperText: {
      control: 'text',
      description: 'Helper text to display below the label'
    },
    errorText: {
      control: 'text',
      description: 'Error text to display below the label'
    },
    showAsterisk: {
      control: 'boolean',
      description: 'Whether to show asterisk for required fields'
    }
  },
};

export default meta;
type Story = StoryObj<LabelComponent>;

// Basic Variants
export const Default: Story = {
  args: {
    text: 'Default Label',
    variant: 'default',
    size: 'md',
    weight: 'medium'
  },
};

export const Primary: Story = {
  args: {
    text: 'Primary Label',
    variant: 'primary',
    size: 'md',
    weight: 'medium'
  },
};

export const Secondary: Story = {
  args: {
    text: 'Secondary Label',
    variant: 'secondary',
    size: 'md',
    weight: 'medium'
  },
};

export const Success: Story = {
  args: {
    text: 'Success Label',
    variant: 'success',
    size: 'md',
    weight: 'medium'
  },
};

export const Warning: Story = {
  args: {
    text: 'Warning Label',
    variant: 'warning',
    size: 'md',
    weight: 'medium'
  },
};

export const Danger: Story = {
  args: {
    text: 'Danger Label',
    variant: 'danger',
    size: 'md',
    weight: 'medium'
  },
};

export const Info: Story = {
  args: {
    text: 'Info Label',
    variant: 'info',
    size: 'md',
    weight: 'medium'
  },
};

// Size Variants
export const ExtraSmall: Story = {
  args: {
    text: 'Extra Small Label',
    variant: 'primary',
    size: 'xs',
    weight: 'medium'
  },
};

export const Small: Story = {
  args: {
    text: 'Small Label',
    variant: 'primary',
    size: 'sm',
    weight: 'medium'
  },
};

export const Medium: Story = {
  args: {
    text: 'Medium Label',
    variant: 'primary',
    size: 'md',
    weight: 'medium'
  },
};

export const Large: Story = {
  args: {
    text: 'Large Label',
    variant: 'primary',
    size: 'lg',
    weight: 'medium'
  },
};

export const ExtraLarge: Story = {
  args: {
    text: 'Extra Large Label',
    variant: 'primary',
    size: 'xl',
    weight: 'medium'
  },
};

// Weight Variants
export const Normal: Story = {
  args: {
    text: 'Normal Weight',
    variant: 'primary',
    size: 'md',
    weight: 'normal'
  },
};

export const MediumWeight: Story = {
  args: {
    text: 'Medium Weight',
    variant: 'primary',
    size: 'md',
    weight: 'medium'
  },
};

export const Semibold: Story = {
  args: {
    text: 'Semibold Weight',
    variant: 'primary',
    size: 'md',
    weight: 'semibold'
  },
};

export const Bold: Story = {
  args: {
    text: 'Bold Weight',
    variant: 'primary',
    size: 'md',
    weight: 'bold'
  },
};

// State Variants
export const Required: Story = {
  args: {
    text: 'Required Field',
    variant: 'primary',
    size: 'md',
    weight: 'medium',
    required: true,
    helperText: 'This field is required'
  },
};

export const Optional: Story = {
  args: {
    text: 'Optional Field',
    variant: 'primary',
    size: 'md',
    weight: 'medium',
    optional: true,
    helperText: 'This field is optional'
  },
};

export const Disabled: Story = {
  args: {
    text: 'Disabled Label',
    variant: 'primary',
    size: 'md',
    weight: 'medium',
    disabled: true,
    helperText: 'This field is disabled'
  },
};

export const WithError: Story = {
  args: {
    text: 'Field with Error',
    variant: 'danger',
    size: 'md',
    weight: 'medium',
    errorText: 'This field has an error'
  },
};

// Form Examples
export const FormLabels: Story = {
  render: () => ({
    template: `
      <div class="space-y-4 w-80">
        <div>
          <app-label 
            text="Email Address"
            for="email"
            variant="primary"
            size="sm"
            weight="medium"
            required="true"
            helperText="We'll never share your email">
          </app-label>
        </div>
        <div>
          <app-label 
            text="Phone Number"
            for="phone"
            variant="default"
            size="sm"
            weight="medium"
            optional="true"
            helperText="Include country code">
          </app-label>
        </div>
        <div>
          <app-label 
            text="Password"
            for="password"
            variant="primary"
            size="sm"
            weight="medium"
            required="true"
            errorText="Password must be at least 8 characters">
          </app-label>
        </div>
      </div>
    `
  }),
  parameters: {
    docs: {
      description: {
        story: 'Example form labels with different states and helper text.'
      }
    }
  }
};

export const SizeComparison: Story = {
  render: () => ({
    template: `
      <div class="space-y-4 w-80">
        <div>
          <app-label text="Extra Small" size="xs" variant="primary" weight="medium"></app-label>
        </div>
        <div>
          <app-label text="Small" size="sm" variant="primary" weight="medium"></app-label>
        </div>
        <div>
          <app-label text="Medium" size="md" variant="primary" weight="medium"></app-label>
        </div>
        <div>
          <app-label text="Large" size="lg" variant="primary" weight="medium"></app-label>
        </div>
        <div>
          <app-label text="Extra Large" size="xl" variant="primary" weight="medium"></app-label>
        </div>
      </div>
    `
  }),
  parameters: {
    docs: {
      description: {
        story: 'Visual comparison of all label sizes.'
      }
    }
  }
};

export const WeightComparison: Story = {
  render: () => ({
    template: `
      <div class="space-y-4 w-80">
        <div>
          <app-label text="Normal Weight" weight="normal" variant="primary" size="md"></app-label>
        </div>
        <div>
          <app-label text="Medium Weight" weight="medium" variant="primary" size="md"></app-label>
        </div>
        <div>
          <app-label text="Semibold Weight" weight="semibold" variant="primary" size="md"></app-label>
        </div>
        <div>
          <app-label text="Bold Weight" weight="bold" variant="primary" size="md"></app-label>
        </div>
      </div>
    `
  }),
  parameters: {
    docs: {
      description: {
        story: 'Visual comparison of all font weights.'
      }
    }
  }
};

export const VariantShowcase: Story = {
  render: () => ({
    template: `
      <div class="grid grid-cols-2 gap-4 w-96">
        <div>
          <app-label text="Default" variant="default" size="md" weight="medium"></app-label>
        </div>
        <div>
          <app-label text="Primary" variant="primary" size="md" weight="medium"></app-label>
        </div>
        <div>
          <app-label text="Secondary" variant="secondary" size="md" weight="medium"></app-label>
        </div>
        <div>
          <app-label text="Success" variant="success" size="md" weight="medium"></app-label>
        </div>
        <div>
          <app-label text="Warning" variant="warning" size="md" weight="medium"></app-label>
        </div>
        <div>
          <app-label text="Danger" variant="danger" size="md" weight="medium"></app-label>
        </div>
        <div>
          <app-label text="Info" variant="info" size="md" weight="medium"></app-label>
        </div>
      </div>
    `
  }),
  parameters: {
    docs: {
      description: {
        story: 'Complete showcase of all label variants.'
      }
    }
  }
};

export const StateExamples: Story = {
  render: () => ({
    template: `
      <div class="space-y-4 w-80">
        <div>
          <app-label 
            text="Required Field"
            variant="primary"
            size="md"
            weight="medium"
            required="true"
            helperText="This field is required">
          </app-label>
        </div>
        <div>
          <app-label 
            text="Optional Field"
            variant="default"
            size="md"
            weight="medium"
            optional="true"
            helperText="This field is optional">
          </app-label>
        </div>
        <div>
          <app-label 
            text="Disabled Field"
            variant="default"
            size="md"
            weight="medium"
            disabled="true"
            helperText="This field is disabled">
          </app-label>
        </div>
        <div>
          <app-label 
            text="Field with Error"
            variant="danger"
            size="md"
            weight="medium"
            errorText="This field has an error">
          </app-label>
        </div>
      </div>
    `
  }),
  parameters: {
    docs: {
      description: {
        story: 'Examples of different label states: required, optional, disabled, and error.'
      }
    }
  }
};
