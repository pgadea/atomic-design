import type { Meta, StoryObj } from '@storybook/angular';
import { StatsCardComponent, StatsCardData } from './stats-card';

const meta: Meta<StatsCardComponent> = {
  title: 'Organisms/StatsCard',
  component: StatsCardComponent,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
# Stats Card Component

A comprehensive statistics card component for displaying key metrics and KPIs. Built with Tailwind CSS for consistent styling and accessibility.

## Features
- **Multiple Variants**: Different color themes for different types of metrics
- **Change Indicators**: Show percentage changes with positive/negative indicators
- **Icons**: Customizable icons for visual context
- **Trend Lines**: Optional trend indicators at the bottom
- **Responsive Design**: Adapts to different screen sizes
- **Hover Effects**: Interactive hover animations
- **Accessibility**: Proper ARIA labels and semantic structure

## Usage
\`\`\`html
<app-stats-card [data]="statsData"></app-stats-card>
\`\`\`
        `
      }
    }
  },
  tags: ['autodocs'],
  argTypes: {
    data: {
      control: 'object',
      description: 'Statistics data object containing title, value, change, icon, color, and trend'
    }
  },
};

export default meta;
type Story = StoryObj<StatsCardComponent>;

// Sample data
const sampleStatsData: StatsCardData = {
  title: 'Total Revenue',
  value: '$45,231',
  change: {
    value: 12.5,
    isPositive: true,
    period: 'vs last month'
  },
  icon: 'trending-up',
  color: 'primary',
  trend: 'up'
};

// Basic Examples
export const Default: Story = {
  args: {
    data: sampleStatsData
  },
};

export const Primary: Story = {
  args: {
    data: {
      title: 'Total Revenue',
      value: '$45,231',
      change: {
        value: 12.5,
        isPositive: true,
        period: 'vs last month'
      },
      icon: 'trending-up',
      color: 'primary',
      trend: 'up'
    }
  },
};

export const Success: Story = {
  args: {
    data: {
      title: 'New Customers',
      value: '1,234',
      change: {
        value: 8.2,
        isPositive: true,
        period: 'vs last month'
      },
      icon: 'users',
      color: 'success',
      trend: 'up'
    }
  },
};

export const Warning: Story = {
  args: {
    data: {
      title: 'Pending Orders',
      value: '89',
      change: {
        value: 3.1,
        isPositive: false,
        period: 'vs last month'
      },
      icon: 'clock',
      color: 'warning',
      trend: 'down'
    }
  },
};

export const Danger: Story = {
  args: {
    data: {
      title: 'Error Rate',
      value: '2.4%',
      change: {
        value: 1.2,
        isPositive: false,
        period: 'vs last month'
      },
      icon: 'alert-triangle',
      color: 'danger',
      trend: 'up'
    }
  },
};

export const Info: Story = {
  args: {
    data: {
      title: 'Active Users',
      value: '8,542',
      change: {
        value: 5.7,
        isPositive: true,
        period: 'vs last month'
      },
      icon: 'activity',
      color: 'info',
      trend: 'up'
    }
  },
};

export const NoChange: Story = {
  args: {
    data: {
      title: 'Total Orders',
      value: '2,847',
      icon: 'shopping-cart',
      color: 'primary',
      trend: 'stable'
    }
  },
};

export const NoIcon: Story = {
  args: {
    data: {
      title: 'Conversion Rate',
      value: '3.2%',
      change: {
        value: 0.8,
        isPositive: true,
        period: 'vs last month'
      },
      color: 'success',
      trend: 'up'
    }
  },
};

export const NoTrend: Story = {
  args: {
    data: {
      title: 'Average Order Value',
      value: '$127.50',
      change: {
        value: 4.3,
        isPositive: true,
        period: 'vs last month'
      },
      icon: 'dollar-sign',
      color: 'primary'
    }
  },
};

export const NegativeChange: Story = {
  args: {
    data: {
      title: 'Bounce Rate',
      value: '42.1%',
      change: {
        value: 2.8,
        isPositive: false,
        period: 'vs last month'
      },
      icon: 'trending-down',
      color: 'danger',
      trend: 'down'
    }
  },
};

