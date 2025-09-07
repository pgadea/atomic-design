import type { Meta, StoryObj } from '@storybook/angular';
import { SwitchComponent } from './switch.component';

const meta: Meta<SwitchComponent> = {
  title: 'Atoms/Switch',
  component: SwitchComponent,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
# Switch Component

A versatile toggle switch component with multiple variants and states. Built with Tailwind CSS for consistent styling and accessibility.

## Features
- **4 Variants**: Primary, Success, Warning, Danger
- **Interactive**: Smooth toggle animation
- **Accessibility**: Keyboard navigation and focus management
- **Disabled State**: Support for disabled switches
- **Event Handling**: Toggle event emission

## Usage
\`\`\`html
<app-switch 
  label="Enable notifications"
  variant="primary"
  [checked]="isEnabled"
  (toggle)="onToggle($event)">
</app-switch>
\`\`\`
        `
      }
    }
  },
  tags: ['autodocs'],
  argTypes: {
    checked: {
      control: 'boolean',
      description: 'Whether the switch is checked/on'
    },
    label: {
      control: 'text',
      description: 'Label text for the switch'
    },
    disabled: {
      control: 'boolean',
      description: 'Whether the switch is disabled'
    },
    variant: {
      control: 'select',
      options: ['primary', 'success', 'warning', 'danger'],
      description: 'Color variant of the switch'
    },
    toggle: {
      description: 'Event emitted when switch is toggled'
    }
  },
};

export default meta;
type Story = StoryObj<SwitchComponent>;

// Basic Variants
export const Primary: Story = {
  args: {
    checked: false,
    label: 'Primary switch',
    variant: 'primary',
    toggle: () => console.log('Primary switch toggled')
  },
};

export const Success: Story = {
  args: {
    checked: false,
    label: 'Success switch',
    variant: 'success',
    toggle: () => console.log('Success switch toggled')
  },
};

export const Warning: Story = {
  args: {
    checked: false,
    label: 'Warning switch',
    variant: 'warning',
    toggle: () => console.log('Warning switch toggled')
  },
};

export const Danger: Story = {
  args: {
    checked: false,
    label: 'Danger switch',
    variant: 'danger',
    toggle: () => console.log('Danger switch toggled')
  },
};

// State Variants
export const Checked: Story = {
  args: {
    checked: true,
    label: 'Checked switch',
    variant: 'primary',
    toggle: () => console.log('Checked switch toggled')
  },
};

export const Disabled: Story = {
  args: {
    checked: false,
    label: 'Disabled switch',
    variant: 'primary',
    disabled: true,
    toggle: () => console.log('Disabled switch toggled (should not fire)')
  },
};

export const DisabledChecked: Story = {
  args: {
    checked: true,
    label: 'Disabled checked switch',
    variant: 'primary',
    disabled: true,
    toggle: () => console.log('Disabled checked switch toggled (should not fire)')
  },
};

// Settings Examples
export const NotificationSettings: Story = {
  render: () => ({
    template: `
      <div class="space-y-4 w-80">
        <h3 class="text-lg font-medium mb-4">Notification Settings</h3>
        <app-switch 
          label="Email notifications"
          variant="primary"
          [checked]="emailNotifications"
          (toggle)="onEmailToggle($event)">
        </app-switch>
        <app-switch 
          label="Push notifications"
          variant="success"
          [checked]="pushNotifications"
          (toggle)="onPushToggle($event)">
        </app-switch>
        <app-switch 
          label="SMS notifications"
          variant="warning"
          [checked]="smsNotifications"
          (toggle)="onSmsToggle($event)">
        </app-switch>
        <app-switch 
          label="Marketing emails"
          variant="primary"
          [checked]="marketingEmails"
          (toggle)="onMarketingToggle($event)">
        </app-switch>
      </div>
    `,
    props: {
      emailNotifications: true,
      pushNotifications: false,
      smsNotifications: true,
      marketingEmails: false,
      onEmailToggle: (checked: boolean) => console.log('Email notifications:', checked),
      onPushToggle: (checked: boolean) => console.log('Push notifications:', checked),
      onSmsToggle: (checked: boolean) => console.log('SMS notifications:', checked),
      onMarketingToggle: (checked: boolean) => console.log('Marketing emails:', checked)
    }
  }),
  parameters: {
    docs: {
      description: {
      story: 'Example notification settings panel with multiple switches.'
      }
    }
  }
};

