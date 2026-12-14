# Asset Inventory — Paver Patio NJ

> **Source:** Figma file `pnaLcvlRKNGqL7xFQzzNXQ`
> **Status:** Identified from Figma design — assets must be exported from Figma before coding begins
> **Last Updated:** 2026-11-26

---

## Export Requirements Summary

| Priority | Type | Count | Action |
|---|---|---|---|
| 🔴 Critical | Logo SVG | 1 (2 variants) | Export from Figma node `4:2278` |
| 🔴 Critical | Hero images | 4 | Export from Figma banner variants |
| 🔴 Critical | Service card images | 9 | Export from Figma service grid |
| 🟡 High | Section background images | 3 | Export from Figma |
| 🟡 High | UI SVG icons | 15+ | Export from Figma icon frames |
| 🟢 Medium | Portfolio work images | 5 | Export from Figma |
| 🟢 Medium | Process center photo | 1 | Export from Figma |
| 🟢 Medium | About Us right image | 1 | Export from Figma |
| 🟢 Medium | Review before/after images | 6+ | Export from Figma |
| 🔵 Low | Map graphics | 2 | Export from Figma |
| 🔵 Low | 22 Years badge | 1 | Export or recreate as SVG |

---

## 1. Logo

| Asset | Type | Node ID | Dimensions | Export Format | Variants | Used In |
|---|---|---|---|---|---|---|
| Paver Patio NJ Logo — Full Color | SVG | `4:2278` | ~234 × 62 px | SVG | Dark version | Navigation header |
| Paver Patio NJ Logo — Light/White | SVG | (variant) | ~234 × 62 px | SVG | White version for dark bg | Footer |

**Export Notes:**
- Export at 2× for retina as SVG (vectors, so scale is irrelevant)
- Two color variants needed: dark (green mark + dark text) and white (all white for dark backgrounds)
- Destination: `src/assets/logo/`

---

## 2. Hero / Banner Images

| Asset | Type | Figma Source | Dimensions | Export Format | Used In |
|---|---|---|---|---|---|
| Hero Banner 1 | Photo | Compo page — banner variant 1 | 1728 × 1010 px | WebP/JPEG | Hero section — Slide 1 |
| Hero Banner 2 | Photo | Compo page — banner variant 2 | 1728 × 1010 px | WebP/JPEG | Hero section — Slide 2 |
| Hero Banner 3 | Photo | Compo page — banner variant 3 | 1728 × 1010 px | WebP/JPEG | Hero section — Slide 3 |
| Hero Banner 4 | Photo | Compo page — banner variant 4 | 1728 × 1010 px | WebP/JPEG | Hero section — Slide 4 |

**Export Notes:**
- Export at 1× (original design is 1728px wide — this IS the 1× export)
- Optimize as WebP with JPEG fallback
- Max file size target: ~200–400 KB each after optimization
- Destination: `src/assets/hero/`

---

## 3. Service Card Images

| # | Service Name | Type | Dimensions | Export Format | Node Location |
|---|---|---|---|---|---|
| 1 | Paver Installation | Photo | 460 × 329 px | WebP/JPEG | Service Overview grid, row 1 col 1 |
| 2 | Landscape Design and Installation | Photo | 460 × 329 px | WebP/JPEG | Service Overview grid, row 1 col 2 |
| 3 | Outdoor Living | Photo | 460 × 329 px | WebP/JPEG | Service Overview grid, row 1 col 3 |
| 4 | Hardscaping | Photo | 460 × 329 px | WebP/JPEG | Service Overview grid, row 2 col 1 |
| 5 | Drainage & Grading | Photo | 460 × 329 px | WebP/JPEG | Service Overview grid, row 2 col 2 |
| 6 | Inground Pools & Pool Renovations | Photo | 460 × 329 px | WebP/JPEG | Service Overview grid, row 2 col 3 |
| 7 | Pool Patios & Decks | Photo | 460 × 329 px | WebP/JPEG | Service Overview grid, row 3 col 1 |
| 8 | Landscape Maintenance | Photo | 460 × 329 px | WebP/JPEG | Service Overview grid, row 3 col 2 |
| 9 | Commercial Landscaping | Photo | 460 × 329 px | WebP/JPEG | Service Overview grid, row 3 col 3 |

**Export Notes:**
- Export at 2× for retina: 920 × 658 px actual
- Destination: `src/assets/services/`
- Naming: `service-paver-installation.jpg`, `service-landscape-design.jpg`, etc.

---

## 4. Section Background Images

| Asset | Type | Dimensions | Export Format | Used In | Node |
|---|---|---|---|---|---|
| Flexible Financing BG | Photo (outdoor) | 1728 × 742 px | WebP/JPEG | Financing section bg | `129:6588` area |
| Contact/Estimate Form BG | Photo (outdoor project) | 1728 × 683 px | WebP/JPEG | Contact section bg | `36:8300` area |
| Complete Outdoor Living (left half) | Photo | ~864 × 500 px | WebP/JPEG | Outdoor Living section | `36:2979` left col |

