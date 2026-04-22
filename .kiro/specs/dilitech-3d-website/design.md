# Design Document: Dilitech 3D Premium Website

## Overview

The Dilitech 3D website is a premium, single-page marketing site for a Malian computer retailer. The central experience is an interactive 3D computer model rendered with React Three Fiber, combined with GSAP-driven scroll storytelling inspired by Apple product pages. The site is built with Next.js 14 (App Router), Tailwind CSS, Framer Motion, and targets low-end devices common in West Africa.

The architecture prioritizes:
- **Progressive enhancement**: The 3D experience loads asynchronously; the site remains functional without it.
- **Performance on constrained devices**: Reduced pixel ratios, dynamic imports, lazy loading, and image optimization.
- **Modular component design**: Each major section is an independent component with clear interfaces.

### Key Technical Decisions

| Decision | Choice | Rationale |
|---|---|---|
| Rendering framework | Next.js 14 App Router | SSR/SSG for SEO, dynamic imports for code splitting |
| 3D engine | React Three Fiber + Drei | Declarative R3F integrates naturally with React; Drei provides OrbitControls, Environment, useGLTF |
| Scroll animation | GSAP ScrollTrigger | Industry-standard for scroll-synchronized camera animation at 60fps |
| UI animation | Framer Motion | Declarative entrance/exit animations, AnimatePresence for route transitions |
| Styling | Tailwind CSS | Utility-first, mobile-first breakpoints, dark mode via `class` strategy |
| 3D model format | GLB (animation.glb) | Binary glTF — compressed, single-file, web-optimized |
| Theme persistence | localStorage | Simple client-side persistence for dark/light preference |
| Font | Inter via `next/font/google` | Optimized loading, no layout shift, modern sans-serif |

## Architecture

### High-Level Architecture

```mermaid
graph TD
    subgraph "Next.js App Router"
        A[layout.tsx] --> B[page.tsx]
        A --> C[ThemeProvider]
        B --> D[HeroSection]
        B --> E[StorytellingSection]
        B --> F[ProductCatalog]
        B --> G[WhyChooseSection]
        B --> H[TestimonialsSection]
        B --> I[ContactSection]
        B --> J[Footer]
    end

    subgraph "3D Layer (Dynamic Import)"
        D --> K[Scene3D]
        K --> L[ModelViewer]
        K --> M[Lighting]
        K --> N[CameraController]
        E --> O[ScrollCamera]
        O --> N
    end

    subgraph "Animation Layer"
        E --> P[GSAP ScrollTrigger]
        P --> O
        D --> Q[Framer Motion]
        F --> Q
        G --> Q
        H --> Q
        I --> Q
    end

    subgraph "Shared"
        R[ThemeContext]
        S[useReducedMotion hook]
        T[WhatsAppButton]
        U[NavigationBar]
    end

    C --> R
    A --> U
    A --> T
```

### Component Loading Strategy

```mermaid
sequenceDiagram
    participant Browser
    participant NextJS as Next.js Server
    participant Page as page.tsx
    participant Scene as Scene3D (dynamic)
    participant GLB as animation.glb

    Browser->>NextJS: GET /
    NextJS->>Browser: HTML + critical CSS (no Three.js)
    Browser->>Page: Hydrate
    Page->>Scene: dynamic(() => import('./Scene3D'), { ssr: false })
    Scene->>GLB: useGLTF.preload('/animation.glb')
    GLB-->>Scene: onProgress(percent)
    Scene-->>Page: Model ready
    Page->>Browser: Full interactive experience
```

### File Structure

