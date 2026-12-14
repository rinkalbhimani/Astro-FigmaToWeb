# Responsive Plan — Paver Patio NJ

> **Source Design:** Figma file `pnaLcvlRKNGqL7xFQzzNXQ` — Desktop-only canvas (1728 px)
> **Note:** The Figma design is desktop-only. The "Compo" page (`1:2`) contains some mobile/tablet hover states for components, but no full mobile homepage frame exists. Responsive layout must be inferred from design patterns and standard mobile-first conventions.
> **Last Updated:** 2026-11-26

---

## Breakpoint System

| Name | Min Width | Target Devices |
|---|---|---|
| `mobile` (xs) | 0 px | Phones (375–767 px) |
| `tablet-sm` (sm) | 640 px | Small tablets / large phones |
| `tablet` (md) | 768 px | Tablets |
| `tablet-lg` (lg) | 1024 px | Large tablets / small laptops |
| `desktop` (xl) | 1280 px | Desktop / laptop |
| `desktop-lg` (2xl) | 1440 px | Large desktop (Figma content width) |
| `canvas` | 1728 px | Figma canvas width |

### Tailwind CSS Config (recommended)

```javascript
// tailwind.config.mjs
export default {
  theme: {
    screens: {
      'sm':  '640px',
      'md':  '768px',
      'lg':  '1024px',
      'xl':  '1280px',
      '2xl': '1440px',
    }
  }
}
```

---

## Container / Layout

### Desktop (≥ 1440 px)
- Canvas: 1728 px
- Content max-width: **1440 px**, centered
- Side padding: **144 px each side**

### Large Desktop (1280–1440 px)
- Content max-width: 1280 px
- Side padding: **80 px each side**

### Tablet Large (1024–1279 px)
- Content max-width: 100%
- Side padding: **48 px each side**

### Tablet (768–1023 px)
- Content max-width: 100%
- Side padding: **32 px each side**

### Mobile (< 768 px)
- Content max-width: 100%
- Side padding: **16–20 px each side**

---

## Section-by-Section Responsive Behavior

---

### Mini Header Bar
| Breakpoint | Behavior |
|---|---|
| Desktop | Full-width dark bar, 38 px, centered text |
| Tablet | Reduce font size, same layout |
| Mobile | Hide or collapse to single line or omit |

---

### Navigation
| Breakpoint | Behavior |
|---|---|
| Desktop (≥ 1024 px) | Full horizontal nav: logo + 6 links + phone + CTA button |
| Tablet (768–1023 px) | Logo + hamburger menu; phone + CTA visible or collapsed |
| Mobile (< 768 px) | Logo + hamburger; full nav links in slide-out/dropdown overlay |

**Mobile Menu:**
- Full-screen overlay or slide-down drawer
- Background: `#231f20`
- Links: `DM Serif Display` 28 px, white, stacked vertically
- CTA button: full-width green at bottom of menu
- Close (×) button top-right

---

### Hero / Banner
| Breakpoint | Behavior |
|---|---|
| Desktop | Full 1728 × 1010 px; text left-aligned, 2 CTAs |
| Tablet | 100vw × 70vh; text may shift to center |
| Mobile | 100vw × 60–70vh; H1 font-size reduces to ~40–48 px; stack CTAs vertically; overlay heavier for readability |

---

### About Us
| Breakpoint | Behavior |
|---|---|
| Desktop | 2 columns: 710 px text | 705 px image |
| Tablet (≥ 768 px) | 2 columns: 50/50, narrower |
| Mobile | Stack: image first (full width), then text below; `border-radius: 20px` retained |
| Mobile stats | 3 stat blocks in a row (small) or 1-column stacked |

---

### Service Overview (3×3 Grid)
| Breakpoint | Behavior |
|---|---|
| Desktop | 3 columns × 3 rows, card 460 × 329 px |
| Tablet Large (≥ 1024 px) | 3 columns (adjust card widths to fill) |
| Tablet (768–1023 px) | 2 columns × 5 rows (last card centered) |
| Mobile | 1 column, full-width cards, `border-radius: 20px` |

---

### Our Process
| Breakpoint | Behavior |
|---|---|
| Desktop | 3 columns: left 2 cards | center photo | right 2 cards + 2 bottom cards |
| Tablet | 2 columns (hide center photo or move below header) |
| Mobile | 1 column: 6 step cards stacked, center photo hidden or shown after header |

---

### Why Choose Us (7 items)
| Breakpoint | Behavior |
|---|---|
| Desktop | Row 1: 4 items, Row 2: 3 items (separated by vertical gold dividers) |
| Tablet Large | 4 + 3, reduce item width |
| Tablet | 2 columns × 4 rows (last row: 1 item centered) |
| Mobile | 1 column, 7 items stacked; horizontal dividers instead of vertical |

---

