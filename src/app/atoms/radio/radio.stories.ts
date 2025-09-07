import type { Meta, StoryObj } from '@storybook/angular';
import { RadioComponent } from './radio.component';

const meta: Meta<RadioComponent> = {
  title: 'Atoms/Radio',
  component: RadioComponent,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
# Radio Component

A versatile radio button component with multiple variants, sizes, and states. Built with Tailwind CSS for consistent styling and accessibility.

## Features
- **5 Variants**: Default, Primary, Success, Warning, Danger
- **3 Sizes**: Small, Medium, Large
- **Form Integration**: Full ControlValueAccessor support
- **Group Support**: Works with radio groups for single selection
- **Accessibility**: ARIA labels, keyboard navigation, focus management
- **Helper Text**: Support for helper and error text

## Usage
\`\`\`html
<app-radio 
  label="Option 1"
  value="option1"
  name="group1"
  variant="primary"
  size="md"
  (change)="onRadioChange($event)">
</app-radio>
\`\`\`
        `
      }
    }
  },
  tags: ['autodocs'],
  argTypes: {
    label: {
      control: 'text',
      description: 'Label text for the radio button'
    },
    value: {
      control: 'text',
      description: 'Value of the radio button'
    },
    name: {
      control: 'text',
      description: 'Name attribute for radio group'
    },
    variant: {
      control: 'select',
      options: ['default', 'primary', 'success', 'warning', 'danger'],
      description: 'Color variant of the radio button'
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
      description: 'Size of the radio button'
    },
    disabled: {
      control: 'boolean',
      description: 'Whether the radio button is disabled'
    },
    required: {
      control: 'boolean',
      description: 'Whether the radio button is required'
    },
    helperText: {
      control: 'text',
      description: 'Helper text to display below the radio button'
    },
    errorText: {
      control: 'text',
      description: 'Error text to display below the radio button'
    },
    change: {
      description: 'Event emitted when radio button value changes'
    }
  },
};

export default meta;
type Story = StoryObj<RadioComponent>;

// Basic Variants
export const Default: Story = {
  args: {
    label: 'Default radio',
    value: 'default',
    name: 'group1',
    variant: 'default',
    size: 'md',
    change: () => console.log('Default radio changed')
  },
};

export const Primary: Story = {
  args: {
    label: 'Primary radio',
    value: 'primary',
    name: 'group1',
    variant: 'primary',
    size: 'md',
    change: () => console.log('Primary radio changed')
  },
};

export const Success: Story = {
  args: {
    label: 'Success radio',
    value: 'success',
    name: 'group1',
    variant: 'success',
    size: 'md',
    change: () => console.log('Success radio changed')
  },
};

export const Warning: Story = {
  args: {
    label: 'Warning radio',
    value: 'warning',
    name: 'group1',
    variant: 'warning',
    size: 'md',
    change: () => console.log('Warning radio changed')
  },
};

export const Danger: Story = {
  args: {
    label: 'Danger radio',
    value: 'danger',
    name: 'group1',
    variant: 'danger',
    size: 'md',
    change: () => console.log('Danger radio changed')
  },
};

// Size Variants
export const Small: Story = {
  args: {
    label: 'Small radio',
    value: 'small',
    name: 'group1',
    variant: 'primary',
    size: 'sm',
    change: () => console.log('Small radio changed')
  },
};

export const Medium: Story = {
  args: {
    label: 'Medium radio',
    value: 'medium',
    name: 'group1',
    variant: 'primary',
    size: 'md',
    change: () => console.log('Medium radio changed')
  },
};

export const Large: Story = {
  args: {
    label: 'Large radio',
    value: 'large',
    name: 'group1',
    variant: 'primary',
    size: 'lg',
    change: () => console.log('Large radio changed')
  },
};

// State Variants
export const Checked: Story = {
  args: {
    label: 'Checked radio',
    value: 'checked',
    name: 'group1',
    variant: 'primary',
    size: 'md',
    checked: true,
    change: () => console.log('Checked radio changed')
  },
};

export const Disabled: Story = {
  args: {
    label: 'Disabled radio',
    value: 'disabled',
    name: 'group1',
    variant: 'primary',
    size: 'md',
    disabled: true,
    change: () => console.log('Disabled radio changed (should not fire)')
  },
};

export const DisabledChecked: Story = {
  args: {
    label: 'Disabled checked radio',
    value: 'disabled-checked',
    name: 'group1',
    variant: 'primary',
    size: 'md',
    disabled: true,
    checked: true,
    change: () => console.log('Disabled checked radio changed (should not fire)')
  },
};

export const WithHelperText: Story = {
  args: {
    label: 'Radio with helper text',
    value: 'helper',
    name: 'group1',
    variant: 'primary',
    size: 'md',
    helperText: 'This is helpful information about the radio option',
    change: () => console.log('Radio with helper text changed')
  },
};

export const WithErrorText: Story = {
  args: {
    label: 'Radio with error',
    value: 'error',
    name: 'group1',
    variant: 'danger',
    size: 'md',
    errorText: 'This field is required',
    change: () => console.log('Radio with error changed')
  },
};

export const Required: Story = {
  args: {
    label: 'Required radio',
    value: 'required',
    name: 'group1',
    variant: 'primary',
    size: 'md',
    required: true,
    helperText: 'This radio option is required',
    change: () => console.log('Required radio changed')
  },
};

