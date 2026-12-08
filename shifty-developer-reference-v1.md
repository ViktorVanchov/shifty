# Shifty — Website Brand Implementation Reference
Version 1.0 · 8 November 2026

## Status and source of truth
Confirmed: Shifty; Signature Purple #7047EB; Warm Off-White #FAF9F6; Deep Purple #35205F; a very subtle pink touch.
Existing accent proposal: Soft Pink #F4B6D2.
Proposed by this handoff (not previously approved): Manrope, supporting semantic colors, typography sizes, spacing, layout and component rules.
Final logo choice is pending. The two existing PNG concepts have transparent backgrounds and rendered texture. Some viewers show a green preview backdrop; that is not part of the brand. Do not use them as production logos; do not sample their colors. Green is not part of the brand palette.

## Proposed design tokens
Exact hex is canonical. For Tailwind v4 projects using OKLCH, convert these exact values accurately rather than approximating or copying the current preview values. Keep all values in the global design-token layer; reference semantic names in controls.

```css
:root {
  --background: #FAF9F6;
  --foreground: #35205F;
  --card: #FFFFFF;
  --card-foreground: #35205F;
  --popover: #FFFFFF;
  --popover-foreground: #35205F;
  --primary: #7047EB;
  --primary-foreground: #FAF9F6;
  --primary-hover: #5D36D1;
  --primary-pressed: #4F2BB7;
  --secondary: #F0EBFA;
  --secondary-foreground: #35205F;
  --muted: #F0EBFA;
  --muted-foreground: #655A78;
  --accent: #F4B6D2;
  --accent-foreground: #35205F;
  --border: #E6E0EC;
  --input: #857593;
  --ring: #7047EB;
  --success: #166534;
  --success-background: #EDF7EF;
  --warning: #854D0E;
  --warning-background: #FFF7DF;
  --destructive: #B42318;
  --destructive-foreground: #FFFFFF;
  --destructive-background: #FFF0EE;
  --disabled-background: #E6E0EC;
  --disabled-foreground: #655A78;
  --font-sans: 'Manrope', system-ui, sans-serif;
  --radius-control: 6px;
  --radius-card: 8px;
  --shadow-popover: 0 4px 20px rgb(53 32 95 / 10%);
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-6: 24px;
  --space-8: 32px;
  --space-12: 48px;
  --space-16: 64px;
}
/* Optional dark-surface scope, not an approved full dark theme. */
.brand-dark-surface {
  background: #35205F;
  color: #FAF9F6;
}
```

For Tailwind v4, register each role under `@theme inline` (e.g. `--color-primary: var(--primary)`), then use semantic classes such as `bg-primary text-primary-foreground`. Use the same approach for hover/pressed colors. Components must not duplicate literal colors.
The PDF is primarily a light-theme specification; a complete dark mode needs separate token and contrast review. Do not inherit a generic blue/slate dark theme.

## Color usage and accessibility
Suggested composition: 70% off-white/light surfaces, 20% deep-purple content, 8% signature-purple emphasis, no more than roughly 2% pink. These are visual targets, not quotas.
Border #E6E0EC is decorative only. Use #857593 for essential input boundaries, and signature purple for visible keyboard focus. Status colors are functional exceptions to the brand palette.

| Foreground | Background | Contrast | Normal text AA |
|---|---|---:|---|
| #35205F | #FAF9F6 | 13.09:1 | Pass |
| #FAF9F6 | #7047EB | 5.26:1 | Pass |
| #7047EB | #FAF9F6 | 5.26:1 | Pass |
| #35205F | #F4B6D2 | 8.19:1 | Pass |
| #F4B6D2 | #FAF9F6 | 1.60:1 | Fail |

Normal text requires 4.5:1, large text 3:1, essential control boundaries and state indicators 3:1 against adjacent colors. Never use color as the sole status signal. Signature purple on deep purple does not pass normal-text AA. Off-white primary labels pass on purple; pink labels on off-white fail. Verify actual rendered states, not just swatches.

## Typography
Proposed family: Manrope (SIL Open Font License). Self-host WOFF2 with `font-display: swap`; include the font's license in distribution. Include Latin Extended and Cyrillic if the site ships those languages. No font binaries are included in this handoff.

