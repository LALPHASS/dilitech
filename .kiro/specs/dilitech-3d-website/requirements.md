# Requirements Document

## Introduction

Dilitech is a computer retail company based in Mali seeking a premium, futuristic 3D product website. The website uses an interactive 3D computer model as its central storytelling element, combined with scroll-driven animations and a minimalist design inspired by Apple product pages. The goal is to establish Dilitech as a premium international-grade tech brand, build trust with customers, and drive conversions — outperforming competitors like gamertechmali.com.

The site is built with Next.js (App Router), Tailwind CSS, React Three Fiber, Drei, Framer Motion, and GSAP. It must perform well on low-end devices common among African users.

## Glossary

- **Website**: The Dilitech 3D product website application
- **3D_Viewer**: The React Three Fiber component responsible for rendering and interacting with the 3D computer model (animation.glb)
- **Scroll_Controller**: The module that maps scroll position to camera movement and section transitions around the 3D model
- **Product_Catalog**: The section displaying product cards for HP and Lenovo computers using image assets
- **Hero_Section**: The fullscreen immersive landing section featuring the 3D model, logo, headline, and call-to-action buttons
- **Contact_Form**: The form component allowing users to submit inquiries to Dilitech
- **Theme_Toggle**: The UI control that switches between dark mode and light mode
- **Navigation_Bar**: The top navigation bar containing the Dilitech logo and site navigation links
- **WhatsApp_Button**: The floating or embedded button linking to Dilitech's WhatsApp contact
- **Testimonial_Slider**: The animated carousel displaying customer testimonials
- **Loading_Indicator**: The visual progress element displayed while the 3D model loads

## Requirements

### Requirement 1: Hero Section Display

**User Story:** As a visitor, I want to see an immersive fullscreen hero section when I land on the homepage, so that I immediately perceive Dilitech as a premium tech brand.

#### Acceptance Criteria

1. WHEN the homepage loads, THE Hero_Section SHALL display a fullscreen layout with the 3D_Viewer centered in the viewport
2. WHEN the homepage loads, THE Navigation_Bar SHALL display the Dilitech logo (logo.jpg) and navigation links at the top of the Hero_Section
3. THE Hero_Section SHALL display the headline text "La puissance entre vos mains" as an overlay on the 3D scene
4. THE Hero_Section SHALL display two call-to-action buttons labeled "Explorer en 3D" and "Acheter maintenant"
5. WHEN a visitor clicks "Explorer en 3D", THE Website SHALL scroll smoothly to the scroll storytelling section
6. WHEN a visitor clicks "Acheter maintenant", THE Website SHALL scroll smoothly to the Product_Catalog section

### Requirement 2: 3D Model Loading and Display

**User Story:** As a visitor, I want the 3D computer model to load efficiently and display with realistic lighting, so that I can appreciate the product quality.

#### Acceptance Criteria

1. WHEN the 3D_Viewer initializes, THE Website SHALL dynamically import the 3D_Viewer component using Next.js dynamic imports to reduce initial bundle size
2. WHILE the 3D model (animation.glb) is loading, THE Loading_Indicator SHALL display a visual progress bar showing the loading percentage
3. WHEN the 3D model finishes loading, THE 3D_Viewer SHALL render the model with ambient lighting, directional lighting, and environment reflections for realism
4. THE 3D_Viewer SHALL lazy-load the animation.glb file to avoid blocking the initial page render
5. IF the 3D model fails to load, THEN THE 3D_Viewer SHALL display a static fallback image and an error message indicating the 3D experience is unavailable

### Requirement 3: 3D Model Interaction

**User Story:** As a visitor, I want to rotate and zoom the 3D model using mouse or touch gestures, so that I can explore the computer from all angles.

#### Acceptance Criteria

1. WHEN a visitor clicks and drags on the 3D_Viewer with a mouse, THE 3D_Viewer SHALL rotate the model 360 degrees around its vertical and horizontal axes
2. WHEN a visitor performs a touch drag gesture on the 3D_Viewer, THE 3D_Viewer SHALL rotate the model 360 degrees around its vertical and horizontal axes
3. WHEN a visitor scrolls the mouse wheel over the 3D_Viewer, THE 3D_Viewer SHALL zoom the camera in or out with smooth interpolation
4. WHEN a visitor performs a pinch gesture on the 3D_Viewer, THE 3D_Viewer SHALL zoom the camera in or out with smooth interpolation
5. THE 3D_Viewer SHALL apply smooth camera transitions with easing when changing camera positions

