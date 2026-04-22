// Shared TypeScript interfaces for Dilitech 3D Website

/** Camera keyframe for scroll-driven storytelling */
export interface CameraKeyframe {
  scrollAt: number; // 0-1 trigger point
  position: [number, number, number];
  lookAt: [number, number, number];
  label: string; // 'puissance' | 'design' | 'performance'
}

/** Navigation link for the top bar */
export interface NavLink {
  label: string;
  href: string; // anchor link (#products, #contact, etc.)
}

/** Product card display data */
export interface ProductCardProps {
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  ctaLabel: string;
  ctaHref: string;
}

/** Customer testimonial */
export interface Testimonial {
  name: string;
  review: string;
  rating?: number; // 1-5 stars, optional
}

/** Contact form field values */
export interface ContactFormState {
  name: string;
  email: string;
  message: string;
}

/** Per-field error messages for the contact form */
export interface ContactFormErrors {
  name?: string;
  email?: string;
  message?: string;
}

/** Result of contact form validation */
export interface ValidationResult {
  valid: boolean;
  errors: ContactFormErrors;
}

/** Theme context value exposed by ThemeProvider */
export interface ThemeContextValue {
  theme: 'dark' | 'light';
  toggleTheme: () => void;
}

/** Device capability detection result */
export interface DeviceCapability {
  isLowEnd: boolean;
  maxPixelRatio: number; // 1 for low-end, 1.5 for mid, 2 for high
}

/** WhatsApp floating button props */
export interface WhatsAppButtonProps {
  phoneNumber: string;
  prefilledMessage: string;
}

/** Scene3D canvas wrapper props */
export interface Scene3DProps {
  mode: 'hero' | 'storytelling';
  scrollProgress?: number; // 0-1 normalized scroll position
  onLoadProgress?: (percent: number) => void;
  onLoadComplete?: () => void;
  onLoadError?: (error: Error) => void;
  reducedMotion: boolean;
}

/** 3D model loader props */
export interface ModelViewerProps {
  modelPath: string;
  onProgress?: (percent: number) => void;
  onLoaded?: () => void;
  onError?: (error: Error) => void;
}

/** OrbitControls wrapper props */
export interface CameraControllerProps {
  enabled: boolean;
  minDistance: number;
  maxDistance: number;
  enableDamping: boolean;
  dampingFactor: number;
  target: [number, number, number];
}

/** Scroll-driven camera animation props */
export interface ScrollCameraProps {
  scrollProgress: number; // 0-1
  positions: CameraKeyframe[];
  reducedMotion: boolean;
}

/** Testimonial carousel props */
export interface TestimonialSliderProps {
  testimonials: Testimonial[];
  autoAdvanceMs: number; // default 5000
}
