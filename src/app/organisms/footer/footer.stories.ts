import type { Meta, StoryObj } from '@storybook/angular';
import { FooterComponent, FooterSection, FooterLink } from './footer';

const meta: Meta<FooterComponent> = {
  title: 'Organisms/Footer',
  component: FooterComponent,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: `
# Footer Component

A comprehensive footer component with company information, navigation links, social media links, and legal information. Built with Tailwind CSS for consistent styling and accessibility.

## Features
- **Company Information**: Company name, description, and branding
- **Navigation Sections**: Multiple sections with organized links
- **Social Media Links**: Icons for popular social platforms
- **Legal Links**: Privacy policy, terms of service, etc.
- **Responsive Design**: Adapts to different screen sizes
- **Accessibility**: Proper ARIA labels and keyboard navigation
- **Customizable**: Configurable sections, links, and styling

## Usage
\`\`\`html
<app-footer 
  [companyName]="companyName"
  [description]="description"
  [sections]="sections"
  [socialLinks]="socialLinks"
  [legalLinks]="legalLinks">
</app-footer>
\`\`\`
        `
      }
    }
  },
  tags: ['autodocs'],
  argTypes: {
    companyName: {
      control: 'text',
      description: 'Name of the company'
    },
    description: {
      control: 'text',
      description: 'Brief description of the company'
    },
    sections: {
      control: 'object',
      description: 'Array of footer navigation sections'
    },
    socialLinks: {
      control: 'object',
      description: 'Array of social media links'
    },
    legalLinks: {
      control: 'object',
      description: 'Array of legal links'
    }
  },
};

export default meta;
type Story = StoryObj<FooterComponent>;

// Sample data
const sampleSections: FooterSection[] = [
  {
    title: 'Product',
    links: [
      { label: 'Features', url: '/features' },
      { label: 'Pricing', url: '/pricing' },
      { label: 'Documentation', url: '/docs' },
      { label: 'API Reference', url: '/api' },
      { label: 'Changelog', url: '/changelog' }
    ]
  },
  {
    title: 'Company',
    links: [
      { label: 'About Us', url: '/about' },
      { label: 'Careers', url: '/careers' },
      { label: 'Blog', url: '/blog' },
      { label: 'Press', url: '/press' },
      { label: 'Contact', url: '/contact' }
    ]
  },
  {
    title: 'Support',
    links: [
      { label: 'Help Center', url: '/help' },
      { label: 'Community', url: '/community' },
      { label: 'Status', url: '/status' },
      { label: 'Security', url: '/security' },
      { label: 'Report Bug', url: '/bug-report' }
    ]
  },
  {
    title: 'Resources',
    links: [
      { label: 'Tutorials', url: '/tutorials' },
      { label: 'Guides', url: '/guides' },
      { label: 'Templates', url: '/templates' },
      { label: 'Integrations', url: '/integrations' },
      { label: 'Partners', url: '/partners' }
    ]
  }
];

const sampleSocialLinks: FooterLink[] = [
  { label: 'Facebook', url: 'https://facebook.com' },
  { label: 'Twitter', url: 'https://twitter.com' },
  { label: 'LinkedIn', url: 'https://linkedin.com' },
  { label: 'Instagram', url: 'https://instagram.com' }
];

const sampleLegalLinks: FooterLink[] = [
  { label: 'Privacy Policy', url: '/privacy' },
  { label: 'Terms of Service', url: '/terms' },
  { label: 'Cookie Policy', url: '/cookies' },
  { label: 'GDPR', url: '/gdpr' }
];

// Basic Examples
export const Default: Story = {
  args: {
    companyName: 'Atomic Design System',
    description: 'A comprehensive design system built with Angular and Tailwind CSS, following atomic design principles for scalable and maintainable UI components.',
    sections: sampleSections,
    socialLinks: sampleSocialLinks,
    legalLinks: sampleLegalLinks
  },
};

export const Minimal: Story = {
  args: {
    companyName: 'Simple Company',
    description: 'A simple company with minimal footer content.',
    sections: [],
    socialLinks: [],
    legalLinks: []
  },
};

