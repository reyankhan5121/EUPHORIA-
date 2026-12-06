export type PortfolioCategory =
  | 'All'
  | 'Weddings'
  | 'Birthday Celebrations'
  | 'Festive Decorations'
  | 'Corporate Events'
  | 'Theme Decorations'
  | 'Special Celebrations';

export type ImageSourceKind = 'preview' | 'client';

export type ManagedSlotId =
  | 'hero'
  | 'about'
  | 'cta'
  | 'wedding-fireworks'
  | 'wedding-aisle'
  | 'birthday-mushroom'
  | 'festive-durga'
  | 'festive-ganesh'
  | 'entrance-floral';

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortDescription: string;
  overview: string;
  inclusions: string[];
  featured: boolean;
  slotId?: ManagedSlotId;
  imageCropClass?: string;
  motif:
    | 'arch'
    | 'rings'
    | 'podium'
    | 'stage'
    | 'botanical'
    | 'lantern'
    | 'cradle'
    | 'wreath'
    | 'banquet'
    | 'balloon'
    | 'laurel'
    | 'crest';
  portfolioCategory: PortfolioCategory;
}

export interface PortfolioItem {
  id: string;
  slotId?: ManagedSlotId;
  title: string;
  subtitle: string;
  category: Exclude<PortfolioCategory, 'All'>;
  secondaryCategories?: Array<Exclude<PortfolioCategory, 'All'>>;
  imageUrl: string;
  alt: string;
  aspect: 'wide' | 'landscape' | 'portrait';
  source: ImageSourceKind;
}

export interface CustomGalleryUpload {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, 'All'>;
  imageUrl: string;
  alt: string;
  aspect: 'landscape' | 'portrait';
}

export type MediaOverrides = Partial<Record<ManagedSlotId, string>>;

export interface WhyChooseItem {
  number: string;
  title: string;
  description: string;
  icon: 'compass' | 'layers' | 'shield' | 'award';
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  label: string;
}

export interface EnquiryFormData {
  fullName: string;
  phone: string;
  eventType: string;
  eventDate: string;
  guestCount: string;
  venue: string;
  message: string;
}

export interface EnquiryValidationErrors {
  fullName?: string;
  phone?: string;
  eventType?: string;
  eventDate?: string;
}

export interface SavedEnquiry extends EnquiryFormData {
  id: string;
  submittedAt: string;
}
