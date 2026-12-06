import { COMPANY_INFO } from '../data/euphoriaData';
import { BrandMark } from './BrandMark';
import { GoldOrnamentRule } from './MotionPrimitives';

interface FooterProps {
  onOpenPhotoManager: () => void;
}

const FOOTER_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Our Work', href: '#portfolio' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

export function Footer({ onOpenPhotoManager }: FooterProps) {
  return (
    <footer className="luxury-grain border-t border-[#C6A56B]/28 bg-[#0B0A09] text-[#F8F5EF]">
      <div className="relative z-10 mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10 lg:py-24">
        {/* Centered ceremonial monogram crown */}
        <div className="flex flex-col items-center border-b border-[#C6A56B]/18 pb-14 text-center">
          <a
            href="#home"
            className="inline-flex flex-col items-center gap-3 text-[#F8F5EF] transition-opacity hover:opacity-90"
          >
            <BrandMark className="h-10 w-10 text-[#C6A56B]" />
            <span className="font-serif text-lg font-medium tracking-[0.26em] sm:text-xl">
              {COMPANY_INFO.name}
            </span>
          </a>
          <p className="mt-3 font-serif text-lg italic text-[#E2CCA0]/92">
            &ldquo;{COMPANY_INFO.tagline}&rdquo;
          </p>
          <GoldOrnamentRule align="center" dark className="mt-6" />
        </div>

        <div className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-3">
          <div>
            <p className="text-[10.5px] font-semibold tracking-[0.2em] text-[#E2CCA0] uppercase">
              Studio
            </p>
            <p className="mt-4 max-w-xs text-[13.5px] leading-[1.82] text-[#F8F5EF]/70">
              Full-service event management, wedding planning, corporate events, and
              bespoke festive decoration studio serving Durgapur and West Bengal.
            </p>
          </div>

          <div>
            <p className="text-[10.5px] font-semibold tracking-[0.2em] text-[#E2CCA0] uppercase">
              Navigation
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[13.5px] text-[#F8F5EF]/76 transition-colors hover:text-[#E2CCA0]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[10.5px] font-semibold tracking-[0.2em] text-[#E2CCA0] uppercase">
              Visit &amp; Connect
            </p>
            <address className="mt-4 not-italic text-[13.5px] leading-[1.78] text-[#F8F5EF]/76">
              {COMPANY_INFO.address}
            </address>
            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
              <a
                href={COMPANY_INFO.phoneHref}
                className="font-medium text-[#FFFFFF] tabular-nums transition-colors hover:text-[#E2CCA0]"
              >
                {COMPANY_INFO.phoneDisplay}
              </a>
              <span aria-hidden="true" className="text-[#C6A56B]/55">·</span>
              <a
                href={COMPANY_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#E2CCA0] underline-offset-4 hover:underline"
              >
                WhatsApp
              </a>
            </div>
            <p className="mt-2.5 text-xs text-[#F8F5EF]/58 tabular-nums">
              {COMPANY_INFO.googleRatingDisplay} Google Rating · {COMPANY_INFO.googleReviewCount} Google Reviews
            </p>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-[#F8F5EF]/52 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {COMPANY_INFO.displayName}. All rights reserved.
          </p>
          <button
            type="button"
            onClick={onOpenPhotoManager}
            className="cursor-pointer whitespace-nowrap text-xs text-[#E2CCA0]/82 underline-offset-4 transition-colors hover:text-[#FFFFFF] hover:underline"
          >
            Manage / Upload Client Photos
          </button>
        </div>
      </div>
    </footer>
  );
}
