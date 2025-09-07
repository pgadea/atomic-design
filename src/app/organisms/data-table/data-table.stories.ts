import type { Meta, StoryObj } from '@storybook/angular';
import { DataTableComponent, TableColumn, TableRow } from './data-table';

const meta: Meta<DataTableComponent> = {
  title: 'Organisms/DataTable',
  component: DataTableComponent,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: `
# Data Table Component

A comprehensive data table component with sorting, filtering, search, and pagination capabilities. Built with Tailwind CSS for consistent styling and accessibility.

## Features
- **Sortable Columns**: Click column headers to sort data
- **Search Functionality**: Real-time search across all columns
- **Filtering**: Dropdown filters for data categorization
- **Pagination**: Built-in pagination with customizable items per page
- **Responsive Design**: Adapts to different screen sizes
- **Empty State**: User-friendly message when no data is available
- **Row Selection**: Click handlers for row interactions
- **Customizable**: Configurable columns, filters, and display options

## Usage
\`\`\`html
<app-data-table 
  [columns]="columns"
  [data]="data"
  [showSearch]="true"
  [showFilters]="true"
  [showPagination]="true"
  [itemsPerPage]="10"
  [filters]="filters"
  (rowClick)="onRowClick($event)">
</app-data-table>
\`\`\`
        `
      }
    }
  },
  tags: ['autodocs'],
  argTypes: {
    columns: {
      control: 'object',
      description: 'Array of column definitions'
    },
    data: {
      control: 'object',
      description: 'Array of data rows'
    },
    showSearch: {
      control: 'boolean',
      description: 'Whether to show the search input'
    },
    showFilters: {
      control: 'boolean',
      description: 'Whether to show the filter dropdown'
    },
    showPagination: {
      control: 'boolean',
      description: 'Whether to show pagination controls'
    },
    hoverable: {
      control: 'boolean',
      description: 'Whether rows should have hover effects'
    },
    itemsPerPage: {
      control: { type: 'range', min: 5, max: 50, step: 5 },
      description: 'Number of items per page'
    },
    filters: {
      control: 'object',
      description: 'Array of filter options'
    },
    rowClick: {
      description: 'Event emitted when a row is clicked'
    }
  },
};

export default meta;
type Story = StoryObj<DataTableComponent>;

// Sample data
const sampleColumns: TableColumn[] = [
  { key: 'id', label: 'ID', sortable: true, width: '80px' },
  { key: 'name', label: 'Name', sortable: true },
  { key: 'email', label: 'Email', sortable: true },
  { key: 'role', label: 'Role', sortable: true, width: '120px' },
  { key: 'status', label: 'Status', sortable: true, width: '100px' },
  { key: 'lastLogin', label: 'Last Login', sortable: true, width: '150px' }
];

const sampleData: TableRow[] = [
  {
    id: 1,
    name: 'John Doe',
    email: 'john.doe@example.com',
    role: 'Admin',
    status: 'Active',
    lastLogin: '2024-01-15 10:30'
  },
  {
    id: 2,
    name: 'Jane Smith',
    email: 'jane.smith@example.com',
    role: 'User',
    status: 'Active',
    lastLogin: '2024-01-14 15:45'
  },
  {
    id: 3,
    name: 'Mike Johnson',
    email: 'mike.johnson@example.com',
    role: 'Editor',
    status: 'Inactive',
    lastLogin: '2024-01-10 09:20'
  },
  {
    id: 4,
    name: 'Sarah Wilson',
    email: 'sarah.wilson@example.com',
    role: 'User',
    status: 'Active',
    lastLogin: '2024-01-13 14:15'
  },
  {
    id: 5,
    name: 'Alex Brown',
    email: 'alex.brown@example.com',
    role: 'Admin',
    status: 'Active',
    lastLogin: '2024-01-15 08:45'
  },
  {
    id: 6,
    name: 'Emma Davis',
    email: 'emma.davis@example.com',
    role: 'User',
    status: 'Pending',
    lastLogin: '2024-01-12 16:30'
  },
  {
    id: 7,
    name: 'Chris Miller',
    email: 'chris.miller@example.com',
    role: 'Editor',
    status: 'Active',
    lastLogin: '2024-01-14 11:20'
  },
  {
    id: 8,
    name: 'Lisa Garcia',
    email: 'lisa.garcia@example.com',
    role: 'User',
    status: 'Inactive',
    lastLogin: '2024-01-08 13:45'
  },
  {
    id: 9,
    name: 'David Lee',
    email: 'david.lee@example.com',
    role: 'Admin',
    status: 'Active',
    lastLogin: '2024-01-15 12:10'
  },
  {
    id: 10,
    name: 'Maria Rodriguez',
    email: 'maria.rodriguez@example.com',
    role: 'User',
    status: 'Active',
    lastLogin: '2024-01-13 17:25'
  },
  {
    id: 11,
    name: 'Tom Anderson',
    email: 'tom.anderson@example.com',
    role: 'Editor',
    status: 'Pending',
    lastLogin: '2024-01-11 10:15'
  },
  {
    id: 12,
    name: 'Anna Taylor',
    email: 'anna.taylor@example.com',
    role: 'User',
    status: 'Active',
    lastLogin: '2024-01-14 09:30'
  }
];

