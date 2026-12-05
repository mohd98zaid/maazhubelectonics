---
description: Build a new page from its matching reference image using design_from_image and visual_validation, then summarize.
---

# New Page Workflow

1. Read the user's message to identify the target page name and locate the matching reference image in `references/`.
2. Load and follow the `design_from_image` skill (and `component_conventions` for all new shared components) to list sections, build reusable components first, and assemble the page.
3. Load and follow the `visual_validation` skill to run the dev server, screenshot the page at `390px`, `768px`, and `1440px`, compare against the reference image, and iterate fixes up to 3 times.
4. Run lint and type checks (`npm run lint` and `npm run build`) to ensure everything passes cleanly.
5. Summarize the new components, page route, visual comparison findings, and attach the final screenshots.
