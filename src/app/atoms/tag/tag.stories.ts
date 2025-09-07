import type { Meta, StoryObj } from '@storybook/angular';
import { TagComponent } from './tag.component';

const meta: Meta<TagComponent> = {
  title: 'Atoms/Tag',
  component: TagComponent,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
# Tag Component

A versatile tag component with multiple variants and interactive features. Built with Tailwind CSS for consistent styling and accessibility.

## Features
- **6 Variants**: Primary, Secondary, Success, Warning, Danger, Info
- **Interactive**: Clickable tags with hover effects
- **Removable**: Optional remove button with click handling
- **Accessibility**: Proper ARIA attributes and keyboard navigation

## Usage
\`\`\`html
<app-tag 
  text="React"
  variant="primary"
  removable="true"
  (click)="onTagClick()"
  (remove)="onTagRemove()">
</app-tag>
\`\`\`
        `
      }
    }
  },
  tags: ['autodocs'],
  argTypes: {
    text: {
      control: 'text',
      description: 'Text content of the tag'
    },
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'success', 'warning', 'danger', 'info'],
      description: 'Color variant of the tag'
    },
    removable: {
      control: 'boolean',
      description: 'Whether the tag has a remove button'
    }
  },
};

export default meta;
type Story = StoryObj<TagComponent>;

// Basic Variants
export const Primary: Story = {
  args: {
    text: 'Primary',
    variant: 'primary',
    removable: false
  },
};

export const Secondary: Story = {
  args: {
    text: 'Secondary',
    variant: 'secondary',
    removable: false
  },
};

export const Success: Story = {
  args: {
    text: 'Success',
    variant: 'success',
    removable: false
  },
};

export const Warning: Story = {
  args: {
    text: 'Warning',
    variant: 'warning',
    removable: false
  },
};

export const Danger: Story = {
  args: {
    text: 'Danger',
    variant: 'danger',
    removable: false
  },
};

export const Info: Story = {
  args: {
    text: 'Info',
    variant: 'info',
    removable: false
  },
};

// Removable Variants
export const RemovablePrimary: Story = {
  args: {
    text: 'Removable',
    variant: 'primary',
    removable: true
  },
};

export const RemovableSuccess: Story = {
  args: {
    text: 'Removable',
    variant: 'success',
    removable: true
  },
};

export const RemovableDanger: Story = {
  args: {
    text: 'Removable',
    variant: 'danger',
    removable: true
  },
};

// Tag Collections
export const TechnologyTags: Story = {
  render: () => ({
    template: `
      <div class="flex flex-wrap gap-2">
        <app-tag text="React" variant="primary"></app-tag>
        <app-tag text="Angular" variant="success"></app-tag>
        <app-tag text="Vue" variant="info"></app-tag>
        <app-tag text="TypeScript" variant="warning"></app-tag>
        <app-tag text="JavaScript" variant="secondary"></app-tag>
        <app-tag text="Node.js" variant="danger"></app-tag>
      </div>
    `
  }),
  parameters: {
    docs: {
      description: {
        story: 'Technology tags for skill categorization.'
      }
    }
  }
};

export const StatusTags: Story = {
  render: () => ({
    template: `
      <div class="flex flex-wrap gap-2">
        <app-tag text="Active" variant="success"></app-tag>
        <app-tag text="Pending" variant="warning"></app-tag>
        <app-tag text="Inactive" variant="secondary"></app-tag>
        <app-tag text="Error" variant="danger"></app-tag>
        <app-tag text="New" variant="info"></app-tag>
        <app-tag text="Updated" variant="primary"></app-tag>
      </div>
    `
  }),
  parameters: {
    docs: {
      description: {
        story: 'Status tags for different states.'
      }
    }
  }
};

export const RemovableTags: Story = {
  render: () => ({
    template: `
      <div class="flex flex-wrap gap-2">
        <app-tag text="React" variant="primary" removable="true"></app-tag>
        <app-tag text="Angular" variant="success" removable="true"></app-tag>
        <app-tag text="Vue" variant="info" removable="true"></app-tag>
        <app-tag text="TypeScript" variant="warning" removable="true"></app-tag>
        <app-tag text="JavaScript" variant="secondary" removable="true"></app-tag>
        <app-tag text="Node.js" variant="danger" removable="true"></app-tag>
      </div>
    `
  }),
  parameters: {
    docs: {
      description: {
        story: 'Removable tags for filtering and categorization.'
      }
    }
  }
};

export const CategoryTags: Story = {
  render: () => ({
    template: `
      <div class="space-y-4">
        <div>
          <h4 class="text-sm font-medium text-gray-700 mb-2">Frontend</h4>
          <div class="flex flex-wrap gap-2">
            <app-tag text="React" variant="primary"></app-tag>
            <app-tag text="Vue" variant="info"></app-tag>
            <app-tag text="Angular" variant="success"></app-tag>
            <app-tag text="Svelte" variant="warning"></app-tag>
          </div>
        </div>
        <div>
          <h4 class="text-sm font-medium text-gray-700 mb-2">Backend</h4>
          <div class="flex flex-wrap gap-2">
            <app-tag text="Node.js" variant="danger"></app-tag>
            <app-tag text="Python" variant="primary"></app-tag>
            <app-tag text="Java" variant="secondary"></app-tag>
            <app-tag text="Go" variant="info"></app-tag>
          </div>
        </div>
        <div>
          <h4 class="text-sm font-medium text-gray-700 mb-2">Database</h4>
          <div class="flex flex-wrap gap-2">
            <app-tag text="PostgreSQL" variant="success"></app-tag>
            <app-tag text="MongoDB" variant="warning"></app-tag>
            <app-tag text="Redis" variant="danger"></app-tag>
            <app-tag text="MySQL" variant="primary"></app-tag>
          </div>
        </div>
      </div>
    `
  }),
  parameters: {
    docs: {
      description: {
        story: 'Categorized tags grouped by technology type.'
      }
    }
  }
};

export const VariantShowcase: Story = {
  render: () => ({
    template: `
      <div class="flex flex-wrap gap-2">
        <app-tag text="Primary" variant="primary"></app-tag>
        <app-tag text="Secondary" variant="secondary"></app-tag>
        <app-tag text="Success" variant="success"></app-tag>
        <app-tag text="Warning" variant="warning"></app-tag>
        <app-tag text="Danger" variant="danger"></app-tag>
        <app-tag text="Info" variant="info"></app-tag>
      </div>
    `
  }),
  parameters: {
    docs: {
      description: {
        story: 'Complete showcase of all tag variants.'
      }
    }
  }
};

export const InteractiveTags: Story = {
  render: () => ({
    template: `
      <div class="space-y-4">
        <div>
          <h4 class="text-sm font-medium text-gray-700 mb-2">Clickable Tags</h4>
          <div class="flex flex-wrap gap-2">
            <app-tag text="Click me" variant="primary"></app-tag>
            <app-tag text="Click me" variant="success"></app-tag>
            <app-tag text="Click me" variant="warning"></app-tag>
          </div>
        </div>
        <div>
          <h4 class="text-sm font-medium text-gray-700 mb-2">Removable Tags</h4>
          <div class="flex flex-wrap gap-2">
            <app-tag text="Remove me" variant="primary" removable="true"></app-tag>
            <app-tag text="Remove me" variant="success" removable="true"></app-tag>
            <app-tag text="Remove me" variant="danger" removable="true"></app-tag>
          </div>
        </div>
      </div>
    `
  }),
  parameters: {
    docs: {
      description: {
        story: 'Interactive tags showing click and remove functionality.'
      }
    }
  }
};
