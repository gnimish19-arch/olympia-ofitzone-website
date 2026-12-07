import type { GymCenter, LucknowZone } from '../data/ofitzone';

export interface TrialBookingForm {
  fullName: string;
  phone: string;
  centerId: string;
  goal: string;
  preferredTime: string;
}

export interface ValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof TrialBookingForm, string>>;
}

/**
 * Filters Lucknow centers by search text (matching name, address, zone, pincode, or highlights)
 * and selected Lucknow zone.
 */
export function filterCenters(
  centers: GymCenter[],
  query: string,
  zone: LucknowZone
): GymCenter[] {
  const normalizedQuery = query.trim().toLowerCase();
  return centers.filter((center) => {
    const matchesZone = zone === 'All' || center.zone === zone;
    if (!matchesZone) return false;
    if (!normalizedQuery) return true;
    const haystack = [
      center.name,
      center.shortName,
      center.address,
      center.pincode,
      center.zone,
      ...center.highlights,
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(normalizedQuery);
  });
}

/**
 * Computes counts per Lucknow zone for segmented zone filter controls.
 */
export function getZoneCounts(centers: GymCenter[]): Record<LucknowZone, number> {
  const counts: Record<LucknowZone, number> = {
    All: centers.length,
    'Aliganj & Central': 0,
    'Jankipuram & North': 0,
    'Indira Nagar & East': 0,
    'Sitapur Rd & IIM': 0,
  };
  for (const center of centers) {
    counts[center.zone] += 1;
  }
  return counts;
}

/**
 * Wraps an index cyclically for review deck & gallery navigation.
 */
export function cycleIndex(current: number, delta: number, total: number): number {
  if (total <= 0) return 0;
  return ((current + delta) % total + total) % total;
}

/**
 * Normalizes an Indian mobile number and checks for 10 valid digits (with optional +91 / 0 prefix).
 */
export function isValidIndianPhone(raw: string): boolean {
  const digitsOnly = raw.replace(/\D/g, '');
  if (digitsOnly.length === 10) {
    return /^[6-9]\d{9}$/.test(digitsOnly);
  }
  if (digitsOnly.length === 11 && digitsOnly.startsWith('0')) {
    return /^[6-9]\d{9}$/.test(digitsOnly.slice(1));
  }
  if (digitsOnly.length === 12 && digitsOnly.startsWith('91')) {
    return /^[6-9]\d{9}$/.test(digitsOnly.slice(2));
  }
  return false;
}

/**
 * Validates the Free Trial / Contact booking form with explicit user-friendly errors.
 */
export function validateTrialBooking(form: TrialBookingForm): ValidationResult {
  const errors: Partial<Record<keyof TrialBookingForm, string>> = {};

  if (!form.fullName || form.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  }

  if (!form.phone || !isValidIndianPhone(form.phone)) {
    errors.phone = 'Enter a valid 10-digit Indian mobile number.';
  }

  if (!form.centerId || form.centerId.trim() === '') {
    errors.centerId = 'Please select your nearest Lucknow center.';
  }

  if (!form.goal || form.goal.trim() === '') {
    errors.goal = 'Select a primary fitness goal.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}
