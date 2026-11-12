# Design System - v1.2 Workspace Redesign

**Status**: Foundation specification for v1.2 implementation  
**Date**: 2026-11-12

## Design Philosophy

**Mature, calm, precise, focused, editorial, and highly interactive.**

- Clean, structured, restrained
- Spacious but efficient
- Strong typography with clear hierarchy
- Subtle interaction feedback
- Thoughtful use of color
- Excellent reading experience
- Learning-first interface

### What to Avoid
- Exaggerated AI gradients
- Large blue-purple glowing areas
- Excessive glass morphism
- Cards everywhere
- Excessive rounded corners
- Meaningless animations
- Decorative icons without purpose
- Nested panels
- ChatGPT Clone aesthetic

## Typography

### Scale
```css
--dt-text-xs: 11px;      /* Metadata, captions */
--dt-text-sm: 12px;      /* Secondary text, labels */
--dt-text-base: 13px;    /* Body text (current) */
--dt-text-md: 14px;      /* Emphasized body */
--dt-text-lg: 16px;      /* Subheadings */
--dt-text-xl: 18px;      /* Section titles */
--dt-text-2xl: 22px;     /* Page titles */
--dt-text-3xl: 28px;     /* Hero titles */
```

### Line Heights
```css
--dt-leading-tight: 1.3;   /* Titles */
--dt-leading-snug: 1.4;    /* Subheadings */
--dt-leading-normal: 1.6;  /* Body (current) */
--dt-leading-relaxed: 1.7; /* Long-form reading */
```

### Font Weights
```css
--dt-weight-normal: 400;
--dt-weight-medium: 550;   /* Labels, emphasis */
--dt-weight-semibold: 600; /* Headings */
--dt-weight-bold: 650;     /* Strong emphasis */
```

### Usage
- **Page title**: 2xl / tight / semibold
- **Section title**: xl / snug / semibold
- **Card title**: md / snug / medium
- **Body text**: base / normal / normal
- **Label**: sm / normal / medium
- **Caption**: xs / normal / normal

## Spacing

### Scale (based on 4px grid)
```css
--dt-space-1: 4px;
--dt-space-2: 8px;
--dt-space-3: 12px;
--dt-space-4: 16px;
--dt-space-5: 20px;
--dt-space-6: 24px;
--dt-space-7: 28px;
--dt-space-8: 32px;
--dt-space-10: 40px;
--dt-space-12: 48px;
--dt-space-16: 64px;
```

### Layout Spacing
- **Tight**: space-2 (8px) - Inline elements, icon gaps
- **Compact**: space-3 (12px) - Related items
- **Default**: space-4 (16px) - Standard gap
- **Comfortable**: space-6 (24px) - Section padding
- **Spacious**: space-8 (32px) - Page padding
- **Separated**: space-10+ - Major sections

## Colors

### Existing Tokens (Keep)
Already defined in `styles.ts`:
- `--dt-bg`, `--dt-surface`, `--dt-sunken`
- `--dt-border`, `--dt-border-strong`
- `--dt-text`, `--dt-muted`
- `--dt-accent`, `--dt-on-accent`
- `--dt-brand`, `--dt-brand-ink`, `--dt-brand-soft`, `--dt-brand-line`
- `--dt-good`, `--dt-warn`, `--dt-stop`
- State colors: `--dt-st-*` (7 variants)

### Additional Tokens Needed
```css
--dt-text-light: color-mix(in srgb, var(--dt-text) 70%, transparent);
--dt-surface-raised: var(--dt-bg); /* Cards on surface */
--dt-focus-ring: var(--dt-brand);
--dt-hover-bg: color-mix(in srgb, var(--dt-brand) 6%, var(--dt-bg));
```

## Borders & Radius

### Border Widths
```css
--dt-border-width: 1px;
--dt-border-width-thick: 1.5px;
--dt-border-width-heavy: 2px;
```

### Border Radius
```css
--dt-radius-sm: 6px;     /* Small elements, tags */
--dt-radius: 10px;       /* Default (current) */
--dt-radius-lg: 12px;    /* Cards, panels */
--dt-radius-xl: 16px;    /* Large containers */
--dt-radius-full: 9999px; /* Pills, avatars */
```

## Shadows

Minimal, purposeful elevation:

```css
--dt-shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.04);
--dt-shadow: 0 2px 4px rgba(0, 0, 0, 0.06);
--dt-shadow-md: 0 4px 8px rgba(0, 0, 0, 0.08);
--dt-shadow-lg: 0 8px 16px rgba(0, 0, 0, 0.1);
```

Usage:
- **sm**: Subtle card lift
- **default**: Dropdown menus
- **md**: Modal dialogs
- **lg**: Overlays, popovers

## Components

### Buttons

