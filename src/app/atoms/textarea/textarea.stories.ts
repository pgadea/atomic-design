import type { Meta, StoryObj } from '@storybook/angular';
import { TextareaComponent } from './textarea.component';

const meta: Meta<TextareaComponent> = {
  title: 'Atoms/Textarea',
  component: TextareaComponent,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
# Textarea Component

A versatile textarea component with multiple variants, sizes, and states. Built with Tailwind CSS for consistent styling and accessibility.

## Features
- **3 Variants**: Default, Outline, Filled
- **3 Sizes**: Small, Medium, Large
- **Form Integration**: Two-way data binding with ngModel
- **Validation**: Support for error and helper text
- **Accessibility**: Proper labels and ARIA attributes
- **Customizable**: Configurable rows and placeholder text

## Usage
\`\`\`html
<app-textarea 
  label="Comments"
  placeholder="Enter your comments..."
  variant="outline"
  size="md"
  rows="4"
  [(value)]="comments"
  (valueChange)="onValueChange($event)">
</app-textarea>
\`\`\`
        `
      }
    }
  },
  tags: ['autodocs'],
  argTypes: {
    label: {
      control: 'text',
      description: 'Label text for the textarea'
    },
    placeholder: {
      control: 'text',
      description: 'Placeholder text for the textarea'
    },
    value: {
      control: 'text',
      description: 'Current value of the textarea'
    },
    rows: {
      control: { type: 'range', min: 2, max: 10, step: 1 },
      description: 'Number of visible text lines'
    },
    disabled: {
      control: 'boolean',
      description: 'Whether the textarea is disabled'
    },
    required: {
      control: 'boolean',
      description: 'Whether the textarea is required'
    },
    errorText: {
      control: 'text',
      description: 'Error text to display below the textarea'
    },
    helperText: {
      control: 'text',
      description: 'Helper text to display below the textarea'
    },
    variant: {
      control: 'select',
      options: ['default', 'outline', 'filled'],
      description: 'Visual variant of the textarea'
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
      description: 'Size of the textarea'
    },
    valueChange: {
      description: 'Event emitted when textarea value changes'
    },
    blur: {
      description: 'Event emitted when textarea loses focus'
    },
    focus: {
      description: 'Event emitted when textarea receives focus'
    }
  },
};

export default meta;
type Story = StoryObj<TextareaComponent>;

// Basic Variants
export const Default: Story = {
  args: {
    label: 'Comments',
    placeholder: 'Enter your comments...',
    value: '',
    rows: 4,
    variant: 'default',
    size: 'md',
    valueChange: () => console.log('Value changed'),
    blur: () => console.log('Textarea blurred'),
    focus: () => console.log('Textarea focused')
  },
};

export const Outline: Story = {
  args: {
    label: 'Outline Textarea',
    placeholder: 'Enter your text...',
    value: '',
    rows: 4,
    variant: 'outline',
    size: 'md',
    valueChange: () => console.log('Value changed')
  },
};

export const Filled: Story = {
  args: {
    label: 'Filled Textarea',
    placeholder: 'Enter your text...',
    value: '',
    rows: 4,
    variant: 'filled',
    size: 'md',
    valueChange: () => console.log('Value changed')
  },
};

// Size Variants
export const Small: Story = {
  args: {
    label: 'Small Textarea',
    placeholder: 'Enter your text...',
    value: '',
    rows: 3,
    variant: 'default',
    size: 'sm',
    valueChange: () => console.log('Value changed')
  },
};

export const Medium: Story = {
  args: {
    label: 'Medium Textarea',
    placeholder: 'Enter your text...',
    value: '',
    rows: 4,
    variant: 'default',
    size: 'md',
    valueChange: () => console.log('Value changed')
  },
};

export const Large: Story = {
  args: {
    label: 'Large Textarea',
    placeholder: 'Enter your text...',
    value: '',
    rows: 5,
    variant: 'default',
    size: 'lg',
    valueChange: () => console.log('Value changed')
  },
};

// State Variants
export const WithValue: Story = {
  args: {
    label: 'Textarea with Value',
    placeholder: 'Enter your text...',
    value: 'This is some sample text that demonstrates how the textarea looks with content.',
    rows: 4,
    variant: 'default',
    size: 'md',
    valueChange: () => console.log('Value changed')
  },
};

export const Disabled: Story = {
  args: {
    label: 'Disabled Textarea',
    placeholder: 'This textarea is disabled',
    value: 'This textarea is disabled and cannot be edited.',
    rows: 4,
    variant: 'default',
    size: 'md',
    disabled: true,
    valueChange: () => console.log('Value changed (should not fire)')
  },
};

export const Required: Story = {
  args: {
    label: 'Required Textarea',
    placeholder: 'This field is required',
    value: '',
    rows: 4,
    variant: 'default',
    size: 'md',
    required: true,
    helperText: 'This field is required',
    valueChange: () => console.log('Value changed')
  },
};

export const WithHelperText: Story = {
  args: {
    label: 'Textarea with Helper Text',
    placeholder: 'Enter your feedback...',
    value: '',
    rows: 4,
    variant: 'default',
    size: 'md',
    helperText: 'Please provide detailed feedback about your experience',
    valueChange: () => console.log('Value changed')
  },
};

