# Design Analysis — Paver Patio NJ Homepage

> **Source:** Figma file `pnaLcvlRKNGqL7xFQzzNXQ` — Page: "Web ui", Frame: `3:857` ("home")
> **Canvas:** 1728 × 13465 px (desktop design only)
> **Content Max-Width:** 1440 px (144 px side padding each side)
> **Analyzed:** 2026-11-26

---

## Page Structure Overview

| # | Section Name | Node ID | Y Position | Height | Background |
|---|---|---|---|---|---|
| — | Mini Header Bar | `6:2817` | 0 | 38 | `#231f20` dark |
| 1 | Header / Navigation | `19:7219` | 38 | 100 | White / transparent |
| 2 | Hero / Banner | `17:3455` | 0 | 1010 | Full-bleed image |
| 3 | About Us | `19:7288` | 1130 | ~900 | White |
| 4 | Service Overview | `129:2551` | 2222 | 1251 | White |
| 5 | Our Process | `36:1018` | 3593 | 1010 | `#231f20` dark |
| 6 | Why Choose Us | `129:2941` | 4723 | 659 | White |
| 7 | Featured Projects | `129:3175` | 5502 | 1258 | `#f2f8f5` pale green |
| 8 | Complete Outdoor Living | `36:2979` | 6880 | 500 | Split: image left / content right |
| 9 | Flexible Financing | `129:6588` | 7500 | 742 | Full-bleed image with overlay |
| 10 | Client Reviews | `36:4321` | 8362 | 828 | `#006f3b` green |
| 11 | Where We Work | `129:2552` | 9310 | 785 | `#231f20` dark |
| 12 | Our Portfolio | `129:3298` | 10215 | 521 | White |
| 13 | FAQ | `36:4948` | 10737 | 858 | White |
| 14 | Contact / Estimate Form | `36:8300` | 11495 | 683 | Image bg |
| 15 | Footer | `36:8595` | 12178 | 501+ | `#231f20` dark |

---

## Section-by-Section Analysis

---

### Mini Header Bar — `6:2817`

- **Dimensions:** 1728 × 38 px
- **Background:** `#231f20`
- **Layout:** Flex row, center-aligned, full-width
- **Content:** Small text line — contact info or tagline in white/light text
- **Typography:** `Archivo` 12–13 px, light weight, white `#ffffff`
- **Purpose:** Top utility bar above main navigation

---

### 1. Header / Navigation — `19:7219`

- **Dimensions:** 1728 × 100 px
- **Y Position:** 38 px (below mini bar)
- **Background:** White `#ffffff` with subtle border-bottom
- **Layout:** Flex row, `justify-between`, `align-center`; max-width 1440 px, centered
- **Left:** Logo — SVG, node `4:2278`, ~234 × 62 px (green mark + wordmark)
- **Center:** Navigation links — 6 items (Services, Process, Projects, About, Reviews, Contact)
  - Font: `Archivo` Medium, ~16 px, color `#231f20`
  - Hover: color `#006f3b` (primary green)
- **Right:** CTA button — "Get a Free Estimate"
  - Background: `#006f3b`, color: white, border-radius: 6 px, height: ~51 px, padding: 0 24 px
  - Font: `Archivo` SemiBold 15 px
  - Icon: Right-arrow SVG (white)
- **Phone number** shown near CTA: `732-866-1661`, `Archivo` 14 px, `#231f20`
- **Sticky:** Likely sticky on scroll (standard pattern)

---

### 2. Hero / Banner — `17:3455`

- **Dimensions:** 1728 × 1010 px (full-bleed, full viewport)
- **Type:** Instance component with **4 variants** (banner-1 through banner-4) — image carousel/slider
- **Background:** Full-width hero image (outdoor paver/landscape photography)
- **Overlay:** Dark gradient overlay (bottom-left heavy) for text readability
- **Layout:** Text positioned left-center or bottom-left; full-width image behind
- **Typography:**
  - Eyebrow label: `Archivo` 14–16 px, color `#c19966` (gold) or white, uppercase
  - H1 Heading: `DM Serif Display` Regular, ~72–80 px, white `#ffffff`, line-height ~1.1
  - Subtext: `Archivo` Regular, ~18 px, white or off-white `#ede7da`
- **CTAs:** Two buttons — Primary green "Get a Free Estimate" + Secondary outline/white "View Our Work"
- **Variants:** Each banner variant has different background image and possibly different headline text
- **Note:** Hero is an instance of a component in the "Compo" page (`1:2`) — exact image assets need export from Figma