export const NoSocial: Story = {
  args: {
    companyName: 'Tech Startup',
    description: 'A technology startup focused on innovation and growth.',
    sections: sampleSections.slice(0, 2),
    socialLinks: [],
    legalLinks: sampleLegalLinks
  },
};

export const NoLegal: Story = {
  args: {
    companyName: 'Creative Agency',
    description: 'A creative agency specializing in digital design and branding.',
    sections: sampleSections.slice(0, 3),
    socialLinks: sampleSocialLinks,
    legalLinks: []
  },
};

export const SingleSection: Story = {
  args: {
    companyName: 'Small Business',
    description: 'A small business with limited navigation options.',
    sections: [sampleSections[0]],
    socialLinks: sampleSocialLinks.slice(0, 2),
    legalLinks: sampleLegalLinks.slice(0, 2)
  },
};

// Use Case Examples
export const Ecommerce: Story = {
  render: () => ({
    template: `
      <app-footer 
        [companyName]="companyName"
        [description]="description"
        [sections]="sections"
        [socialLinks]="socialLinks"
        [legalLinks]="legalLinks">
      </app-footer>
    `,
    props: {
      companyName: 'ShopEasy',
      description: 'Your one-stop destination for quality products at affordable prices. Shop with confidence and enjoy fast, reliable delivery.',
      sections: [
        {
          title: 'Shop',
          links: [
            { label: 'Categories', url: '/categories' },
            { label: 'New Arrivals', url: '/new' },
            { label: 'Best Sellers', url: '/bestsellers' },
            { label: 'Sale', url: '/sale' },
            { label: 'Gift Cards', url: '/gift-cards' }
          ]
        },
        {
          title: 'Customer Service',
          links: [
            { label: 'Contact Us', url: '/contact' },
            { label: 'Shipping Info', url: '/shipping' },
            { label: 'Returns', url: '/returns' },
            { label: 'Size Guide', url: '/size-guide' },
            { label: 'FAQ', url: '/faq' }
          ]
        },
        {
          title: 'Account',
          links: [
            { label: 'My Account', url: '/account' },
            { label: 'Order History', url: '/orders' },
            { label: 'Wishlist', url: '/wishlist' },
            { label: 'Rewards', url: '/rewards' },
            { label: 'Newsletter', url: '/newsletter' }
          ]
        }
      ],
      socialLinks: [
        { label: 'Facebook', url: 'https://facebook.com/shopeasy' },
        { label: 'Instagram', url: 'https://instagram.com/shopeasy' },
        { label: 'Twitter', url: 'https://twitter.com/shopeasy' }
      ],
      legalLinks: [
        { label: 'Privacy Policy', url: '/privacy' },
        { label: 'Terms of Service', url: '/terms' },
        { label: 'Refund Policy', url: '/refunds' }
      ]
    }
  }),
  parameters: {
    docs: {
      description: {
        story: 'Example of an e-commerce website footer with shopping-focused navigation.'
      }
    }
  }
};

