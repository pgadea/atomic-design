# Atomic Lab ⚛️

A comprehensive showcase of enhanced atomic UI components built with Angular, Tailwind CSS, and Angular Material design principles.

## 🚀 Features

### Enhanced Button Component
- **7 Variants**: Primary, Secondary, Outline, Ghost, Danger, Success, Warning
- **4 Sizes**: Small, Medium, Large, Extra Large
- **Interactive States**: Loading, Disabled, Full Width
- **Icon Support**: Left/Right icons with 20+ built-in icons
- **Accessibility**: Full ARIA support, keyboard navigation
- **Animations**: Smooth transitions and loading spinners

### Enhanced Label Component
- **7 Variants**: Default, Primary, Secondary, Success, Warning, Danger, Info
- **5 Sizes**: Extra Small, Small, Medium, Large, Extra Large
- **4 Weights**: Normal, Medium, Semibold, Bold
- **Interactive States**: Required, Optional, Disabled, Error
- **Helper Text**: Contextual information and error messages
- **Accessibility**: Proper ARIA attributes and screen reader support

### Enhanced Input Component
- **4 Variants**: Default, Outline, Filled, Underline
- **4 Sizes**: Small, Medium, Large, Extra Large
- **Interactive States**: Success, Warning, Error, Disabled, Readonly
- **Icon Integration**: Left/right icons with proper spacing
- **Advanced Features**: Clearable, password toggle, helper text
- **Form Integration**: ControlValueAccessor implementation
- **Accessibility**: Full ARIA support and validation states

### Enhanced Icon Component
- **7 Variants**: Default, Primary, Secondary, Success, Warning, Danger, Info
- **7 Sizes**: Extra Small to 3XL
- **3 Styles**: Outline, Solid, Duotone
- **Rich Animations**: Spin, Pulse, Bounce, Shake, Flip, Rotate
- **100+ Icons**: Comprehensive icon library across multiple categories
- **Interactive**: Clickable icons with hover effects
- **Accessibility**: Proper ARIA labels and roles

## 🛠️ Components

### Main App Component (`app-root`)
The primary showcase component that demonstrates all atomic components with comprehensive examples and interactive demos.

### App Copy Component (`app-copy`)
A simplified copy of the main app component with basic button variants and interactive demo functionality.

## 📦 Installation

```bash
# Clone the repository
git clone <repository-url>
cd atomic-lap

# Install dependencies
npm install

# Start development server
npm start

# Build for production
npm run build
```

## 🎯 Usage Examples

### Button Component
```html
<!-- Basic button -->
<app-button label="Click me" variant="primary" (pressed)="onClick()"></app-button>

<!-- Button with icon -->
<app-button 
  label="Download" 
  icon="download" 
  variant="outline" 
  (pressed)="onDownload()">
</app-button>

<!-- Loading button -->
<app-button 
  label="Saving..." 
  [loading]="isSaving" 
  variant="success" 
  (pressed)="onSave()">
</app-button>
```

### Label Component
```html
<!-- Basic label -->
<app-label text="Email Address" variant="default"></app-label>

<!-- Required field -->
<app-label 
  text="Password" 
  [required]="true"
  helperText="Must be at least 8 characters">
</app-label>

<!-- Error state -->
<app-label 
  text="Username" 
  variant="danger"
  errorText="Username is already taken">
</app-label>
```

### Input Component
```html
<!-- Basic input -->
<app-input 
  placeholder="Enter your name" 
  (valueChange)="onNameChange($event)">
</app-input>

<!-- Input with icon -->
<app-input 
  placeholder="Search..." 
  leftIcon="search"
  [clearable]="true"
  (valueChange)="onSearch($event)">
</app-input>

<!-- Password input -->
<app-input 
  type="password"
  placeholder="Enter password"
  leftIcon="lock"
  [showPasswordToggle]="true"
  (valueChange)="onPasswordChange($event)">
</app-input>
```

### Icon Component
```html
<!-- Basic icon -->
<app-icon name="home" variant="primary"></app-icon>

<!-- Animated icon -->
<app-icon 
  name="settings" 
  [spin]="true" 
  variant="info">
</app-icon>

<!-- Clickable icon -->
<app-icon 
  name="edit" 
  [clickable]="true" 
  variant="success">
</app-icon>
```

## 🎨 Design System

### Color Palette
- **Primary**: Blue (#3b82f6)
- **Secondary**: Gray (#6b7280)
- **Success**: Green (#10b981)
- **Warning**: Yellow (#f59e0b)
- **Danger**: Red (#ef4444)
- **Info**: Cyan (#06b6d4)

### Typography
- **Font Family**: System fonts with Tailwind CSS defaults
- **Font Weights**: Normal (400), Medium (500), Semibold (600), Bold (700)
- **Font Sizes**: Responsive scale from xs to 3xl

### Spacing
- **Consistent**: 4px base unit system
- **Responsive**: Mobile-first approach
- **Flexible**: Tailwind CSS spacing utilities

## ♿ Accessibility Features

### ARIA Support
- Proper `aria-label` attributes
- `aria-describedby` for helper text
- `aria-invalid` for error states
- `aria-required` for required fields
- `aria-live` for dynamic content

### Keyboard Navigation
- Full keyboard support for all interactive elements
- Focus indicators with high contrast
- Logical tab order
- Escape key support for modals

### Screen Reader Support
- Semantic HTML structure
- Descriptive text for icons
- Status announcements
- Error message announcements

## 🌐 Browser Support

- **Modern Browsers**: Chrome, Firefox, Safari, Edge (latest 2 versions)
- **Mobile**: iOS Safari, Chrome Mobile
- **Accessibility**: Screen readers, keyboard navigation
- **Progressive Enhancement**: Graceful degradation for older browsers

## 🔧 Development

### Project Structure
```
src/
├── app/
│   ├── atoms/           # Atomic components
│   │   ├── button/      # Button component
│   │   ├── label/       # Label component
│   │   ├── input/       # Input component
│   │   └── icon/        # Icon component
│   ├── molecules/       # Molecular components (future)
│   ├── app.component.*  # Main app component
│   └── app-copy.component.* # App copy component
├── styles.css          # Global styles
└── main.ts            # Application entry point
```

### Build Commands
```bash
# Development
npm start              # Start dev server
npm run build          # Build for production
npm run test           # Run tests
npm run lint           # Run linter
```

### Code Style
- **TypeScript**: Strict mode enabled
- **Angular**: Latest version with standalone components
- **Tailwind CSS**: Utility-first approach
- **ESLint**: Enforced code quality
- **Prettier**: Consistent formatting

## 📝 Recent Updates

### Build Fixes (Latest)
- ✅ Fixed `maxlength` and `minlength` attribute binding issues
- ✅ Restored complete app component functionality
- ✅ Created AppCopy component as requested
- ✅ Cleaned up old copy files
- ✅ All components now build successfully

### Component Enhancements
- ✅ Enhanced all atomic components with comprehensive theming
- ✅ Added 100+ icons to the icon library
- ✅ Implemented full accessibility support
- ✅ Added interactive animations and states
- ✅ Created comprehensive demo showcase

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- **Angular Team**: For the excellent framework
- **Tailwind CSS**: For the utility-first CSS framework
- **Material Design**: For design principles and guidelines
- **Heroicons**: For the comprehensive icon library inspiration
