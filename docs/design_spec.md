# MaazHub Design Specification

Updated after inspecting all 5 reference images in `references/`.

## 1. Visual Language Summary

- **Theme:** High-contrast dark storefront (`#0B0B0B` canvas, `#151515` card surfaces, `#1C1C1C` raised controls, `#262626` borders) with `#C6F135` lime green primary accents and `#FFFFFF` / `#A3A3A3` typography in Poppins.
- **Card & Image Framing:** Dark `#151515` `20px` rounded cards paired with clean studio-framed product containers, lime vertical bars (`|`) on section headings, lime rating stars, and pill-shaped (`9999px`) action buttons and filter chips.
- **Brand Identity:** **MaazHub** (`maazhubelectonics.com`) — *Capture. Play. Repeat.* Cameras, lenses, gaming consoles, games, and accessories (buy, sell, and trade via WhatsApp).

## 2. Screen Inventory (Mapped to `references/`)

| Screen / View | Reference Image File | Key Patterns Observed |
| :--- | :--- | :--- |
| Desktop Home | `1796472321317_image.png` (left) | Sticky top navbar, split hero (`Starting at` + bold uppercase headline + `Shop Now` pill button + center showcase + 2 right promo cards), `\| TODAY'S SPECIAL` and `\| POPULAR` 4-column grids, multi-column footer |
| Desktop Products Listing | `1796472321317_image.png` (right) & `1796472357063_image.png` (top-left) | Breadcrumb, `\| Explore the collection`, category pill chips with counts, left FilterSidebar (Category, Brand, Price AED, Availability, Clear All), Sort dropdown, 4-col grid with `Quick View` pill buttons, Pagination |
| Mobile Home & Onboarding Hero | `1796472335136_image.png` (left & center), `1796472342021_image.png` (center) | App-style location/store header + cart badge, search input, rounded dark/lime promo banner (`Shop Now!`), 2-column `Popular Products` grid, persistent `MobileTabBar` |
| Mobile Product Listing | `1796472349656_image.png` (left) | Back/header bar, search input + filter sheet trigger, item count with lime emphasis + sort button, 2-column grid, `MobileTabBar` |
| Product Detail (Desktop & Mobile) | `1796472335136_image.png` (right), `1796472349656_image.png` (center), `1796472357063_image.png` (bottom-right) | Main gallery + thumbnail strip, title, brand, rating, AED price + strikethrough + `% off`, short specs, `QuantityStepper`, `Add to Cart` + `Buy on WhatsApp`, `Details / Shipping / Reviews` tabs |
| Cart (Desktop & Mobile) | `1796472342021_image.png` (bottom-right), `1796472357063_image.png` (top-right) | Item rows with thumbnail, price, `QuantityStepper`, remove button; `OrderSummaryCard` on right (desktop) or bottom (mobile) with `Proceed to Order` CTA |
| Checkout / Order Form & Confirmation | `1796472342021_image.png` (top-right), `1796472357063_image.png` (bottom-left), `1796472349656_image.png` (right) | Contact & delivery fields beside `OrderSummaryCard` (desktop) or above (mobile), `Place Order on WhatsApp` CTA, confirmation card with order ID and WhatsApp action |

## 3. Reusable Components

- **Layout (`src/components/layout/`):** `Navbar`, `MobileTabBar`, `Footer`, `FloatingWhatsAppButton`, `PageShell`.
- **Common (`src/components/common/`):** `BrandLogo`, `PageMeta`, `ProductCard`, `PriceTag`, `RatingStars`, `QuantityStepper`, `CategoryChipBar`, `FilterSidebar`, `MobileFilterSheet`, `QuickViewDialog`, `OrderSummaryCard`, `ProductGridSkeleton`, `EmptyState`, `ToastProvider`.

## 4. Responsive Layout Rules

- **Mobile (`390px`):** `MobileTabBar` pinned to bottom (`44px+` touch targets), 2-column product grid, filter sidebar opens in `MobileFilterSheet`, summary stacks below form/items.
- **Tablet (`768px`):** Transitional 2–3 column product grid, clean spacing, zero horizontal overflow.
- **Desktop (`1440px`):** Sticky top `Navbar`, persistent left `FilterSidebar` + 4-column product grid, side-by-side Cart/Checkout summary panels.
