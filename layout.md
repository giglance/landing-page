# Giglance Web UI Layout & Style Guide

This document outlines the complete UI style system, typography, color palette, component tokens, interactions, and accessibility rules used in the Giglance landing page. It is designed so an LLM or engineer can reproduce the same style consistently across admin and product frontends.

## 1. Design Principles
- Modern, inclusive, trustworthy aesthetics
- Clean layouts, strong contrast, easy-to-scan content
- Subtle motion, respectful of performance and accessibility
- Dark/light mode with user preference persistence
- Consistent spacing, radii, shadows, and typography scale

## 2. Typography
- Primary stack:
  - "Segoe UI Variable", "Segoe UI", -apple-system, BlinkMacSystemFont, "Inter", "Helvetica Neue", Arial, "Noto Sans", "Liberation Sans", sans-serif
- Headings:
  - H1: text-4xl sm:text-5xl font-bold tracking-tight
  - H2: text-3xl font-semibold tracking-tight
  - H3: text-xl font-semibold
- Body:
  - Base: text-neutral-900 dark:text-neutral-100 on white/dark backgrounds
  - Secondary: text-neutral-700 dark:text-neutral-300
  - Muted: text-neutral-600 dark:text-neutral-400
- Usage:
  - Titles use strong contrast and tight tracking
  - Descriptions use muted text colors for readability
  - Lists use neutral-800 dark:neutral-200 for emphasis

## 3. Color Palette & Tokens
- Brand:
  - Tailwind token: bg-brand / text-brand (mapped via tailwind config or CSS variables)
  - Visual intent: vibrant blue-indigo range for trust and clarity
- Neutral (light mode):
  - Backgrounds: bg-white, bg-neutral-50
  - Borders: border-neutral-200/300
  - Text: text-neutral-900 (primary), text-neutral-700 (secondary), text-neutral-600 (muted)
- Neutral (dark mode):
  - Backgrounds: dark:bg-neutral-900 / dark:bg-neutral-950
  - Borders: dark:border-neutral-700/800
  - Text: dark:text-neutral-100 (primary), dark:text-neutral-300 (secondary), dark:text-neutral-400 (muted)
- Status colors:
  - Success: text-emerald-700, icon text-emerald-600
  - Warning: text-amber-700
  - Error: text-red-600

Note: The classes `bg-brand` and `text-brand` are used across the project. Ensure Tailwind theme or CSS variables define these (e.g., `--brand: #3b82f6` or similar). Example mapping:

```ts
// tailwind.config.ts (example)
export default {
  theme: {
    extend: {
      colors: {
        brand: '#3b82f6', // adjust to match logo palette
      },
    },
  },
}
```

## 4. Spacing, Radii, Shadows
- Spacing scale:
  - Section padding: py-20; container gap: gap-6 / gap-8 / gap-10 / gap-12
  - Grid: responsive with sm:, md:, lg: columns and consistent gap sizes
- Radii:
  - Cards and buttons: rounded-xl / rounded-2xl
  - Large decorative: rounded-[48px]
- Shadows:
  - Soft elevation: shadow-soft (custom utility or Tailwind shadow-md)
  - Hover elevation: hover:shadow-md

## 5. Layout
- Page scaffolding:
  - Container: mx-auto max-w-7xl px-6
  - Header: sticky top-0, backdrop-blur, border bottom
  - Footer: border top
- Hero section:
  - Background: image + gradient overlays
  - Decorative blobs using bg-brand/10–20 with blur effects
- Grids:
  - Hero: md:grid-cols-12 (content 7, visual 5)
  - Features: 1–3 cols for MVP, 1–4 cols for Future
  - Why section: 3 columns on md+

## 6. Components & Patterns

### 6.1 Buttons
- Primary CTA:
  - Classes: inline-flex items-center rounded-xl px-5 py-3 bg-brand text-white hover:bg-brand/90 hover:text-white focus:text-white transition-colors shadow-soft
  - Contrast rule: White text on brand background in light mode; same in hover and focus
- Secondary CTA:
  - Classes: bg-white text-neutral-900 border border-neutral-200 hover:bg-neutral-100 shadow-soft
  - Dark mode: dark:bg-neutral-800 dark:text-neutral-100 dark:border-neutral-700 dark:hover:bg-neutral-700
- Disabled:
  - Apply `opacity-60 cursor-not-allowed` and show spinner where applicable

### 6.2 Inputs
- Email field:
  - Classes: rounded-xl border border-neutral-300 bg-white px-4 py-3 text-neutral-900 placeholder-neutral-500 focus:outline-none shadow-soft
  - Dark mode: dark:bg-neutral-900 dark:text-neutral-100 dark:placeholder-neutral-400 dark:border-neutral-700

### 6.3 Cards
- Base:
  - Classes: rounded-2xl bg-white border border-neutral-200 p-6 shadow-soft hover:shadow-md
  - Dark mode: dark:bg-neutral-900 dark:border-neutral-800

