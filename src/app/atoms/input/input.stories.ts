import type { Meta, StoryObj } from '@storybook/angular';
import { InputComponent } from './input.component';

const meta: Meta<InputComponent> = {
  title: 'Atoms/Input',
  component: InputComponent,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
# Input Component

A versatile input component with multiple variants, sizes, states, and features. Built with Tailwind CSS for consistent styling and accessibility.

## Features
- **4 Variants**: Default, Outline, Filled, Underline
- **4 Sizes**: Small, Medium, Large, Extra Large
- **4 States**: Default, Success, Warning, Error
- **Icon Support**: Left and right positioned icons with 20+ built-in icons
- **Password Toggle**: Built-in password visibility toggle
- **Clearable**: Optional clear button functionality
- **Form Integration**: Full ControlValueAccessor support
- **Accessibility**: ARIA labels, helper text, error messages
- **Validation**: Built-in HTML5 validation support

## Usage
\`\`\`html
<app-input 
  placeholder="Enter your email"
  type="email"
  variant="outline"
  size="md"
  (valueChange)="onValueChange($event)">
</app-input>
\`\`\`
        `
      }
    }
  },
  tags: ['autodocs'],
  argTypes: {
    placeholder: { 
      control: 'text',
      description: 'Placeholder text for the input'
    },
    type: { 
      control: 'select', 
      options: ['text', 'password', 'email', 'tel', 'url', 'number', 'search'],
      description: 'HTML input type'
    },
    value: {
      control: 'text',
      description: 'Current value of the input'
    },
    variant: { 
      control: 'select', 
      options: ['default', 'outline', 'filled', 'underline'],
      description: 'Visual style variant of the input'
    },
    size: { 
      control: 'select', 
      options: ['sm', 'md', 'lg', 'xl'],
      description: 'Size of the input'
    },
    state: {
      control: 'select',
      options: ['default', 'success', 'warning', 'error'],
      description: 'Visual state of the input'
    },
    disabled: { 
      control: 'boolean',
      description: 'Whether the input is disabled'
    },
    readonly: {
      control: 'boolean',
      description: 'Whether the input is readonly'
    },
    required: {
      control: 'boolean',
      description: 'Whether the input is required'
    },
    leftIcon: {
      control: 'select',
      options: ['search', 'mail', 'phone', 'user', 'lock', 'calendar', 'clock', 'location', 'credit-card', 'key'],
      description: 'Icon name to display on the left side'
    },
    rightIcon: {
      control: 'select',
      options: ['search', 'mail', 'phone', 'user', 'lock', 'calendar', 'clock', 'location', 'credit-card', 'key'],
      description: 'Icon name to display on the right side'
    },
    clearable: {
      control: 'boolean',
      description: 'Whether to show a clear button'
    },
    showPasswordToggle: {
      control: 'boolean',
      description: 'Whether to show password visibility toggle (for password type)'
    },
    helperText: {
      control: 'text',
      description: 'Helper text to display below the input'
    },
    errorText: {
      control: 'text',
      description: 'Error text to display below the input'
    },
    valueChange: {
      description: 'Event emitted when input value changes'
    },
    focus: {
      description: 'Event emitted when input receives focus'
    },
    blur: {
      description: 'Event emitted when input loses focus'
    },
    enter: {
      description: 'Event emitted when Enter key is pressed'
    }
  },
};

export default meta;
type Story = StoryObj<InputComponent>;

// Basic Variants
export const Default: Story = {
  args: {
    placeholder: 'Type something...',
    type: 'text',
    variant: 'default',
    size: 'md',
    valueChange: () => console.log('Value changed'),
    focus: () => console.log('Input focused'),
    blur: () => console.log('Input blurred'),
    enter: () => console.log('Enter pressed')
  },
};

export const Outline: Story = {
  args: {
    placeholder: 'Outline input',
    type: 'text',
    variant: 'outline',
    size: 'md',
    valueChange: () => console.log('Value changed')
  },
};

