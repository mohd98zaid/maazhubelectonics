---
name: component_conventions
description: Enforce consistent file naming, typed props, theme tokens, barrel exports, and documentation for MaazHub components.
---

# Component Conventions

1. Place each component in its own `PascalCase.tsx` file inside `src/components/common/` or `src/components/layout/` (shadcn primitives remain in `src/components/ui/`).
2. Define and export an explicit TypeScript `interface <ComponentName>Props` with a short JSDoc usage comment on the component.
3. Style exclusively with Tailwind utility classes mapped to theme tokens in `src/styles/globals.css` and `cn()` from `@/lib/utils`; never use hardcoded colors, radii, fonts, or inline styles.
4. Re-export the component and its props type from the folder's `index.ts` barrel file.
5. Verify interactive elements meet `44px` minimum mobile touch targets and expose clear accessible labels.
