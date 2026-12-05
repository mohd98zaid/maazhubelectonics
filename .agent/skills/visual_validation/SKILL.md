---
name: visual_validation
description: Validate a rendered route in the browser against a reference image across mobile, tablet, and desktop widths.
---

# Visual Validation

1. Start the Vite dev server and confirm the target route renders without console or runtime errors.
2. Open the route in the browser and capture screenshots at `390px`, `768px`, and `1440px` viewport widths.
3. Compare each screenshot region-by-region (header/nav, hero/filters, grids/cards, footer/tab bar, spacing, typography, and colors) against the matching image in `references/`.
4. Write a concise mismatch list covering layout, alignment, spacing, contrast, and responsive grid column counts.
5. Fix the listed mismatches in components or page layout using theme tokens only.
6. Repeat steps 2–5 up to 3 iterations until no material discrepancies remain, then attach the final screenshots in your summary.