export const Filled: Story = {
  args: {
    placeholder: 'Filled input',
    type: 'text',
    variant: 'filled',
    size: 'md',
    valueChange: () => console.log('Value changed')
  },
};

export const Underline: Story = {
  args: {
    placeholder: 'Underline input',
    type: 'text',
    variant: 'underline',
    size: 'md',
    valueChange: () => console.log('Value changed')
  },
};

// Size Variants
export const Small: Story = {
  args: {
    placeholder: 'Small input',
    type: 'text',
    variant: 'default',
    size: 'sm',
    valueChange: () => console.log('Value changed')
  },
};

export const Medium: Story = {
  args: {
    placeholder: 'Medium input',
    type: 'text',
    variant: 'default',
    size: 'md',
    valueChange: () => console.log('Value changed')
  },
};

export const Large: Story = {
  args: {
    placeholder: 'Large input',
    type: 'text',
    variant: 'default',
    size: 'lg',
    valueChange: () => console.log('Value changed')
  },
};

export const ExtraLarge: Story = {
  args: {
    placeholder: 'Extra large input',
    type: 'text',
    variant: 'default',
    size: 'xl',
    valueChange: () => console.log('Value changed')
  },
};

// State Variants
export const Success: Story = {
  args: {
    placeholder: 'Success state',
    type: 'text',
    variant: 'default',
    size: 'md',
    state: 'success',
    helperText: 'This field is valid',
    valueChange: () => console.log('Value changed')
  },
};

export const Warning: Story = {
  args: {
    placeholder: 'Warning state',
    type: 'text',
    variant: 'default',
    size: 'md',
    state: 'warning',
    helperText: 'Please review this field',
    valueChange: () => console.log('Value changed')
  },
};

export const Error: Story = {
  args: {
    placeholder: 'Error state',
    type: 'text',
    variant: 'default',
    size: 'md',
    state: 'error',
    errorText: 'This field is required',
    valueChange: () => console.log('Value changed')
  },
};

// Input Types
export const Email: Story = {
  args: {
    placeholder: 'Enter your email',
    type: 'email',
    variant: 'default',
    size: 'md',
    leftIcon: 'mail',
    valueChange: () => console.log('Email changed')
  },
};

export const Password: Story = {
  args: {
    placeholder: 'Enter your password',
    type: 'password',
    variant: 'default',
    size: 'md',
    leftIcon: 'lock',
    showPasswordToggle: true,
    valueChange: () => console.log('Password changed')
  },
};

export const Search: Story = {
  args: {
    placeholder: 'Search...',
    type: 'search',
    variant: 'default',
    size: 'md',
    leftIcon: 'search',
    clearable: true,
    valueChange: () => console.log('Search changed')
  },
};

export const Number: Story = {
  args: {
    placeholder: 'Enter a number',
    type: 'number',
    variant: 'default',
    size: 'md',
    valueChange: () => console.log('Number changed')
  },
};

// Icon Variants
export const WithLeftIcon: Story = {
  args: {
    placeholder: 'Search users...',
    type: 'text',
    variant: 'default',
    size: 'md',
    leftIcon: 'user',
    valueChange: () => console.log('Value changed')
  },
};

export const WithRightIcon: Story = {
  args: {
    placeholder: 'Enter amount',
    type: 'number',
    variant: 'default',
    size: 'md',
    rightIcon: 'credit-card',
    valueChange: () => console.log('Value changed')
  },
};

export const WithBothIcons: Story = {
  args: {
    placeholder: 'Search location...',
    type: 'text',
    variant: 'default',
    size: 'md',
    leftIcon: 'search',
    rightIcon: 'location',
    valueChange: () => console.log('Value changed')
  },
};

// State Variants
export const Disabled: Story = {
  args: {
    placeholder: 'Disabled input',
    type: 'text',
    variant: 'default',
    size: 'md',
    disabled: true,
    value: 'This is disabled',
    valueChange: () => console.log('Value changed (should not fire)')
  },
};

