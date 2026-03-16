# Design Document: GC Outfits Landing Page

## Overview

GC Outfits is a single-page React application for a premium women's fashion brand. The design goal is a minimal, image-forward aesthetic inspired by luxury fashion sites (Zara, Fashion Nova). The page drives customer engagement exclusively through WhatsApp CTAs.

The application is built with:
- **Vite** as the build tool
- **React 19** with functional components and hooks
- **Tailwind CSS v3** for all styling
- **Google Fonts** — Playfair Display (headings) + Poppins (body)
- **Intersection Observer API** for scroll-triggered animations (no external animation libraries)
- **Unsplash** for placeholder imagery

The page is a single scrollable document with eight distinct sections rendered in sequence. No routing is required.

---

## Architecture

The application follows a flat component hierarchy rooted at `App.jsx`. Each section is an independent React component. A shared custom hook (`useInView`) encapsulates the Intersection Observer logic and is consumed by every section that requires scroll animations.

```
App
├── Navbar
├── HeroSection
├── FeaturedStylesSection
├── LatestCollectionSection
├── AboutSection
├── StyleGallerySection
├── CTASection
├── Footer
└── FloatingWhatsAppButton   ← rendered outside the scroll flow, fixed position
```

### Data Flow

All data (image URLs, product titles, brand copy) is defined as static constants co-located with each component or in a central `src/data/content.js` file. No API calls or state management library is needed. The only runtime state is:

- Intersection Observer visibility flags (per section, managed by `useInView`)
- No global state store required

### Animation Strategy

Scroll animations are implemented with a single reusable pattern:

1. `useInView(ref, { threshold: 0.15 })` returns a boolean `isVisible`.
2. Each section root element receives a CSS class that transitions from `opacity-0 translate-y-6` → `opacity-100 translate-y-0` when `isVisible` becomes `true`.
3. Tailwind's `transition-all duration-700 ease-out` drives the animation — no JS animation frames.
4. Hover animations use Tailwind's `group` / `group-hover` utilities with `transition-transform duration-500 scale-105` on image elements.

---

## Components and Interfaces

### `useInView` Hook

```js
// src/hooks/useInView.js
useInView(ref: React.RefObject, options?: IntersectionObserverInit): boolean
```

Returns `true` once the referenced element has entered the viewport. Uses `{ once: true }` semantics — the element stays visible after first intersection.

---

### `Navbar`

**Props:** none  
**Responsibilities:**
- Fixed top bar (`fixed top-0 z-50 w-full`)
- Left: brand logo image (Unsplash placeholder or SVG text logo)
- Right: "Chat on WhatsApp" anchor (`href="https://wa.me/{number}"`)
- Transparent background with a subtle backdrop blur or white background on scroll (optional enhancement)
- Mobile: logo + button remain side-by-side, button text may shorten to icon-only below `sm`

---

### `HeroSection`

