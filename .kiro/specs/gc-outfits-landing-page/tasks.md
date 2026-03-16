# Implementation Plan: GC Outfits Landing Page

## Overview

Implement a single-page React + Tailwind CSS landing page for GC Outfits. Tasks are ordered to build foundational pieces first (setup, hook, data), then each section component, then wire everything together, with testing sub-tasks co-located with their implementation.

## Tasks

- [x] 1. Project setup and testing infrastructure
  - Install vitest, @testing-library/react, @testing-library/jest-dom, @testing-library/user-event, fast-check, and jsdom as dev dependencies
  - Add `test` script to package.json: `"test": "vitest --run"`
  - Configure vitest in `vite.config.js`: set `environment: 'jsdom'`, add `setupFiles` pointing to a test setup file
  - Create `src/test/setup.js` that imports `@testing-library/jest-dom`
  - Add Google Fonts `<link>` tags for Playfair Display and Poppins to `index.html`
  - Add `html { scroll-behavior: smooth; }` and `.scrollbar-hide` utility to `src/index.css`
  - Extend `tailwind.config.js` with `fontFamily`: `{ heading: ['Playfair Display', 'serif'], body: ['Poppins', 'sans-serif'] }`
  - _Requirements: 1.2, 1.3, 1.4_

- [x] 2. `useInView` hook and static content data
  - [x] 2.1 Implement `src/hooks/useInView.js`
    - Accept `(ref, options)` and return a boolean `isVisible`
    - Use `IntersectionObserver` with `{ threshold: 0.15 }` default; set `isVisible = true` on first intersection and disconnect observer (once semantics)
    - Return `true` immediately when `IntersectionObserver` is unavailable (fallback for old browsers / test environments)
    - _Requirements: 4.3, 5.6, 6.5, 7.5, 8.4_

  - [ ]* 2.2 Write unit tests for `useInView`
    - Test returns `false` initially
    - Test returns `true` after intersection fires
    - Test returns `true` immediately when `IntersectionObserver` is undefined
    - File: `src/hooks/useInView.test.js`
    - _Requirements: 4.3, 5.6, 6.5, 7.5, 8.4_

  - [x] 2.3 Create `src/data/content.js` with all static constants
    - Export `BRAND` config (name, whatsappNumber, whatsappUrl, tagline, subtext, about)
    - Export `FEATURED_STYLES` array (4 items with id, image, alt, gridArea)
    - Export `PRODUCTS` array (6–8 items with id, image, title)
    - Export `GALLERY_IMAGES` array (exactly 9 items with id, image, alt)
    - All image URLs must use the `https://images.unsplash.com/photo-{id}?w=...&h=...&fit=crop&auto=format` pattern
    - _Requirements: 3.2, 4.4, 5.5, 7.3_

- [x] 3. Navbar component
  - [x] 3.1 Implement `src/components/Navbar.jsx`
    - Fixed top bar: `fixed top-0 z-50 w-full bg-white/90 backdrop-blur`
    - Left: brand logo `<img>` (Unsplash placeholder or inline SVG text)
    - Right: "Chat on WhatsApp" anchor with `href={BRAND.whatsappUrl}`
    - Mobile-responsive: logo + button remain side-by-side; button text may shorten below `sm`
    - _Requirements: 2.1, 2.2, 2.3, 2.4_

  - [ ]* 3.2 Write unit tests for `Navbar`
    - Renders a logo `<img>` element (Req 2.1)
    - Renders a link with text "Chat on WhatsApp" whose `href` matches `/^https:\/\/wa\.me\/\d+$/` (Req 2.2)
    - File: `src/components/Navbar.test.jsx`
    - _Requirements: 2.1, 2.2_

- [x] 4. HeroSection component
  - [x] 4.1 Implement `src/components/HeroSection.jsx`
    - Full viewport height (`h-screen`), background Unsplash image with `object-cover` + `bg-black/50` overlay
    - Centered column: headline (Playfair Display) → subtext (Poppins) → two CTA buttons
    - "View Collection" button smooth-scrolls to `#latest-collection`; "Chat on WhatsApp" links to `BRAND.whatsappUrl`
    - Animated scroll-down indicator (bouncing chevron) at bottom center
    - Fade-in on mount via `useInView` or a `useEffect` with short delay
    - _Requirements: 3.1, 3.2, 3.3, 3.4, 3.5, 3.6, 3.7_

  - [ ]* 4.2 Write unit tests for `HeroSection`
    - Renders headline "Elevate Your Style with GC Outfits" (Req 3.3)
    - Renders subtext "Elegant fashion pieces crafted for confident modern women." (Req 3.4)
    - Renders "View Collection" and "Chat on WhatsApp" buttons (Req 3.5)
    - Renders a scroll indicator element (Req 3.6)
    - File: `src/components/HeroSection.test.jsx`
    - _Requirements: 3.3, 3.4, 3.5, 3.6_