---

### 3. About Us — `19:7288`

- **Y Position:** ~1130 px
- **Background:** White `#ffffff`
- **Layout:** Two-column flex, gap ~28 px
  - Left column: 710 px wide — text content
  - Right column: 705 px wide — image with rounded corners
- **Left Content:**
  - Section eyebrow: `Archivo` 20 px uppercase, color `#006f3b`, with dotted/dashed underline SVG
  - H2: `DM Serif Display` Regular, ~52 px, color `#231f20`
  - Body text: `Archivo` Regular/Light, 16–18 px, color `#6e6e6e`, line-height ~1.6
  - 3 stat blocks separated by vertical lines (`#c19966` gold dividers):
    - **"In House"** — label over number, `Platypi` or `DM Serif Display` large (40–48 px) + `Archivo` 14 px sub-label
    - **"Zero"** — same pattern
    - **"Licensed"** — same pattern
  - CTA button below text
- **Right Content:**
  - Image: 705 × 972 px, `border-radius: 20 px`
  - **"22 Years" badge:** circular SVG overlay positioned on image, gold `#c19966` or green background, white text
- **Spacing:** Section padding ~120 px top/bottom

---

### 4. Service Overview — `129:2551`

- **Y Position:** 2222 px
- **Dimensions:** 1728 × 1251 px
- **Background:** White `#ffffff`
- **Layout:** Section header centered + 3-column × 3-row grid
- **Grid:** 3 columns, gap ~24 px; each card 460 × 329 px
- **Section Header:**
  - Eyebrow: `Archivo` 20 px, `#006f3b`, uppercase, dotted underline SVG
  - H2: `DM Serif Display` ~52 px, `#231f20`
  - Centered, above grid
- **Service Cards (9 total):**
  1. Paver Installation
  2. Landscape Design and Installation
  3. Outdoor Living
  4. Hardscaping
  5. Drainage & Grading
  6. Inground Pools & Pool Renovations
  7. Pool Patios & Decks
  8. Landscape Maintenance
  9. Commercial Landscaping
- **Card Design:**
  - Full-bleed background image (460 × 329 px)
  - Dark gradient overlay (bottom-to-top): `rgba(0,0,0,0.5–0.7)`
  - `border-radius: 20 px`
  - **Top-left badge:** Small green `#006f3b` pill with white category icon SVG (~32 × 32 px icon in ~48 px circle)
  - **Bottom content:** Service title (`DM Serif Display` 24–28 px, white) + 1–2 line description (`Archivo` 14 px, `#ede7da`)
  - Hover: scale/shadow effect likely
- **Bottom:** "View All Services" CTA button, centered below grid

---

### 5. Our Process — `36:1018`

- **Y Position:** 3593 px
- **Dimensions:** 1728 × 1010 px
- **Background:** `#231f20` (near-black/dark)
- **Layout:** Section header (white text) + mixed grid with center photo
  - 2 columns × 3 rows = 6 step cards, **center column** replaced by a vertical photo of a worker
  - Actual layout: 3 columns — left card column | center photo | right card column
- **Section Header:**
  - Eyebrow: `Archivo`, gold `#c19966`
  - H2: `DM Serif Display` ~52 px, white `#ffffff`
- **Process Step Cards (6 steps, pale green bg):**
  - Background: `#f2f8f5` (pale green/white)
  - `border-radius: 20 px`
  - Padding: ~32 px
  - Step number: large numeral, `DM Serif Display` or `Playfair Display`, `#c19966` gold
  - Title: `Archivo` SemiBold ~18 px, `#231f20`
  - Description: `Archivo` Regular 14–15 px, `#6e6e6e`
  - Steps:
    1. Initial Consultation
    2. Design & Planning
    3. Material Selection
    4. Expert Installation
    5. Quality Inspection
    6. Final Walkthrough
- **Center photo:** Vertical image of worker/craftsman, `border-radius: 20 px`, ~460 × 820 px approx

---

### 6. Why Choose Us — `129:2941`

- **Y Position:** 4723 px
- **Dimensions:** 1728 × 659 px
- **Background:** White `#ffffff`
- **Layout:** Section header centered + 2 rows of stat items separated by vertical gold lines
  - Row 1: 4 items
  - Row 2: 3 items
  - Each item separated by `1 px` vertical divider, color `#c19966`
