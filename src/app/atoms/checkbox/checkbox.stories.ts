import type { Meta, StoryObj } from '@storybook/angular';
import { CheckboxComponent } from './checkbox.component';

const meta: Meta<CheckboxComponent> = {
  title: 'Atoms/Checkbox',
  component: CheckboxComponent,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
# Checkbox Component

A versatile checkbox component with multiple variants, sizes, and states. Built with Tailwind CSS for consistent styling and accessibility.

## Features
- **5 Variants**: Default, Primary, Success, Warning, Danger
- **3 Sizes**: Small, Medium, Large
- **Form Integration**: Full ControlValueAccessor support
- **Indeterminate State**: Support for indeterminate checkbox state
- **Accessibility**: ARIA labels, keyboard navigation, focus management
- **Helper Text**: Support for helper and error text

## Usage
\`\`\`html
<app-checkbox 
  label="Accept terms and conditions"
  variant="primary"
  size="md"
  required="true"
  (change)="onCheckboxChange($event)">
</app-checkbox>
\`\`\`
        `
      }
    }
  },
  tags: ['autodocs'],
  argTypes: {
    label: {
      control: 'text',
      description: 'Label text for the checkbox'
    },
    variant: {
      control: 'select',
      options: ['default', 'primary', 'success', 'warning', 'danger'],
      description: 'Color variant of the checkbox'
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
      description: 'Size of the checkbox'
    },
    disabled: {
      control: 'boolean',
      description: 'Whether the checkbox is disabled'
    },
    required: {
      control: 'boolean',
      description: 'Whether the checkbox is required'
    },
    indeterminate: {
      control: 'boolean',
      description: 'Whether the checkbox is in indeterminate state'
    },
    helperText: {
      control: 'text',
      description: 'Helper text to display below the checkbox'
    },
    errorText: {
      control: 'text',
      description: 'Error text to display below the checkbox'
    },
    change: {
      description: 'Event emitted when checkbox value changes'
    },
    indeterminateChange: {
      description: 'Event emitted when indeterminate state changes'
    }
  },
};

export default meta;
type Story = StoryObj<CheckboxComponent>;

// Basic Variants
export const Default: Story = {
  args: {
    label: 'Default checkbox',
    variant: 'default',
    size: 'md',
    change: () => console.log('Checkbox changed')
  },
};

export const Primary: Story = {
  args: {
    label: 'Primary checkbox',
    variant: 'primary',
    size: 'md',
    change: () => console.log('Primary checkbox changed')
  },
};

export const Success: Story = {
  args: {
    label: 'Success checkbox',
    variant: 'success',
    size: 'md',
    change: () => console.log('Success checkbox changed')
  },
};

export const Warning: Story = {
  args: {
    label: 'Warning checkbox',
    variant: 'warning',
    size: 'md',
    change: () => console.log('Warning checkbox changed')
  },
};

export const Danger: Story = {
  args: {
    label: 'Danger checkbox',
    variant: 'danger',
    size: 'md',
    change: () => console.log('Danger checkbox changed')
  },
};

// Size Variants
export const Small: Story = {
  args: {
    label: 'Small checkbox',
    variant: 'primary',
    size: 'sm',
    change: () => console.log('Small checkbox changed')
  },
};

export const Medium: Story = {
  args: {
    label: 'Medium checkbox',
    variant: 'primary',
    size: 'md',
    change: () => console.log('Medium checkbox changed')
  },
};

export const Large: Story = {
  args: {
    label: 'Large checkbox',
    variant: 'primary',
    size: 'lg',
    change: () => console.log('Large checkbox changed')
  },
};

// State Variants
export const Checked: Story = {
  args: {
    label: 'Checked checkbox',
    variant: 'primary',
    size: 'md',
    value: true,
    change: () => console.log('Checked checkbox changed')
  },
};

export const Disabled: Story = {
  args: {
    label: 'Disabled checkbox',
    variant: 'primary',
    size: 'md',
    disabled: true,
    change: () => console.log('Disabled checkbox changed (should not fire)')
  },
};

export const DisabledChecked: Story = {
  args: {
    label: 'Disabled checked checkbox',
    variant: 'primary',
    size: 'md',
    disabled: true,
    value: true,
    change: () => console.log('Disabled checked checkbox changed (should not fire)')
  },
};

export const Indeterminate: Story = {
  args: {
    label: 'Indeterminate checkbox',
    variant: 'primary',
    size: 'md',
    indeterminate: true,
    indeterminateChange: () => console.log('Indeterminate state changed')
  },
};

export const WithHelperText: Story = {
  args: {
    label: 'Checkbox with helper text',
    variant: 'primary',
    size: 'md',
    helperText: 'This is helpful information about the checkbox',
    change: () => console.log('Checkbox with helper text changed')
  },
};