```
src/
├── app/
│   ├── layout.tsx              # Root layout, ThemeProvider, fonts, NavigationBar, WhatsAppButton
│   ├── page.tsx                # Home page composing all sections
│   └── globals.css             # Tailwind directives, CSS custom properties for theme
├── components/
│   ├── NavigationBar.tsx       # Logo, nav links, theme toggle, hamburger menu
│   ├── HeroSection.tsx         # Fullscreen hero with 3D canvas slot + overlay text
│   ├── StorytellingSection.tsx # GSAP ScrollTrigger sections (Puissance, Design, Performance)
│   ├── ProductCatalog.tsx      # Product grid with cards
│   ├── ProductCard.tsx         # Individual product card
│   ├── WhyChooseSection.tsx    # Value propositions grid
│   ├── TestimonialsSection.tsx # Auto-advancing testimonial carousel
│   ├── ContactSection.tsx      # Contact form
│   ├── WhatsAppButton.tsx      # Floating WhatsApp CTA
│   ├── Footer.tsx              # Site footer
│   └── LoadingIndicator.tsx    # 3D model loading progress bar
├── components/three/
│   ├── Scene3D.tsx             # R3F Canvas wrapper (dynamic import, ssr: false)
│   ├── ModelViewer.tsx         # useGLTF loader, model rendering
│   ├── Lighting.tsx            # Ambient, directional, environment map
│   ├── CameraController.tsx    # OrbitControls wrapper with limits
│   └── ScrollCamera.tsx        # GSAP-driven camera positions for storytelling
├── context/
│   └── ThemeContext.tsx         # Dark/light mode context + localStorage persistence
├── hooks/
│   ├── useReducedMotion.ts     # prefers-reduced-motion media query hook
│   ├── useDeviceCapability.ts  # Detect low-end devices (memory, GPU)
│   └── useScrollProgress.ts   # Normalized scroll position for sections
├── lib/
│   ├── constants.ts            # Camera positions, colors, breakpoints, WhatsApp URL
│   ├── validation.ts           # Contact form validation logic
│   └── types.ts                # Shared TypeScript interfaces
└── public/
    ├── animation.glb
    ├── hp.jpg
    ├── lenovo.jpg
    └── logo.jpg
```

## Components and Interfaces

### Scene3D (Dynamic Import Boundary)

The 3D layer is isolated behind a dynamic import to keep Three.js (~500KB) out of the initial bundle.

```typescript
// Scene3D.tsx — loaded via next/dynamic with { ssr: false }
interface Scene3DProps {
  mode: 'hero' | 'storytelling';
  scrollProgress?: number;       // 0-1 normalized scroll position
  onLoadProgress?: (percent: number) => void;
  onLoadComplete?: () => void;
  onLoadError?: (error: Error) => void;
  reducedMotion: boolean;
}
```

- `mode: 'hero'` — OrbitControls enabled, user can rotate/zoom freely.
- `mode: 'storytelling'` — OrbitControls disabled, camera driven by GSAP via `scrollProgress`.

### ModelViewer

```typescript
interface ModelViewerProps {
  modelPath: string;
  onProgress?: (percent: number) => void;
  onLoaded?: () => void;
  onError?: (error: Error) => void;
}
```

Uses `useGLTF` from Drei. Calls `useGLTF.preload(modelPath)` at module level for early fetch.

### CameraController

```typescript
interface CameraControllerProps {
  enabled: boolean;              // OrbitControls on/off
  minDistance: number;
  maxDistance: number;
  enableDamping: boolean;
  dampingFactor: number;
  target: [number, number, number];
}
```

Wraps Drei's `OrbitControls`. Supports both mouse and touch input natively.

### ScrollCamera

```typescript
interface ScrollCameraProps {
  scrollProgress: number;        // 0-1
  positions: CameraKeyframe[];
  reducedMotion: boolean;
}

interface CameraKeyframe {
  scrollAt: number;              // 0-1 trigger point
  position: [number, number, number];
  lookAt: [number, number, number];
  label: string;                 // 'puissance' | 'design' | 'performance'
}
```

Interpolates camera position/lookAt based on scroll progress using GSAP's `gsap.utils.interpolate`.

### NavigationBar

```typescript
interface NavigationBarProps {
  logo: string;                  // path to logo.jpg
  links: NavLink[];
  onThemeToggle: () => void;
  currentTheme: 'dark' | 'light';
}

interface NavLink {
  label: string;
  href: string;                  // anchor link (#products, #contact, etc.)
}
```

Collapses to hamburger menu below 768px. Smooth open/close via Framer Motion.

### ProductCard

```typescript
interface ProductCardProps {
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  ctaLabel: string;
  ctaHref: string;
}
```

