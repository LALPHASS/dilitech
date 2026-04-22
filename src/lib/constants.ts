import type {
  CameraKeyframe,
  NavLink,
  ProductCardProps,
  Testimonial,
} from './types';

/** Camera positions for scroll-driven storytelling sections */
export const CAMERA_KEYFRAMES: CameraKeyframe[] = [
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

/** Product catalog entries */
export const PRODUCTS: ProductCardProps[] = [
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
    description: "L'outil idéal pour la productivité au quotidien.",
    imageSrc: '/lenovo.jpg',
    imageAlt: 'Ordinateur Lenovo Business',
    ctaLabel: 'Découvrir',
    ctaHref: '#contact',
  },
];

/** Customer testimonials */
export const TESTIMONIALS: Testimonial[] = [
  {
    name: 'Amadou T.',
    review: 'Service rapide et produits de qualité. Je recommande Dilitech.',
    rating: 5,
  },
  {
    name: 'Fatoumata D.',
    review: 'Mon ordinateur HP fonctionne parfaitement. Merci Dilitech!',
    rating: 5,
  },
  {
    name: 'Ibrahim K.',
    review: 'Livraison rapide à Bamako. Très satisfait du support client.',
    rating: 4,
  },
];

/** Theme configuration */
export const THEME_CONFIG = {
  storageKey: 'dilitech-theme',
  defaultTheme: 'dark' as const,
  transitionDuration: 300, // ms
  brandColor: '#02a3da',
};

/** WhatsApp contact configuration */
export const WHATSAPP_CONFIG = {
  phoneNumber: '22300000000', // placeholder
  prefilledMessage: 'Bonjour Dilitech, je suis intéressé par vos produits.',
};

/** Navigation links for the top bar */
export const NAV_LINKS: NavLink[] = [
  { label: 'Accueil', href: '#hero' },
  { label: 'Produits', href: '#products' },
  { label: 'Pourquoi Dilitech', href: '#why' },
  { label: 'Témoignages', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
];