export const WithErrorText: Story = {
  args: {
    label: 'Checkbox with error',
    variant: 'danger',
    size: 'md',
    errorText: 'This field is required',
    change: () => console.log('Checkbox with error changed')
  },
};

export const Required: Story = {
  args: {
    label: 'Required checkbox',
    variant: 'primary',
    size: 'md',
    required: true,
    helperText: 'This checkbox is required',
    change: () => console.log('Required checkbox changed')
  },
};

// Form Examples
export const TermsAndConditions: Story = {
  render: () => ({
    template: `
      <div class="space-y-4 w-80">
        <app-checkbox 
          label="I agree to the Terms and Conditions"
          variant="primary"
          size="md"
          required="true"
          (change)="onTermsChange($event)">
        </app-checkbox>
        <app-checkbox 
          label="I agree to receive marketing emails"
          variant="default"
          size="md"
          helperText="You can unsubscribe at any time"
          (change)="onMarketingChange($event)">
        </app-checkbox>
        <app-checkbox 
          label="I agree to the Privacy Policy"
          variant="primary"
          size="md"
          required="true"
          (change)="onPrivacyChange($event)">
        </app-checkbox>
      </div>
    `,
    props: {
      onTermsChange: (checked: boolean) => console.log('Terms:', checked),
      onMarketingChange: (checked: boolean) => console.log('Marketing:', checked),
      onPrivacyChange: (checked: boolean) => console.log('Privacy:', checked)
    }
  }),
  parameters: {
    docs: {
      description: {
        story: 'Example form with multiple checkboxes for terms and conditions.'
      }
    }
  }
};

export const SizeComparison: Story = {
  render: () => ({
    template: `
      <div class="space-y-4 w-80">
        <div>
          <app-checkbox label="Small checkbox" size="sm" variant="primary" (change)="onChange()"></app-checkbox>
        </div>
        <div>
          <app-checkbox label="Medium checkbox" size="md" variant="primary" (change)="onChange()"></app-checkbox>
        </div>
        <div>
          <app-checkbox label="Large checkbox" size="lg" variant="primary" (change)="onChange()"></app-checkbox>
        </div>
      </div>
    `,
    props: {
      onChange: () => console.log('Size comparison checkbox changed')
    }
  }),
  parameters: {
    docs: {
      description: {
        story: 'Visual comparison of all checkbox sizes.'
      }
    }
  }
};

export const VariantShowcase: Story = {
  render: () => ({
    template: `
      <div class="space-y-4 w-80">
        <div>
          <app-checkbox label="Default" variant="default" (change)="onChange()"></app-checkbox>
        </div>
        <div>
          <app-checkbox label="Primary" variant="primary" (change)="onChange()"></app-checkbox>
        </div>
        <div>
          <app-checkbox label="Success" variant="success" (change)="onChange()"></app-checkbox>
        </div>
        <div>
          <app-checkbox label="Warning" variant="warning" (change)="onChange()"></app-checkbox>
        </div>
        <div>
          <app-checkbox label="Danger" variant="danger" (change)="onChange()"></app-checkbox>
        </div>
      </div>
    `,
    props: {
      onChange: () => console.log('Variant showcase checkbox changed')
    }
  }),
  parameters: {
    docs: {
      description: {
        story: 'Complete showcase of all checkbox variants.'
      }
    }
  }
};

export const StateExamples: Story = {
  render: () => ({
    template: `
      <div class="space-y-4 w-80">
        <div>
          <app-checkbox 
            label="Normal checkbox"
            variant="primary"
            (change)="onChange()">
          </app-checkbox>
        </div>
        <div>
          <app-checkbox 
            label="Checked checkbox"
            variant="primary"
            [value]="true"
            (change)="onChange()">
          </app-checkbox>
        </div>
        <div>
          <app-checkbox 
            label="Disabled checkbox"
            variant="primary"
            disabled="true"
            (change)="onChange()">
          </app-checkbox>
        </div>
        <div>
          <app-checkbox 
            label="Indeterminate checkbox"
            variant="primary"
            indeterminate="true"
            (indeterminateChange)="onIndeterminateChange()">
          </app-checkbox>
        </div>
        <div>
          <app-checkbox 
            label="Checkbox with error"
            variant="danger"
            errorText="This field is required"
            (change)="onChange()">
          </app-checkbox>
        </div>
      </div>
    `,
    props: {
      onChange: () => console.log('State example checkbox changed'),
      onIndeterminateChange: () => console.log('Indeterminate state changed')
    }
  }),
  parameters: {
    docs: {
      description: {
        story: 'Examples of different checkbox states: normal, checked, disabled, indeterminate, and error.'
      }
    }
  }
};