// Form Examples
export const RadioGroup: Story = {
  render: () => ({
    template: `
      <div class="space-y-3 w-80">
        <h3 class="text-lg font-medium mb-4">Choose your preferred language:</h3>
        <app-radio 
          label="English"
          value="en"
          name="language"
          variant="primary"
          size="md"
          (change)="onLanguageChange($event)">
        </app-radio>
        <app-radio 
          label="Spanish"
          value="es"
          name="language"
          variant="primary"
          size="md"
          (change)="onLanguageChange($event)">
        </app-radio>
        <app-radio 
          label="French"
          value="fr"
          name="language"
          variant="primary"
          size="md"
          (change)="onLanguageChange($event)">
        </app-radio>
        <app-radio 
          label="German"
          value="de"
          name="language"
          variant="primary"
          size="md"
          (change)="onLanguageChange($event)">
        </app-radio>
      </div>
    `,
    props: {
      onLanguageChange: (value: string) => console.log('Language selected:', value)
    }
  }),
  parameters: {
    docs: {
      description: {
        story: 'Example radio group for language selection.'
      }
    }
  }
};

export const PaymentMethod: Story = {
  render: () => ({
    template: `
      <div class="space-y-4 w-80">
        <h3 class="text-lg font-medium mb-4">Select payment method:</h3>
        <app-radio 
          label="Credit Card"
          value="credit"
          name="payment"
          variant="primary"
          size="md"
          helperText="Visa, Mastercard, American Express"
          (change)="onPaymentChange($event)">
        </app-radio>
        <app-radio 
          label="PayPal"
          value="paypal"
          name="payment"
          variant="primary"
          size="md"
          helperText="Pay with your PayPal account"
          (change)="onPaymentChange($event)">
        </app-radio>
        <app-radio 
          label="Bank Transfer"
          value="bank"
          name="payment"
          variant="primary"
          size="md"
          helperText="Direct bank transfer"
          (change)="onPaymentChange($event)">
        </app-radio>
        <app-radio 
          label="Cryptocurrency"
          value="crypto"
          name="payment"
          variant="primary"
          size="md"
          helperText="Bitcoin, Ethereum, and other cryptocurrencies"
          (change)="onPaymentChange($event)">
        </app-radio>
      </div>
    `,
    props: {
      onPaymentChange: (value: string) => console.log('Payment method selected:', value)
    }
  }),
  parameters: {
    docs: {
      description: {
        story: 'Example radio group for payment method selection with helper text.'
      }
    }
  }
};

export const SizeComparison: Story = {
  render: () => ({
    template: `
      <div class="space-y-4 w-80">
        <div>
          <app-radio label="Small radio" size="sm" variant="primary" name="size1" (change)="onChange()"></app-radio>
        </div>
        <div>
          <app-radio label="Medium radio" size="md" variant="primary" name="size2" (change)="onChange()"></app-radio>
        </div>
        <div>
          <app-radio label="Large radio" size="lg" variant="primary" name="size3" (change)="onChange()"></app-radio>
        </div>
      </div>
    `,
    props: {
      onChange: () => console.log('Size comparison radio changed')
    }
  }),
  parameters: {
    docs: {
      description: {
        story: 'Visual comparison of all radio button sizes.'
      }
    }
  }
};

export const VariantShowcase: Story = {
  render: () => ({
    template: `
      <div class="space-y-4 w-80">
        <div>
          <app-radio label="Default" variant="default" name="variant1" (change)="onChange()"></app-radio>
        </div>
        <div>
          <app-radio label="Primary" variant="primary" name="variant2" (change)="onChange()"></app-radio>
        </div>
        <div>
          <app-radio label="Success" variant="success" name="variant3" (change)="onChange()"></app-radio>
        </div>
        <div>
          <app-radio label="Warning" variant="warning" name="variant4" (change)="onChange()"></app-radio>
        </div>
        <div>
          <app-radio label="Danger" variant="danger" name="variant5" (change)="onChange()"></app-radio>
        </div>
      </div>
    `,
    props: {
      onChange: () => console.log('Variant showcase radio changed')
    }
  }),
  parameters: {
    docs: {
      description: {
        story: 'Complete showcase of all radio button variants.'
      }
    }
  }
};

export const StateExamples: Story = {
  render: () => ({
    template: `
      <div class="space-y-4 w-80">
        <div>
          <app-radio 
            label="Normal radio"
            variant="primary"
            name="state1"
            (change)="onChange()">
          </app-radio>
        </div>
        <div>
          <app-radio 
            label="Checked radio"
            variant="primary"
            name="state2"
            [checked]="true"
            (change)="onChange()">
          </app-radio>
        </div>
        <div>
          <app-radio 
            label="Disabled radio"
            variant="primary"
            name="state3"
            disabled="true"
            (change)="onChange()">
          </app-radio>
        </div>
        <div>
          <app-radio 
            label="Radio with error"
            variant="danger"
            name="state4"
            errorText="This field is required"
            (change)="onChange()">
          </app-radio>
        </div>
        <div>
          <app-radio 
            label="Radio with helper text"
            variant="primary"
            name="state5"
            helperText="This is helpful information"
            (change)="onChange()">
          </app-radio>
        </div>
      </div>
    `,
    props: {
      onChange: () => console.log('State example radio changed')
    }
  }),
  parameters: {
    docs: {
      description: {
        story: 'Examples of different radio button states: normal, checked, disabled, error, and with helper text.'
      }
    }
  }
};
