# Implementation Plan: Dilitech 3D Premium Website

## Overview

Build a premium single-page marketing website for Dilitech (Malian computer retailer) using Next.js 14 App Router, Tailwind CSS, React Three Fiber, GSAP ScrollTrigger, and Framer Motion. The implementation follows an incremental approach: scaffolding → shared utilities → theme → navigation → 3D layer → sections → animations → optimization → testing → final assembly.

## Tasks

- [x] 1. Project scaffolding and configuration
  - [x] 1.1 Initialize Next.js 14 project with App Router, TypeScript, Tailwind CSS, and install dependencies (react-three-fiber, drei, three, gsap, framer-motion, fast-check, vitest, @testing-library/react, @testing-library/user-event, jsdom)
    - Configure `tailwind.config.ts` with `darkMode: 'class'`, brand color `#02a3da`, and mobile-first breakpoints (768px, 1024px)
    - Configure `next.config.js` for image optimization (WebP format)
    - Set up Vitest config with jsdom environment and React Testing Library
    - Configure Inter font via `next/font/google` in layout
    - _Requirements: 10.1, 10.5, 11.2, 13.1, 13.2, 13.3, 14.1_

  - [x] 1.2 Create `globals.css` with Tailwind directives and CSS custom properties
    - Add `@tailwind base`, `@tailwind components`, `@tailwind utilities`
    - Define CSS custom properties for brand colors, section padding (min 80px desktop), and smooth scroll-behavior
    - _Requirements: 13.1, 13.4, 11.5_

- [x] 2. Shared types, constants, and utility functions
  - [x] 2.1 Create `src/lib/types.ts` with all shared TypeScript interfaces
    - Define `CameraKeyframe`, `NavLink`, `ProductCardProps`, `Testimonial`, `ContactFormState`, `ContactFormErrors`, `ValidationResult`, `ThemeContextValue`, `DeviceCapability`, `WhatsAppButtonProps`, `Scene3DProps`, `ModelViewerProps`, `CameraControllerProps`, `ScrollCameraProps`, `TestimonialSliderProps`
    - _Requirements: 14.3_

  - [x] 2.2 Create `src/lib/constants.ts` with all static data and configuration
    - Define `CAMERA_KEYFRAMES`, `PRODUCTS`, `TESTIMONIALS`, `THEME_CONFIG`, `WHATSAPP_CONFIG`, `NAV_LINKS`
    - _Requirements: 4.1, 5.2, 5.3, 7.3, 9.3, 8.5, 14.4_

  - [x] 2.3 Create `src/lib/validation.ts` with contact form validation logic
    - Implement `validateContactForm(state: ContactFormState): ValidationResult`
    - Name: required, min 2 chars, trimmed; Email: required, standard email regex; Message: required, min 10 chars, trimmed
    - Return `{ valid: true, errors: {} }` for valid inputs, `{ valid: false, errors: {...} }` for invalid inputs with French error messages
    - _Requirements: 8.2, 8.3_

  - [x] 2.4 Write property tests for contact form validation (valid inputs)
    - **Property 6: Contact form validation accepts all valid inputs**
    - Generate random valid names (non-empty, ≥2 chars), valid emails, valid messages (≥10 chars) using fast-check
    - Verify `validateContactForm` returns `{ valid: true, errors: {} }`
    - Tag: `Feature: dilitech-3d-website, Property 6: Contact form validation accepts all valid inputs`
    - Min 100 iterations
    - **Validates: Requirements 8.2**

  - [ ]* 2.5 Write property tests for contact form validation (invalid inputs)
    - **Property 7: Contact form validation rejects invalid inputs**
    - Generate random invalid inputs (empty name, malformed email, empty message) using fast-check
    - Verify `validateContactForm` returns `{ valid: false }` with specific error messages for invalid fields only
    - Tag: `Feature: dilitech-3d-website, Property 7: Contact form validation rejects invalid inputs`
    - Min 100 iterations
    - **Validates: Requirements 8.3**

  - [ ]* 2.6 Write property test for WhatsApp URL construction
    - **Property 8: WhatsApp URL construction**
    - Generate random phone number strings (digits only) and message strings using fast-check
    - Verify URL equals `https://wa.me/{phoneNumber}?text={encodeURIComponent(message)}`
    - Create a `buildWhatsAppUrl(phoneNumber: string, message: string): string` utility in `src/lib/validation.ts` or a separate util file
    - Tag: `Feature: dilitech-3d-website, Property 8: WhatsApp URL construction`
    - Min 100 iterations
    - **Validates: Requirements 8.5**

