# Component Plan — Paver Patio NJ

> **Framework:** Astro + TypeScript
> **Source Design:** Figma `pnaLcvlRKNGqL7xFQzzNXQ`
> **Status:** Pre-coding plan — approved before implementation begins

---

## Component Architecture Overview

```
src/
├── components/
│   ├── layout/
│   │   ├── Navigation.astro        # Site header + nav + CTA
│   │   └── Footer.astro            # Site footer with 4 columns + bar
│   ├── ui/
│   │   ├── Button.astro            # Primary, secondary, white variants
│   │   ├── SectionHeader.astro     # Eyebrow + underline SVG + H2 + subtext
│   │   └── Badge.astro             # Green pill badge (service categories)
│   ├── sections/
│   │   ├── Hero.astro              # Full-width banner carousel (4 variants)
│   │   ├── AboutUs.astro           # 2-column: text + image + stats
│   │   ├── ServiceOverview.astro   # 3×3 grid of service cards
│   │   ├── OurProcess.astro        # Dark bg, 6-step process + center photo
│   │   ├── WhyChooseUs.astro       # 7 icon stat items in 2 rows
│   │   ├── FeaturedProjects.astro  # Before/after cards + green CTA bar
│   │   ├── OutdoorLiving.astro     # Split: image left + content right
│   │   ├── Financing.astro         # Full-bleed image + overlay card
│   │   ├── ClientReviews.astro     # Green bg, before/after + testimonials
│   │   ├── ServiceAreas.astro      # Dark bg, 2 white area cards
│   │   ├── Portfolio.astro         # Horizontal scroll of 5 work cards
│   │   ├── FAQ.astro               # Accordion FAQ list
│   │   └── ContactForm.astro       # Form with image background
│   └── cards/
│       ├── ServiceCard.astro       # 460×329 image card with gradient + badge
│       ├── ProcessStep.astro       # Pale green step card
│       ├── StatItem.astro          # Icon circle + label + sub-label
│       ├── ProjectCard.astro       # Before/after pair card
│       ├── TestimonialCard.astro   # Quote + client + stars
│       ├── MetricCard.astro        # Review metric (rating, percentage)
│       ├── ServiceAreaCard.astro   # White card on dark bg with map
│       ├── WorkCard.astro          # Portfolio horizontal scroll card
│       └── FAQItem.astro           # Accordion item
└── pages/
    └── index.astro                 # Assembles all sections in order
```

---

## Component Specifications

---

### `Navigation.astro`

**Props:**
```typescript
interface Props {
  currentPage?: string;
}
```

**Structure:**
```
<header>
  ├── MiniBar (38px top bar — dark bg, contact info)
  └── MainNav (100px — white bg)
      ├── Logo (SVG, 234×62px)
      ├── NavLinks (6 items: Services, Process, Projects, About, Reviews, Contact)
      ├── PhoneNumber (732-866-1661)
      └── CTAButton (Button.astro — "Get a Free Estimate" + arrow icon)
```

**Behavior:** Sticky on scroll, mobile: hamburger menu

---

### `Footer.astro`

**Props:** None (static content)

**Structure:**
```
<footer>
  ├── UpperFooter (4 columns)
  │   ├── BrandCol (logo + tagline + social icons)
  │   ├── ServicesCol (9 service links)
  │   ├── CompanyCol (About, Process, etc.)
  │   └── InfoCol (phone, email, address with icons)
  └── FooterBar (copyright + legal links)
```

---

### `Button.astro`

**Props:**
```typescript
interface Props {
  variant: 'primary' | 'secondary' | 'white';
  href?: string;
  size?: 'md' | 'lg';
  icon?: boolean;  // show right arrow
  type?: 'button' | 'submit';
  class?: string;
}
```

**Variants:**
- `primary` → green bg, white text, arrow icon
- `secondary` → transparent bg, white border, white text
- `white` → white bg, green text

---

### `SectionHeader.astro`

**Props:**
```typescript
interface Props {
  eyebrow: string;
  heading: string;
  subtext?: string;
  align?: 'left' | 'center';
  theme?: 'light' | 'dark';  // 'light' = green eyebrow, dark heading | 'dark' = gold eyebrow, white heading
}
```

**Structure:**
```
<div class="section-header">
  <span class="eyebrow">{eyebrow}</span>
  <SVG class="underline-decoration" />
  <h2>{heading}</h2>
  {subtext && <p>{subtext}</p>}
</div>
```

---

### `Hero.astro`

**Props:**
```typescript
interface Props {
  slides: Array<{
    image: string;
    heading: string;
    subtext?: string;
    ctaPrimary?: string;
    ctaSecondary?: string;
  }>;
}
```

**Structure:**
- Full-width 1728 × 1010 px equivalent (100vw × ~90vh)
- 4 slide variants with auto-play or manual navigation
- Dark gradient overlay on each slide
- Text + 2 CTAs positioned left-center

---

### `ServiceCard.astro`

**Props:**
```typescript
interface Props {
  title: string;
  description: string;
  image: string;
  category: string;
  categoryIcon: string;  // SVG icon path
  href?: string;
}
```