#### Primary
- Background: `--dt-accent`
- Text: `--dt-on-accent`
- Padding: 10px 16px
- Border radius: `--dt-radius`
- Font: medium weight, base size
- Hover: brightness(0.93)

#### Secondary
- Background: `--dt-bg`
- Border: 1px solid `--dt-border-strong`
- Text: `--dt-text`
- Hover: background `--dt-surface`, border `--dt-brand-line`

#### Ghost
- Background: transparent
- Text: `--dt-brand-ink`
- Underline on hover

### Cards

```css
.dt-card {
  background: var(--dt-bg);
  border: 1px solid var(--dt-border);
  border-radius: var(--dt-radius-lg);
  padding: var(--dt-space-6);
}

.dt-card-raised {
  background: var(--dt-surface-raised);
  box-shadow: var(--dt-shadow-sm);
}

.dt-card-interactive:hover {
  border-color: var(--dt-brand-line);
  background: var(--dt-hover-bg);
}
```

### Inputs

```css
.dt-input {
  width: 100%;
  padding: 10px 12px;
  border: 1px solid var(--dt-border-strong);
  border-radius: var(--dt-radius);
  background: var(--dt-bg);
  color: var(--dt-text);
  font: inherit;
}

.dt-input:focus {
  outline: 2px solid var(--dt-focus-ring);
  outline-offset: 2px;
  border-color: var(--dt-brand);
}
```

### Pills/Tags

```css
.dt-pill {
  display: inline-flex;
  align-items: center;
  gap: var(--dt-space-1);
  padding: 4px 10px;
  border-radius: var(--dt-radius-full);
  font-size: var(--dt-text-xs);
  font-weight: var(--dt-weight-medium);
  border: 1px solid var(--dt-border);
  background: var(--dt-surface);
}
```

### Empty States

```css
.dt-empty {
  padding: var(--dt-space-12) var(--dt-space-6);
  text-align: center;
  color: var(--dt-muted);
}

.dt-empty-icon {
  margin: 0 auto var(--dt-space-4);
  opacity: 0.5;
}
```

## Layout Patterns

### Page Structure
```
┌─────────────────────────────────────┐
│ Header                              │
│ - Title, actions                    │
├─────────────────────────────────────┤
│                                     │
│ Main Content                        │
│ - Max width: 900-1200px            │
│ - Padding: space-6 to space-8      │
│                                     │
└─────────────────────────────────────┘
```

### Two-Column Layout
```
┌──────────────┬──────────────────────┐
│ Navigation   │ Content              │
│ 280-320px    │ flex-1               │
│              │                      │
└──────────────┴──────────────────────┘
```

### Card Grid
```css
.dt-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: var(--dt-space-4);
}
```

## Interaction States

### Focus
- Outline: 2px solid `--dt-focus-ring`
- Offset: 2px
- Never remove focus styles

### Hover
- Background: `--dt-hover-bg` or lighter
- Border: `--dt-brand-line`
- Cursor: pointer
- Transition: 150ms ease

### Active/Pressed
- Slightly darker background
- No transform (avoid scale effects)

### Disabled
- Opacity: 0.5
- Cursor: not-allowed
- No hover effects

## Transitions

Subtle, purposeful motion:

```css
--dt-transition-fast: 100ms ease;
--dt-transition: 150ms ease;
--dt-transition-slow: 250ms ease;
```

**Use for**:
- Background color changes
- Border color changes
- Opacity changes

**Don't use for**:
- Layout shifts
- Size changes
- Decorative effects

## Accessibility

### Color Contrast
- Body text: 5:1 minimum (WCAG AA)
- State colors: 5:1+ against background
- Interactive elements: Clear focus indicators

### Keyboard Navigation
- Logical tab order
- Skip links where appropriate
- Arrow keys for lists/grids
- Escape to close modals/dialogs

### Screen Readers
- Semantic HTML
- ARIA labels where needed
- Live regions for dynamic updates
- No content in `::before`/`::after` that should be read

## Responsive Breakpoints

```css
--dt-bp-sm: 640px;
--dt-bp-md: 768px;
--dt-bp-lg: 1024px;
--dt-bp-xl: 1280px;
```

### Mobile-First Approach
1. Base styles for mobile (320px+)
2. Tablet adjustments (768px+)
3. Desktop enhancements (1024px+)

## Implementation Notes

### CSS Organization
1. Tokens defined on `.dtx-*` root classes
2. Component styles modular
3. No global pollution
4. Fallbacks for non-DSH environments

### Dark Mode
All tokens already support light/dark via `body[data-ds-dark-theme]`.
New tokens must follow the same pattern.

### Performance
- Avoid expensive properties (filter, backdrop-filter)
- Use `transform` and `opacity` for animations
- Minimize repaints
- Keep specificity low

## Next Steps

1. Implement extended tokens in styles.ts
2. Create component showcase page
3. Update existing components to use new scale
4. Document component usage patterns
5. Verify accessibility compliance
