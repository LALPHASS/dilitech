import type { ContactFormState, ContactFormErrors, ValidationResult } from './types';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Validate contact form fields.
 * Returns French error messages for invalid fields.
 */
export function validateContactForm(state: ContactFormState): ValidationResult {
  const errors: ContactFormErrors = {};

  const trimmedName = state.name.trim();
  if (!trimmedName) {
    errors.name = 'Le nom est requis.';
  } else if (trimmedName.length < 2) {
    errors.name = 'Le nom doit contenir au moins 2 caractères.';
  }

  const trimmedEmail = state.email.trim();
  if (!trimmedEmail) {
    errors.email = "L'adresse e-mail est requise.";
  } else if (!EMAIL_REGEX.test(trimmedEmail)) {
    errors.email = "L'adresse e-mail n'est pas valide.";
  }

  const trimmedMessage = state.message.trim();
  if (!trimmedMessage) {
    errors.message = 'Le message est requis.';
  } else if (trimmedMessage.length < 10) {
    errors.message = 'Le message doit contenir au moins 10 caractères.';
  }

  const valid = Object.keys(errors).length === 0;
  return { valid, errors };
}

/**
 * Build a WhatsApp deep-link URL.
 */
export function buildWhatsAppUrl(phoneNumber: string, message: string): string {
  return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
}