- [x] 5. FeaturedStylesSection component
  - [x] 5.1 Implement `src/components/FeaturedStylesSection.jsx`
    - Zara-style CSS Grid: `grid-cols-2`, left cell spans 2 rows, bottom image spans both columns
    - Each image wrapped in `overflow-hidden` container; inner `<img>` has `group-hover:scale-105 transition-transform duration-500`
    - Mobile (`< md`): single column, all images stacked
    - Scroll fade-in via `useInView`: root element transitions `opacity-0 translate-y-6` → `opacity-100 translate-y-0`
    - _Requirements: 4.1, 4.2, 4.3, 4.4, 4.5_

  - [ ]* 5.2 Write unit tests for `FeaturedStylesSection`
    - Renders exactly 4 `<img>` elements (Req 4.1)
    - File: `src/components/FeaturedStylesSection.test.jsx`
    - _Requirements: 4.1_

- [x] 6. LatestCollectionSection component and ProductCard sub-component
  - [x] 6.1 Implement `src/components/ProductCard.jsx`
    - Fixed-width card (`w-64 snap-start`): `<img>` on top + title text below
    - Image wrapped in `overflow-hidden`; `group-hover:scale-105 transition-transform duration-500`
    - Props: `{ id, image, title }`
    - _Requirements: 5.2, 5.3_

  - [x] 6.2 Implement `src/components/LatestCollectionSection.jsx`
    - Section heading + scroll container: `flex overflow-x-auto gap-4 pb-4 snap-x snap-mandatory scrollbar-hide`
    - Renders `<ProductCard>` for each item in `PRODUCTS`
    - Scroll fade-in via `useInView`
    - _Requirements: 5.1, 5.4, 5.5, 5.6_

  - [ ]* 6.3 Write property test — Property 3: ProductCard always renders image and title
    - **Property 3: Product card always renders image and title**
    - **Validates: Requirements 5.2**
    - Use `fc.record({ id: fc.uuid(), image: fc.constant('https://images.unsplash.com/photo-test?w=400&h=500&fit=crop'), title: fc.string({ minLength: 1 }) })` with 100 runs
    - Assert rendered `<img>` has non-empty `src` and title text is present
    - File: `src/components/LatestCollectionSection.test.jsx`
    - _Requirements: 5.2_

  - [ ]* 6.4 Write unit tests for `LatestCollectionSection`
    - Scroll container has `overflow-x-auto` class (Req 5.1)
    - File: `src/components/LatestCollectionSection.test.jsx`
    - _Requirements: 5.1_

- [x] 7. AboutSection component
  - [x] 7.1 Implement `src/components/AboutSection.jsx`
    - Two-column grid (`grid-cols-1 md:grid-cols-2`)
    - Left: Unsplash fashion image, `object-cover h-full`
    - Right: brand copy from `BRAND.about` + "Order on WhatsApp" anchor with `href={BRAND.whatsappUrl}`
    - Mobile: image stacks above text
    - Scroll fade-in via `useInView`
    - _Requirements: 6.1, 6.2, 6.3, 6.4, 6.5_

  - [ ]* 7.2 Write unit tests for `AboutSection`
    - Renders brand description text (Req 6.2)
    - Renders "Order on WhatsApp" link with `href` matching `/^https:\/\/wa\.me\/\d+$/` (Req 6.3)
    - File: `src/components/AboutSection.test.jsx`
    - _Requirements: 6.2, 6.3_

- [x] 8. StyleGallerySection component
  - [x] 8.1 Implement `src/components/StyleGallerySection.jsx`
    - 3×3 grid (`grid grid-cols-3 gap-2`), reduces to `grid-cols-2` on mobile
    - Renders exactly 9 images from `GALLERY_IMAGES`; each `aspect-square object-cover`
    - Hover zoom via `group-hover:scale-105 transition-transform duration-500`
    - Scroll fade-in via `useInView`
    - _Requirements: 7.1, 7.2, 7.3, 7.4, 7.5_

  - [ ]* 8.2 Write unit tests for `StyleGallerySection`
    - Renders exactly 9 `<img>` elements (Req 7.1)
    - File: `src/components/StyleGallerySection.test.jsx`
    - _Requirements: 7.1_

- [x] 9. CTASection and Footer components
  - [x] 9.1 Implement `src/components/CTASection.jsx`
    - Dark background (`bg-gray-900`), centered Playfair Display headline "Create Your Perfect Outfit"
    - Large "Chat on WhatsApp" anchor with `href={BRAND.whatsappUrl}`
    - Scroll fade-in via `useInView`
    - _Requirements: 8.1, 8.2, 8.3, 8.4_

  - [ ]* 9.2 Write unit tests for `CTASection`
    - Renders headline "Create Your Perfect Outfit" (Req 8.2)
    - Renders "Chat on WhatsApp" link with `href` matching `/^https:\/\/wa\.me\/\d+$/` (Req 8.3)
    - Root element has a dark background class (`bg-gray-900` or `bg-black`) (Req 8.1)
    - File: `src/components/CTASection.test.jsx`
    - _Requirements: 8.1, 8.2, 8.3_

  - [x] 9.3 Implement `src/components/Footer.jsx`
    - Brand name "GC Outfits", contact info (WhatsApp number), copyright notice
    - Minimal styling consistent with brand palette
    - _Requirements: 9.1, 9.2, 9.3, 9.4_

  - [ ]* 9.4 Write unit tests for `Footer`
    - Renders "GC Outfits" (Req 9.1)
    - Renders contact information (Req 9.2)
    - Renders copyright notice containing "©" or "Copyright" (Req 9.3)
    - File: `src/components/Footer.test.jsx`
    - _Requirements: 9.1, 9.2, 9.3_

