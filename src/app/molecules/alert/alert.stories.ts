import type { Meta, StoryObj } from '@storybook/angular';
import { AlertComponent } from './alert';

const meta: Meta<AlertComponent> = {
  title: 'Molecules/Alert',
  component: AlertComponent,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
# Alert Component

A versatile alert component for displaying important messages to users. Built with Tailwind CSS for consistent styling and accessibility.

## Features
- **4 Types**: Info, Success, Warning, Error
- **Dismissible**: Optional close button functionality
- **Icon Support**: Contextual icons for each alert type
- **Title & Message**: Support for both title and message content
- **Accessibility**: Proper ARIA attributes and keyboard navigation

## Usage
\`\`\`html
<app-alert 
  type="success"
  title="Success!"
  message="Your changes have been saved successfully."
  dismissible="true"
  (dismiss)="onAlertDismiss()">
</app-alert>
\`\`\`
        `
      }
    }
  },
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: 'select',
      options: ['info', 'success', 'warning', 'error'],
      description: 'Type of alert determining color and icon'
    },
    title: {
      control: 'text',
      description: 'Optional title text for the alert'
    },
    message: {
      control: 'text',
      description: 'Main message content of the alert'
    },
    dismissible: {
      control: 'boolean',
      description: 'Whether the alert can be dismissed'
    },
    showIcon: {
      control: 'boolean',
      description: 'Whether to show the contextual icon'
    },
    visible: {
      control: 'boolean',
      description: 'Whether the alert is visible'
    },
    dismiss: {
      description: 'Event emitted when alert is dismissed'
    }
  },
};

export default meta;
type Story = StoryObj<AlertComponent>;

// Basic Types
export const Info: Story = {
  args: {
    type: 'info',
    title: 'Information',
    message: 'This is an informational message to help you understand something.',
    dismissible: false,
    showIcon: true,
    visible: true,
    dismiss: () => console.log('Info alert dismissed')
  },
};

export const Success: Story = {
  args: {
    type: 'success',
    title: 'Success!',
    message: 'Your operation completed successfully.',
    dismissible: false,
    showIcon: true,
    visible: true,
    dismiss: () => console.log('Success alert dismissed')
  },
};

export const Warning: Story = {
  args: {
    type: 'warning',
    title: 'Warning',
    message: 'Please review your input before proceeding.',
    dismissible: false,
    showIcon: true,
    visible: true,
    dismiss: () => console.log('Warning alert dismissed')
  },
};

export const Error: Story = {
  args: {
    type: 'error',
    title: 'Error',
    message: 'Something went wrong. Please try again.',
    dismissible: false,
    showIcon: true,
    visible: true,
    dismiss: () => console.log('Error alert dismissed')
  },
};

// Dismissible Variants
export const DismissibleInfo: Story = {
  args: {
    type: 'info',
    title: 'Dismissible Info',
    message: 'This alert can be dismissed by clicking the close button.',
    dismissible: true,
    showIcon: true,
    visible: true,
    dismiss: () => console.log('Dismissible info alert dismissed')
  },
};

export const DismissibleSuccess: Story = {
  args: {
    type: 'success',
    title: 'Dismissible Success',
    message: 'This success alert can be dismissed.',
    dismissible: true,
    showIcon: true,
    visible: true,
    dismiss: () => console.log('Dismissible success alert dismissed')
  },
};

export const DismissibleWarning: Story = {
  args: {
    type: 'warning',
    title: 'Dismissible Warning',
    message: 'This warning alert can be dismissed.',
    dismissible: true,
    showIcon: true,
    visible: true,
    dismiss: () => console.log('Dismissible warning alert dismissed')
  },
};

export const DismissibleError: Story = {
  args: {
    type: 'error',
    title: 'Dismissible Error',
    message: 'This error alert can be dismissed.',
    dismissible: true,
    showIcon: true,
    visible: true,
    dismiss: () => console.log('Dismissible error alert dismissed')
  },
};

// Without Icons
export const WithoutIcon: Story = {
  args: {
    type: 'info',
    title: 'No Icon',
    message: 'This alert is displayed without an icon.',
    dismissible: false,
    showIcon: false,
    visible: true,
    dismiss: () => console.log('No icon alert dismissed')
  },
};

// Without Title
export const WithoutTitle: Story = {
  args: {
    type: 'success',
    title: '',
    message: 'This alert only has a message without a title.',
    dismissible: false,
    showIcon: true,
    visible: true,
    dismiss: () => console.log('No title alert dismissed')
  },
};

// Long Message
export const LongMessage: Story = {
  args: {
    type: 'warning',
    title: 'Important Notice',
    message: 'This is a longer message that demonstrates how the alert component handles extended content. It should wrap properly and maintain good readability while preserving the overall design and spacing of the alert.',
    dismissible: true,
    showIcon: true,
    visible: true,
    dismiss: () => console.log('Long message alert dismissed')
  },
};

