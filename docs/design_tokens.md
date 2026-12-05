# MaazHub Design Tokens

> [!NOTE]
> **Verification Status:** Tokens verified against all 5 reference images in `references/` (`1796472321317_image.png` through `1796472357063_image.png`) and implemented in `src/styles/globals.css`. Near-black `#0B0B0B` canvas, `#151515` card surfaces, `#262626` borders, `#C6F135` lime accents, `20px`/`24px` card radii, `14px` inputs, and pill buttons match the reference visual language.

## Color Palette (Dark Theme Only)

| Token Name | CSS Variable | Tailwind Utility / Theme Token | Hex Value | Usage |
| :--- | :--- | :--- | :--- | :--- |
| Background | `--bg` | `bg-bg` / `bg-background` | `#0B0B0B` | Main page canvas |
| Card Surface | `--surface` | `bg-surface` / `bg-card` | `#151515` | Default card and panel background |
| Raised Surface | `--surface-raised` | `bg-surface-raised` / `bg-secondary` | `#1C1C1C` | Elevated inputs, popovers, hover surfaces |
| Border | `--border` | `border-border` | `#262626` | Card outlines, dividers, inputs |
| Accent Lime | `--accent` | `bg-lime` / `text-lime` / `bg-primary` | `#C6F135` | Primary buttons, active filters, focus rings |
| Accent Hover | `--accent-hover` | `hover:bg-lime-hover` | `#D4FF4A` | Hover state on accent buttons |
| Text on Accent | `--on-accent` | `text-on-lime` / `text-primary-foreground` | `#0B0B0B` | Text and icons placed on lime backgrounds |
| Text Primary | `--text-primary` | `text-text-primary` / `text-foreground` | `#FFFFFF` | Headings and primary copy |
| Text Secondary | `--text-secondary` | `text-text-secondary` / `text-muted-foreground` | `#A3A3A3` | Metadata, secondary labels, descriptions |
| Text Muted | `--text-muted` | `text-text-muted` | `#737373` | Captions, placeholders, disabled states |
| Success Green | `--success` | `text-success` / `bg-success` | `#22C55E` | In-stock indicators, delivery confirmations |
| Danger Red | `--danger` | `text-danger` / `bg-danger` / `bg-destructive` | `#EF4444` | Validation errors, destructive actions |
| Rating Star | `--rating` | `text-rating` / `fill-rating` | `#C6F135` | Product rating stars (lime alias) |

## Typography

- **Font Family:** `'Poppins', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif` (`--font-sans` / `font-sans`), loaded via Google Fonts in `index.html` (`400`, `500`, `600`, `700`).

| Role | Token | Size | Line Height |
| :--- | :--- | :--- | :--- |
| Display | `text-display` | `2.25rem` (`36px`) | `1.15` |
| Heading 1 | `text-h1` | `1.875rem` (`30px`) | `1.2` |
| Heading 2 | `text-h2` | `1.5rem` (`24px`) | `1.25` |
| Heading 3 | `text-h3` | `1.125rem` (`18px`) | `1.35` |
| Body | `text-body` | `0.9375rem` (`15px`) | `1.5` |
| Caption | `text-caption` | `0.8125rem` (`13px`) | `1.45` |

## Border Radii

| Token | CSS Variable | Tailwind Class | Value | Usage |
| :--- | :--- | :--- | :--- | :--- |
| Card | `--radius-card` | `rounded-card` | `20px` | Standard product & content cards |
| Large Card | `--radius-card-lg` | `rounded-card-lg` | `24px` | Hero banners, checkout summary panels, sheets |
| Input | `--radius-input` | `rounded-input` | `14px` | Search fields, form inputs, select triggers |
| Pill | `--radius-pill` | `rounded-pill` / `rounded-full` | `9999px` | Primary/outline/dark buttons, filter chips, badges |

## Spacing Scale

Base unit `4px`:
- `--space-1`: `4px` (`0.25rem`)
- `--space-2`: `8px` (`0.5rem`)
- `--space-3`: `12px` (`0.75rem`)
- `--space-4`: `16px` (`1rem`)
- `--space-5`: `20px` (`1.25rem`)
- `--space-6`: `24px` (`1.5rem`)
- `--space-8`: `32px` (`2rem`)
- `--space-10`: `40px` (`2.5rem`)
- `--space-12`: `48px` (`3rem`)
- `--space-16`: `64px` (`4rem`)