### Requirement 4: Scroll-Based Storytelling

**User Story:** As a visitor, I want the camera to move around the 3D model as I scroll, revealing different product highlights, so that I experience an Apple-like storytelling journey.

#### Acceptance Criteria

1. WHEN the visitor scrolls past the Hero_Section, THE Scroll_Controller SHALL trigger three sequential storytelling sections: "Puissance", "Design", and "Performance"
2. WHEN the "Puissance" section enters the viewport, THE Scroll_Controller SHALL animate the camera to a position highlighting the computer's power components, and THE Website SHALL display descriptive text about processing power
3. WHEN the "Design" section enters the viewport, THE Scroll_Controller SHALL animate the camera to a position highlighting the computer's exterior design, and THE Website SHALL display descriptive text about build quality
4. WHEN the "Performance" section enters the viewport, THE Scroll_Controller SHALL animate the camera to a position highlighting performance features, and THE Website SHALL display descriptive text about speed and efficiency
5. THE Scroll_Controller SHALL use GSAP ScrollTrigger to synchronize camera movement with scroll position at 60 frames per second or higher
6. THE Website SHALL display text overlays for each storytelling section with Framer Motion fade-in and slide-up animations

### Requirement 5: Product Catalog Display

**User Story:** As a visitor, I want to browse available computers in a clean product grid, so that I can find a product that meets my needs.

#### Acceptance Criteria

1. THE Product_Catalog SHALL display product cards in a responsive grid layout: two columns on desktop viewports (1024px and above) and one column on mobile viewports (below 1024px)
2. THE Product_Catalog SHALL display a card for "HP Performance" using the hp.jpg image, a product title, a short description, and a call-to-action button
3. THE Product_Catalog SHALL display a card for "Lenovo Business" using the lenovo.jpg image, a product title, a short description, and a call-to-action button
4. WHEN a visitor hovers over a product card, THE Product_Catalog SHALL apply a smooth scale-up animation and an elevated shadow effect with a transition duration between 200ms and 400ms
5. THE Product_Catalog SHALL render product images with optimized compression using Next.js Image component with appropriate width, height, and quality attributes

### Requirement 6: Why Choose Dilitech Section

**User Story:** As a visitor, I want to see clear reasons to trust Dilitech, so that I feel confident purchasing from the company.

#### Acceptance Criteria

1. THE Website SHALL display a "Why Choose Dilitech" section containing three value propositions: "Livraison rapide", "Garantie fiable", and "Support local"
2. THE Website SHALL display each value proposition with a descriptive icon, a title, and a short description paragraph
3. WHEN the "Why Choose Dilitech" section enters the viewport, THE Website SHALL animate each value proposition card into view using staggered Framer Motion animations

### Requirement 7: Testimonials Section

**User Story:** As a visitor, I want to read customer testimonials in a smooth animated slider, so that I can see social proof of Dilitech's quality.

#### Acceptance Criteria

1. THE Testimonial_Slider SHALL display customer testimonials in an auto-advancing carousel with smooth slide transitions
2. WHEN a visitor swipes or clicks navigation controls on the Testimonial_Slider, THE Testimonial_Slider SHALL transition to the next or previous testimonial with a smooth animation
3. THE Testimonial_Slider SHALL display each testimonial with a customer name, a short review text, and an optional star rating
4. THE Testimonial_Slider SHALL pause auto-advance when a visitor hovers over the slider area on desktop viewports

### Requirement 8: Contact Section and WhatsApp Integration

**User Story:** As a visitor, I want to contact Dilitech easily through a form or WhatsApp, so that I can ask questions or place orders.

#### Acceptance Criteria

1. THE Contact_Form SHALL display input fields for visitor name, email address, and message body
2. WHEN a visitor submits the Contact_Form with all required fields filled, THE Contact_Form SHALL validate the inputs and display a success confirmation message
3. IF a visitor submits the Contact_Form with missing or invalid fields, THEN THE Contact_Form SHALL display specific inline error messages for each invalid field
4. THE WhatsApp_Button SHALL be visible as a floating button on all pages, positioned in the bottom-right corner of the viewport
5. WHEN a visitor clicks the WhatsApp_Button, THE Website SHALL open the WhatsApp application or web interface with a pre-filled message directed to Dilitech's contact number

### Requirement 9: Dark and Light Mode

**User Story:** As a visitor, I want to toggle between dark and light themes, so that I can browse comfortably in any lighting condition.

#### Acceptance Criteria

