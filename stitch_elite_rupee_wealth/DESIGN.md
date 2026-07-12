---
name: Aurelian Finance
colors:
  surface: '#10131c'
  surface-dim: '#10131c'
  surface-bright: '#353943'
  surface-container-lowest: '#0a0e16'
  surface-container-low: '#181c24'
  surface-container: '#1c2028'
  surface-container-high: '#262a33'
  surface-container-highest: '#31353e'
  on-surface: '#e0e2ee'
  on-surface-variant: '#d0c5af'
  inverse-surface: '#e0e2ee'
  inverse-on-surface: '#2d303a'
  outline: '#99907c'
  outline-variant: '#4d4635'
  surface-tint: '#e9c349'
  primary: '#f2ca50'
  on-primary: '#3c2f00'
  primary-container: '#d4af37'
  on-primary-container: '#554300'
  inverse-primary: '#735c00'
  secondary: '#d2c790'
  on-secondary: '#373108'
  secondary-container: '#4e471c'
  on-secondary-container: '#c0b680'
  tertiary: '#c9cedf'
  on-tertiary: '#2a303d'
  tertiary-container: '#adb3c3'
  on-tertiary-container: '#3f4553'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#ffe088'
  primary-fixed-dim: '#e9c349'
  on-primary-fixed: '#241a00'
  on-primary-fixed-variant: '#574500'
  secondary-fixed: '#efe3aa'
  secondary-fixed-dim: '#d2c790'
  on-secondary-fixed: '#201c00'
  on-secondary-fixed-variant: '#4e471c'
  tertiary-fixed: '#dde2f3'
  tertiary-fixed-dim: '#c1c6d7'
  on-tertiary-fixed: '#161c27'
  on-tertiary-fixed-variant: '#414754'
  background: '#10131c'
  on-background: '#e0e2ee'
  surface-variant: '#31353e'
typography:
  display-xl:
    fontFamily: Inter
    fontSize: 72px
    fontWeight: '800'
    lineHeight: 72px
    letterSpacing: -0.04em
  display-xl-mobile:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: '800'
    lineHeight: 48px
    letterSpacing: -0.03em
  headline-lg:
    fontFamily: Inter
    fontSize: 40px
    fontWeight: '700'
    lineHeight: 48px
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 36px
    letterSpacing: -0.02em
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 32px
    letterSpacing: 0em
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
    letterSpacing: 0em
  label-caps:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.1em
rounded:
  sm: 0.5rem
  DEFAULT: 1rem
  md: 1.5rem
  lg: 2rem
  xl: 3rem
  full: 9999px
spacing:
  container-max: 1280px
  stack-unit: 8px
  margin-desktop: 64px
  margin-mobile: 24px
  gutter: 32px
---

## Brand & Style

This design system is built for a premium fintech experience that merges the engineering precision of **Linear**, the functional elegance of **Stripe**, and the high-fidelity tactility of **Apple**. The brand personality is one of quiet luxury—it does not shout, but speaks with authority through exceptional typography and significant negative space.

The aesthetic utilizes **Glassmorphism** and **Modern Corporate** styles. It relies on a "dark mode first" philosophy, where depth is communicated through translucent layers, high-index backdrop blurs (32px+), and razor-sharp 1px borders. The goal is to evoke a sense of digital craftsmanship, stability, and exclusive access. Use "breathing room" aggressively to ensure complex financial data remains legible and prestigious.

## Colors

The palette is anchored by **Deep Dark Navy (#050810)**, providing a void-like backdrop that allows gold accents to appear luminous. 

- **Primary Gold (#D4AF37):** Used for critical actions, successful states, and brand-defining moments. 
- **Champagne Gold (#F1E5AC):** Used for subtle highlights, hover states, and secondary CTAs to provide a softer, sophisticated contrast.
- **System Navy:** Tonal variations of the background (e.g., #0A0F1E) should be used for card surfaces to create depth.
- **Functional Colors:** Use a muted emerald for gains and a desaturated crimson for losses to maintain the premium feel without clashing with the gold primary.

## Typography

This design system uses **Inter** exclusively, leaning into its utilitarian yet modern aesthetic. The hierarchy is established through extreme contrast in scale.

- **Headlines:** Must feature tight tracking (letter-spacing) to create a "locked-in," impactful look. For large hero sections, use `display-xl` with heavy weights (800+).
- **Body Text:** Uses generous leading (line-height) to facilitate readability of financial disclosures and data descriptions. 
- **Data Points:** Use tabular lining figures for all numeric values to ensure columns of currency align perfectly.
- **Labels:** Small, uppercase labels with increased letter-spacing should be used for metadata and category headers.

## Layout & Spacing

The layout is a **Fixed Grid** on desktop (12 columns) and a **Fluid Grid** on mobile (4 columns). 

- **Philosophy:** Emphasize "Vertical Rhythm" using an 8px base unit. Every element's height and margin should be a multiple of 8.
- **Whitespace:** Do not crowd elements. High-value data (like portfolio balances) should be surrounded by at least 48px of padding within its container.
- **Linear-Style Grids:** Use 1px wide, low-opacity (#FFFFFF0A) grid lines for dashboard layouts to give the UI a technical, precise feel similar to developer tools.

## Elevation & Depth

Hierarchy is achieved through **Tonal Stacking** and **Backdrop Blurs** rather than traditional drop shadows.

- **Level 0 (Background):** Deep Dark Navy (#050810).
- **Level 1 (Navigation/Sidebars):** 10% white overlay with 40px backdrop blur.
- **Level 2 (Cards/Modals):** 15% white overlay with 60px backdrop blur and a 1px "inner glow" border (white at 12% opacity).
- **Interactive Depth:** When a card is hovered, apply a subtle Gold Glow (Primary color at 20% opacity, 40px blur) behind the element to simulate light emission. 
- **Apple Influence:** Use "Inner Shadows" on buttons to create a slightly recessed, tactile feel within the glass surface.

## Shapes

The shape language is defined by **Large Radius Curves** to soften the technical navy and gold aesthetic.

- **Primary Containers:** 24px (rounded-lg) to 32px (rounded-xl) for cards and main modules.
- **Small Elements:** Buttons and input fields should follow a 12px minimum radius.
- **Continuous Curves:** Ensure all corners use "squircle" style smoothing (iOS-like curvature) for a more premium, organic appearance.

## Components

- **Buttons:** Primary CTAs use a linear gradient from **Premium Gold** to a slightly darker gold. Text should be high-contrast (Deep Navy). High-gloss finish with a subtle 1px top border to catch the light.
- **Cards:** Glassmorphic surfaces with 1px borders. Headers within cards should be separated by a 1px divider at 5% opacity.
- **Input Fields:** Darker than the card surface, recessed with an inner shadow, and a 1px border that illuminates to Premium Gold on focus.
- **Chips:** Pill-shaped with high-transparency backgrounds and Gold text for active states.
- **Lists:** No dividers between items; use vertical spacing (16px+) and hover-state background shifts to define rows.
- **Progress Bars:** Use a "Glow Trace"—the filled portion of the bar should have a subtle outer glow in gold to indicate value.