- [x] 10. FloatingWhatsAppButton component
  - [x] 10.1 Implement `src/components/FloatingWhatsAppButton.jsx`
    - `fixed bottom-6 right-6 z-50` positioning
    - WhatsApp SVG icon (inline or from `public/icons.svg`)
    - `href={BRAND.whatsappUrl}`
    - Hover animation: `hover:scale-110 hover:shadow-xl transition-all duration-300`
    - No `hidden` or `md:hidden` class — visible on all viewports
    - _Requirements: 10.1, 10.2, 10.3, 10.4, 10.5_

  - [ ]* 10.2 Write unit tests for `FloatingWhatsAppButton`
    - Has `fixed` class (Req 10.1)
    - `href` matches `/^https:\/\/wa\.me\/\d+$/` (Req 10.3)
    - Has hover animation CSS classes (Req 10.4)
    - Does not have `hidden` or `md:hidden` class (Req 10.5)
    - File: `src/components/FloatingWhatsAppButton.test.jsx`
    - _Requirements: 10.1, 10.3, 10.4, 10.5_

- [ ] 11. Checkpoint — Ensure all tests pass
  - Ensure all tests pass, ask the user if questions arise.

- [ ] 12. Property-based tests
  - [ ]* 12.1 Write property test — Property 1: Scroll animation visibility toggle
    - **Property 1: Scroll animation visibility toggle**
    - **Validates: Requirements 4.3, 5.6, 6.5, 7.5, 8.4**
    - Use `fc.constantFrom(FeaturedStylesSection, LatestCollectionSection, AboutSection, StyleGallerySection, CTASection)` with 100 runs
    - Mock `useInView` to return `false` → assert root element has `opacity-0` and `translate-y-6` classes
    - Mock `useInView` to return `true` → assert root element has `opacity-100` and `translate-y-0` classes, and does NOT have `opacity-0`
    - File: `src/components/animations.property.test.jsx`
    - _Requirements: 4.3, 5.6, 6.5, 7.5, 8.4_

  - [ ]* 12.2 Write property test — Property 2: All images use Unsplash placeholder URLs
    - **Property 2: All images use Unsplash placeholder URLs**
    - **Validates: Requirements 3.2, 4.4, 5.5, 7.3**
    - Render the full `App` component (or each image-bearing section individually)
    - Query all `img` elements; assert every `src` contains `images.unsplash.com`
    - Run with `fc.assert(fc.property(fc.constant(null), () => { ... }), { numRuns: 1 })` — deterministic data, single run is sufficient; or use `fc.array` of product records to vary input
    - File: `src/components/images.property.test.jsx`
    - _Requirements: 3.2, 4.4, 5.5, 7.3_

  - [ ]* 12.3 Write property test — Property 4: All WhatsApp links use wa.me format
    - **Property 4: All WhatsApp links use wa.me format**
    - **Validates: Requirements 2.2, 3.5, 6.3, 8.3, 10.3**
    - Use `fc.stringMatching(/^\d{7,15}$/)` to generate phone number strings with 100 runs
    - For each generated number, render `App` (or each CTA component) with `BRAND.whatsappUrl` set to `https://wa.me/{number}`
    - Query all anchors whose `href` contains `wa.me`; assert each matches `/^https:\/\/wa\.me\/\d+$/`
    - File: `src/components/whatsapp.property.test.jsx`
    - _Requirements: 2.2, 3.5, 6.3, 8.3, 10.3_

- [x] 13. Wire everything together in `App.jsx`
  - [x] 13.1 Rewrite `src/App.jsx` to import and render all components in order
    - Import: Navbar, HeroSection, FeaturedStylesSection, LatestCollectionSection, AboutSection, StyleGallerySection, CTASection, Footer, FloatingWhatsAppButton
    - Render in sequence; add `id="latest-collection"` to `LatestCollectionSection` wrapper for the Hero scroll anchor
    - Remove the default Vite boilerplate (useState, logo imports, App.css import)
    - _Requirements: 1.1_

  - [ ]* 13.2 Write smoke test for `App`
    - Renders without crashing
    - All section headings are present in the document
    - File: `src/App.test.jsx`
    - _Requirements: 1.1_

- [ ] 14. Final checkpoint — Ensure all tests pass
  - Run `npm test` and confirm all tests pass. Ask the user if any questions arise.

## Notes

- Tasks marked with `*` are optional and can be skipped for a faster MVP
- Each task references specific requirements for traceability
- Checkpoints ensure incremental validation
- Property tests validate universal correctness properties (Properties 1–4 from design.md)
- Unit tests validate specific examples and edge cases
- `BRAND.whatsappNumber` in `src/data/content.js` is the single source of truth — update it with the real number before going live