- [x] 3. Checkpoint - Ensure all tests pass
  - Ensure all tests pass, ask the user if questions arise.

- [x] 4. Theme context and dark/light mode
  - [x] 4.1 Create `src/context/ThemeContext.tsx` with ThemeProvider and useTheme hook
    - Default to `'dark'` theme
    - Persist to `localStorage` key `'dilitech-theme'`
    - Apply `class="dark"` on `<html>` element
    - Handle localStorage unavailability gracefully (fallback to in-memory)
    - Smooth color transition (200-400ms) on toggle via CSS transition on `<html>`
    - _Requirements: 9.1, 9.2, 9.3, 9.4, 9.5_

  - [ ]* 4.2 Write property test for theme toggle round-trip
    - **Property 9: Theme toggle is a round-trip involution**
    - Generate random initial theme values ('dark' | 'light') using fast-check
    - Verify toggleTheme once produces opposite, twice restores original
    - Verify localStorage is updated correctly
    - Tag: `Feature: dilitech-3d-website, Property 9: Theme toggle is a round-trip involution`
    - Min 100 iterations
    - **Validates: Requirements 9.2, 9.4**

- [x] 5. Custom hooks
  - [x] 5.1 Create `src/hooks/useReducedMotion.ts`
    - Return boolean based on `prefers-reduced-motion: reduce` media query
    - _Requirements: 12.5_

  - [x] 5.2 Create `src/hooks/useDeviceCapability.ts`
    - Detect device memory via `navigator.deviceMemory`
    - Return `{ isLowEnd, maxPixelRatio }`: memory < 4GB → maxPixelRatio ≤ 1.5; memory ≥ 4GB → maxPixelRatio up to native (capped at 2)
    - _Requirements: 11.4_

  - [x] 5.3 Create `src/hooks/useScrollProgress.ts`
    - Accept a ref to an HTML element, return normalized scroll progress (0-1) for that element
    - _Requirements: 4.5_

  - [ ]* 5.4 Write property test for device capability mapping
    - **Property 10: Device capability maps memory to pixel ratio**
    - Generate random device memory values using fast-check
    - Verify memory < 4GB → maxPixelRatio ≤ 1.5; memory ≥ 4GB → maxPixelRatio ≤ 2
    - Tag: `Feature: dilitech-3d-website, Property 10: Device capability maps memory to pixel ratio`
    - Min 100 iterations
    - **Validates: Requirements 11.4**

- [x] 6. Navigation bar with hamburger menu
  - [x] 6.1 Create `src/components/NavigationBar.tsx`
    - Display Dilitech logo (logo.jpg), nav links (anchor links to sections), and theme toggle button
    - Collapse to hamburger menu below 768px with Framer Motion open/close animation
    - Smooth scroll on nav link click
    - _Requirements: 1.2, 9.1, 10.2_

  - [ ]* 6.2 Write unit tests for NavigationBar
    - Verify logo, links, and theme toggle render
    - Verify hamburger menu state toggles on mobile viewport
    - _Requirements: 1.2, 10.2_