export const WithErrorText: Story = {
  args: {
    label: 'Textarea with Error',
    placeholder: 'Enter your text...',
    value: '',
    rows: 4,
    variant: 'default',
    size: 'md',
    errorText: 'This field is required and must be at least 10 characters',
    valueChange: () => console.log('Value changed')
  },
};

// Form Examples
export const ContactForm: Story = {
  render: () => ({
    template: `
      <div class="space-y-4 w-80">
        <app-textarea 
          label="Message"
          placeholder="Enter your message..."
          rows="4"
          variant="outline"
          size="md"
          required="true"
          helperText="Please provide a detailed message"
          (valueChange)="onMessageChange($event)">
        </app-textarea>
        <app-textarea 
          label="Additional Comments"
          placeholder="Any additional comments..."
          rows="3"
          variant="filled"
          size="sm"
          helperText="Optional additional information"
          (valueChange)="onCommentsChange($event)">
        </app-textarea>
      </div>
    `,
    props: {
      onMessageChange: (value: string) => console.log('Message:', value),
      onCommentsChange: (value: string) => console.log('Comments:', value)
    }
  }),
  parameters: {
    docs: {
      description: {
        story: 'Example contact form with multiple textareas.'
      }
    }
  }
};

export const FeedbackForm: Story = {
  render: () => ({
    template: `
      <div class="space-y-4 w-80">
        <app-textarea 
          label="What did you like about our service?"
          placeholder="Tell us what you liked..."
          rows="3"
          variant="default"
          size="md"
          (valueChange)="onLikesChange($event)">
        </app-textarea>
        <app-textarea 
          label="What could we improve?"
          placeholder="Share your suggestions..."
          rows="3"
          variant="default"
          size="md"
          (valueChange)="onImprovementsChange($event)">
        </app-textarea>
        <app-textarea 
          label="Additional Feedback"
          placeholder="Any other comments..."
          rows="2"
          variant="outline"
          size="sm"
          helperText="Optional additional feedback"
          (valueChange)="onAdditionalChange($event)">
        </app-textarea>
      </div>
    `,
    props: {
      onLikesChange: (value: string) => console.log('Likes:', value),
      onImprovementsChange: (value: string) => console.log('Improvements:', value),
      onAdditionalChange: (value: string) => console.log('Additional:', value)
    }
  }),
  parameters: {
    docs: {
      description: {
        story: 'Example feedback form with multiple textareas for different types of feedback.'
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
          <app-textarea placeholder="Small textarea" size="sm" rows="3" (valueChange)="onChange()"></app-textarea>
        </div>
        <div>
          <label class="block text-sm text-gray-600 mb-1">Medium</label>
          <app-textarea placeholder="Medium textarea" size="md" rows="3" (valueChange)="onChange()"></app-textarea>
        </div>
        <div>
          <label class="block text-sm text-gray-600 mb-1">Large</label>
          <app-textarea placeholder="Large textarea" size="lg" rows="3" (valueChange)="onChange()"></app-textarea>
        </div>
      </div>
    `,
    props: {
      onChange: () => console.log('Size comparison textarea changed')
    }
  }),
  parameters: {
    docs: {
      description: {
        story: 'Visual comparison of all textarea sizes.'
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
          <app-textarea placeholder="Default variant" variant="default" (valueChange)="onChange()"></app-textarea>
        </div>
        <div>
          <label class="block text-sm text-gray-600 mb-1">Outline</label>
          <app-textarea placeholder="Outline variant" variant="outline" (valueChange)="onChange()"></app-textarea>
        </div>
        <div>
          <label class="block text-sm text-gray-600 mb-1">Filled</label>
          <app-textarea placeholder="Filled variant" variant="filled" (valueChange)="onChange()"></app-textarea>
        </div>
      </div>
    `,
    props: {
      onChange: () => console.log('Variant showcase textarea changed')
    }
  }),
  parameters: {
    docs: {
      description: {
        story: 'Complete showcase of all textarea variants.'
      }
    }
  }
};

export const StateExamples: Story = {
  render: () => ({
    template: `
      <div class="space-y-4 w-80">
        <div>
          <app-textarea 
            label="Normal Textarea"
            placeholder="Enter your text..."
            variant="default"
            (valueChange)="onChange()">
          </app-textarea>
        </div>
        <div>
          <app-textarea 
            label="Required Textarea"
            placeholder="This field is required"
            variant="default"
            required="true"
            helperText="This field is required"
            (valueChange)="onChange()">
          </app-textarea>
        </div>
        <div>
          <app-textarea 
            label="Disabled Textarea"
            placeholder="This textarea is disabled"
            variant="default"
            disabled="true"
            value="This textarea is disabled"
            (valueChange)="onChange()">
          </app-textarea>
        </div>
        <div>
          <app-textarea 
            label="Textarea with Error"
            placeholder="Enter your text..."
            variant="default"
            errorText="This field has an error"
            (valueChange)="onChange()">
          </app-textarea>
        </div>
      </div>
    `,
    props: {
      onChange: () => console.log('State example textarea changed')
    }
  }),
  parameters: {
    docs: {
      description: {
        story: 'Examples of different textarea states: normal, required, disabled, and error.'
      }
    }
  }
};