1. THE Theme_Toggle SHALL be accessible from the Navigation_Bar on all pages
2. WHEN a visitor clicks the Theme_Toggle, THE Website SHALL switch between dark mode and light mode with a smooth color transition lasting between 200ms and 400ms
3. THE Website SHALL default to dark mode on initial load to complement the 3D visual experience
4. WHEN a visitor selects a theme preference, THE Website SHALL persist the selection in local storage and restore the preference on subsequent visits
5. THE Website SHALL use the primary brand color #02a3da consistently across both dark and light themes

### Requirement 10: Responsive Design and Mobile-First Layout

**User Story:** As a mobile user, I want the website to be fully functional and visually appealing on my device, so that I have a premium experience regardless of screen size.

#### Acceptance Criteria

1. THE Website SHALL implement a mobile-first responsive layout using Tailwind CSS breakpoints: mobile (below 768px), tablet (768px to 1023px), and desktop (1024px and above)
2. WHEN viewed on a mobile viewport, THE Navigation_Bar SHALL collapse into a hamburger menu with a smooth open/close animation
3. WHEN viewed on a mobile viewport, THE 3D_Viewer SHALL remain interactive with touch gestures for rotation and pinch-to-zoom
4. THE Website SHALL render all text content at readable font sizes: minimum 16px body text on mobile viewports and minimum 14px body text on desktop viewports
5. THE Website SHALL use the Inter font family (or a visually similar modern sans-serif) loaded via Next.js font optimization

### Requirement 11: Performance Optimization

**User Story:** As a visitor on a low-end device, I want the website to load quickly and run smoothly, so that I can browse without frustration.

#### Acceptance Criteria

1. THE Website SHALL achieve a Lighthouse performance score of 80 or higher on mobile emulation
2. THE Website SHALL compress all image assets (hp.jpg, lenovo.jpg, logo.jpg) using Next.js Image optimization with WebP format delivery where supported
3. THE Website SHALL dynamically import the 3D_Viewer component so that the Three.js bundle is excluded from the initial JavaScript payload
4. THE 3D_Viewer SHALL render at a reduced pixel ratio (maximum device pixel ratio of 1.5) on devices with less than 4GB of reported memory to maintain smooth frame rates
5. THE Website SHALL implement smooth scrolling using CSS scroll-behavior or a lightweight JavaScript polyfill without blocking the main thread

### Requirement 12: Animations and Micro-Interactions

**User Story:** As a visitor, I want subtle animations and transitions throughout the site, so that the browsing experience feels polished and engaging.

#### Acceptance Criteria

1. THE Website SHALL apply Framer Motion entrance animations to all major sections as each section enters the viewport during scrolling
2. THE Website SHALL apply smooth page transitions when navigating between routes using Framer Motion AnimatePresence
3. WHEN a visitor hovers over interactive elements (buttons, links, cards), THE Website SHALL apply micro-interaction feedback such as color shifts, scale changes, or shadow adjustments within 150ms
4. THE Website SHALL use GSAP for scroll-synchronized animations in the storytelling section and Framer Motion for all other UI animations
5. THE Website SHALL ensure all animations respect the user's prefers-reduced-motion system setting by disabling non-essential animations when the setting is active

### Requirement 13: Typography and Visual Design System

**User Story:** As a visitor, I want a consistent, premium visual design throughout the site, so that Dilitech feels like a trustworthy international brand.

#### Acceptance Criteria

1. THE Website SHALL use #02a3da as the primary brand color, white (#ffffff) and black (#000000) as secondary colors, and soft gradients for background accents
2. THE Website SHALL apply the Inter font family for all text content, with fallback to system sans-serif fonts
3. THE Website SHALL maintain consistent spacing using Tailwind CSS spacing scale across all sections and components
4. THE Website SHALL emphasize whitespace between sections to create a minimalist, premium aesthetic with section padding of at least 80px on desktop viewports
5. THE Website SHALL display all French-language content with proper character encoding (UTF-8) for accented characters

### Requirement 14: Code Quality and Modularity

**User Story:** As a developer, I want clean, modular, well-documented code, so that the website is maintainable and extensible.

#### Acceptance Criteria

1. THE Website SHALL organize components into a modular file structure with separate files for each major section (Hero, Storytelling, ProductCatalog, WhyChoose, Testimonials, Contact)
2. THE Website SHALL include inline code comments explaining key implementation details, especially for 3D rendering logic, scroll synchronization, and GSAP integration
3. THE Website SHALL use TypeScript for type safety across all components and utility functions
4. THE Website SHALL separate 3D scene configuration (lighting, camera positions, materials) from component rendering logic