- [x] 7. 3D layer components
  - [x] 7.1 Create `src/components/three/ModelViewer.tsx`
    - Use `useGLTF` from Drei to load `animation.glb`
    - Call `useGLTF.preload('/animation.glb')` at module level
    - Report progress via `onProgress` callback, signal completion via `onLoaded`, errors via `onError`
    - _Requirements: 2.3, 2.4, 2.5, 14.4_

  - [x] 7.2 Create `src/components/three/Lighting.tsx`
    - Set up ambient light, directional light, and Drei `Environment` for reflections
    - _Requirements: 2.3, 14.4_

  - [x] 7.3 Create `src/components/three/CameraController.tsx`
    - Wrap Drei `OrbitControls` with configurable min/max distance, damping, and enable/disable toggle
    - Support mouse and touch input
    - _Requirements: 3.1, 3.2, 3.3, 3.4, 3.5_

  - [x] 7.4 Create `src/components/three/ScrollCamera.tsx`
    - Interpolate camera position and lookAt based on `scrollProgress` (0-1) using GSAP `gsap.utils.interpolate` against `CAMERA_KEYFRAMES`
    - Respect `reducedMotion` prop (skip animation, jump to final position)
    - _Requirements: 4.1, 4.2, 4.3, 4.4, 4.5_

  - [x] 7.5 Create `src/components/three/Scene3D.tsx`
    - R3F `Canvas` wrapper, dynamically imported with `next/dynamic({ ssr: false })`
    - Compose `ModelViewer`, `Lighting`, `CameraController`, `ScrollCamera`
    - Support `mode: 'hero'` (OrbitControls enabled) and `mode: 'storytelling'` (OrbitControls disabled, camera driven by scroll)
    - Render at reduced pixel ratio based on `useDeviceCapability`
    - Handle errors: display static fallback image with French message on failure
    - _Requirements: 2.1, 2.2, 2.5, 11.3, 11.4_

  - [ ]* 7.6 Write property test for camera interpolation
    - **Property 2: Camera interpolation follows keyframes**
    - Generate random scroll progress floats (0-1) using fast-check
    - Verify interpolated position is a valid linear interpolation between nearest keyframes
    - Verify section label matches the keyframe range
    - Tag: `Feature: dilitech-3d-website, Property 2: Camera interpolation follows keyframes`
    - Min 100 iterations
    - **Validates: Requirements 4.1, 4.2, 4.3, 4.4**

- [x] 8. Loading indicator
  - [x] 8.1 Create `src/components/LoadingIndicator.tsx`
    - Display a progress bar with `aria-valuenow` matching the loading percentage (0-100)
    - Style with brand color `#02a3da`
    - _Requirements: 2.2_

  - [ ]* 8.2 Write property test for loading indicator
    - **Property 1: Loading indicator reflects progress**
    - Generate random integers 0-100 using fast-check
    - Verify rendered progress bar `aria-valuenow` equals the percentage value
    - Tag: `Feature: dilitech-3d-website, Property 1: Loading indicator reflects progress`
    - Min 100 iterations
    - **Validates: Requirements 2.2**

- [ ] 9. Checkpoint - Ensure all tests pass
  - Ensure all tests pass, ask the user if questions arise.

- [ ] 10. Hero section
  - [ ] 10.1 Create `src/components/HeroSection.tsx`
    - Fullscreen layout with 3D canvas slot (Scene3D in `mode: 'hero'`)
    - Overlay headline "La puissance entre vos mains" with Framer Motion entrance animation
    - Two CTA buttons: "Explorer en 3D" (scrolls to storytelling section) and "Acheter maintenant" (scrolls to product catalog)
    - Integrate `LoadingIndicator` while 3D model loads
    - Show static fallback on 3D error
    - _Requirements: 1.1, 1.3, 1.4, 1.5, 1.6, 2.2, 2.5_

  - [ ]* 10.2 Write unit tests for HeroSection
    - Verify headline text, CTA buttons render
    - Verify fallback renders when error state is set
    - _Requirements: 1.3, 1.4, 2.5_