const sampleFilters = [
  { label: 'Active', value: 'Active' },
  { label: 'Inactive', value: 'Inactive' },
  { label: 'Pending', value: 'Pending' }
];

// Basic Examples
export const Basic: Story = {
  args: {
    columns: sampleColumns,
    data: sampleData,
    showSearch: true,
    showFilters: false,
    showPagination: true,
    hoverable: true,
    itemsPerPage: 10,
    filters: [],
    rowClick: ({ row, index }: { row: TableRow, index: number }) => console.log('Row clicked:', row, 'Index:', index)
  },
};

export const WithFilters: Story = {
  args: {
    columns: sampleColumns,
    data: sampleData,
    showSearch: true,
    showFilters: true,
    showPagination: true,
    hoverable: true,
    itemsPerPage: 10,
    filters: sampleFilters,
    rowClick: ({ row, index }: { row: TableRow, index: number }) => console.log('Row clicked:', row, 'Index:', index)
  },
};

export const NoSearch: Story = {
  args: {
    columns: sampleColumns,
    data: sampleData,
    showSearch: false,
    showFilters: true,
    showPagination: true,
    hoverable: true,
    itemsPerPage: 10,
    filters: sampleFilters,
    rowClick: ({ row, index }: { row: TableRow, index: number }) => console.log('Row clicked:', row, 'Index:', index)
  },
};

export const NoPagination: Story = {
  args: {
    columns: sampleColumns,
    data: sampleData.slice(0, 5),
    showSearch: true,
    showFilters: false,
    showPagination: false,
    hoverable: true,
    itemsPerPage: 10,
    filters: [],
    rowClick: ({ row, index }: { row: TableRow, index: number }) => console.log('Row clicked:', row, 'Index:', index)
  },
};

export const EmptyState: Story = {
  args: {
    columns: sampleColumns,
    data: [],
    showSearch: true,
    showFilters: true,
    showPagination: true,
    hoverable: true,
    itemsPerPage: 10,
    filters: sampleFilters,
    rowClick: ({ row, index }: { row: TableRow, index: number }) => console.log('Row clicked:', row, 'Index:', index)
  },
};

export const NonHoverable: Story = {
  args: {
    columns: sampleColumns,
    data: sampleData,
    showSearch: true,
    showFilters: false,
    showPagination: true,
    hoverable: false,
    itemsPerPage: 10,
    filters: [],
    rowClick: ({ row, index }: { row: TableRow, index: number }) => console.log('Row clicked:', row, 'Index:', index)
  },
};

// Use Case Examples
export const UserManagement: Story = {
  render: () => ({
    template: `
      <div class="w-full">
        <h3 class="text-lg font-semibold text-gray-900 mb-4">User Management</h3>
        <app-data-table 
          [columns]="columns"
          [data]="data"
          [showSearch]="true"
          [showFilters]="true"
          [showPagination]="true"
          [itemsPerPage]="8"
          [filters]="filters"
          (rowClick)="onRowClick($event)">
        </app-data-table>
      </div>
    `,
    props: {
      columns: sampleColumns,
      data: sampleData,
      filters: sampleFilters,
      onRowClick: ({ row, index }: { row: TableRow, index: number }) => {
        console.log('User management - row clicked:', row, 'Index:', index);
        alert(`Selected user: ${row['name']} (${row['email']})`);
      }
    }
  }),
  parameters: {
    docs: {
      description: {
        story: 'Example of a user management data table with search, filters, and pagination.'
      }
    }
  }
};

