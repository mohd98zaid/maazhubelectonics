---
description: Run lint, type check, and production build, then run accessibility_check across every route and list issues with fixes.
---

# Audit Workflow

1. Run `npm run lint` to verify there are no linting errors.
2. Run `npx tsc -b` (or `npm run build`) to confirm TypeScript type checking and the Vite production bundle succeed.
3. Start the dev server and enumerate all routes defined in `src/App.tsx`.
4. Run the `accessibility_check` skill on every route at both mobile (`390px`) and desktop (`1440px`) viewports.
5. Report all lint, build, and accessibility findings in a structured list with concrete fixes for each issue.