**Structure:**
```
<article class="service-card" style="border-radius: 20px; overflow: hidden;">
  <img src={image} />
  <div class="gradient-overlay" />
  <div class="badge top-left">
    <img src={categoryIcon} />
  </div>
  <div class="card-content bottom">
    <h3>{title}</h3>
    <p>{description}</p>
  </div>
</article>
```

---

### `ProcessStep.astro`

**Props:**
```typescript
interface Props {
  stepNumber: number;
  title: string;
  description: string;
}
```

**Structure:**
- Background: `#f2f8f5`, `border-radius: 20px`, padding 32px
- Step number: gold `#c19966`, large `DM Serif Display`
- Title: `Archivo SemiBold` `#231f20`
- Description: `Archivo Regular` `#6e6e6e`

---

### `StatItem.astro`

**Props:**
```typescript
interface Props {
  icon: string;         // SVG icon path
  label: string;        // e.g. "22 Years"
  sublabel: string;     // e.g. "In Business"
  divider?: 'right';    // show right divider line
}
```

---

### `TestimonialCard.astro`

**Props:**
```typescript
interface Props {
  quote: string;
  clientName: string;
  rating: number;      // 1-5 stars
  beforeImage?: string;
  afterImage?: string;
}
```

---

### `ServiceAreaCard.astro`

**Props:**
```typescript
interface Props {
  title: string;        // e.g. "Three-County Focus"
  subtitle: string;     // e.g. "Hardscaping & Landscaping"
  counties: string[];   // e.g. ["Monmouth", "Ocean", "Middlesex"]
  mapImage: string;     // Map graphic
  note?: string;        // e.g. "All 21 NJ Counties"
}
```

---

### `WorkCard.astro`

**Props:**
```typescript
interface Props {
  image: string;
  title: string;
  category?: string;
  href?: string;
}
```

---

### `FAQItem.astro`

**Props:**
```typescript
interface Props {
  question: string;
  answer: string;
  defaultOpen?: boolean;
}
```

**Behavior:** Accordion — click to toggle `answer` visibility; `+` becomes `−`

---

### `MetricCard.astro`

**Props:**
```typescript
interface Props {
  platform: string;    // e.g. "Google"
  rating: string;      // e.g. "4.9" or "100%"
  label: string;       // e.g. "Rating" or "5-Star Reviews"
  icon?: string;       // Platform logo SVG
}
```

---

### `ProjectCard.astro`

**Props:**
```typescript
interface Props {
  title: string;
  description?: string;
  beforeImage: string;
  afterImage: string;
}
```

---

## Page Assembly — `index.astro`

```astro
---
import Navigation from '../components/layout/Navigation.astro';
import Footer from '../components/layout/Footer.astro';
import Hero from '../components/sections/Hero.astro';
import AboutUs from '../components/sections/AboutUs.astro';
import ServiceOverview from '../components/sections/ServiceOverview.astro';
import OurProcess from '../components/sections/OurProcess.astro';
import WhyChooseUs from '../components/sections/WhyChooseUs.astro';
import FeaturedProjects from '../components/sections/FeaturedProjects.astro';
import OutdoorLiving from '../components/sections/OutdoorLiving.astro';
import Financing from '../components/sections/Financing.astro';
import ClientReviews from '../components/sections/ClientReviews.astro';
import ServiceAreas from '../components/sections/ServiceAreas.astro';
import Portfolio from '../components/sections/Portfolio.astro';
import FAQ from '../components/sections/FAQ.astro';
import ContactForm from '../components/sections/ContactForm.astro';
---

<Navigation />
<main>
  <Hero />           <!-- y=0, h=1010 -->
  <AboutUs />        <!-- y=1130 -->
  <ServiceOverview /><!-- y=2222 -->
  <OurProcess />     <!-- y=3593 -->
  <WhyChooseUs />    <!-- y=4723 -->
  <FeaturedProjects /><!-- y=5502 -->
  <OutdoorLiving />  <!-- y=6880 -->
  <Financing />      <!-- y=7500 -->
  <ClientReviews />  <!-- y=8362 -->
  <ServiceAreas />   <!-- y=9310 -->
  <Portfolio />      <!-- y=10215 -->
  <FAQ />            <!-- y=10737 -->
  <ContactForm />    <!-- y=11495 -->
</main>
<Footer />           <!-- y=12178 -->
```

---

## Sanity CMS Schema Plan (for Phase 3 approval)

> **Do NOT create schemas until approved.**

Planned schema types:

| Schema Type | Purpose |
|---|---|
| `heroSlide` | Hero banner variants (image, heading, cta) |
| `service` | Service cards (name, description, image, icon, category) |
| `processStep` | Process steps (number, title, description) |
| `whyChooseItem` | Why Choose items (icon, label, sublabel) |
| `project` | Portfolio projects (before/after images, title, category) |
| `testimonial` | Client reviews (quote, name, rating) |
| `faqItem` | FAQ questions and answers |
| `siteSettings` | Logo, contact info, address, social links |