**Export Notes:**
- Destination: `src/assets/backgrounds/`

---

## 5. Portrait / Content Images

| Asset | Type | Dimensions | Export Format | Used In | Notes |
|---|---|---|---|---|---|
| About Us — Right Image | Photo | 705 × 972 px | WebP/JPEG | About Us section | `border-radius: 20px` applied in CSS |
| Our Process — Center Photo | Photo | ~460 × 820 px | WebP/JPEG | Our Process center column | Portrait of craftsman/worker |

**Export Notes:**
- Destination: `src/assets/content/`

---

## 6. Portfolio Work Images

| # | Type | Dimensions | Export Format | Used In |
|---|---|---|---|---|
| Portfolio Work 1 | Photo | 460 × 373 px | WebP/JPEG | Portfolio horizontal scroll |
| Portfolio Work 2 | Photo | 460 × 373 px | WebP/JPEG | Portfolio horizontal scroll |
| Portfolio Work 3 | Photo | 460 × 373 px | WebP/JPEG | Portfolio horizontal scroll |
| Portfolio Work 4 | Photo | 460 × 373 px | WebP/JPEG | Portfolio horizontal scroll |
| Portfolio Work 5 | Photo | 460 × 373 px | WebP/JPEG | Portfolio horizontal scroll |

**Export Notes:**
- Destination: `src/assets/portfolio/`
- Naming: `portfolio-01.jpg` through `portfolio-05.jpg`

---

## 7. Client Review Before/After Images

| # | Type | Dimensions | Used In | Notes |
|---|---|---|---|---|
| Review Set 1 — Before | Photo | ~400 × 300 px | Client Reviews — Joe | Side-by-side comparison |
| Review Set 1 — After | Photo | ~400 × 300 px | Client Reviews — Joe | Side-by-side comparison |
| Review Set 2 — Before | Photo | ~400 × 300 px | Client Reviews — Rich | Side-by-side comparison |
| Review Set 2 — After | Photo | ~400 × 300 px | Client Reviews — Rich | Side-by-side comparison |
| Review Set 3 — Before | Photo | ~400 × 300 px | Client Reviews — Chris | Side-by-side comparison |
| Review Set 3 — After | Photo | ~400 × 300 px | Client Reviews — Chris | Side-by-side comparison |

**Export Notes:**
- Destination: `src/assets/reviews/`
- Naming: `review-joe-before.jpg`, `review-joe-after.jpg`, etc.

---

## 8. Service Area / Map Graphics

| Asset | Type | Dimensions | Used In | Notes |
|---|---|---|---|---|
| Three-County Map | Illustration/Map | ~200 × 200 px | Service Areas — Card 1 | Monmouth/Ocean/Middlesex |
| NJ State Map | Illustration/Map | ~200 × 200 px | Service Areas — Card 2 | Full NJ outline |

**Export Notes:**
- Destination: `src/assets/maps/`
- If SVG, export as SVG for crisp rendering at any size

---

## 9. UI Icons (SVG)

### Navigation & Buttons
| Icon | Usage | Style |
|---|---|---|
| Right Arrow | CTA button icon | White stroke, ~16 px |
| External Link | (if any links open new tab) | — |

### Why Choose Us Icons (7 icons)
| # | Icon | Label | Style |
|---|---|---|---|
| 1 | Calendar/Anniversary | 22 Years in Business | White SVG in green circle |
| 2 | People/Team | Our Own Crews | White SVG in green circle |
| 3 | Handshake/Person | Hands-On | White SVG in green circle |
| 4 | Building/Shield | One Contractor | White SVG in green circle |
| 5 | Certificate/Badge | NJ Registered | White SVG in green circle |
| 6 | Location Pin | Locally Based | White SVG in green circle |
| 7 | Clipboard/Check | On-Site Estimates | White SVG in green circle |

### Service Category Icons (9 icons — in service cards)
| # | Category | Usage |
|---|---|---|
| 1 | Paver/Brick | Paver Installation badge |
| 2 | Plant/Leaf | Landscape Design badge |
| 3 | Home/Patio | Outdoor Living badge |
| 4 | Stone/Wall | Hardscaping badge |
| 5 | Water/Drain | Drainage & Grading badge |
| 6 | Pool/Wave | Inground Pools badge |
| 7 | Deck/Tiles | Pool Patios badge |
| 8 | Scissors/Lawn | Landscape Maintenance badge |
| 9 | Building/Commercial | Commercial Landscaping badge |

### Footer & Contact Icons
| Icon | Usage |
|---|---|
| Phone | Footer info column |
| Email/Envelope | Footer info column |
| Location/Map Pin | Footer info column |
| Facebook | Social links |
| Instagram | Social links |