export const SaaS: Story = {
  render: () => ({
    template: `
      <app-footer 
        [companyName]="companyName"
        [description]="description"
        [sections]="sections"
        [socialLinks]="socialLinks"
        [legalLinks]="legalLinks">
      </app-footer>
    `,
    props: {
      companyName: 'CloudFlow',
      description: 'Streamline your workflow with our cloud-based project management platform. Collaborate, organize, and deliver projects with ease.',
      sections: [
        {
          title: 'Product',
          links: [
            { label: 'Features', url: '/features' },
            { label: 'Pricing', url: '/pricing' },
            { label: 'Integrations', url: '/integrations' },
            { label: 'API', url: '/api' },
            { label: 'Mobile Apps', url: '/mobile' }
          ]
        },
        {
          title: 'Resources',
          links: [
            { label: 'Documentation', url: '/docs' },
            { label: 'Help Center', url: '/help' },
            { label: 'Tutorials', url: '/tutorials' },
            { label: 'Webinars', url: '/webinars' },
            { label: 'Blog', url: '/blog' }
          ]
        },
        {
          title: 'Company',
          links: [
            { label: 'About Us', url: '/about' },
            { label: 'Careers', url: '/careers' },
            { label: 'Press', url: '/press' },
            { label: 'Partners', url: '/partners' },
            { label: 'Contact', url: '/contact' }
          ]
        }
      ],
      socialLinks: [
        { label: 'LinkedIn', url: 'https://linkedin.com/company/cloudflow' },
        { label: 'Twitter', url: 'https://twitter.com/cloudflow' },
        { label: 'YouTube', url: 'https://youtube.com/cloudflow' }
      ],
      legalLinks: [
        { label: 'Privacy Policy', url: '/privacy' },
        { label: 'Terms of Service', url: '/terms' },
        { label: 'Security', url: '/security' },
        { label: 'Compliance', url: '/compliance' }
      ]
    }
  }),
  parameters: {
    docs: {
      description: {
        story: 'Example of a SaaS company footer with product and resource-focused navigation.'
      }
    }
  }
};

export const Blog: Story = {
  render: () => ({
    template: `
      <app-footer 
        [companyName]="companyName"
        [description]="description"
        [sections]="sections"
        [socialLinks]="socialLinks"
        [legalLinks]="legalLinks">
      </app-footer>
    `,
    props: {
      companyName: 'TechBlog',
      description: 'Stay updated with the latest technology trends, tutorials, and insights from industry experts.',
      sections: [
        {
          title: 'Categories',
          links: [
            { label: 'Web Development', url: '/category/web-dev' },
            { label: 'Mobile Apps', url: '/category/mobile' },
            { label: 'AI & Machine Learning', url: '/category/ai' },
            { label: 'DevOps', url: '/category/devops' },
            { label: 'Design', url: '/category/design' }
          ]
        },
        {
          title: 'Community',
          links: [
            { label: 'Newsletter', url: '/newsletter' },
            { label: 'Discord', url: '/discord' },
            { label: 'Contributors', url: '/contributors' },
            { label: 'Guest Posts', url: '/guest-posts' },
            { label: 'Events', url: '/events' }
          ]
        },
        {
          title: 'Resources',
          links: [
            { label: 'Free Tools', url: '/tools' },
            { label: 'Templates', url: '/templates' },
            { label: 'Cheat Sheets', url: '/cheatsheets' },
            { label: 'Books', url: '/books' },
            { label: 'Courses', url: '/courses' }
          ]
        }
      ],
      socialLinks: [
        { label: 'Twitter', url: 'https://twitter.com/techblog' },
        { label: 'LinkedIn', url: 'https://linkedin.com/company/techblog' },
        { label: 'YouTube', url: 'https://youtube.com/techblog' },
        { label: 'GitHub', url: 'https://github.com/techblog' }
      ],
      legalLinks: [
        { label: 'Privacy Policy', url: '/privacy' },
        { label: 'Terms of Use', url: '/terms' },
        { label: 'Cookie Policy', url: '/cookies' }
      ]
    }
  }),
  parameters: {
    docs: {
      description: {
        story: 'Example of a blog website footer with content-focused navigation.'
      }
    }
  }
};

