# PrepNAce Design System

PrepNAce uses a calm, academic visual language: deep green as the primary color, gold as a restrained accent, white/light neutral surfaces, readable charcoal text, a bookish serif for headings, and space rather than lines to separate content. Quality bar: it should read like a well-kept exer## Source Files

- `src/styles/global.css` - Tailwind v4 tokens, `@font-face`, type scale, buttons, links, fields and the pen-mark highlight.
- `src/styles/article.css` - long-form reading (blog posts and legal pages).
- `src/layouts/Layout.astro` / `Meta.astro` - shell, skip link, font preloads, `theme-color`, SEO and dark-mode boot script.
- `src/assets/js/main.js` - theme toggle only. Menu and dropdown logic lives in `Header.astro`.

## Color Tokens

Name colours by job. These tokens flip under `html.dark`, so components use `bg-surface`, `text-ink`, etc. without `dark:` variants.

| Token | Light | Dark | Job |
| --- | --- | --- | --- |
| `--color-bg` | `#f5f7f6` | `#0b1a14` | Page ground |
| `--color-surface` | `#ffffff` | `#12251c` | Panels, header (raised = lighter in dark) |
| `--color-band` | `#e7efea` | `#0f2119` | Alternate section ground, hover fills |
| `--color-ink` | `#17211c` | `#e6eee9` | Text and headings (15.4:1 / 15.2:1) |
| `--color-ink-muted` | `#4b5a52` | `#a7b8ae` | Secondary text (6.8:1 / 8.6:1) |
| `--color-line` | `#d5ddd8` | `#24392e` | Quiet separators in lists/tables only |
| `--color-field` | `#7d8c84` | `#5d7568` | Form and button borders (3.5:1 / 3.2:1) |
| `--color-brand` | `#14543b` | `#8fcbad` | Main action fill (on-brand text 8.9:1 / 9.7:1) |
| `--color-brand-text` | `#14543b` | `#8fcbad` | Rare brand-coloured text |
| `--color-accent` | `#d3a943` | same | Gold: pen mark, current-nav marker, logo "N" |
| `--color-focus` | `#14543b` | `#e0bf68` | Focus rings |
| `--color-footer` | `#14543b` | `#0f3324` | Footer ground (text 7.4:1) |

Green marks the main action on a screen (primary buttons) and the footer; headings, links and icons are neutral ink. Gold is never a fill.

## Typography And Layout

- Headings: Literata (self-hosted, `public/fonts/`), a serif drawn for long reading on screens.
- Body/UI: Atkinson Hyperlegible, drawn for legibility (distinct Il1/O0), which suits students reading questions and numbers.
- Scale classes: `.t-display`, `.t-h1`, `.t-h2`, `.t-h3`, `.t-lead`, `.t-body`, `.t-small`. Body is 17px; nothing readable under 14px.
- Buttons: `.btn` + `.btn-primary` / `.btn-secondary` (44px min height). Links: `.link`. Inputs: `.field`.
- Radii: 6px controls, 12px panels.
- Highlight idea: `.pen-mark`, a hand-drawn gold underline like a tutor marking a phrase. At most once per screen.
- Do not use eyebrow labels, middot metadata rows, thick side borders, decorative numbering, gradients or same-size card grids. Separate with space and background changes.

## Dark Mode And Motion

Dark mode is class-based and stored in `localStorage` under `dark_mode`. There is no scroll-reveal library. Motion is limited to 150–250ms hover/press transitions and the mobile menu sheet, and all of it is removed under `prefers-reduced-motion`.

isting reveal attributes sparingly and respect `prefers-reduced-motion`. CSS should handle simple state changes; do not add a frontend framework for small interactions.

## Components

Reuse the existing Astro component system where practical:

- `components/ui/Logo.astro` renders the logo mark and PrepNAce wordmark (`tone="light"` for the green footer).
- `components/ui/ComingSoon.astro` renders the consistent unavailable state.
- `components/cards/BlogCard.astro` and `components/sections/BlogSection.astro` render MDX blog content.
- `components/sections/Header.astro` reads menu data from `src/config/site.js` and supports keyboard/mobile dropdowns.
- `components/sections/Footer.astro` reads products and configured social URLs from the same config.

Use semantic HTML, labeled inputs, visible keyboard focus, accessible disclosure controls and proper external link `rel` attributes.
