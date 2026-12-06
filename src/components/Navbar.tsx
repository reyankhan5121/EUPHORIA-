import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BrandMark } from './BrandMark';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Our Work', href: '#portfolio' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

interface NavbarProps {
  onPlanEvent: () => void;
}

export function Navbar({ onPlanEvent }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [mobileOpen]);

  const handleMobileLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
          scrolled || mobileOpen
            ? 'border-b border-[#C6A56B]/28 bg-[#0B0A09]/92 shadow-[0_8px_32px_rgba(0,0,0,0.32)] backdrop-blur-md'
            : 'border-b border-white/10 bg-gradient-to-b from-[#0B0A09]/70 to-[#0B0A09]/20 backdrop-blur-[2px]'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-5 sm:px-8 lg:h-[76px] lg:px-10">
          {/* Zone 1: Single-line brand wordmark */}
          <a
            href="#home"
            className="flex shrink-0 items-center gap-2.5 whitespace-nowrap text-[#F8F5EF] transition-opacity duration-150 hover:opacity-90"
          >
            <BrandMark className="h-6 w-6 shrink-0 text-[#C6A56B]" />
            <span className="font-serif text-sm font-medium tracking-[0.2em] sm:text-[15px]">
              EUPHORIA MANAGEMENT
            </span>
          </a>

          {/* Zone 2: Clean single-line navigation links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-7 lg:flex"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="group relative shrink-0 whitespace-nowrap py-1 text-[11.5px] font-medium tracking-[0.12em] text-[#F8F5EF]/82 uppercase transition-colors duration-150 hover:text-[#E2CCA0]"
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-px origin-center scale-x-0 bg-[#C6A56B] transition-transform duration-200 group-hover:scale-x-100"
                />
              </a>
            ))}
          </nav>

          {/* Zone 3: Single primary gold action (and mobile menu toggle on small screens) */}
          <div className="flex shrink-0 items-center">
            <button
              type="button"
              onClick={onPlanEvent}
              className="btn-couture-gold hidden shrink-0 cursor-pointer whitespace-nowrap px-5 py-2.5 text-[11px] font-semibold tracking-[0.16em] uppercase lg:inline-flex"
            >
              Plan Your Event
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center text-[#F8F5EF] transition-colors duration-150 hover:text-[#C6A56B] lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile full-height navigation drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="fixed inset-0 z-30 flex flex-col justify-between bg-[#111111] px-6 pt-24 pb-10 lg:hidden"
        >
          <nav className="flex flex-col divide-y divide-white/10" aria-label="Mobile links">
            {NAV_LINKS.map((link, idx) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleMobileLinkClick}
                className="flex items-baseline justify-between py-4 font-serif text-2xl text-[#F8F5EF] transition-colors hover:text-[#C6A56B]"
              >
                <span>{link.label}</span>
                <span className="font-sans text-xs tabular-nums text-[#C6A56B]/80">
                  0{idx + 1}
                </span>
              </a>
            ))}
          </nav>

          <div className="space-y-4 border-t border-white/10 pt-6">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onPlanEvent();
              }}
              className="w-full cursor-pointer whitespace-nowrap bg-[#C6A56B] px-6 py-3.5 text-center text-xs font-semibold tracking-[0.16em] text-[#111111] uppercase transition-colors hover:bg-[#D8BE8D]"
            >
              Plan Your Event
            </button>
            <p className="text-center text-xs tracking-wide text-[#F8F5EF]/60">
              Durgapur, West Bengal · +91 85099 42334
            </p>
          </div>
        </div>
      )}
    </>
  );
}