// Use Case Examples
export const FormValidation: Story = {
  render: () => ({
    template: `
      <div class="space-y-4 w-80">
        <app-alert 
          type="error"
          title="Validation Error"
          message="Please correct the following errors:"
          dismissible="true"
          (dismiss)="onDismiss()">
        </app-alert>
        <app-alert 
          type="warning"
          title="Incomplete Form"
          message="Some fields are optional but recommended for better results."
          dismissible="true"
          (dismiss)="onDismiss()">
        </app-alert>
      </div>
    `,
    props: {
      onDismiss: () => console.log('Form validation alert dismissed')
    }
  }),
  parameters: {
    docs: {
      description: {
        story: 'Example form validation alerts for user feedback.'
      }
    }
  }
};

export const SystemNotifications: Story = {
  render: () => ({
    template: `
      <div class="space-y-4 w-80">
        <app-alert 
          type="success"
          title="System Updated"
          message="Your system has been successfully updated to version 2.1.0"
          dismissible="true"
          (dismiss)="onDismiss()">
        </app-alert>
        <app-alert 
          type="info"
          title="Maintenance Notice"
          message="Scheduled maintenance will occur tonight from 2:00 AM to 4:00 AM EST."
          dismissible="true"
          (dismiss)="onDismiss()">
        </app-alert>
        <app-alert 
          type="warning"
          title="Storage Warning"
          message="Your storage is 85% full. Consider cleaning up old files."
          dismissible="true"
          (dismiss)="onDismiss()">
        </app-alert>
      </div>
    `,
    props: {
      onDismiss: () => console.log('System notification dismissed')
    }
  }),
  parameters: {
    docs: {
      description: {
        story: 'Example system notifications for different types of alerts.'
      }
    }
  }
};

export const UserFeedback: Story = {
  render: () => ({
    template: `
      <div class="space-y-4 w-80">
        <app-alert 
          type="success"
          title="Profile Updated"
          message="Your profile information has been saved successfully."
          dismissible="true"
          (dismiss)="onDismiss()">
        </app-alert>
        <app-alert 
          type="error"
          title="Upload Failed"
          message="The file upload failed. Please check your internet connection and try again."
          dismissible="true"
          (dismiss)="onDismiss()">
        </app-alert>
        <app-alert 
          type="info"
          title="New Feature Available"
          message="Check out our new dashboard analytics feature in the settings menu."
          dismissible="true"
          (dismiss)="onDismiss()">
        </app-alert>
      </div>
    `,
    props: {
      onDismiss: () => console.log('User feedback alert dismissed')
    }
  }),
  parameters: {
    docs: {
      description: {
        story: 'Example user feedback alerts for various user actions.'
      }
    }
  }
};

export const TypeShowcase: Story = {
  render: () => ({
    template: `
      <div class="space-y-4 w-80">
        <app-alert 
          type="info"
          title="Information"
          message="This is an informational alert with helpful details."
          dismissible="true"
          (dismiss)="onDismiss()">
        </app-alert>
        <app-alert 
          type="success"
          title="Success"
          message="This is a success alert indicating a positive outcome."
          dismissible="true"
          (dismiss)="onDismiss()">
        </app-alert>
        <app-alert 
          type="warning"
          title="Warning"
          message="This is a warning alert to draw attention to something important."
          dismissible="true"
          (dismiss)="onDismiss()">
        </app-alert>
        <app-alert 
          type="error"
          title="Error"
          message="This is an error alert indicating something went wrong."
          dismissible="true"
          (dismiss)="onDismiss()">
        </app-alert>
      </div>
    `,
    props: {
      onDismiss: () => console.log('Type showcase alert dismissed')
    }
  }),
  parameters: {
    docs: {
      description: {
        story: 'Complete showcase of all alert types.'
      }
    }
  }
};

export const ConfigurationExamples: Story = {
  render: () => ({
    template: `
      <div class="space-y-4 w-80">
        <div>
          <h4 class="text-sm font-medium text-gray-700 mb-2">With Icon & Title</h4>
          <app-alert 
            type="info"
            title="Full Featured"
            message="This alert has both icon and title."
            dismissible="true"
            showIcon="true"
            (dismiss)="onDismiss()">
          </app-alert>
        </div>
        <div>
          <h4 class="text-sm font-medium text-gray-700 mb-2">Without Icon</h4>
          <app-alert 
            type="success"
            title="No Icon"
            message="This alert has a title but no icon."
            dismissible="true"
            showIcon="false"
            (dismiss)="onDismiss()">
          </app-alert>
        </div>
        <div>
          <h4 class="text-sm font-medium text-gray-700 mb-2">Without Title</h4>
          <app-alert 
            type="warning"
            message="This alert has no title, only a message."
            dismissible="true"
            showIcon="true"
            (dismiss)="onDismiss()">
          </app-alert>
        </div>
        <div>
          <h4 class="text-sm font-medium text-gray-700 mb-2">Not Dismissible</h4>
          <app-alert 
            type="error"
            title="Persistent"
            message="This alert cannot be dismissed."
            dismissible="false"
            showIcon="true"
            (dismiss)="onDismiss()">
          </app-alert>
        </div>
      </div>
    `,
    props: {
      onDismiss: () => console.log('Configuration example alert dismissed')
    }
  }),
  parameters: {
    docs: {
      description: {
        story: 'Examples of different alert configurations.'
      }
    }
  }
};
