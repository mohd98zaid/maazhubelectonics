---
name: accessibility_check
description: Audit rendered routes for contrast, focus indicators, labels, alt text, keyboard tab order, and touch target sizing.
---

# Accessibility Check

1. Check color contrast on primary, secondary, muted, and lime-accent surfaces against `#0B0B0B` and `#151515` backgrounds.
2. Tab through every interactive element on the page to verify logical keyboard order and clearly visible `:focus-visible` rings.
3. Verify all form inputs, selects, checkboxes, and radio controls have programmatic `<label>` or `aria-label` associations.
4. Confirm every `<img>` and meaningful icon button has descriptive `alt` text or `aria-label`, and decorative icons use `aria-hidden="true"`.
5. Inspect mobile viewports (`390px`) to ensure buttons, chips, links, and tab bar items meet at least `44px × 44px` touch target dimensions.
6. Document any issues found along with exact file locations and recommended fixes.