- **Section Header:** Same eyebrow + H2 pattern
- **Stat Items (7 total):**
  1. **22 Years** in Business
  2. **Our Own Crews** (no subcontractors)
  3. **Hands-On** Owner involvement
  4. **One Contractor** for all work
  5. **NJ Registered** Home Improvement Contractor
  6. **Locally Based** in NJ
  7. **On-Site Estimates** (free)
- **Item Design:**
  - Circular icon: `#006f3b` background, ~56–64 px diameter, white SVG icon inside
  - Label: `DM Serif Display` or `Archivo` SemiBold, ~20–24 px, `#231f20`
  - Sub-label: `Archivo` Regular 13–14 px, `#6e6e6e`

---

### 7. Featured Projects — `129:3175`

- **Y Position:** 5502 px
- **Dimensions:** 1728 × 1258 px
- **Background:** `#f2f8f5` (pale green)
- **Layout:**
  - Top: Section header + 2 "Before/After" dark project cards side by side
  - Bottom: Full-width CTA bar
- **Section Header:** Standard eyebrow + H2 (dark text on pale bg)
- **Before/After Cards (2 cards):**
  - Width: ~341 px each (or wider, ~680 px with before/after split)
  - Background: Dark `#231f20`
  - `border-radius: 20 px`
  - Each card shows a before image and after image side by side with a divider/slider
  - Project title: white, `DM Serif Display`
  - Description: `Archivo` light, `#ede7da`
- **Bottom CTA Bar:**
  - Full width, height: ~100 px
  - Background: `#006f3b` green
  - Text: "Complete Pool & Backyard Transformation" — `DM Serif Display`, white, ~32 px
  - Right side: White outline/filled button — "Check your date"
  - Layout: flex row, `justify-between`, `align-center`

---

### 8. Complete Outdoor Living — `36:2979`

- **Y Position:** 6880 px
- **Dimensions:** 1728 × 500 px
- **Layout:** Split — image left | content right (50/50 or 60/40)
- **Left:** Full-height image of outdoor living space (pool, patio, landscaping)
- **Right:**
  - Eyebrow label
  - H2: `DM Serif Display`, ~42–52 px, `#231f20`
  - Body text: `Archivo`, `#6e6e6e`
  - CTA button: "Learn More" or "Get Started"
- **Background:** Image side is full-bleed; content side white `#ffffff`
- **Border radius:** Possibly applied to image edge

---

### 9. Flexible Financing — `129:6588`

- **Y Position:** 7500 px
- **Dimensions:** 1728 × 742 px
- **Background:** Full-bleed background image with dark overlay
- **Layout:** Overlay card/panel positioned center or left
  - Card: white/light background, `border-radius: 20 px`, ~600–800 px wide
  - Card Content: H2 `DM Serif Display`, body text `Archivo`, financing details/icons
  - CTA: "Apply Now" or "Learn More" button (green)
- **Overlay:** `rgba(0,0,0,0.5–0.65)` over background image
- **Typography (card):** Dark `#231f20` text, contrast against white card bg

---

### 10. Client Reviews — `36:4321`

- **Y Position:** 8362 px
- **Dimensions:** 1728 × 828 px
- **Background:** `#006f3b` (primary green)
- **Layout:**
  - Left (~50%): Before/after photo pairs (2 stacked image columns)
  - Right (~50%): Testimonial carousel
- **Testimonials (3 variants):**
  - **Joe:** "Joe" — text testimonial with star rating
  - **Rich:** "Rich" — text testimonial with star rating
  - **Chris:** "Chris" — text testimonial with star rating
- **Testimonial Card:**
  - Quote mark SVG (gold `#c19966`)
  - Review text: `Archivo` Regular/Light, white `#ffffff`, ~16–18 px
  - Client name: `DM Serif Display` or `Archivo` SemiBold, white
  - Stars: 5 gold stars, `#c19966`
  - Navigation arrows: circle left/right arrows (white/outline)
- **Below carousel:** 3 Metric Cards
  - Card 1: ★ 4.9 Google Rating
  - Card 2: 100% 5-star reviews
  - Card 3: ★ 4.8 Houzz Rating
  - Card bg: Slightly lighter green or white with green text
- **Typography:** White text on green background throughout

---

### 11. Where We Work / Service Areas — `129:2552`

- **Y Position:** 9310 px
- **Dimensions:** 1728 × 785 px
- **Background:** `#231f20` (near-black)
- **Layout:** Section header (white) + 2 white cards side by side
- **Cards (2 total, ~705 px each):**
  - **Card 1 — "Three-County Focus"**
    - Service: Hardscaping & Landscaping
    - Counties: Monmouth / Ocean / Middlesex
    - Has a county/region map graphic or icon
    - White background, `border-radius: 20 px`
  - **Card 2 — "Statewide New Jersey"**
    - Service: Pool Renovations
    - Coverage: All 21 NJ Counties
    - Has NJ state map graphic
    - White background, `border-radius: 20 px`