export const Portfolio: Story = {
  render: () => ({
    template: `
      <app-footer 
        [companyName]="companyName"
        [description]="description"
        [sections]="sections"
        [socialLinks]="socialLinks"
        [legalLinks]="legalLinks">
      </app-footer>
    `,
    props: {
      companyName: 'Alex Johnson',
      description: 'Freelance designer and developer creating beautiful, functional digital experiences.',
      sections: [
        {
          title: 'Work',
          links: [
            { label: 'Portfolio', url: '/portfolio' },
            { label: 'Case Studies', url: '/case-studies' },
            { label: 'Process', url: '/process' },
            { label: 'Testimonials', url: '/testimonials' }
          ]
        },
        {
          title: 'Services',
          links: [
            { label: 'Web Design', url: '/services/web-design' },
            { label: 'Development', url: '/services/development' },
            { label: 'Branding', url: '/services/branding' },
            { label: 'Consulting', url: '/services/consulting' }
          ]
        }
      ],
      socialLinks: [
        { label: 'Dribbble', url: 'https://dribbble.com/alexjohnson' },
        { label: 'Behance', url: 'https://behance.net/alexjohnson' },
        { label: 'LinkedIn', url: 'https://linkedin.com/in/alexjohnson' },
        { label: 'Instagram', url: 'https://instagram.com/alexjohnson' }
      ],
      legalLinks: [
        { label: 'Privacy Policy', url: '/privacy' },
        { label: 'Terms of Service', url: '/terms' }
      ]
    }
  }),
  parameters: {
    docs: {
      description: {
        story: 'Example of a portfolio website footer with work and service-focused navigation.'
      }
    }
  }
};

export const NonProfit: Story = {
  render: () => ({
    template: `
      <app-footer 
        [companyName]="companyName"
        [description]="description"
        [sections]="sections"
        [socialLinks]="socialLinks"
        [legalLinks]="legalLinks">
      </app-footer>
    `,
    props: {
      companyName: 'Green Earth Foundation',
      description: 'Dedicated to environmental conservation and sustainable living. Join us in making a positive impact on our planet.',
      sections: [
        {
          title: 'Get Involved',
          links: [
            { label: 'Volunteer', url: '/volunteer' },
            { label: 'Donate', url: '/donate' },
            { label: 'Fundraise', url: '/fundraise' },
            { label: 'Events', url: '/events' },
            { label: 'Partnerships', url: '/partnerships' }
          ]
        },
        {
          title: 'Our Impact',
          links: [
            { label: 'Projects', url: '/projects' },
            { label: 'Success Stories', url: '/success-stories' },
            { label: 'Annual Report', url: '/annual-report' },
            { label: 'Research', url: '/research' },
            { label: 'Awards', url: '/awards' }
          ]
        },
        {
          title: 'Learn',
          links: [
            { label: 'About Climate Change', url: '/climate-change' },
            { label: 'Sustainability Tips', url: '/sustainability' },
            { label: 'Educational Resources', url: '/education' },
            { label: 'News & Updates', url: '/news' },
            { label: 'Blog', url: '/blog' }
          ]
        }
      ],
      socialLinks: [
        { label: 'Facebook', url: 'https://facebook.com/greenearth' },
        { label: 'Instagram', url: 'https://instagram.com/greenearth' },
        { label: 'Twitter', url: 'https://twitter.com/greenearth' },
        { label: 'YouTube', url: 'https://youtube.com/greenearth' }
      ],
      legalLinks: [
        { label: 'Privacy Policy', url: '/privacy' },
        { label: 'Terms of Use', url: '/terms' },
        { label: 'Financial Reports', url: '/financials' },
        { label: 'Tax Information', url: '/tax-info' }
      ]
    }
  }),
  parameters: {
    docs: {
      description: {
        story: 'Example of a non-profit organization footer with impact and involvement-focused navigation.'
      }
    }
  }
};

export const ResponsiveExample: Story = {
  render: () => ({
    template: `
      <div class="min-h-screen bg-gray-50">
        <div class="p-8">
          <h1 class="text-2xl font-bold text-gray-900 mb-4">Responsive Footer Example</h1>
          <p class="text-gray-600 mb-8">This example shows how the footer adapts to different screen sizes. Try resizing your browser window to see the responsive behavior.</p>
        </div>
        <app-footer 
          [companyName]="companyName"
          [description]="description"
          [sections]="sections"
          [socialLinks]="socialLinks"
          [legalLinks]="legalLinks">
        </app-footer>
      </div>
    `,
    props: {
      companyName: 'Responsive Design Co.',
      description: 'Creating beautiful, responsive websites that work perfectly on all devices and screen sizes.',
      sections: sampleSections,
      socialLinks: sampleSocialLinks,
      legalLinks: sampleLegalLinks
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