### Decorative SVGs
| Asset | Usage | Notes |
|---|---|---|
| Dotted/Dashed Underline | Section eyebrow decoration | Wavy or dashed SVG line, ~200 px wide |
| Quote Mark | Testimonial section | Large decorative gold `#c19966` |
| "22 Years" Badge | About Us section overlay | Circular badge SVG with text |

**Export Notes:**
- All icons: SVG format
- Destination: `src/assets/icons/`
- Naming: `icon-arrow.svg`, `icon-phone.svg`, `icon-why-crews.svg`, etc.

---

## 10. Fonts

| Font | Weights Needed | Source | License |
|---|---|---|---|
| `DM Serif Display` | 400 Regular | Google Fonts | Open Font License ✅ |
| `Playfair Display` | 600 SemiBold, 700 Bold | Google Fonts | Open Font License ✅ |
| `Archivo` | 300, 400, 500, 600, 700 | Google Fonts (variable font) | Open Font License ✅ |
| `Platypi` | 400 Regular | Google Fonts | Open Font License ✅ |
| `Inter` | 400 Regular | Google Fonts | Open Font License ✅ |

**Implementation:** Use `@fontsource` packages or Google Fonts CDN with `display=swap`

---

## 11. Missing / Needs Verification

| Asset | Status | Action Needed |
|---|---|---|
| Exact hero banner images (4 variants) | ⚠️ Not exported yet | Export from Figma Compo page banner variants |
| Service card images (9) | ⚠️ Not exported yet | Export from service grid cards in Figma |
| Exact financing bg image | ⚠️ Metadata only | Export from Figma node `129:6588` |
| Contact form bg image | ⚠️ Metadata only | Export from Figma node `36:8300` |
| Portfolio work images (5) | ⚠️ Not exported yet | Export from Figma portfolio section |
| Why Choose Us icons (7) | ⚠️ Not confirmed as SVG or masked | Export from Figma after design context verification |
| 22 Years badge SVG | ⚠️ Position noted, not exported | Export circular badge from About Us section overlay |
| NJ map graphics | ⚠️ Not exported | Export from Service Areas cards |

**Starter Plan Limitation:** Figma MCP account has 20 calls/month limit. Remaining calls should be used only for asset identification. Actual asset export should be done manually from the Figma Design UI.

---

## Recommended Export Workflow

1. Open Figma file: `https://www.figma.com/design/pnaLcvlRKNGqL7xFQzzNXQ`
2. Use **Export** panel (right sidebar → scroll to bottom → Export section)
3. For each asset group:
   - Select all 9 service card images → Export as JPEG 2× or WebP 2×
   - Select 4 hero banner frames → Export as JPEG 2× or WebP
   - Select all icon frames → Export as SVG
   - Select logo frames → Export as SVG (both variants)
4. Organize into `src/assets/` subdirectories
5. Convert JPEGs to WebP using `cwebp` or Astro's built-in image optimization

---

## Planned Directory Structure

```
src/
└── assets/
    ├── logo/
    │   ├── logo-dark.svg
    │   └── logo-light.svg
    ├── hero/
    │   ├── hero-banner-1.webp
    │   ├── hero-banner-2.webp
    │   ├── hero-banner-3.webp
    │   └── hero-banner-4.webp
    ├── services/
    │   ├── service-paver-installation.webp
    │   ├── service-landscape-design.webp
    │   ├── service-outdoor-living.webp
    │   ├── service-hardscaping.webp
    │   ├── service-drainage-grading.webp
    │   ├── service-inground-pools.webp
    │   ├── service-pool-patios.webp
    │   ├── service-landscape-maintenance.webp
    │   └── service-commercial-landscaping.webp
    ├── backgrounds/
    │   ├── bg-financing.webp
    │   ├── bg-contact.webp
    │   └── bg-outdoor-living.webp
    ├── content/
    │   ├── about-team.webp
    │   └── process-worker.webp
    ├── portfolio/
    │   ├── portfolio-01.webp
    │   ├── portfolio-02.webp
    │   ├── portfolio-03.webp
    │   ├── portfolio-04.webp
    │   └── portfolio-05.webp
    ├── reviews/
    │   ├── review-joe-before.webp
    │   ├── review-joe-after.webp
    │   ├── review-rich-before.webp
    │   ├── review-rich-after.webp
    │   ├── review-chris-before.webp
    │   └── review-chris-after.webp
    ├── maps/
    │   ├── map-three-county.svg
    │   └── map-nj-state.svg
    └── icons/
        ├── icon-arrow.svg
        ├── icon-phone.svg
        ├── icon-email.svg
        ├── icon-location.svg
        ├── icon-facebook.svg
        ├── icon-instagram.svg
        ├── icon-quote.svg
        ├── icon-underline-decoration.svg
        ├── icon-badge-22years.svg
        ├── why-years.svg
        ├── why-crews.svg
        ├── why-handson.svg
        ├── why-onecontractor.svg
        ├── why-registered.svg
        ├── why-local.svg
        └── why-estimates.svg
```