| Role | Desktop | Mobile | Weight | Line-height |
|---|---:|---:|---:|---:|
| Page title | 40px | 32px | 700 | 1.2 |
| Section heading | 28px | 24px | 700 | 1.25 |
| Card heading | 20px | 20px | 600 | 1.3 |
| Body | 16px | 16px | 400 | 1.5 |
| Button/label | 14px | 14px | 600 | 1.4 |
| Secondary/caption | 12px | 12px | 500 | 1.5 |

Use sentence case, zero letter-spacing, and reading lines about 45–75 characters. Do not size fonts with viewport-width units. Allow wrapping and 200% zoom. Use tabular numbers for comparable numeric data if supported.

## Logo production requirements
Do not select a logo on behalf of the owner. Once selected, recreate as clean vector artwork and export primary lockup, icon, wordmark, reversed and monochrome variants. Supply SVG, editable source, transparent PNG at 1x/2x/3x, 16/32px favicon, 180px touch icon and 192/512px app icons. Verify small-size legibility; a simplified favicon may need separate approval.
Clear space: 25% of icon height on each side of lockup; wordmark-only clear space equals half the height of its “i” stem.
Minimum icon 24px (prefer 32px); minimum full lockup 120px wide (header 144–176px preferred). Always preserve aspect ratio. No recoloring, shadows, gradients, rotation or green backdrop.
Use the approved full-color mark on off-white and approved reversed artwork on deep purple. The wordmark is custom artwork, not text typed in Manrope. Treat decorative duplicate logos as empty-alt images; a home link must have an accessible name.

## Layout
4px base; scale 4/8/12/16/24/32/48/64. Max content width 1200px. Gutters: 16px below 768px, 24px at 768–1023px, 32px at 1024px and above.
Below 768px use one column; 768–1023px up to two; 1024px+ up to three comparable cards. Stack earlier if content needs it. Cards use 8px radius and 16px mobile / 24px desktop padding. Controls use 6px radius and 44px minimum height. Sections remain unframed; no cards within cards. Never suppress overflow to conceal a broken layout. Reflow at 320px.

## Components and states
- Primary Button: primary/primary-foreground, hover primary-hover, pressed primary-pressed; loading preserves width; disabled uses disabled tokens and native behavior. Use the existing shared Button component.
- Secondary Button: off-white surface, purple border and label. Focus remains visible.
- Focus: 2px signature-purple outline/ring with 2px offset on light surfaces; use off-white on deep-purple surfaces.
- Inputs: visible labels, 44px+ height, input boundary token. Errors use destructive boundary plus associated text (`aria-describedby`, `aria-invalid`). Placeholders are not labels.
- Shift cards: role, venue, location, date/time, and compensation when supplied. Use explicit “View shift” action; avoid nested interactive controls. Never invent rates or claim sample content is live data.
- Navigation: active state uses purple plus an underline or shape. Important destinations have text labels. Header logo links home.
- Feedback: success/warning/error text + icon; announce asynchronous results through appropriate live regions. No unimplemented verification badges.
- Dialogs: named, keyboard-operable, focus trapped while open, focus returned on close. Respect existing shared components.
- Empty/loading/error states: concise status and relevant recovery action; never fabricate data.

## Photography, icons and motion
Use licensed real hospitality photography with credible venues and visible work. Obtain required consent. Avoid generic corporate stock, heavy purple tints and obscured workplaces. A consistent Lucide outline family is proposed: 20–24px, 1.5–2px strokes. Icon-only controls need accessible names and tooltips.
Motion: 120–180ms hover/selection; 180–240ms dialogs. Animate transform or opacity. Respect `prefers-reduced-motion`; no looping background effects behind text, and pause controls for longer motion.

## Voice
Friendly, direct and respectful. “Browse shifts”, “Post a shift”, “View applications”, “Your application was sent.” Avoid guarantees about pay, availability, verification or hiring speed unless supported by actual functionality. Both marketplace sides share one identity.

## QA and approval gates
1. Approve the final logo; obtain production assets.
2. Approve proposed typography and supporting UI rules.
3. Check exact core colors; eliminate the green preview background.
4. Test keyboard navigation, focus, labels and screen-reader feedback.
5. Check AA contrast for all states; no pink-on-off-white text.
6. Check 320px, 768px, 1024px and 1440px widths, long content and 200% zoom.
7. Check font coverage and load behavior; validate SVG/PNG dimensions and transparency.
8. Review actual worker and venue workflows; this handoff does not implement or promise backend capabilities.

The PDF and this reference form the handoff. Original logo images remain concept references in the project; no production vector assets are supplied.