- **Card Content:**
  - Icon/map image top
  - Card title: `DM Serif Display` ~28 px, `#231f20`
  - Subtitle: `Archivo` Medium, `#006f3b`
  - Body: `Archivo` Regular, `#6e6e6e`
  - Bottom: Small badge or pill with county names

---

### 12. Our Portfolio — `129:3298`

- **Y Position:** 10215 px
- **Dimensions:** 1728 × 521 px
- **Background:** White `#ffffff`
- **Layout:** Section header + horizontal scrollable row of work cards
- **Work Cards (5 cards):**
  - Each: ~460 × 373 px
  - Full-bleed project image (paver/landscape work)
  - `border-radius: 20 px`
  - Bottom overlay: dark gradient
  - Project title: white, `DM Serif Display` ~20 px
  - Category tag: small pill, gold `#c19966` or green
- **Scroll:** Horizontal scroll — may need CSS overflow-x scroll or Swiper carousel
- **CTA:** "View All Projects" button at section header level

---

### 13. FAQ — `36:4948`

- **Y Position:** 10737 px
- **Dimensions:** 1728 × 858 px
- **Background:** White `#ffffff`
- **Layout:** Section header + accordion list (single column, centered, ~900–1100 px wide)
- **FAQ Items:** 6–8 questions/answers
  - Collapsed: Question text + plus icon (right)
  - Expanded: Question + body answer text
  - Divider line between items
- **Typography:**
  - Question: `Archivo` SemiBold ~18 px, `#231f20`
  - Answer: `Archivo` Regular 15–16 px, `#6e6e6e`
  - Plus/minus icon: `#006f3b`
- **Sample questions:** About timeline, warranty, materials, process, service area

---

### 14. Contact / Estimate Form — `36:8300`

- **Y Position:** 11495 px
- **Dimensions:** 1728 × 683 px
- **Background:** Full-bleed background image (outdoor project photo) with dark overlay
- **Layout:** Centered form card
  - Card: White background, `border-radius: 20 px`, max-width ~700–800 px
  - Padding: ~48–60 px
- **Section Header (on image bg):**
  - Eyebrow: white, `Archivo`
  - H2: `DM Serif Display`, white, ~52 px
- **Form Fields:**
  - Name (text input)
  - Email (email input)
  - Phone (tel input)
  - Service Type (select dropdown)
  - Message (textarea)
  - Submit: "Get My Free Estimate" — full-width green button
- **Input Styles:**
  - Border: `1 px solid #ede7da`
  - `border-radius: 6 px`
  - Padding: ~12 × 16 px
  - Font: `Archivo` 15–16 px, `#6e6e6e` placeholder
  - Focus: border `#006f3b`

---

### 15. Footer — `36:8595`

- **Y Position:** 12178 px
- **Dimensions:** 1728 × 501+ px (includes footer bar)
- **Background:** `#231f20` (near-black)
- **Layout:** Upper footer + footer bar (bottom strip)
- **Upper Footer:** 4-column flex layout
  - **Column 1 — Brand:** Logo (white/light version) + tagline text (`Archivo` Light, `#ede7da`) + social icons (Facebook, Instagram, ~24 × 24 px white)
  - **Column 2 — Services:** Heading "Services" (`Archivo` SemiBold, white) + 9 service links (`Archivo` Regular 14 px, `#6e6e6e` or `#b99f80`, hover: `#006f3b`)
  - **Column 3 — Company:** Heading "Company" + nav links (About, Process, Projects, Reviews, FAQ)
  - **Column 4 — Info:** Heading "Info" + contact details
    - Phone: `732-866-1661`
    - Email: `sales@brickpaverpros.com`
    - Address: `953 Rt. 33, 1st Floor, Unit 3 Freehold, NJ 07728`
    - Each with small icon (phone, email, location SVG)
- **Footer Bar (bottom strip):**
  - Background: slightly darker or same `#1a1d21`
  - Height: ~60 px
  - Left: "© 2026 Paver Patio NJ. All rights reserved."
  - Right: "Privacy Policy | Terms & Conditions" (links)
  - Font: `Archivo` Regular 13 px, `#6e6e6e`
  - Layout: flex row, `justify-between`