// Use Case Examples
export const Ecommerce: Story = {
  render: () => ({
    template: `
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl">
        <app-stats-card [data]="revenueData"></app-stats-card>
        <app-stats-card [data]="ordersData"></app-stats-card>
        <app-stats-card [data]="customersData"></app-stats-card>
        <app-stats-card [data]="conversionData"></app-stats-card>
      </div>
    `,
    props: {
      revenueData: {
        title: 'Total Revenue',
        value: '$125,430',
        change: {
          value: 15.2,
          isPositive: true,
          period: 'vs last month'
        },
        icon: 'dollar-sign',
        color: 'success',
        trend: 'up'
      },
      ordersData: {
        title: 'Total Orders',
        value: '3,847',
        change: {
          value: 8.7,
          isPositive: true,
          period: 'vs last month'
        },
        icon: 'shopping-cart',
        color: 'primary',
        trend: 'up'
      },
      customersData: {
        title: 'New Customers',
        value: '1,234',
        change: {
          value: 12.3,
          isPositive: true,
          period: 'vs last month'
        },
        icon: 'users',
        color: 'info',
        trend: 'up'
      },
      conversionData: {
        title: 'Conversion Rate',
        value: '3.2%',
        change: {
          value: 0.5,
          isPositive: true,
          period: 'vs last month'
        },
        icon: 'target',
        color: 'warning',
        trend: 'up'
      }
    }
  }),
  parameters: {
    docs: {
      description: {
        story: 'Example of e-commerce dashboard statistics cards.'
      }
    }
  }
};

export const SaaS: Story = {
  render: () => ({
    template: `
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl">
        <app-stats-card [data]="mrrData"></app-stats-card>
        <app-stats-card [data]="usersData"></app-stats-card>
        <app-stats-card [data]="churnData"></app-stats-card>
        <app-stats-card [data]="supportData"></app-stats-card>
      </div>
    `,
    props: {
      mrrData: {
        title: 'Monthly Recurring Revenue',
        value: '$45,231',
        change: {
          value: 18.5,
          isPositive: true,
          period: 'vs last month'
        },
        icon: 'trending-up',
        color: 'success',
        trend: 'up'
      },
      usersData: {
        title: 'Active Users',
        value: '12,847',
        change: {
          value: 22.1,
          isPositive: true,
          period: 'vs last month'
        },
        icon: 'users',
        color: 'primary',
        trend: 'up'
      },
      churnData: {
        title: 'Churn Rate',
        value: '2.4%',
        change: {
          value: 0.8,
          isPositive: false,
          period: 'vs last month'
        },
        icon: 'user-minus',
        color: 'danger',
        trend: 'down'
      },
      supportData: {
        title: 'Support Tickets',
        value: '89',
        change: {
          value: 12.3,
          isPositive: false,
          period: 'vs last month'
        },
        icon: 'help-circle',
        color: 'warning',
        trend: 'up'
      }
    }
  }),
  parameters: {
    docs: {
      description: {
        story: 'Example of SaaS application statistics cards.'
      }
    }
  }
};

export const Analytics: Story = {
  render: () => ({
    template: `
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl">
        <app-stats-card [data]="pageViewsData"></app-stats-card>
        <app-stats-card [data]="sessionsData"></app-stats-card>
        <app-stats-card [data]="bounceRateData"></app-stats-card>
        <app-stats-card [data]="avgSessionData"></app-stats-card>
      </div>
    `,
    props: {
      pageViewsData: {
        title: 'Page Views',
        value: '1.2M',
        change: {
          value: 8.7,
          isPositive: true,
          period: 'vs last month'
        },
        icon: 'eye',
        color: 'primary',
        trend: 'up'
      },
      sessionsData: {
        title: 'Sessions',
        value: '847K',
        change: {
          value: 12.3,
          isPositive: true,
          period: 'vs last month'
        },
        icon: 'activity',
        color: 'success',
        trend: 'up'
      },
      bounceRateData: {
        title: 'Bounce Rate',
        value: '42.1%',
        change: {
          value: 2.8,
          isPositive: false,
          period: 'vs last month'
        },
        icon: 'trending-down',
        color: 'danger',
        trend: 'down'
      },
      avgSessionData: {
        title: 'Avg. Session Duration',
        value: '3m 24s',
        change: {
          value: 5.2,
          isPositive: true,
          period: 'vs last month'
        },
        icon: 'clock',
        color: 'info',
        trend: 'up'
      }
    }
  }),
  parameters: {
    docs: {
      description: {
        story: 'Example of analytics dashboard statistics cards.'
      }
    }
  }
};

