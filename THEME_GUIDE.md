# Theme Guide

This document explains how to use the global theme system for colors and fonts in the LegalLedger application.

## Overview

All colors and fonts are centralized in `src/styles/theme.scss`. To change the application's appearance, you only need to modify values in this single file.

## File Location

**Theme File:** `frontend/src/styles/theme.scss`

This file is automatically imported in `frontend/src/index.css` and available globally throughout the application.

## Usage

### Colors

All colors are defined as CSS custom properties (variables) and can be used in any SCSS file:

```scss
.my-component {
  color: var(--color-text-primary);
  background-color: var(--color-bg-primary);
  border: 1px solid var(--color-border);
}
```

### Fonts

Font families are also defined as CSS variables:

```scss
.my-text {
  font-family: var(--font-family-primary);
  font-size: var(--font-size-base);
  font-weight: var(--font-weight-medium);
}
```

## Available Theme Variables

### Primary Colors
- `--color-primary`: Main brand color (#7C3AED)
- `--color-primary-hover`: Hover state (#6D28D9)
- `--color-primary-light`: Light variant (#EDE9FE)
- `--color-primary-opacity`: With opacity (rgba(124, 58, 237, 0.1))

### Status Colors
- `--color-success`: Success color (#10B981)
- `--color-success-light`: Light variant
- `--color-success-dark`: Dark variant
- `--color-error`: Error color (#EF4444)
- `--color-error-light`: Light variant
- `--color-error-dark`: Dark variant (#DC2626)
- `--color-warning`: Warning color (#F59E0B)
- `--color-warning-light`: Light variant
- `--color-warning-dark`: Dark variant
- `--color-info`: Info color (#3B82F6)
- `--color-info-light`: Light variant
- `--color-info-dark`: Dark variant

### Text Colors
- `--color-text-primary`: Main text (#111827)
- `--color-text-secondary`: Secondary text (#6B7280)
- `--color-text-tertiary`: Tertiary text (#9CA3AF)
- `--color-text-inverse`: Inverse text (#FFFFFF)
- `--color-text-white-opacity`: White with opacity

### Background Colors
- `--color-bg-primary`: Primary background (#FFFFFF)
- `--color-bg-secondary`: Secondary background (#F9FAFB)
- `--color-bg-dark`: Dark background (#1F2937)
- `--color-bg-overlay`: Overlay background
- `--color-bg-overlay-light`: Light overlay
- `--color-bg-overlay-white`: White overlay
- `--color-bg-overlay-white-light`: Light white overlay

### Neutral Colors
- `--color-white`: Pure white (#FFFFFF)
- `--color-gray-50` through `--color-gray-900`: Gray scale

### Typography
- `--font-family-primary`: Main font stack
- `--font-family-mono`: Monospace font stack
- `--font-size-xs` through `--font-size-5xl`: Font sizes
- `--font-weight-normal` through `--font-weight-bold`: Font weights
- `--line-height-tight`, `--line-height-normal`, `--line-height-relaxed`: Line heights

## Changing Colors

To change the primary color throughout the application:

1. Open `frontend/src/styles/theme.scss`
2. Find `--color-primary: #7C3AED;`
3. Change to your desired color: `--color-primary: #YOUR_COLOR;`
4. Save the file - changes apply immediately

## Changing Fonts

To change the font family:

1. Open `frontend/src/styles/theme.scss`
2. Find `--font-family-primary`
3. Update the font stack:
   ```scss
   --font-family-primary: 'Your Font', -apple-system, BlinkMacSystemFont, sans-serif;
   ```
4. Save the file

## Best Practices

1. **Always use theme variables** - Never hardcode colors or fonts
2. **Use semantic names** - Prefer `--color-text-primary` over `--color-gray-900`
3. **Add new variables** - If you need a new color, add it to the theme file first
4. **Document additions** - Add comments when adding new theme variables

## Example: Creating a New Color

If you need a new color variant:

1. Add it to `theme.scss`:
   ```scss
   /* Custom Colors */
   --color-custom: #FF5733;
   --color-custom-light: #FF8C66;
   ```

2. Use it in your component:
   ```scss
   .my-component {
     background-color: var(--color-custom);
   }
   ```

## Migration Checklist

When updating existing components:
- [ ] Replace all hardcoded hex colors with theme variables
- [ ] Replace all hardcoded rgba/rgb colors with theme variables
- [ ] Replace all hardcoded font-family declarations with theme variables
- [ ] Test that colors still work correctly
- [ ] Verify accessibility (contrast ratios)

