---
trigger: always_on
---

# MaazHub Design & Engineering Rules

1. **Project Overview, Stack & Brand**
   - **Brand:** MaazHub (`maazhubelectonics.com`)
   - **Tagline:** Capture. Play. Repeat.
   - **Domain & Catalog:** Cameras, lenses, gaming consoles, games, and accessories — buy, sell, and trade. Currency is UAE Dirham (`AED`, `en-AE` formatting via `formatAED` in `src/lib/site.ts`).
   - **Support Email:** `support@maazhubelectonics.com`
   - **Approved Stack:** Vite, React, TypeScript, Tailwind CSS, shadcn/ui, React Router, Zustand (cart state), Lucide React. Dark theme only.

2. **Theme Tokens Only**
   - Never hardcode hex/rgb colors, border radii, or font families inside components.
   - Always use the CSS custom properties and Tailwind theme tokens defined in `src/styles/globals.css` (`bg-bg`, `bg-surface`, `bg-surface-raised`, `border-border`, `text-lime`, `bg-lime`, `text-on-lime`, `rounded-card`, `rounded-card-lg`, `rounded-input`, `rounded-pill`, etc.).

3. **Component Architecture**
   - Build reusable components in `src/components/common` and `src/components/layout` before assembling pages in `src/pages`.
   - Enforce one component per file, `PascalCase` filenames and component names, explicit TypeScript prop interfaces, and zero inline `style={{ ... }}` attributes.

4. **Responsive Layout Requirements**
   - Every page must work cleanly without horizontal overflow at `390px`, `768px`, and `1440px` widths.
   - Mobile layout uses a persistent bottom tab bar (`MobileTabBar`) and a 2-column product grid.
   - Desktop layout uses a sticky top navbar (`Navbar`) and a 4-column product grid.

5. **Post-Page Visual Validation Loop**
   - After building any page, run the dev server, open the route in the browser, capture screenshots, compare against the matching reference image in `references/`, write a mismatch list, and fix discrepancies.
   - Repeat up to 3 iterations until aligned.

6. **Mock Data & Product Images**
   - Use mock JSON data from `src/data/` only. Do not introduce backend calls or external API dependencies.
   - Use placeholder product images under `public/images/products/` until real product photography is supplied.

7. **Accessibility Standards**
   - Maintain visible focus rings (`focus-visible:ring-2 focus-visible:ring-ring`), descriptive `alt` text on all images, readable contrast against `#0B0B0B` / `#151515` surfaces, minimum `44px × 44px` touch targets on mobile interactive controls, and full keyboard navigation.

8. **Reference Integrity**
   - Use files in `references/` strictly for layout, spacing, hierarchy, and component pattern reference.
   - Never copy third-party logos, brand names, or product photos from the reference images.

9. **Package Governance**
   - Ask the user for explicit approval before installing any npm package not already included in the approved stack.