Uses `next/image` with `quality={80}` and explicit `width`/`height`. Hover animation via Framer Motion `whileHover`.

### ContactForm

```typescript
interface ContactFormState {
  name: string;
  email: string;
  message: string;
}

interface ContactFormErrors {
  name?: string;
  email?: string;
  message?: string;
}

interface ValidationResult {
  valid: boolean;
  errors: ContactFormErrors;
}
```

Client-side validation. On success, displays a confirmation message (no backend integration in v1).

### ThemeContext

```typescript
interface ThemeContextValue {
  theme: 'dark' | 'light';
  toggleTheme: () => void;
}
```

Defaults to `'dark'`. Persists to `localStorage` key `'dilitech-theme'`. Applies `class="dark"` on `<html>` for Tailwind dark mode.

### TestimonialSlider

```typescript
interface Testimonial {
  name: string;
  review: string;
  rating?: number;               // 1-5 stars, optional
}

interface TestimonialSliderProps {
  testimonials: Testimonial[];
  autoAdvanceMs: number;         // default 5000
}
```

Auto-advances. Pauses on hover (desktop). Supports swipe (mobile) and click navigation.

### WhatsAppButton

```typescript
interface WhatsAppButtonProps {
  phoneNumber: string;
  prefilledMessage: string;
}
```

Renders a fixed-position button at bottom-right. Opens `https://wa.me/{phoneNumber}?text={encodedMessage}`.

### Hooks

```typescript
// useReducedMotion.ts
function useReducedMotion(): boolean;

// useDeviceCapability.ts
interface DeviceCapability {
  isLowEnd: boolean;
  maxPixelRatio: number;         // 1 for low-end, 1.5 for mid, 2 for high
}
function useDeviceCapability(): DeviceCapability;

// useScrollProgress.ts
function useScrollProgress(ref: RefObject<HTMLElement>): number; // 0-1
```

## Data Models

### Camera Keyframes Configuration

```typescript
const CAMERA_KEYFRAMES: CameraKeyframe[] = [
  {
    scrollAt: 0,
    position: [0, 2, 5],
    lookAt: [0, 0, 0],
    label: 'puissance',
  },
  {
    scrollAt: 0.5,
    position: [3, 1, 3],
    lookAt: [0, 0, 0],
    label: 'design',
  },
  {
    scrollAt: 1,
    position: [-2, 3, 4],
    lookAt: [0, 0, 0],
    label: 'performance',
  },
];
```

### Product Data

```typescript
const PRODUCTS: ProductCardProps[] = [
  {
    title: 'HP Performance',
    description: 'Puissance et fiabilité pour les professionnels exigeants.',
    imageSrc: '/hp.jpg',
    imageAlt: 'Ordinateur HP Performance',
    ctaLabel: 'Découvrir',
    ctaHref: '#contact',
  },
  {
    title: 'Lenovo Business',
    description: 'L\'outil idéal pour la productivité au quotidien.',
    imageSrc: '/lenovo.jpg',
    imageAlt: 'Ordinateur Lenovo Business',
    ctaLabel: 'Découvrir',
    ctaHref: '#contact',
  },
];
```

### Testimonials Data

```typescript
const TESTIMONIALS: Testimonial[] = [
  { name: 'Amadou T.', review: 'Service rapide et produits de qualité. Je recommande Dilitech.', rating: 5 },
  { name: 'Fatoumata D.', review: 'Mon ordinateur HP fonctionne parfaitement. Merci Dilitech!', rating: 5 },
  { name: 'Ibrahim K.', review: 'Livraison rapide à Bamako. Très satisfait du support client.', rating: 4 },
];
```

### Theme Configuration

```typescript
const THEME_CONFIG = {
  storageKey: 'dilitech-theme',
  defaultTheme: 'dark' as const,
  transitionDuration: 300, // ms
  brandColor: '#02a3da',
};
```

### WhatsApp Configuration

```typescript
const WHATSAPP_CONFIG = {
  phoneNumber: '22300000000', // placeholder
  prefilledMessage: 'Bonjour Dilitech, je suis intéressé par vos produits.',
};
```

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system — essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property 1: Loading indicator reflects progress

