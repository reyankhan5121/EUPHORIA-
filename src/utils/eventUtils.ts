import type {
  EnquiryFormData,
  EnquiryValidationErrors,
  PortfolioCategory,
  PortfolioItem,
} from '../types/event';

/**
 * Formats a positive integer as a 2-digit editorial index (e.g. 1 -> "01").
 */
export function formatOrdinal(value: number): string {
  const safe = Math.max(0, Math.floor(value));
  return String(safe).padStart(2, '0');
}

/**
 * Filters portfolio items by active category, including secondary category matches.
 */
export function filterPortfolioByCategory(
  items: PortfolioItem[],
  category: PortfolioCategory
): PortfolioItem[] {
  if (category === 'All') {
    return items;
  }
  return items.filter(
    (item) =>
      item.category === category ||
      (item.secondaryCategories ? item.secondaryCategories.includes(category) : false)
  );
}

/**
 * Computes item counts for each portfolio category.
 */
export function countPortfolioByCategory(
  items: PortfolioItem[],
  categories: PortfolioCategory[]
): Record<PortfolioCategory, number> {
  const counts = {} as Record<PortfolioCategory, number>;
  for (const category of categories) {
    counts[category] = filterPortfolioByCategory(items, category).length;
  }
  return counts;
}

/**
 * Steps lightbox index cyclically forward or backward. Returns -1 for empty lists.
 */
export function stepLightboxIndex(
  currentIndex: number,
  total: number,
  direction: 'next' | 'prev'
): number {
  if (total <= 0) {
    return -1;
  }
  const normalized = ((currentIndex % total) + total) % total;
  if (direction === 'next') {
    return (normalized + 1) % total;
  }
  return (normalized - 1 + total) % total;
}

/**
 * Extracts numeric digits from a phone string.
 */
export function normalizePhoneDigits(phone: string): string {
  return phone.replace(/\D/g, '');
}

/**
 * Validates required enquiry form fields without silently substituting defaults.
 */
export function validateEnquiryForm(data: EnquiryFormData): {
  valid: boolean;
  errors: EnquiryValidationErrors;
} {
  const errors: EnquiryValidationErrors = {};

  if (data.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  }

  const digits = normalizePhoneDigits(data.phone);
  if (digits.length < 10 || digits.length > 15) {
    errors.phone = 'Please enter a valid 10-digit phone or WhatsApp number.';
  }

  if (!data.eventType.trim()) {
    errors.eventType = 'Please select an event type.';
  }

  if (!data.eventDate.trim()) {
    errors.eventDate = 'Please choose a preferred event date.';
  } else if (!/^\d{4}-\d{2}-\d{2}$/.test(data.eventDate.trim())) {
    errors.eventDate = 'Please provide a valid date.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

/**
 * Builds a properly encoded WhatsApp enquiry URL containing the submitted event brief.
 */
export function buildWhatsAppEnquiryUrl(
  data: EnquiryFormData,
  whatsappDigits: string
): string {
  const lines = [
    'Hello Euphoria Management,',
    '',
    'I would like to enquire about planning an event:',
    `Name: ${data.fullName.trim()}`,
    `Phone: ${data.phone.trim()}`,
    `Event Type: ${data.eventType.trim()}`,
    `Event Date: ${data.eventDate.trim()}`,
  ];

  if (data.guestCount.trim()) {
    lines.push(`Estimated Guests: ${data.guestCount.trim()}`);
  }
  if (data.venue.trim()) {
    lines.push(`Venue / Area: ${data.venue.trim()}`);
  }
  if (data.message.trim()) {
    lines.push(`Details: ${data.message.trim()}`);
  }

  const cleanNumber = normalizePhoneDigits(whatsappDigits);
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
}
