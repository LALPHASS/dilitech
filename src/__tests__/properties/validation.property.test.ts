import { describe, it, expect } from 'vitest';
import * as fc from 'fast-check';
import { validateContactForm } from '@/lib/validation';

/**
 * Feature: dilitech-3d-website, Property 6: Contact form validation accepts all valid inputs
 *
 * For any form input where name is a non-empty non-whitespace string (≥2 chars),
 * email matches a standard email pattern, and message is a non-empty non-whitespace
 * string (≥10 chars), the validation function should return { valid: true, errors: {} }.
 *
 * Validates: Requirements 8.2
 */
describe('Property 6: Contact form validation accepts all valid inputs', () => {
  // Arbitrary: valid name — non-whitespace string with trimmed length ≥ 2
  const validName = fc
    .string({ minLength: 2, maxLength: 50 })
    .filter((s) => s.trim().length >= 2);

  // Arbitrary: valid email — local@domain.tld structure
  const alphaNum = fc.constantFrom(
    ...'abcdefghijklmnopqrstuvwxyz0123456789'.split('')
  );
  const validEmail = fc
    .tuple(
      fc.array(alphaNum, { minLength: 1, maxLength: 15 }).map((a) => a.join('')),
      fc.array(alphaNum, { minLength: 1, maxLength: 10 }).map((a) => a.join('')),
      fc.array(fc.constantFrom(...'abcdefghijklmnopqrstuvwxyz'.split('')), { minLength: 2, maxLength: 5 }).map((a) => a.join(''))
    )
    .map(([local, domain, tld]) => `${local}@${domain}.${tld}`);

  // Arbitrary: valid message — non-whitespace string with trimmed length ≥ 10
  const validMessage = fc
    .string({ minLength: 10, maxLength: 200 })
    .filter((s) => s.trim().length >= 10);

  it('should return { valid: true, errors: {} } for all valid inputs', () => {
    fc.assert(
      fc.property(validName, validEmail, validMessage, (name, email, message) => {
        const result = validateContactForm({ name, email, message });
        expect(result.valid).toBe(true);
        expect(result.errors).toEqual({});
      }),
      { numRuns: 100 }
    );
  });
});