*For any* loading percentage value between 0 and 100 (inclusive), the LoadingIndicator component should render a progress bar whose visual width or aria-valuenow attribute equals that percentage value.

**Validates: Requirements 2.2**

### Property 2: Camera interpolation follows keyframes

*For any* scroll progress value between 0 and 1, the camera interpolation function should return a position and lookAt target that is a valid linear interpolation between the two nearest keyframes in the CAMERA_KEYFRAMES configuration, and the associated section label should match the keyframe range the scroll value falls within.

**Validates: Requirements 4.1, 4.2, 4.3, 4.4**

### Property 3: Value proposition cards render all required fields

*For any* value proposition data object containing an icon identifier, a title string, and a description string, the rendered WhyChoose card should contain all three elements in its output.

**Validates: Requirements 6.2**

### Property 4: Testimonial navigation wraps correctly

*For any* testimonial list of length N (N ≥ 1) and any current index, clicking "next" should advance the index to `(current + 1) % N`, and clicking "previous" should move the index to `(current - 1 + N) % N`.

**Validates: Requirements 7.2**

### Property 5: Testimonial cards render required content

*For any* testimonial data object with a name and review string, the rendered testimonial card should contain both the name and review text. If a rating (1–5) is provided, the card should also display the corresponding star rating.

**Validates: Requirements 7.3**

### Property 6: Contact form validation accepts all valid inputs

*For any* form input where name is a non-empty non-whitespace string, email matches a standard email pattern, and message is a non-empty non-whitespace string, the validation function should return `{ valid: true, errors: {} }`.

**Validates: Requirements 8.2**

### Property 7: Contact form validation rejects invalid inputs

*For any* form input where at least one field is invalid (empty name, malformed email, or empty message), the validation function should return `{ valid: false }` with a specific error message string for each invalid field, and no error messages for valid fields.

**Validates: Requirements 8.3**

### Property 8: WhatsApp URL construction

*For any* phone number string (digits only) and any pre-filled message string, the generated WhatsApp URL should equal `https://wa.me/{phoneNumber}?text={encodeURIComponent(message)}`.

**Validates: Requirements 8.5**

### Property 9: Theme toggle is a round-trip involution

*For any* initial theme value ('dark' or 'light'), calling toggleTheme once should produce the opposite theme, and calling toggleTheme twice should restore the original theme. Additionally, after toggling, reading from localStorage key 'dilitech-theme' should return the new theme value.

**Validates: Requirements 9.2, 9.4**

### Property 10: Device capability maps memory to pixel ratio

*For any* reported device memory value, if memory is less than 4GB, the useDeviceCapability hook should return a maxPixelRatio of at most 1.5. If memory is 4GB or greater, the maxPixelRatio may be up to the device's native pixel ratio (capped at 2).

**Validates: Requirements 11.4**

### Property 11: Reduced motion disables non-essential animations

*For any* component that accepts a `reducedMotion` boolean prop, when `reducedMotion` is `true`, the component should render without transition/animation properties (no CSS transitions, no Framer Motion animate values, no GSAP timelines active).

**Validates: Requirements 12.5**

## Error Handling

### 3D Model Loading Failure

- **Trigger**: Network error, corrupt GLB file, or WebGL not supported.
- **Behavior**: `Scene3D` catches the error via `onLoadError` callback. Renders a static fallback image (`/hp.jpg` as placeholder) with a French-language message: "L'expérience 3D n'est pas disponible sur votre appareil."
- **User impact**: The rest of the page remains fully functional. Scroll storytelling section falls back to static images with text.

### WebGL Context Loss

- **Trigger**: GPU driver crash, tab backgrounding on mobile.
- **Behavior**: R3F's built-in `onContextLost` handler attempts recovery. If recovery fails, falls back to static image mode.

### Contact Form Validation Errors

- **Trigger**: User submits with empty or invalid fields.
- **Behavior**: Inline error messages appear below each invalid field. Form does not submit. Error messages are in French.
- **Validation rules**:
  - `name`: Required, minimum 2 characters, trimmed.
  - `email`: Required, must match standard email regex.
  - `message`: Required, minimum 10 characters, trimmed.