export const Financial: Story = {
  render: () => ({
    template: `
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl">
        <app-stats-card [data]="profitData"></app-stats-card>
        <app-stats-card [data]="expensesData"></app-stats-card>
        <app-stats-card [data]="cashFlowData"></app-stats-card>
        <app-stats-card [data]="roiData"></app-stats-card>
      </div>
    `,
    props: {
      profitData: {
        title: 'Net Profit',
        value: '$89,432',
        change: {
          value: 15.7,
          isPositive: true,
          period: 'vs last quarter'
        },
        icon: 'trending-up',
        color: 'success',
        trend: 'up'
      },
      expensesData: {
        title: 'Operating Expenses',
        value: '$34,567',
        change: {
          value: 3.2,
          isPositive: false,
          period: 'vs last quarter'
        },
        icon: 'trending-down',
        color: 'warning',
        trend: 'down'
      },
      cashFlowData: {
        title: 'Cash Flow',
        value: '$156,789',
        change: {
          value: 8.9,
          isPositive: true,
          period: 'vs last quarter'
        },
        icon: 'dollar-sign',
        color: 'primary',
        trend: 'up'
      },
      roiData: {
        title: 'ROI',
        value: '24.3%',
        change: {
          value: 2.1,
          isPositive: true,
          period: 'vs last quarter'
        },
        icon: 'target',
        color: 'info',
        trend: 'up'
      }
    }
  }),
  parameters: {
    docs: {
      description: {
        story: 'Example of financial dashboard statistics cards.'
      }
    }
  }
};

export const ColorVariants: Story = {
  render: () => ({
    template: `
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 max-w-6xl">
        <app-stats-card [data]="primaryData"></app-stats-card>
        <app-stats-card [data]="successData"></app-stats-card>
        <app-stats-card [data]="warningData"></app-stats-card>
        <app-stats-card [data]="dangerData"></app-stats-card>
        <app-stats-card [data]="infoData"></app-stats-card>
      </div>
    `,
    props: {
      primaryData: {
        title: 'Primary',
        value: '1,234',
        change: {
          value: 12.5,
          isPositive: true,
          period: 'vs last month'
        },
        icon: 'star',
        color: 'primary',
        trend: 'up'
      },
      successData: {
        title: 'Success',
        value: '5,678',
        change: {
          value: 8.2,
          isPositive: true,
          period: 'vs last month'
        },
        icon: 'check-circle',
        color: 'success',
        trend: 'up'
      },
      warningData: {
        title: 'Warning',
        value: '89',
        change: {
          value: 3.1,
          isPositive: false,
          period: 'vs last month'
        },
        icon: 'alert-triangle',
        color: 'warning',
        trend: 'down'
      },
      dangerData: {
        title: 'Danger',
        value: '2.4%',
        change: {
          value: 1.2,
          isPositive: false,
          period: 'vs last month'
        },
        icon: 'x-circle',
        color: 'danger',
        trend: 'up'
      },
      infoData: {
        title: 'Info',
        value: '8,542',
        change: {
          value: 5.7,
          isPositive: true,
          period: 'vs last month'
        },
        icon: 'info',
        color: 'info',
        trend: 'up'
      }
    }
  }),
  parameters: {
    docs: {
      description: {
        story: 'Comparison of all color variants side by side.'
      }
    }
  }
};

export const ResponsiveExample: Story = {
  render: () => ({
    template: `
      <div class="w-full">
        <div class="mb-4 p-4 bg-gray-50 rounded-lg">
          <h4 class="font-medium text-gray-900 mb-2">Responsive Stats Cards</h4>
          <p class="text-sm text-gray-600">This example shows how the stats cards adapt to different screen sizes. Try resizing your browser window to see the responsive behavior.</p>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <app-stats-card [data]="revenueData"></app-stats-card>
          <app-stats-card [data]="ordersData"></app-stats-card>
          <app-stats-card [data]="customersData"></app-stats-card>
          <app-stats-card [data]="conversionData"></app-stats-card>
        </div>
      </div>
    `,
    props: {
      revenueData: {
        title: 'Total Revenue',
        value: '$125,430',
        change: {
          value: 15.2,
          isPositive: true,
          period: 'vs last month'
        },
        icon: 'dollar-sign',
        color: 'success',
        trend: 'up'
      },
      ordersData: {
        title: 'Total Orders',
        value: '3,847',
        change: {
          value: 8.7,
          isPositive: true,
          period: 'vs last month'
        },
        icon: 'shopping-cart',
        color: 'primary',
        trend: 'up'
      },
      customersData: {
        title: 'New Customers',
        value: '1,234',
        change: {
          value: 12.3,
          isPositive: true,
          period: 'vs last month'
        },
        icon: 'users',
        color: 'info',
        trend: 'up'
      },
      conversionData: {
        title: 'Conversion Rate',
        value: '3.2%',
        change: {
          value: 0.5,
          isPositive: true,
          period: 'vs last month'
        },
        icon: 'target',
        color: 'warning',
        trend: 'up'
      }
    }
  }),
  parameters: {
    docs: {
      description: {
        story: 'Example demonstrating responsive design behavior across different screen sizes.'
      }
    }
  }
};
