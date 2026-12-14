# Design System — Paver Patio NJ

> **Source:** Figma file `pnaLcvlRKNGqL7xFQzzNXQ` — Design variables from node `3:857` (home frame)
> **Last Updated:** 2026-11-26

---

## 1. Color Palette

### Primary Colors

| Token Name | Hex | Usage |
|---|---|---|
| `color-primary` | `#006f3b` | Primary green — CTAs, icons, links, accents, section header eyebrows |
| `color-dark` | `#231f20` | Near-black — dark section backgrounds, body text |
| `color-white` | `#ffffff` | Pure white — card backgrounds, text on dark |

### Accent Colors

| Token Name | Hex | Usage |
|---|---|---|
| `color-gold` | `#c19966` | Gold accent — stat dividers, step numbers, quote marks, eyebrow decorations |
| `color-tan-mid` | `#b99f80` | Warm tan — secondary text on dark backgrounds, footer link color |
| `color-tan-deep` | `#99724b` | Deep tan — decorative use |

### Neutral / Background Colors

| Token Name | Hex | Usage |
|---|---|---|
| `color-cream` | `#ede7da` | Off-white/cream — section backgrounds, placeholder text, light borders |
| `color-pale-green` | `#f2f8f5` | Pale green — Featured Projects bg, Process step cards bg |
| `color-body-grey` | `#6e6e6e` | Body text grey — paragraph text, sub-labels |
| `color-charcoal` | `#1a1d21` | Footer bar — slightly darker than dark |

### Variable Names (from Figma)

```
Color 5   → #ffffff   (white)
Color - 1 → #006f3b   (primary green)
Color 4   → #231f20   (near-black)
Color 6   → #6e6e6e   (body text grey)
Color 1   → #c19966   (gold/accent)
Color 3   → #b99f80   (tan mid)
Color 2   → #99724b   (tan deep)
Color-2   → #ede7da   (cream)
Color-4   → #1a1d21   (charcoal)
```

---

## 2. Typography

### Font Families

| Font | Weight(s) | Use Case |
|---|---|---|
| `DM Serif Display` | Regular (400) | H1, H2, display headings, project titles, stat large numbers |
| `Playfair Display` | SemiBold (600), Bold (700) | Secondary headings, card titles (alternative to DM Serif) |
| `Archivo` | 300 (Light), 400 (Regular), 500 (Medium), 600 (SemiBold), 700 (Bold) | Body text, nav links, labels, buttons, captions |
| `Platypi` | Regular (400) | Stat large numerals (alternative to DM Serif in some instances) |
| `Inter` | Regular (400) | Some body paragraph text (secondary/fallback) |

> **Note:** `Archivo` uses `fontVariationSettings: '"wdth" 100'` — ensure variable font axis is set.

### Type Scale

| Role | Font | Size | Weight | Line Height | Color |
|---|---|---|---|---|---|
| H1 (Hero) | `DM Serif Display` | 72–80 px | 400 | 1.1 | `#ffffff` |
| H2 (Section) | `DM Serif Display` | 48–56 px | 400 | 1.15 | `#231f20` |
| H2 (Dark bg) | `DM Serif Display` | 48–56 px | 400 | 1.15 | `#ffffff` |
| H3 (Card title) | `DM Serif Display` | 24–28 px | 400 | 1.2 | varies |
| Eyebrow | `Archivo` | 20 px | 500–600 | 1.4 | `#006f3b` |
| Body Large | `Archivo` | 18 px | 400 | 1.6 | `#6e6e6e` |
| Body | `Archivo` | 15–16 px | 400 | 1.6 | `#6e6e6e` |
| Body Small | `Archivo` | 13–14 px | 400 | 1.5 | `#6e6e6e` |
| Button | `Archivo` | 15–16 px | 600 | 1 | `#ffffff` |
| Nav Link | `Archivo` | 16 px | 500 | 1 | `#231f20` |
| Stat Number | `DM Serif Display` / `Platypi` | 40–52 px | 400 | 1 | `#231f20` |
| Caption | `Archivo` | 12–13 px | 400 | 1.4 | `#6e6e6e` |
| Footer Link | `Archivo` | 14 px | 400 | 1.6 | `#b99f80` |

---

## 3. Spacing System

### Section Padding

| Context | Value |
|---|---|
| Section vertical padding (top + bottom) | 100–120 px |
| Section header to content gap | 48–64 px |
| Card internal padding | 24–32 px |

### Grid & Layout

| Property | Value |
|---|---|
| Canvas width | 1728 px |
| Content max-width | 1440 px |
| Side padding (each side) | 144 px |
| Grid column gap (service cards) | 24 px |
| Grid row gap | 24 px |
| Two-column gap (About Us) | 28 px |
| Footer column gap | 48–64 px |

### Common Spacing Values