**Props:** none  
**Responsibilities:**
- Full viewport height (`h-screen`)
- Background: Unsplash fashion image via `bg-[url(...)]` or `<img>` with `object-cover`, plus a `bg-black/50` overlay div
- Centered content column: headline → subtext → two CTA buttons
- Scroll indicator: animated bouncing chevron/arrow at bottom center
- Fade-in animation on mount (uses `useInView` or a simple `useEffect` with a short delay since it's above the fold)

**CTA Buttons:**
- "View Collection" → smooth-scrolls to `#latest-collection`
- "Chat on WhatsApp" → `https://wa.me/{number}`

---

### `FeaturedStylesSection`

**Props:** none  
**Responsibilities:**
- Zara-style editorial grid layout:
  ```
  [ Large Left  ] [ Top Right  ]
  [ Large Left  ] [ Bottom Right]
  [    Wide Bottom Span         ]
  ```
  Implemented with CSS Grid: `grid-cols-2` with the left cell spanning 2 rows, and the bottom image spanning both columns.
- Each image wrapped in an `overflow-hidden` container; inner `<img>` has `group-hover:scale-105 transition-transform duration-500`
- Mobile (`< md`): single column, all images stacked
- Scroll fade-in via `useInView`

---

### `LatestCollectionSection`

**Props:** none  
**Responsibilities:**
- Section heading + horizontally scrollable row of product cards
- Scroll container: `flex overflow-x-auto gap-4 pb-4 snap-x snap-mandatory` with `scrollbar-hide` (custom CSS utility)
- Each card: fixed width (`w-64`), image on top + title text below, `snap-start`
- Image hover: `group-hover:scale-105 transition-transform duration-500`
- Touch swipe works natively via `overflow-x-auto` on mobile
- Scroll fade-in via `useInView`

**Product Card sub-component:**
```jsx
<ProductCard image={url} title={string} />
```

---

### `AboutSection`

**Props:** none  
**Responsibilities:**
- Two-column grid (`grid-cols-1 md:grid-cols-2`)
- Left: fashion image, `object-cover h-full`
- Right: brand copy text + "Order on WhatsApp" CTA button
- Mobile: image stacks above text (`order-first` on image)
- Scroll fade-in via `useInView`

---

### `StyleGallerySection`

**Props:** none  
**Responsibilities:**
- 3×3 grid (`grid grid-cols-3 gap-2`) of square images
- Mobile: reduces to `grid-cols-2`
- Each image: `aspect-square object-cover`, hover zoom via `group-hover:scale-105`
- Scroll fade-in via `useInView`

---

### `CTASection`

**Props:** none  
**Responsibilities:**
- Dark background (`bg-gray-900` or `bg-black`)
- Centered headline in Playfair Display, high-contrast white text
- Large "Chat on WhatsApp" button
- Scroll fade-in via `useInView`

---

### `Footer`

**Props:** none  
**Responsibilities:**
- Brand name, contact info (phone/WhatsApp number), copyright notice
- Minimal styling consistent with brand palette
- No scroll animation needed (always visible when reached)

---

### `FloatingWhatsAppButton`

**Props:** none  
**Responsibilities:**
- `fixed bottom-6 right-6 z-50`
- WhatsApp icon (SVG inline or from `public/icons.svg`)
- `href="https://wa.me/{number}"`
- Hover: `hover:scale-110 hover:shadow-xl transition-all duration-300`
- Visible on all viewports

---

## Data Models

All content is static. No database or API schema is required. The following describes the shape of data constants used in the app.

### Brand Config

```js
// src/data/content.js
export const BRAND = {
  name: "GC Outfits",
  whatsappNumber: "1234567890",   // replace with real number
  whatsappUrl: "https://wa.me/1234567890",
  tagline: "Elevate Your Style with GC Outfits",
  subtext: "Elegant fashion pieces crafted for confident modern women.",
  about: "GC Outfits is a modern fashion brand dedicated to empowering women through elegant, carefully curated pieces. Every outfit is designed to make you feel confident, stylish, and uniquely you.",
};
```

### Product Card

```js
{
  id: string,        // unique key
  image: string,     // Unsplash URL
  title: string,     // e.g. "Floral Midi Dress"
}
```

### Gallery Image

```js
{
  id: string,
  image: string,     // Unsplash URL
  alt: string,
}
```

### Featured Style

```js
{
  id: string,
  image: string,     // Unsplash URL
  alt: string,
  gridArea: "large-left" | "top-right" | "bottom-right" | "wide-bottom",
}
```

### Unsplash URL Pattern

All images use the Unsplash source API for deterministic placeholder images:

```
https://images.unsplash.com/photo-{id}?w={width}&h={height}&fit=crop&auto=format
```

This avoids random image changes on reload while keeping images free and high-quality.

---

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system — essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property 1: Scroll animation visibility toggle

*For any* section component that uses the `useInView` hook, when the `isVisible` flag transitions from `false` to `true`, the section's root element should have the visible CSS classes applied (e.g., `opacity-100 translate-y-0`) and should not have the hidden CSS classes (e.g., `opacity-0 translate-y-6`).

**Validates: Requirements 4.3, 5.6, 6.5, 7.5, 8.4**

---

### Property 2: All images use Unsplash placeholder URLs

*For any* image element rendered anywhere in the application (Featured Styles, Latest Collection, Style Gallery, About, Hero), its `src` attribute should contain `images.unsplash.com`.

**Validates: Requirements 3.2, 4.4, 5.5, 7.3**

---

### Property 3: Product card always renders image and title

*For any* product card data object with a valid `image` URL and non-empty `title` string, the rendered `ProductCard` component should contain both an `<img>` element with a non-empty `src` and a text element displaying the title.

**Validates: Requirements 5.2**

---

### Property 4: All WhatsApp links use wa.me format

*For any* WhatsApp CTA element rendered in the application (Navbar, Hero, About, CTA Section, Floating Button), its `href` attribute should match the pattern `https://wa.me/{digits}`.

**Validates: Requirements 2.2, 3.5, 6.3, 8.3, 10.3**

---

## Error Handling

Since this is a static landing page with no API calls or user-submitted data, error surface is minimal. The following cases are addressed:

### Image Load Failures

- All `<img>` elements should include an `alt` attribute for accessibility and graceful degradation when images fail to load.
- Unsplash URLs are deterministic (fixed photo IDs) so random failures are unlikely, but the layout should not break if an image returns a 404 — `object-cover` containers maintain their dimensions regardless.

### WhatsApp Number Configuration

- The `BRAND.whatsappNumber` constant is the single source of truth for all `wa.me` links. If the number is not configured, all links will point to `https://wa.me/` which is a graceful no-op (WhatsApp will prompt for a number). A comment in `content.js` will remind developers to set the real number.

### Intersection Observer Availability

- `IntersectionObserver` is supported in all modern browsers. For environments where it is unavailable (e.g., very old browsers or SSR), the `useInView` hook should default to `isVisible = true` so all content is visible without animation rather than permanently hidden.

```js
// Fallback in useInView.js
if (typeof IntersectionObserver === 'undefined') {
  return true; // show content immediately
}
```

### Font Loading

- Google Fonts are loaded via a `<link>` in `index.html`. If the font fails to load, Tailwind's font-family stack falls back to `serif` (Playfair Display) and `sans-serif` (Poppins), which maintains readability.

---

## Testing Strategy

### Dual Testing Approach

Both unit tests and property-based tests are used. They are complementary:
- **Unit tests** verify specific rendered content, correct element presence, and concrete behavior examples.
- **Property-based tests** verify universal invariants that should hold across all valid inputs.

### Testing Stack

- **Test runner**: [Vitest](https://vitest.dev/) (native Vite integration, no config overhead)
- **Component rendering**: [@testing-library/react](https://testing-library.com/docs/react-testing-library/intro/)
- **Property-based testing**: [fast-check](https://fast-check.io/) — mature, TypeScript-friendly, works with Vitest

### Unit Tests

Unit tests focus on concrete examples and edge cases. Avoid writing unit tests that duplicate what property tests already cover.

**`useInView` hook**
- Returns `false` initially
- Returns `true` after the observed element intersects
- Returns `true` immediately when `IntersectionObserver` is unavailable (fallback)

**`Navbar`**
- Renders a logo image element (Req 2.1)
- Renders a "Chat on WhatsApp" link with `href` matching `wa.me` pattern (Req 2.2)

**`HeroSection`**
- Renders the exact headline text "Elevate Your Style with GC Outfits" (Req 3.3)
- Renders the exact subtext (Req 3.4)
- Renders both CTA buttons with correct text (Req 3.5)
- Renders a scroll indicator element (Req 3.6)

**`FeaturedStylesSection`**
- Renders exactly 4 images (Req 4.1)

**`LatestCollectionSection`**
- Scroll container has `overflow-x-auto` class (Req 5.1)

**`AboutSection`**
- Renders brand description text (Req 6.2)
- Renders "Order on WhatsApp" link with `wa.me` href (Req 6.3)

**`StyleGallerySection`**
- Renders exactly 9 images (Req 7.1)

**`CTASection`**
- Renders the exact headline "Create Your Perfect Outfit" (Req 8.2)
- Renders "Chat on WhatsApp" link with `wa.me` href (Req 8.3)
- Root element has a dark background CSS class (Req 8.1)

**`Footer`**
- Renders brand name "GC Outfits" (Req 9.1)
- Renders contact information (Req 9.2)
- Renders a copyright notice containing "©" or "Copyright" (Req 9.3)

**`FloatingWhatsAppButton`**
- Has `fixed` positioning class (Req 10.1)
- `href` matches `wa.me` pattern (Req 10.3)
- Has hover animation CSS classes (Req 10.4)
- Does not have any `hidden` or `md:hidden` class (Req 10.5)

### Property-Based Tests

Each property test runs a minimum of **100 iterations** via fast-check. Each test is tagged with a comment referencing the design property.

**Property 1: Scroll animation visibility toggle**
```
// Feature: gc-outfits-landing-page, Property 1: Scroll animation visibility toggle
fc.assert(fc.property(
  fc.constantFrom(FeaturedStylesSection, LatestCollectionSection, AboutSection, StyleGallerySection, CTASection),
  (SectionComponent) => {
    // Render with isVisible=false → check hidden classes present
    // Render with isVisible=true → check visible classes present, hidden classes absent
  }
), { numRuns: 100 });
```

**Property 2: All images use Unsplash placeholder URLs**
```
// Feature: gc-outfits-landing-page, Property 2: All images use Unsplash placeholder URLs
fc.assert(fc.property(
  fc.array(fc.record({ id: fc.uuid(), image: fc.webUrl(), title: fc.string() }), { minLength: 1, maxLength: 20 }),
  (products) => {
    // Render LatestCollectionSection with generated product data
    // All img[src] values should contain 'images.unsplash.com'
    // (enforced by the data constants — this property validates the constraint holds for any data set)
  }
), { numRuns: 100 });
```

**Property 3: Product card always renders image and title**
```
// Feature: gc-outfits-landing-page, Property 3: Product card always renders image and title
fc.assert(fc.property(
  fc.record({
    id: fc.uuid(),
    image: fc.constant('https://images.unsplash.com/photo-test?w=400&h=500&fit=crop'),
    title: fc.string({ minLength: 1 }),
  }),
  (cardData) => {
    const { getByRole, getByText } = render(<ProductCard {...cardData} />);
    expect(getByRole('img').getAttribute('src')).toBeTruthy();
    expect(getByText(cardData.title)).toBeTruthy();
  }
), { numRuns: 100 });
```

**Property 4: All WhatsApp links use wa.me format**
```
// Feature: gc-outfits-landing-page, Property 4: All WhatsApp links use wa.me format
fc.assert(fc.property(
  fc.stringMatching(/^\d{7,15}$/),  // valid phone number digits
  (phoneNumber) => {
    // Render App with BRAND.whatsappNumber = phoneNumber
    // All anchor[href] values that are WhatsApp links should match /^https:\/\/wa\.me\/\d+$/
  }
), { numRuns: 100 });
```