- [ ] 11. Scroll storytelling section
  - [ ] 11.1 Create `src/components/StorytellingSection.tsx`
    - Three sequential sections: "Puissance", "Design", "Performance"
    - Each section has descriptive French text with Framer Motion fade-in/slide-up animations
    - Integrate GSAP ScrollTrigger to synchronize scroll position with `Scene3D` in `mode: 'storytelling'`
    - Use `useScrollProgress` hook to feed normalized scroll to `ScrollCamera`
    - Respect `useReducedMotion` — disable non-essential animations when active
    - _Requirements: 4.1, 4.2, 4.3, 4.4, 4.5, 4.6, 12.4, 12.5_

- [ ] 12. Product catalog
  - [ ] 12.1 Create `src/components/ProductCard.tsx`
    - Display product image (via `next/image` with `quality={80}`, explicit width/height), title, description, and CTA button
    - Hover animation: scale-up + elevated shadow (200-400ms) via Framer Motion `whileHover`
    - _Requirements: 5.2, 5.3, 5.4, 5.5_

  - [ ] 12.2 Create `src/components/ProductCatalog.tsx`
    - Responsive grid: 2 columns on desktop (≥1024px), 1 column on mobile (<1024px)
    - Render `ProductCard` for each product in `PRODUCTS` constant
    - Framer Motion entrance animation on viewport entry
    - _Requirements: 5.1, 5.2, 5.3, 12.1_

  - [ ]* 12.3 Write unit tests for ProductCatalog
    - Verify both product cards render with correct titles, descriptions, and images
    - _Requirements: 5.2, 5.3_

- [ ] 13. Why Choose Dilitech section
  - [ ] 13.1 Create `src/components/WhyChooseSection.tsx`
    - Display three value propositions: "Livraison rapide", "Garantie fiable", "Support local"
    - Each card has an icon, title, and description
    - Staggered Framer Motion entrance animation on viewport entry
    - _Requirements: 6.1, 6.2, 6.3_

  - [ ]* 13.2 Write property test for value proposition cards
    - **Property 3: Value proposition cards render all required fields**
    - Generate random icon/title/description strings using fast-check
    - Verify all three elements appear in rendered output
    - Tag: `Feature: dilitech-3d-website, Property 3: Value proposition cards render all required fields`
    - Min 100 iterations
    - **Validates: Requirements 6.2**

- [ ] 14. Testimonials section
  - [ ] 14.1 Create `src/components/TestimonialsSection.tsx`
    - Auto-advancing carousel (5000ms interval) with smooth slide transitions
    - Display customer name, review text, and optional star rating (1-5)
    - Navigation controls: next/prev buttons, swipe on mobile
    - Pause auto-advance on hover (desktop)
    - Wrap navigation: next from last → first, prev from first → last
    - _Requirements: 7.1, 7.2, 7.3, 7.4_

  - [ ]* 14.2 Write property test for testimonial navigation wrapping
    - **Property 4: Testimonial navigation wraps correctly**
    - Generate random list lengths (N ≥ 1) and current indices using fast-check
    - Verify next index = `(current + 1) % N`, prev index = `(current - 1 + N) % N`
    - Tag: `Feature: dilitech-3d-website, Property 4: Testimonial navigation wraps correctly`
    - Min 100 iterations
    - **Validates: Requirements 7.2**

  - [ ]* 14.3 Write property test for testimonial card content
    - **Property 5: Testimonial cards render required content**
    - Generate random name/review strings and optional rating (1-5) using fast-check
    - Verify name and review appear in rendered output; if rating provided, verify star display
    - Tag: `Feature: dilitech-3d-website, Property 5: Testimonial cards render required content`
    - Min 100 iterations
    - **Validates: Requirements 7.3**