export const ProductCatalog: Story = {
  render: () => ({
    template: `
      <div class="w-full">
        <h3 class="text-lg font-semibold text-gray-900 mb-4">Product Catalog</h3>
        <app-data-table 
          [columns]="columns"
          [data]="data"
          [showSearch]="true"
          [showFilters]="true"
          [showPagination]="true"
          [itemsPerPage]="6"
          [filters]="filters"
          (rowClick)="onRowClick($event)">
        </app-data-table>
      </div>
    `,
    props: {
      columns: [
        { key: 'id', label: 'SKU', sortable: true, width: '100px' },
        { key: 'name', label: 'Product Name', sortable: true },
        { key: 'category', label: 'Category', sortable: true, width: '120px' },
        { key: 'price', label: 'Price', sortable: true, width: '100px' },
        { key: 'stock', label: 'Stock', sortable: true, width: '80px' },
        { key: 'status', label: 'Status', sortable: true, width: '100px' }
      ],
      data: [
        { id: 'SKU001', name: 'Wireless Headphones', category: 'Electronics', price: '$99.99', stock: 45, status: 'In Stock' },
        { id: 'SKU002', name: 'Coffee Maker', category: 'Appliances', price: '$149.99', stock: 12, status: 'In Stock' },
        { id: 'SKU003', name: 'Running Shoes', category: 'Sports', price: '$79.99', stock: 0, status: 'Out of Stock' },
        { id: 'SKU004', name: 'Laptop Stand', category: 'Electronics', price: '$49.99', stock: 23, status: 'In Stock' },
        { id: 'SKU005', name: 'Yoga Mat', category: 'Sports', price: '$29.99', stock: 67, status: 'In Stock' },
        { id: 'SKU006', name: 'Blender', category: 'Appliances', price: '$89.99', stock: 8, status: 'Low Stock' },
        { id: 'SKU007', name: 'Smart Watch', category: 'Electronics', price: '$199.99', stock: 34, status: 'In Stock' },
        { id: 'SKU008', name: 'Tennis Racket', category: 'Sports', price: '$129.99', stock: 15, status: 'In Stock' }
      ],
      filters: [
        { label: 'In Stock', value: 'In Stock' },
        { label: 'Out of Stock', value: 'Out of Stock' },
        { label: 'Low Stock', value: 'Low Stock' }
      ],
      onRowClick: ({ row, index }: { row: TableRow, index: number }) => {
        console.log('Product catalog - row clicked:', row, 'Index:', index);
        alert(`Selected product: ${row['name']} (${row['id']})`);
      }
    }
  }),
  parameters: {
    docs: {
      description: {
        story: 'Example of a product catalog data table with different column structure.'
      }
    }
  }
};

export const OrderHistory: Story = {
  render: () => ({
    template: `
      <div class="w-full">
        <h3 class="text-lg font-semibold text-gray-900 mb-4">Order History</h3>
        <app-data-table 
          [columns]="columns"
          [data]="data"
          [showSearch]="true"
          [showFilters]="true"
          [showPagination]="true"
          [itemsPerPage]="5"
          [filters]="filters"
          (rowClick)="onRowClick($event)">
        </app-data-table>
      </div>
    `,
    props: {
      columns: [
        { key: 'orderId', label: 'Order ID', sortable: true, width: '120px' },
        { key: 'customer', label: 'Customer', sortable: true },
        { key: 'date', label: 'Order Date', sortable: true, width: '120px' },
        { key: 'amount', label: 'Amount', sortable: true, width: '100px' },
        { key: 'status', label: 'Status', sortable: true, width: '100px' },
        { key: 'payment', label: 'Payment', sortable: true, width: '100px' }
      ],
      data: [
        { orderId: 'ORD-001', customer: 'John Doe', date: '2024-01-15', amount: '$149.99', status: 'Shipped', payment: 'Credit Card' },
        { orderId: 'ORD-002', customer: 'Jane Smith', date: '2024-01-14', amount: '$89.99', status: 'Processing', payment: 'PayPal' },
        { orderId: 'ORD-003', customer: 'Mike Johnson', date: '2024-01-13', amount: '$299.99', status: 'Delivered', payment: 'Credit Card' },
        { orderId: 'ORD-004', customer: 'Sarah Wilson', date: '2024-01-12', amount: '$79.99', status: 'Cancelled', payment: 'Credit Card' },
        { orderId: 'ORD-005', customer: 'Alex Brown', date: '2024-01-11', amount: '$199.99', status: 'Shipped', payment: 'Bank Transfer' },
        { orderId: 'ORD-006', customer: 'Emma Davis', date: '2024-01-10', amount: '$129.99', status: 'Processing', payment: 'Credit Card' }
      ],
      filters: [
        { label: 'Shipped', value: 'Shipped' },
        { label: 'Processing', value: 'Processing' },
        { label: 'Delivered', value: 'Delivered' },
        { label: 'Cancelled', value: 'Cancelled' }
      ],
      onRowClick: ({ row, index }: { row: TableRow, index: number }) => {
        console.log('Order history - row clicked:', row, 'Index:', index);
        alert(`Selected order: ${row['orderId']} - ${row['customer']}`);
      }
    }
  }),
  parameters: {
    docs: {
      description: {
        story: 'Example of an order history data table with different data structure.'
      }
    }
  }
};

