# Component Structure Documentation

This document outlines the advanced component architecture used in the LegalLedger frontend application.

## Architecture Overview

The project follows **Atomic Design Principles** combined with a **feature-based organization** for maximum reusability and maintainability.

## Folder Structure

```
src/
├── components/
│   ├── atoms/              # Smallest reusable components
│   │   ├── Button/
│   │   │   ├── Button.tsx
│   │   │   ├── Button.module.css
│   │   │   └── index.ts
│   │   ├── Input/
│   │   ├── Toggle/
│   │   ├── Logo/
│   │   ├── Link/
│   │   └── index.ts        # Barrel export
│   │
│   ├── molecules/          # Combinations of atoms
│   │   ├── SocialButton/
│   │   ├── Divider/
│   │   └── index.ts
│   │
│   ├── organisms/          # Complex components
│   │   ├── LoginForm/
│   │   ├── TestimonialSection/
│   │   └── index.ts
│   │
│   ├── layouts/            # Layout components
│   │   ├── SplitLayout/
│   │   └── index.ts
│   │
│   └── index.ts            # Main barrel export
│
├── pages/                  # Page-level components
│   ├── Login/
│   │   ├── Login.tsx
│   │   ├── Login.module.css
│   │   └── index.ts
│   └── index.ts
│
├── styles/                 # Global styles
│   ├── theme.css          # CSS variables & design tokens
│   └── reset.css          # CSS reset
│
├── hooks/                  # Custom React hooks
├── contexts/               # React Context providers
├── services/               # API services
├── utils/                  # Utility functions
└── types/                  # TypeScript type definitions
```

## Component Categories

### Atoms
**Purpose**: Smallest, most basic UI elements that cannot be broken down further.

**Components**:
- `Button` - Reusable button with variants (primary, secondary, outline, ghost)
- `Input` - Form input with label, error, and helper text support
- `Toggle` - Switch/toggle component
- `Logo` - Application logo component
- `Link` - Styled link component

**Characteristics**:
- Highly reusable
- No business logic
- Minimal dependencies
- Self-contained styling

### Molecules
**Purpose**: Simple combinations of atoms that form more complex UI elements.

**Components**:
- `SocialButton` - Button with social provider icons (Google, Microsoft, Apple)
- `Divider` - Horizontal divider with optional text

**Characteristics**:
- Composed of atoms
- Still relatively simple
- May have some basic interactivity

### Organisms
**Purpose**: Complex components that combine molecules and atoms to form distinct sections of the interface.

**Components**:
- `LoginForm` - Complete login form with validation
- `TestimonialSection` - Testimonial display with image and quote

**Characteristics**:
- Composed of molecules and atoms
- May contain business logic
- Form distinct sections of UI

### Layouts
**Purpose**: High-level layout components that structure page-level content.

**Components**:
- `SplitLayout` - Two-panel split layout (used for login page)

**Characteristics**:
- Structure and positioning
- May contain multiple organisms
- Page-level organization

## Design System

### Theme Variables
All design tokens are defined in `src/styles/theme.css` using CSS custom properties:

- **Colors**: Primary, secondary, neutral, status colors
- **Typography**: Font families, sizes, weights, line heights
- **Spacing**: Consistent spacing scale
- **Border Radius**: Standardized corner radius values
- **Shadows**: Elevation system
- **Transitions**: Animation timing
- **Z-index**: Layering system

### Styling Approach
- **CSS Modules**: Each component has its own `.module.css` file
- **CSS Variables**: Theme values are accessed via CSS custom properties
- **Scoped Styles**: Component styles are scoped to prevent conflicts
- **Responsive**: Mobile-first responsive design

## Component Patterns

### Component Structure
Each component follows this structure:

```
ComponentName/
├── ComponentName.tsx      # Component logic
├── ComponentName.module.css # Component styles
└── index.ts               # Barrel export
```

### TypeScript
- All components are fully typed
- Props interfaces exported for reuse
- Forward refs used where appropriate

### Accessibility
- Semantic HTML
- ARIA attributes where needed
- Keyboard navigation support
- Focus management

## Usage Examples

### Using Atoms
```tsx
import { Button, Input } from '@/components';

<Button variant="primary" size="lg" fullWidth>
  Click Me
</Button>

<Input
  label="Email"
  type="email"
  placeholder="Enter email"
  fullWidth
/>
```

### Using Molecules
```tsx
import { SocialButton, Divider } from '@/components';

<SocialButton provider="google" fullWidth>
  Continue with Google
</SocialButton>

<Divider text="OR" />
```

### Using Organisms
```tsx
import { LoginForm } from '@/components';

<LoginForm
  onSubmit={handleLogin}
  onGoogleLogin={handleGoogleLogin}
  isLoading={isLoading}
/>
```

### Using Layouts
```tsx
import { SplitLayout } from '@/components';

<SplitLayout
  left={<TestimonialSection {...props} />}
  right={<LoginForm {...props} />}
/>
```

## Best Practices

1. **Reusability First**: Always consider if a component can be reused before creating a new one
2. **Single Responsibility**: Each component should have one clear purpose
3. **Composition Over Inheritance**: Build complex components by composing simpler ones
4. **Props Interface**: Always export props interfaces for type safety
5. **Barrel Exports**: Use index.ts files for clean imports
6. **CSS Modules**: Use CSS modules to scope styles
7. **Accessibility**: Always consider accessibility when building components
8. **Documentation**: Document complex components with JSDoc comments

## Adding New Components

1. Create component folder in appropriate category (atom/molecule/organism)
2. Create component file with TypeScript
3. Create CSS module file
4. Create index.ts for exports
5. Export from parent index.ts (atoms/index.ts, etc.)
6. Update main components/index.ts if needed

## Future Enhancements

- [ ] Storybook integration for component documentation
- [ ] Unit tests for components
- [ ] Visual regression testing
- [ ] Component playground
- [ ] Design tokens export for other tools