### Featured Projects
| Breakpoint | Behavior |
|---|---|
| Desktop | 2 before/after cards side by side + full-width CTA bar |
| Tablet | 2 columns (cards still side by side, narrower) |
| Mobile | 1 column: cards stacked; CTA bar text wraps, button full-width |

---

### Complete Outdoor Living
| Breakpoint | Behavior |
|---|---|
| Desktop | Left image 50% | Right content 50%, side by side |
| Tablet | Same 50/50 |
| Mobile | Stack: image top (full width, 60vw tall) + content below |

---

### Flexible Financing
| Breakpoint | Behavior |
|---|---|
| Desktop | Full-bleed bg image, centered overlay card (~700 px wide) |
| Tablet | Card ~90% width |
| Mobile | Card full-width (minus 32 px padding), stack content vertically |

---

### Client Reviews
| Breakpoint | Behavior |
|---|---|
| Desktop | Left before/after photos 50% | Right testimonials 50% |
| Tablet | Left photos 40% | Right testimonials 60% |
| Mobile | Stack: before/after photos above (full width) + testimonials below; metric cards 1 column |

---

### Where We Work
| Breakpoint | Behavior |
|---|---|
| Desktop | 2 white cards side by side (~705 px each) on dark bg |
| Tablet | 2 columns, adjust widths |
| Mobile | 1 column: 2 cards stacked full-width |

---

### Our Portfolio (Horizontal Scroll)
| Breakpoint | Behavior |
|---|---|
| Desktop | 5 cards visible in horizontal scroll row |
| Tablet | 3 cards visible, scroll for more |
| Mobile | 1.2–1.5 cards visible at once (peek of next card), touch-scroll |

---

### FAQ
| Breakpoint | Behavior |
|---|---|
| Desktop | Centered accordion, max-width ~900–1100 px |
| Tablet | Same, 100% width |
| Mobile | Full-width accordion with slightly smaller text |

---

### Contact / Estimate Form
| Breakpoint | Behavior |
|---|---|
| Desktop | Full-bleed bg image, centered white card form (~700 px wide) |
| Tablet | Card ~90% width |
| Mobile | Card full-width (minus 32 px padding), input fields full-width |

---

### Footer
| Breakpoint | Behavior |
|---|---|
| Desktop | 4-column flex layout |
| Tablet | 2×2 grid (Brand + Services | Company + Info) |
| Mobile | 1 column stacked: Brand, Services (collapsed or list), Company, Info; Footer bar wraps to 2 lines |

---

## Typography Scale — Responsive

| Element | Desktop | Tablet | Mobile |
|---|---|---|---|
| H1 (Hero) | 72–80 px | 56–64 px | 36–48 px |
| H2 (Section) | 48–56 px | 40–48 px | 32–40 px |
| H3 (Card) | 24–28 px | 22–26 px | 20–24 px |
| Eyebrow | 20 px | 18 px | 16 px |
| Body Large | 18 px | 17 px | 16 px |
| Body | 15–16 px | 15–16 px | 14–15 px |
| Button | 15–16 px | 15 px | 14–15 px |

---

## Image Responsive Strategy

| Image Type | srcset / sizes |
|---|---|
| Hero banners | `sizes="100vw"`, provide 2 breakpoint images: 1728 px + 768 px |
| Service card images | `sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"` |
| About Us right image | `sizes="(max-width: 768px) 100vw, 50vw"` |
| Portfolio cards | `sizes="(max-width: 640px) 85vw, (max-width: 1024px) 40vw, 460px"` |
| Background images | CSS `background-size: cover` — provide WebP only |

**Use Astro's `<Image />` component** for automatic `srcset`, `sizes`, format conversion, and lazy-loading.

---

## Accessibility Considerations

| Item | Requirement |
|---|---|
| Navigation | Skip-to-content link, `aria-label="main navigation"`, keyboard-navigable |
| Hero carousel | `aria-live="polite"`, pause button, keyboard arrow support |
| Service cards | `alt` text on all images describing the service photo |
| FAQ accordion | `aria-expanded`, `aria-controls`, keyboard toggle |
| Contact form | `<label>` for all inputs, `aria-required`, error state messaging |
| Color contrast | All text must meet WCAG AA (4.5:1 for body, 3:1 for large text) |
| Focus states | Visible `:focus-visible` ring on all interactive elements |

---

## Performance Targets

| Metric | Target |
|---|---|
| LCP (Largest Contentful Paint) | < 2.5 s |
| CLS (Cumulative Layout Shift) | < 0.1 |
| FID / INP | < 200 ms |
| Total page weight (images) | < 2 MB on desktop, < 800 KB on mobile |
| Font loading | Preconnect to Google Fonts + `font-display: swap` |
| Images | WebP with JPEG fallback; lazy-load below fold |
| Hero image | Eagerly loaded (`loading="eager"`, `fetchpriority="high"`) |