### Theme Persistence Failure

- **Trigger**: localStorage unavailable (private browsing, storage full).
- **Behavior**: Theme toggle still works in-memory. Falls back to default dark mode on next visit. No error shown to user.

### Image Loading Failure

- **Trigger**: Network error loading product images.
- **Behavior**: Next.js Image component shows alt text. No broken image icons — CSS ensures graceful degradation with a branded placeholder background color (#02a3da at 10% opacity).

### GSAP ScrollTrigger Failure

- **Trigger**: GSAP fails to initialize (script blocked, CSP issue).
- **Behavior**: Storytelling sections render as static content blocks. Camera remains at default position. Content is still readable.

## Testing Strategy

### Unit Tests

Unit tests verify specific examples, edge cases, and integration points. Use **Vitest** with **React Testing Library**.

Focus areas:
- **ContactForm validation**: Specific valid/invalid input examples (empty string, whitespace-only, valid email formats, edge cases like very long strings).
- **Component rendering**: Each section renders expected content (headline text, button labels, product names, testimonial data).
- **ThemeContext**: Default theme is dark, toggle switches correctly, localStorage integration.
- **WhatsAppButton**: Correct URL generation for specific phone numbers and messages.
- **LoadingIndicator**: Renders at 0%, 50%, 100%.
- **NavigationBar**: Renders logo, links, theme toggle. Hamburger menu state on mobile.
- **Error states**: 3D fallback renders when error prop is set.

### Property-Based Tests

Property-based tests verify universal properties across randomly generated inputs. Use **fast-check** with Vitest.

Configuration:
- Minimum **100 iterations** per property test.
- Each test tagged with a comment referencing the design property.
- Tag format: `Feature: dilitech-3d-website, Property {number}: {property_text}`

Properties to implement:

1. **Loading indicator reflects progress** — Generate random integers 0–100, verify progress bar value matches.
2. **Camera interpolation follows keyframes** — Generate random floats 0–1, verify interpolated position is between nearest keyframes.
3. **Value proposition cards render all required fields** — Generate random icon/title/description strings, verify all appear in rendered output.
4. **Testimonial navigation wraps correctly** — Generate random list lengths and current indices, verify next/prev index math.
5. **Testimonial cards render required content** — Generate random name/review/rating combinations, verify all appear in output.
6. **Contact form validation accepts valid inputs** — Generate random valid names, emails, and messages, verify validation passes.
7. **Contact form validation rejects invalid inputs** — Generate random invalid inputs (empty, whitespace, malformed emails), verify correct error messages.
8. **WhatsApp URL construction** — Generate random phone numbers and messages, verify URL format.
9. **Theme toggle round-trip** — Generate random initial themes, verify double-toggle returns to original.
10. **Device capability maps memory to pixel ratio** — Generate random memory values, verify pixel ratio rules.
11. **Reduced motion disables animations** — Generate random component states with reducedMotion=true, verify no animation properties.

### Test Organization

```
src/
├── __tests__/
│   ├── unit/
│   │   ├── ContactForm.test.tsx
│   │   ├── NavigationBar.test.tsx
│   │   ├── ProductCatalog.test.tsx
│   │   ├── HeroSection.test.tsx
│   │   ├── ThemeContext.test.tsx
│   │   ├── WhatsAppButton.test.tsx
│   │   └── LoadingIndicator.test.tsx
│   └── properties/
│       ├── validation.property.test.ts
│       ├── camera-interpolation.property.test.ts
│       ├── testimonial-navigation.property.test.ts
│       ├── theme-toggle.property.test.ts
│       ├── whatsapp-url.property.test.ts
│       ├── device-capability.property.test.ts
│       ├── loading-indicator.property.test.ts
│       ├── component-rendering.property.test.ts
│       └── reduced-motion.property.test.ts
```

### Testing Tools

| Tool | Purpose |
|---|---|
| Vitest | Test runner, assertions, mocking |
| React Testing Library | Component rendering and DOM queries |
| fast-check | Property-based test generation |
| @testing-library/user-event | Simulating user interactions |
| jsdom | Browser environment for component tests |