- [ ] 15. Contact section and WhatsApp button
  - [ ] 15.1 Create `src/components/ContactSection.tsx`
    - Form fields: name, email, message
    - Client-side validation using `validateContactForm` from `src/lib/validation.ts`
    - Display inline French error messages for invalid fields
    - Display success confirmation message on valid submission
    - _Requirements: 8.1, 8.2, 8.3_

  - [ ] 15.2 Create `src/components/WhatsAppButton.tsx`
    - Fixed-position floating button at bottom-right
    - On click, open `https://wa.me/{phoneNumber}?text={encodedMessage}` using `WHATSAPP_CONFIG`
    - Visible on all pages
    - _Requirements: 8.4, 8.5_

  - [ ]* 15.3 Write unit tests for ContactSection
    - Verify form fields render
    - Verify inline error messages appear for invalid submission
    - Verify success message appears for valid submission
    - _Requirements: 8.1, 8.2, 8.3_

  - [ ]* 15.4 Write unit tests for WhatsAppButton
    - Verify button renders and link href is correct
    - _Requirements: 8.4, 8.5_

- [ ] 16. Checkpoint - Ensure all tests pass
  - Ensure all tests pass, ask the user if questions arise.

- [ ] 17. Footer and root layout assembly
  - [ ] 17.1 Create `src/components/Footer.tsx`
    - Display Dilitech branding, copyright, and relevant links
    - Consistent styling with brand color and dark/light theme support
    - _Requirements: 13.1, 9.5_

  - [ ] 17.2 Create `src/app/layout.tsx` — root layout
    - Wrap app in `ThemeProvider`
    - Load Inter font via `next/font/google`
    - Include `NavigationBar` and `WhatsAppButton` as persistent elements
    - Set UTF-8 encoding, metadata for SEO
    - _Requirements: 10.5, 13.2, 13.5, 14.1_

  - [ ] 17.3 Create `src/app/page.tsx` — compose all sections
    - Import and render in order: `HeroSection`, `StorytellingSection`, `ProductCatalog`, `WhyChooseSection`, `TestimonialsSection`, `ContactSection`, `Footer`
    - Apply section spacing (min 80px padding on desktop) and whitespace emphasis
    - Apply Framer Motion entrance animations to each section on viewport entry
    - _Requirements: 12.1, 13.3, 13.4, 14.1_

- [ ] 18. Animations, micro-interactions, and reduced motion
  - [ ] 18.1 Add Framer Motion entrance animations to all major sections (viewport-triggered fade-in/slide-up)
    - Apply `whileInView` animations to HeroSection, ProductCatalog, WhyChooseSection, TestimonialsSection, ContactSection
    - _Requirements: 12.1_

  - [ ] 18.2 Add hover micro-interactions to all interactive elements
    - Buttons: color shift + subtle scale on hover within 150ms
    - Links: underline or color transition
    - Cards: already handled in ProductCard (5.4)
    - _Requirements: 12.3_

  - [ ] 18.3 Integrate `useReducedMotion` hook across all animated components
    - When `prefers-reduced-motion` is active, disable Framer Motion animations, GSAP timelines, and CSS transitions
    - _Requirements: 12.5_

  - [ ]* 18.4 Write property test for reduced motion behavior
    - **Property 11: Reduced motion disables non-essential animations**
    - Generate random component states with `reducedMotion=true` using fast-check
    - Verify no animation/transition properties are active
    - Tag: `Feature: dilitech-3d-website, Property 11: Reduced motion disables non-essential animations`
    - Min 100 iterations
    - **Validates: Requirements 12.5**

- [ ] 19. Performance optimization
  - [ ] 19.1 Implement dynamic imports and code splitting
    - Ensure Scene3D is loaded via `next/dynamic({ ssr: false })` to exclude Three.js from initial bundle
    - Verify image optimization is active (WebP delivery, quality attributes on all `next/image` usages)
    - Verify smooth scrolling via CSS `scroll-behavior: smooth`
    - _Requirements: 11.1, 11.2, 11.3, 11.5_

- [ ] 20. Final checkpoint - Ensure all tests pass
  - Ensure all tests pass, ask the user if questions arise.

## Notes

- Tasks marked with `*` are optional and can be skipped for faster MVP
- Each task references specific requirements for traceability
- Checkpoints ensure incremental validation
- Property tests validate universal correctness properties from the design document
- Unit tests validate specific examples and edge cases
- All text content is in French as specified in requirements
- The 3D layer is progressively enhanced — the site works without WebGL
