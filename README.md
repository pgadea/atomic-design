# Atomic Lab - Enhanced Button & Label Components

Modern, accessible button and label components built with Angular, Tailwind CSS, and Angular Material design principles.

## Features

### 🎨 **Button Component Features**

#### **Multiple Variants**
- **Primary**: Blue solid button for main actions
- **Secondary**: Gray button for secondary actions
- **Outline**: Transparent with colored border
- **Ghost**: Minimal styling with hover effects
- **Danger**: Red button for destructive actions
- **Success**: Green button for positive actions
- **Warning**: Yellow button for cautionary actions

#### **Size Options**
- **Small** (`sm`): Compact buttons
- **Medium** (`md`): Default size
- **Large** (`lg`): Prominent buttons
- **Extra Large** (`xl`): Hero buttons

#### **Interactive States**
- **Loading**: Animated spinner with disabled state
- **Disabled**: Visual feedback for unavailable actions
- **Hover**: Smooth transitions and elevation
- **Active**: Scale animation on click
- **Focus**: Accessible focus rings

#### **Icon Support**
- Left or right icon positioning
- Built-in icon library (Heroicons style)
- Responsive icon sizing
- Loading spinner integration

### 🏷️ **Label Component Features**

#### **Multiple Variants**
- **Default**: Standard dark text
- **Primary**: Blue text for emphasis
- **Secondary**: Gray text for secondary information
- **Success**: Green text for positive states
- **Warning**: Yellow text for cautionary states
- **Danger**: Red text for error states
- **Info**: Blue text for informational states

#### **Size Options**
- **Extra Small** (`xs`): Compact labels
- **Small** (`sm`): Small labels
- **Medium** (`md`): Default size
- **Large** (`lg`): Prominent labels
- **Extra Large** (`xl`): Hero labels

#### **Font Weights**
- **Normal** (`normal`): Regular weight
- **Medium** (`medium`): Default weight
- **Semibold** (`semibold`): Emphasized weight
- **Bold** (`bold`): Strong emphasis

#### **Interactive States**
- **Required**: Red asterisk indicator
- **Optional**: Gray "(optional)" text
- **Disabled**: Muted appearance
- **Error**: Red text with error icon
- **Helper Text**: Contextual information

### ♿ **Accessibility Features**
- ARIA labels and states
- Keyboard navigation support
- Screen reader friendly
- High contrast support
- Focus management
- WCAG 2.1 AA compliant

## Usage

### Button Component

#### Basic Button
```html
<app-button 
  label="Click me" 
  variant="primary" 
  (pressed)="onClick()">
</app-button>
```

#### Button with Icon
```html
<app-button 
  label="Download" 
  icon="download" 
  variant="outline" 
  (pressed)="onDownload()">
</app-button>
```

#### Loading State
```html
<app-button 
  label="Saving..." 
  [loading]="isSaving" 
  variant="success" 
  (pressed)="onSave()">
</app-button>
```

#### Different Sizes
```html
<app-button label="Small" size="sm" variant="primary"></app-button>
<app-button label="Medium" size="md" variant="primary"></app-button>
<app-button label="Large" size="lg" variant="primary"></app-button>
<app-button label="Extra Large" size="xl" variant="primary"></app-button>
```

#### Full Width Button
```html
<app-button 
  label="Full Width Button" 
  [fullWidth]="true" 
  variant="primary">
</app-button>
```

### Label Component

#### Basic Label
```html
<app-label 
  text="Email Address" 
  variant="default">
</app-label>
```

#### Required Field
```html
<app-label 
  text="Password" 
  variant="default" 
  [required]="true"
  helperText="Must be at least 8 characters long.">
</app-label>
```

#### Error State
```html
<app-label 
  text="Username" 
  variant="danger" 
  [required]="true"
  errorText="Username is already taken.">
</app-label>
```

