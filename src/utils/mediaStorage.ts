import type { CustomGalleryUpload, MediaOverrides, SavedEnquiry } from '../types/event';

const MEDIA_OVERRIDES_KEY = 'euphoria_media_overrides_v1';
const CUSTOM_GALLERY_KEY = 'euphoria_custom_gallery_v1';
const SAVED_ENQUIRIES_KEY = 'euphoria_saved_enquiries_v1';

export function loadMediaOverrides(): MediaOverrides {
  try {
    const raw = window.localStorage.getItem(MEDIA_OVERRIDES_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? (parsed as MediaOverrides) : {};
  } catch {
    return {};
  }
}

export function saveMediaOverrides(overrides: MediaOverrides): boolean {
  try {
    window.localStorage.setItem(MEDIA_OVERRIDES_KEY, JSON.stringify(overrides));
    return true;
  } catch {
    return false;
  }
}

export function loadCustomGallery(): CustomGalleryUpload[] {
  try {
    const raw = window.localStorage.getItem(CUSTOM_GALLERY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as CustomGalleryUpload[]) : [];
  } catch {
    return [];
  }
}

export function saveCustomGallery(items: CustomGalleryUpload[]): boolean {
  try {
    window.localStorage.setItem(CUSTOM_GALLERY_KEY, JSON.stringify(items));
    return true;
  } catch {
    return false;
  }
}

export function loadSavedEnquiries(): SavedEnquiry[] {
  try {
    const raw = window.localStorage.getItem(SAVED_ENQUIRIES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as SavedEnquiry[]) : [];
  } catch {
    return [];
  }
}

export function saveEnquiries(items: SavedEnquiry[]): void {
  try {
    window.localStorage.setItem(SAVED_ENQUIRIES_KEY, JSON.stringify(items.slice(0, 10)));
  } catch {
    // Ignore storage quota issues safely
  }
}
