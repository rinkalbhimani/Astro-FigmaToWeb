export interface ContactFormPayload {
  name: string;
  email: string;
  phone: string;
  address?: string;
  city?: string;
  zip?: string;
  services?: string[];
  addons?: string[];
  referral?: string;
  timeline?: string;
  notes?: string;
  website?: string; // Honeypot
  startedAt?: number;
}

export interface ContactValidationResult {
  valid: boolean;
  errors: Record<string, string>;
  data?: {
    name: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    zip: string;
    services: string[];
    addons: string[];
    referral: string;
    timeline: string;
    notes: string;
  };
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Strips leading/trailing whitespace and clamps string length.
 */
function cleanString(value: unknown, maxLength = 300): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLength);
}

/**
 * Normalizes an array of selected checkbox labels.
 */
function cleanStringArray(value: unknown, maxItems = 15): string[] {
  if (!Array.isArray(value)) return [];
  return value
    .map(item => cleanString(item, 100))
    .filter(Boolean)
    .slice(0, maxItems);
}

/**
 * Validates and normalizes contact form submissions for both client and server.
 */
export function validateContactPayload(raw: unknown): ContactValidationResult {
  const input = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>;
  const errors: Record<string, string> = {};

  const name = cleanString(input.name, 120);
  const email = cleanString(input.email, 160);
  const phone = cleanString(input.phone, 40);
  const address = cleanString(input.address, 200);
  const city = cleanString(input.city, 100);
  const zip = cleanString(input.zip, 20);
  const services = cleanStringArray(input.services);
  const addons = cleanStringArray(input.addons);
  const referral = cleanString(input.referral, 100);
  const timeline = cleanString(input.timeline, 100);
  const notes = cleanString(input.notes, 2000);

  if (name.length < 2) {
    errors.name = 'Please enter your full name.';
  }

  if (!EMAIL_REGEX.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  const phoneDigits = phone.replace(/\D/g, '');
  if (phoneDigits.length < 10 || phoneDigits.length > 15) {
    errors.phone = 'Please enter a valid 10-digit phone number.';
  }

  if (address.length < 3) {
    errors.address = 'Please enter your project address.';
  }

  if (city.length < 2) {
    errors.city = 'Please enter your city.';
  }

  if (zip.length < 5) {
    errors.zip = 'Please enter a valid ZIP code.';
  }

  if (Object.keys(errors).length > 0) {
    return { valid: false, errors };
  }

  return {
    valid: true,
    errors: {},
    data: {
      name,
      email,
      phone,
      address,
      city,
      zip,
      services,
      addons,
      referral,
      timeline,
      notes,
    },
  };
}

/**
 * Escapes HTML special characters to prevent HTML injection in email bodies.
 */
export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