#### Different Sizes and Weights
```html
<app-label text="Small Label" size="sm" weight="normal"></app-label>
<app-label text="Large Label" size="lg" weight="bold"></app-label>
```

#### Form Integration
```html
<div class="space-y-2">
  <app-label 
    text="Full Name" 
    for="fullName"
    variant="default" 
    [required]="true"
    helperText="Enter your full legal name.">
  </app-label>
  <input 
    type="text" 
    id="fullName"
    class="w-full px-3 py-2 border border-gray-300 rounded-md">
</div>
```

## Component APIs

### Button Component

#### Inputs

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `label` | `string` | `'Click'` | Button text |
| `type` | `'button' \| 'submit' \| 'reset'` | `'button'` | HTML button type |
| `variant` | `ButtonVariant` | `'primary'` | Visual style variant |
| `size` | `ButtonSize` | `'md'` | Button size |
| `disabled` | `boolean` | `false` | Disabled state |
| `loading` | `boolean` | `false` | Loading state |
| `fullWidth` | `boolean` | `false` | Full width layout |
| `icon` | `string` | `undefined` | Icon name |
| `iconPosition` | `'left' \| 'right'` | `'left'` | Icon position |

#### Outputs

| Event | Type | Description |
|-------|------|-------------|
| `pressed` | `EventEmitter<MouseEvent>` | Fired when button is clicked |

### Label Component

#### Inputs

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `text` | `string` | `'Label'` | Label text |
| `for` | `string` | `undefined` | Associated form control ID |
| `variant` | `LabelVariant` | `'default'` | Visual style variant |
| `size` | `LabelSize` | `'md'` | Label size |
| `weight` | `LabelWeight` | `'medium'` | Font weight |
| `required` | `boolean` | `false` | Required field indicator |
| `disabled` | `boolean` | `false` | Disabled state |
| `optional` | `boolean` | `false` | Optional field indicator |
| `helperText` | `string` | `undefined` | Helper text below label |
| `errorText` | `string` | `undefined` | Error text below label |
| `showAsterisk` | `boolean` | `true` | Show required asterisk |

### Types

```typescript
type ButtonVariant = 
  | 'primary' 
  | 'secondary' 
  | 'outline' 
  | 'ghost' 
  | 'danger' 
  | 'success' 
  | 'warning';

type ButtonSize = 'sm' | 'md' | 'lg' | 'xl';

type LabelVariant = 
  | 'default' 
  | 'primary' 
  | 'secondary' 
  | 'success' 
  | 'warning' 
  | 'danger' 
  | 'info';

type LabelSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

type LabelWeight = 'normal' | 'medium' | 'semibold' | 'bold';
```

## Available Icons

The button component includes a built-in icon library with common icons:

- `plus`, `minus`, `check`, `x`
- `arrow-right`, `arrow-left`
- `download`, `upload`
- `trash`, `edit`, `eye`
- `heart`, `star`, `search`
- `menu`, `close`, `settings`

## Styling

Both components use Tailwind CSS for styling with custom SCSS animations:

- **Smooth transitions** for all interactive states
- **Scale animations** on active state
- **Elevation changes** on hover
- **Loading spinner** animation
- **Focus rings** for accessibility
- **Error state animations** for labels

## Design Principles

### Angular Material Integration
- Follows Material Design color system
- Consistent spacing and typography
- Accessible color contrast ratios
- Standardized interaction patterns

### Tailwind CSS Benefits
- Utility-first approach
- Responsive design out of the box
- Consistent spacing scale
- Easy customization
- Small bundle size

### Accessibility Features
- WCAG 2.1 AA compliant
- Keyboard navigation support
- Screen reader announcements
- High contrast mode support
- Focus management
- ARIA attributes and roles

## Development

### Prerequisites
- Node.js 18+
- Angular 20+
- Tailwind CSS 3.4+

### Installation
```bash
npm install
```

### Development Server
```bash
npm start
```

### Build
```bash
npm run build
```

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## License

MIT License - see LICENSE file for details.