export const Readonly: Story = {
  args: {
    placeholder: 'Readonly input',
    type: 'text',
    variant: 'default',
    size: 'md',
    readonly: true,
    value: 'This is readonly',
    valueChange: () => console.log('Value changed (should not fire)')
  },
};

export const Required: Story = {
  args: {
    placeholder: 'Required field',
    type: 'text',
    variant: 'default',
    size: 'md',
    required: true,
    helperText: 'This field is required',
    valueChange: () => console.log('Value changed')
  },
};

// Form Examples
export const LoginForm: Story = {
  render: () => ({
    template: `
      <div class="space-y-4 w-80">
        <div>
          <app-input 
            placeholder="Email address"
            type="email"
            variant="outline"
            size="md"
            leftIcon="mail"
            required="true"
            (valueChange)="onEmailChange($event)">
          </app-input>
        </div>
        <div>
          <app-input 
            placeholder="Password"
            type="password"
            variant="outline"
            size="md"
            leftIcon="lock"
            showPasswordToggle="true"
            required="true"
            (valueChange)="onPasswordChange($event)">
          </app-input>
        </div>
      </div>
    `,
    props: {
      onEmailChange: (value: string) => console.log('Email:', value),
      onPasswordChange: (value: string) => console.log('Password:', value)
    }
  }),
  parameters: {
    docs: {
      description: {
        story: 'Example login form with email and password inputs.'
      }
    }
  }
};

export const SearchForm: Story = {
  render: () => ({
    template: `
      <div class="w-80">
        <app-input 
          placeholder="Search products..."
          type="search"
          variant="filled"
          size="lg"
          leftIcon="search"
          clearable="true"
          (valueChange)="onSearchChange($event)"
          (enter)="onSearch($event)">
        </app-input>
      </div>
    `,
    props: {
      onSearchChange: (value: string) => console.log('Search:', value),
      onSearch: () => console.log('Search submitted')
    }
  }),
  parameters: {
    docs: {
      description: {
        story: 'Search input with clear functionality and enter key support.'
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
          <app-input placeholder="Small input" size="sm" (valueChange)="onChange()"></app-input>
        </div>
        <div>
          <label class="block text-sm text-gray-600 mb-1">Medium</label>
          <app-input placeholder="Medium input" size="md" (valueChange)="onChange()"></app-input>
        </div>
        <div>
          <label class="block text-sm text-gray-600 mb-1">Large</label>
          <app-input placeholder="Large input" size="lg" (valueChange)="onChange()"></app-input>
        </div>
        <div>
          <label class="block text-sm text-gray-600 mb-1">Extra Large</label>
          <app-input placeholder="Extra large input" size="xl" (valueChange)="onChange()"></app-input>
        </div>
      </div>
    `,
    props: {
      onChange: () => console.log('Size comparison input changed')
    }
  }),
  parameters: {
    docs: {
      description: {
        story: 'Visual comparison of all input sizes.'
      }
    }
  }
};

export const VariantShowcase: Story = {
  render: () => ({
    template: `
      <div class="grid grid-cols-2 gap-4 w-96">
        <div>
          <label class="block text-sm text-gray-600 mb-1">Default</label>
          <app-input placeholder="Default" variant="default" (valueChange)="onChange()"></app-input>
        </div>
        <div>
          <label class="block text-sm text-gray-600 mb-1">Outline</label>
          <app-input placeholder="Outline" variant="outline" (valueChange)="onChange()"></app-input>
        </div>
        <div>
          <label class="block text-sm text-gray-600 mb-1">Filled</label>
          <app-input placeholder="Filled" variant="filled" (valueChange)="onChange()"></app-input>
        </div>
        <div>
          <label class="block text-sm text-gray-600 mb-1">Underline</label>
          <app-input placeholder="Underline" variant="underline" (valueChange)="onChange()"></app-input>
        </div>
      </div>
    `,
    props: {
      onChange: () => console.log('Variant showcase input changed')
    }
  }),
  parameters: {
    docs: {
      description: {
        story: 'Complete showcase of all input variants.'
      }
    }
  }
};