export const FeatureToggles: Story = {
  render: () => ({
    template: `
      <div class="space-y-4 w-80">
        <h3 class="text-lg font-medium mb-4">Feature Toggles</h3>
        <app-switch 
          label="Dark mode"
          variant="primary"
          [checked]="darkMode"
          (toggle)="onDarkModeToggle($event)">
        </app-switch>
        <app-switch 
          label="Auto-save"
          variant="success"
          [checked]="autoSave"
          (toggle)="onAutoSaveToggle($event)">
        </app-switch>
        <app-switch 
          label="Debug mode"
          variant="warning"
          [checked]="debugMode"
          (toggle)="onDebugToggle($event)">
        </app-switch>
        <app-switch 
          label="Beta features"
          variant="danger"
          [checked]="betaFeatures"
          (toggle)="onBetaToggle($event)">
        </app-switch>
      </div>
    `,
    props: {
      darkMode: false,
      autoSave: true,
      debugMode: false,
      betaFeatures: false,
      onDarkModeToggle: (checked: boolean) => console.log('Dark mode:', checked),
      onAutoSaveToggle: (checked: boolean) => console.log('Auto-save:', checked),
      onDebugToggle: (checked: boolean) => console.log('Debug mode:', checked),
      onBetaToggle: (checked: boolean) => console.log('Beta features:', checked)
    }
  }),
  parameters: {
    docs: {
      description: {
        story: 'Example feature toggle panel for application settings.'
      }
    }
  }
};

export const PrivacySettings: Story = {
  render: () => ({
    template: `
      <div class="space-y-4 w-80">
        <h3 class="text-lg font-medium mb-4">Privacy Settings</h3>
        <app-switch 
          label="Profile visibility"
          variant="primary"
          [checked]="profileVisible"
          (toggle)="onProfileToggle($event)">
        </app-switch>
        <app-switch 
          label="Activity tracking"
          variant="success"
          [checked]="activityTracking"
          (toggle)="onActivityToggle($event)">
        </app-switch>
        <app-switch 
          label="Data sharing"
          variant="warning"
          [checked]="dataSharing"
          (toggle)="onDataToggle($event)">
        </app-switch>
        <app-switch 
          label="Analytics"
          variant="primary"
          [checked]="analytics"
          (toggle)="onAnalyticsToggle($event)">
        </app-switch>
      </div>
    `,
    props: {
      profileVisible: true,
      activityTracking: false,
      dataSharing: false,
      analytics: true,
      onProfileToggle: (checked: boolean) => console.log('Profile visibility:', checked),
      onActivityToggle: (checked: boolean) => console.log('Activity tracking:', checked),
      onDataToggle: (checked: boolean) => console.log('Data sharing:', checked),
      onAnalyticsToggle: (checked: boolean) => console.log('Analytics:', checked)
    }
  }),
  parameters: {
    docs: {
      description: {
        story: 'Example privacy settings panel with various privacy controls.'
      }
    }
  }
};

export const VariantShowcase: Story = {
  render: () => ({
    template: `
      <div class="space-y-4 w-80">
        <div>
          <app-switch 
            label="Primary switch"
            variant="primary"
            [checked]="true"
            (toggle)="onToggle('primary')">
          </app-switch>
        </div>
        <div>
          <app-switch 
            label="Success switch"
            variant="success"
            [checked]="true"
            (toggle)="onToggle('success')">
          </app-switch>
        </div>
        <div>
          <app-switch 
            label="Warning switch"
            variant="warning"
            [checked]="true"
            (toggle)="onToggle('warning')">
          </app-switch>
        </div>
        <div>
          <app-switch 
            label="Danger switch"
            variant="danger"
            [checked]="true"
            (toggle)="onToggle('danger')">
          </app-switch>
        </div>
      </div>
    `,
    props: {
      onToggle: (variant: string) => console.log(`${variant} switch toggled`)
    }
  }),
  parameters: {
    docs: {
      description: {
        story: 'Complete showcase of all switch variants in checked state.'
      }
    }
  }
};

export const StateComparison: Story = {
  render: () => ({
    template: `
      <div class="space-y-4 w-80">
        <div>
          <app-switch 
            label="Normal switch (off)"
            variant="primary"
            [checked]="false"
            (toggle)="onToggle('normal-off')">
          </app-switch>
        </div>
        <div>
          <app-switch 
            label="Normal switch (on)"
            variant="primary"
            [checked]="true"
            (toggle)="onToggle('normal-on')">
          </app-switch>
        </div>
        <div>
          <app-switch 
            label="Disabled switch (off)"
            variant="primary"
            [checked]="false"
            disabled="true"
            (toggle)="onToggle('disabled-off')">
          </app-switch>
        </div>
        <div>
          <app-switch 
            label="Disabled switch (on)"
            variant="primary"
            [checked]="true"
            disabled="true"
            (toggle)="onToggle('disabled-on')">
          </app-switch>
        </div>
      </div>
    `,
    props: {
      onToggle: (state: string) => console.log(`${state} switch toggled`)
    }
  }),
  parameters: {
    docs: {
      description: {
        story: 'Comparison of different switch states: normal on/off and disabled on/off.'
      }
    }
  }
};
