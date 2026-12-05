---
name: design_from_image
description: Build a MaazHub page systematically from a visual reference image using reusable components and theme tokens.
---

# Design From Image

1. Inspect the target reference image in `references/` and list every page section from top to bottom.
2. Verify colors, spacing, radii, and typography against `src/styles/globals.css` and `docs/design_tokens.md` without hardcoding values.
3. Identify all reusable components required (e.g., `ProductCard`, `PriceTag`, `RatingStars`, filter controls, layout bars) and check whether they already exist in `src/components/common` or `src/components/layout`.
4. Build or extend the reusable components first (one component per file, PascalCase, typed props, barrel-exported) using mock data shapes from `src/data/`.
5. Assemble the page in `src/pages/` using the reusable components, ensuring responsive behavior at `390px`, `768px`, and `1440px` (mobile bottom tab bar + 2-column grid; desktop sticky navbar + 4-column grid).
6. Run `visual_validation` to screenshot the implemented route, compare against the reference image, and fix any mismatches.