export const LargeDataset: Story = {
  render: () => ({
    template: `
      <div class="w-full">
        <h3 class="text-lg font-semibold text-gray-900 mb-4">Large Dataset (100+ items)</h3>
        <app-data-table 
          [columns]="columns"
          [data]="data"
          [showSearch]="true"
          [showFilters]="true"
          [showPagination]="true"
          [itemsPerPage]="15"
          [filters]="filters"
          (rowClick)="onRowClick($event)">
        </app-data-table>
      </div>
    `,
    props: {
      columns: sampleColumns,
      data: Array.from({ length: 100 }, (_, i) => ({
        id: i + 1,
        name: `User ${i + 1}`,
        email: `user${i + 1}@example.com`,
        role: ['Admin', 'User', 'Editor'][i % 3],
        status: ['Active', 'Inactive', 'Pending'][i % 3],
        lastLogin: `2024-01-${String(15 - (i % 15)).padStart(2, '0')} ${String(10 + (i % 14)).padStart(2, '0')}:${String(30 + (i % 30)).padStart(2, '0')}`
      })),
      filters: sampleFilters,
      onRowClick: ({ row, index }: { row: TableRow, index: number }) => {
        console.log('Large dataset - row clicked:', row, 'Index:', index);
      }
    }
  }),
  parameters: {
    docs: {
      description: {
        story: 'Example with a large dataset to demonstrate pagination and performance.'
      }
    }
  }
};

export const CustomItemsPerPage: Story = {
  render: () => ({
    template: `
      <div class="w-full">
        <h3 class="text-lg font-semibold text-gray-900 mb-4">Custom Items Per Page (5 items)</h3>
        <app-data-table 
          [columns]="columns"
          [data]="data"
          [showSearch]="true"
          [showFilters]="false"
          [showPagination]="true"
          [itemsPerPage]="5"
          [filters]="[]"
          (rowClick)="onRowClick($event)">
        </app-data-table>
      </div>
    `,
    props: {
      columns: sampleColumns,
      data: sampleData,
      onRowClick: ({ row, index }: { row: TableRow, index: number }) => {
        console.log('Custom items per page - row clicked:', row, 'Index:', index);
      }
    }
  }),
  parameters: {
    docs: {
      description: {
        story: 'Example with custom items per page setting.'
      }
    }
  }
};

export const InteractiveExample: Story = {
  render: () => ({
    template: `
      <div class="w-full">
        <div class="mb-4 p-4 bg-gray-50 rounded-lg">
          <h4 class="font-medium text-gray-900 mb-2">Interactive Data Table</h4>
          <div class="text-sm text-gray-600">
            <p>• Click column headers to sort</p>
            <p>• Use search to filter data</p>
            <p>• Click rows to see details</p>
            <p>• Use pagination to navigate</p>
          </div>
        </div>
        <app-data-table 
          [columns]="columns"
          [data]="data"
          [showSearch]="true"
          [showFilters]="true"
          [showPagination]="true"
          [itemsPerPage]="8"
          [filters]="filters"
          (rowClick)="onRowClick($event)">
        </app-data-table>
      </div>
    `,
    props: {
      columns: sampleColumns,
      data: sampleData,
      filters: sampleFilters,
      onRowClick: ({ row, index }: { row: TableRow, index: number }) => {
        console.log('Interactive example - row clicked:', row, 'Index:', index);
        alert(`Row ${index + 1} clicked:\n\nName: ${row['name']}\nEmail: ${row['email']}\nRole: ${row['role']}\nStatus: ${row['status']}`);
      }
    }
  }),
  parameters: {
    docs: {
      description: {
        story: 'Interactive example demonstrating all table functionality.'
      }
    }
  }
};