### 6.4 Badges (App Stores – Coming Soon)
- Placement: Under hero CTAs for visibility
- Apple App Store:
  - Button style: bg-black text-white, rounded-xl, disabled
  - Label: “Coming Soon” chip (bg-white text-black)
  - aria-label: “Download on the App Store (Coming Soon)”
- Google Play:
  - Button style: bg-black text-white, rounded-xl, disabled
  - Triangle icon with multi-color gradient approximation
  - Label: “Coming Soon” chip (bg-white text-black)
  - aria-label: “Get it on Google Play (Coming Soon)”

### 6.5 Toasts & Dialogs
- Toasts (sonner):
  - Success: toast.success with short title and description
  - Error: toast.error with clear reason and action guidance
  - Invalid email: concise guidance to correct input
- Success Dialog:
  - Title: “You’re on the list!”
  - Description: “Thanks for joining the Giglance waitlist. We’ll keep you updated.”
  - Uses shadcn dialog components

## 7. Dark/Light Mode
- Mechanism:
  - html element toggles `dark` class
  - Persisted in localStorage key `theme`
  - Initial value respects `prefers-color-scheme`
- Colors:
  - Switch to neutral-900/950 backgrounds and neutral-100 text
  - Borders move from neutral-200/300 to neutral-700/800
- Controls:
  - Nav toggle button with sun/moon icons (stroke currentColor)

## 8. Icons
- Inline SVGs
- `stroke="currentColor"` or `fill="currentColor"` to inherit text color
- Stroke width typically `2` with rounded caps/joins for friendly look

## 9. Accessibility
- Contrast:
  - Ensure button text color never matches background color (white on brand in light mode)
  - Use strong contrast on badges and CTAs
- Labels:
  - Use aria-labels on App Store/Play buttons
  - `sr-only` labels for form controls
- Focus:
  - Maintain visible hover/focus states on interactive elements
- Live regions:
  - `aria-live="polite"` for submission status text

## 10. Motion
- Subtle decorative animations in hero (e.g., animate-floaty/animate-shine)
- Respect user preferences:
  - Avoid critical content depending on motion
  - Keep CPU-friendly animations

## 11. Assets
- Primary logo (header, footer): `public/assets/giglance (1).png`
- Secondary logo (hero card only): `public/assets/Logo design for Gigl.png`
- Hero background image: `public/assets/hero-banner-giglance.jpg`
- About illustration: `public/assets/about-illustration-giglance.png`

## 12. Section Overview & Required Classes

### Header
- sticky, backdrop-blur, border, logo + brand name
- Link colors: neutral with hover to stronger contrast

### Hero
- Title + description
- CTAs with white text on brand in light mode
- App Store & Google Play “Coming Soon” badges (disabled)

### About
- Two-column grid: narrative + values/benefits summary card

### Features
- MVP cards: Title, description, 3 bullets
- Future cards: Title, description, 3 bullets
- Consistent card styling and icon usage

### Why Giglance
- 3 cards: Vendors, Customers, Society
- Bulleted benefits with clear wording

### Waitlist
- Email form with validation
- Submit button: spinner on loading, disabled state
- Toasts + success dialog

### Footer
- Single primary logo and simple link set

## 13. Implementation Notes (for Admin/Product)
- Reuse container pattern: `mx-auto max-w-7xl px-6`
- Keep consistent spacing (gap-6/8/10/12) and radii (rounded-xl/2xl)
- Use the same button/component tokens to maintain visual language
- Preserve dark mode toggling and color usage
- Define and use `brand` in Tailwind theme or CSS variables to match landing page

## 14. Example Snippets

### Primary Button
```html
<a class="inline-flex items-center rounded-xl px-5 py-3 bg-brand text-white hover:bg-brand/90 hover:text-white focus:text-white transition-colors shadow-soft">
  Join Waitlist
</a>
```

### Card
```html
<div class="rounded-2xl bg-white border border-neutral-200 p-6 shadow-soft hover:shadow-md dark:bg-neutral-900 dark:border-neutral-800">
  <!-- content -->
</div>
```

### Input
```html
<input class="rounded-xl border border-neutral-300 bg-white px-4 py-3 text-neutral-900 placeholder-neutral-500 focus:outline-none shadow-soft dark:bg-neutral-900 dark:text-neutral-100 dark:placeholder-neutral-400 dark:border-neutral-700" />
```

### Dark Mode Toggle (HTML-level)
```js
document.documentElement.classList.toggle('dark', isDark);
localStorage.setItem('theme', isDark ? 'dark' : 'light');
```

## 15. Brand Palette Guidance
- Choose a `brand` hex that harmonizes with the Giglance logo
  - Recommended starting point: `#3b82f6` (Tailwind blue-500)
  - Adjust to your official brand blue if available
- Gradients and blobs should use low-opacity brand tints (e.g., brand/10, brand/20)

---

Use this guide verbatim to initialize admin and product frontends. Ensure the Tailwind theme extends `colors.brand` or define CSS `--brand` and map utilities so `bg-brand` and `text-brand` render consistently across all apps.