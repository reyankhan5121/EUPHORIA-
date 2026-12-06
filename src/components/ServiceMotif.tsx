import type { ServiceItem } from '../types/event';

interface ServiceMotifProps {
  motif: ServiceItem['motif'];
  className?: string;
}

export function ServiceMotif({ motif, className = 'h-14 w-14' }: ServiceMotifProps) {
  switch (motif) {
    case 'stage':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <rect x="8" y="14" width="48" height="28" stroke="currentColor" strokeWidth="1" />
          <path d="M16 42V50M48 42V50M10 50H54" stroke="currentColor" strokeWidth="1" />
          <path d="M22 22H42M26 28H38M32 34V42" stroke="currentColor" strokeWidth="0.9" />
          <circle cx="32" cy="14" r="2.2" fill="currentColor" />
        </svg>
      );
    case 'cradle':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path
            d="M32 10C19.8 10 10 19.8 10 32C10 44.2 19.8 54 32 54C44.2 54 54 44.2 54 32"
            stroke="currentColor"
            strokeWidth="1"
          />
          <path
            d="M32 18C26 24 26 36 32 42C38 36 38 24 32 18Z"
            stroke="currentColor"
            strokeWidth="0.95"
          />
          <path
            d="M21 29C27 29 33 34 32 42C24 41 20 35 21 29Z"
            stroke="currentColor"
            strokeWidth="0.85"
          />
          <path
            d="M43 29C37 29 31 34 32 42C40 41 44 35 43 29Z"
            stroke="currentColor"
            strokeWidth="0.85"
          />
          <circle cx="47" cy="17" r="2" fill="currentColor" />
        </svg>
      );
    case 'banquet':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path d="M12 40C12 28.95 20.95 20 32 20C43.05 20 52 28.95 52 40H12Z" stroke="currentColor" strokeWidth="1" />
          <path d="M8 44H56M20 48H44" stroke="currentColor" strokeWidth="1" />
          <circle cx="32" cy="16" r="2.5" stroke="currentColor" strokeWidth="1" />
          <path d="M22 36C23.5 30 27.5 26 32 25" stroke="currentColor" strokeWidth="0.8" opacity="0.65" />
        </svg>
      );
    case 'botanical':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path d="M32 52V20" stroke="currentColor" strokeWidth="1" />
          <path d="M14 26C14 16.5 22 12 32 12C42 12 50 16.5 50 26H14Z" stroke="currentColor" strokeWidth="1" />
          <circle cx="24" cy="20" r="1.8" stroke="currentColor" strokeWidth="0.9" />
          <circle cx="34" cy="17" r="1.4" stroke="currentColor" strokeWidth="0.9" />
          <circle cx="41" cy="21" r="1.8" stroke="currentColor" strokeWidth="0.9" />
          <path d="M22 52C22 44 26 40 32 40C38 40 42 44 42 52" stroke="currentColor" strokeWidth="0.9" />
          <path d="M12 52H52" stroke="currentColor" strokeWidth="1" />
        </svg>
      );
    case 'laurel':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path d="M20 46C12 38 12 24 22 14" stroke="currentColor" strokeWidth="1" />
          <path d="M44 46C52 38 52 24 42 14" stroke="currentColor" strokeWidth="1" />
          <path d="M20 46L32 52L44 46" stroke="currentColor" strokeWidth="1" />
          <path d="M32 18L35 27H44L36.8 32.5L39.5 41L32 35.8L24.5 41L27.2 32.5L20 27H29L32 18Z" stroke="currentColor" strokeWidth="0.9" />
        </svg>
      );
    case 'crest':
    default:
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path d="M16 14H48V32C48 42.5 40.5 49.5 32 53C23.5 49.5 16 42.5 16 32V14Z" stroke="currentColor" strokeWidth="1" />
          <path d="M22 20H42V31.5C42 38.5 37.5 43.2 32 45.8C26.5 43.2 22 38.5 22 31.5V20Z" stroke="currentColor" strokeWidth="0.75" opacity="0.65" />
          <path d="M32 23V41M25 31H39" stroke="currentColor" strokeWidth="0.9" />
        </svg>
      );
  }
}