```
4 px   — icon gaps, tiny margins
8 px   — compact padding
12 px  — form input padding-y
16 px  — base padding, body line margins
20 px  — card padding, section label margin
24 px  — card gap, standard padding
32 px  — card internal padding, section sub-gaps
40 px  — medium section gaps
48 px  — section header bottom margin
64 px  — large section gaps
100 px — section vertical padding
120 px — large section vertical padding
144 px — side content padding
```

---

## 4. Border Radius

| Element | Radius |
|---|---|
| Buttons (primary CTA) | `6 px` |
| Cards (service, process, project) | `20 px` |
| About Us right image | `20 px` |
| Form inputs | `6 px` |
| Icon circles (Why Choose Us) | `50%` (full circle) |
| Overlay/financing card | `20 px` |
| Metric cards | `12–16 px` |

---

## 5. Shadows & Overlays

| Context | Value |
|---|---|
| Service card gradient overlay | `linear-gradient(to top, rgba(0,0,0,0.70) 0%, rgba(0,0,0,0.20) 60%, transparent 100%)` |
| Hero section overlay | `linear-gradient(to right, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0.10) 70%, transparent 100%)` |
| Financing section overlay | `rgba(0,0,0,0.55)` flat overlay |
| Contact section overlay | `rgba(0,0,0,0.60)` flat overlay |
| Card shadow (white cards) | `box-shadow: 0 4px 24px rgba(0,0,0,0.08)` |

---

## 6. Button Styles

### Primary (Green)

```css
background: #006f3b;
color: #ffffff;
border-radius: 6px;
height: 51px;
padding: 0 24px;
font-family: Archivo;
font-size: 15px;
font-weight: 600;
display: flex;
align-items: center;
gap: 8px;
/* Right arrow SVG icon (white) */
```

### Secondary / Outline (White on dark bg)

```css
background: transparent;
color: #ffffff;
border: 1.5px solid #ffffff;
border-radius: 6px;
height: 51px;
padding: 0 24px;
font-family: Archivo;
font-size: 15px;
font-weight: 600;
```

### White Filled (on green bg)

```css
background: #ffffff;
color: #006f3b;
border-radius: 6px;
height: 51px;
padding: 0 24px;
font-family: Archivo;
font-size: 15px;
font-weight: 600;
```

---

## 7. Section Header Pattern

Every section uses a consistent 3-part header:

```
[ Eyebrow label — Archivo 20px, #006f3b, uppercase ]
[ ~~~~ dotted/dashed SVG underline decoration ~~~~ ]
[ H2 Heading — DM Serif Display 48-56px, #231f20 ]
[ Optional subtext — Archivo 16px, #6e6e6e ]
```

- On dark backgrounds (`#231f20`, `#006f3b`): eyebrow is gold `#c19966`, H2 is white
- On light backgrounds (`#ffffff`, `#f2f8f5`): eyebrow is green `#006f3b`, H2 is `#231f20`
- The dotted underline is an SVG (wavy or dashed line) below the eyebrow text

---

## 8. Icon System

| Context | Style |
|---|---|
| Navigation CTA icon | Right arrow SVG, white, inline with button text |
| Service card category badge | 32 px SVG icon in 48 px green `#006f3b` circle |
| Why Choose Us icons | White SVG in 56–64 px green `#006f3b` circle |
| Footer contact icons | Phone, Email, Location — white SVG, ~18 px |
| Social icons | Facebook, Instagram — white SVG, ~24 px |
| FAQ toggle | Plus/minus — green `#006f3b`, ~20 px |
| Star rating | Filled star — gold `#c19966` |
| Quote mark | Large decorative SVG — gold `#c19966` |

---

## 9. Component Interaction States

### Hover States

| Component | Hover Effect |
|---|---|
| Nav links | Color change → `#006f3b` |
| Service cards | Scale up `transform: scale(1.02)`, shadow intensify |
| Portfolio work cards | Same scale + overlay lightens |
| Footer links | Color change → `#c19966` or `#ffffff` |
| CTA buttons | Background darken `#005a30` or opacity 0.9 |
| FAQ items | Background `#f2f8f5` tint |

---

## 10. Design Grid Reference (CSS Implementation)

```css
:root {
  /* Colors */
  --color-primary: #006f3b;
  --color-dark: #231f20;
  --color-white: #ffffff;
  --color-gold: #c19966;
  --color-tan-mid: #b99f80;
  --color-tan-deep: #99724b;
  --color-cream: #ede7da;
  --color-pale-green: #f2f8f5;
  --color-body-grey: #6e6e6e;
  --color-charcoal: #1a1d21;

  /* Typography */
  --font-display: 'DM Serif Display', Georgia, serif;
  --font-secondary: 'Playfair Display', Georgia, serif;
  --font-body: 'Archivo', system-ui, sans-serif;
  --font-stat: 'Platypi', Georgia, serif;

  /* Spacing */
  --section-padding: 100px;
  --content-max: 1440px;
  --side-padding: 144px;
  --card-radius: 20px;
  --btn-radius: 6px;
}
```
