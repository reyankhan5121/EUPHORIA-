import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { PortfolioItem } from '../types/event';
import { formatOrdinal } from '../utils/eventUtils';
import { ResilientImage } from './ResilientImage';

interface LightboxModalProps {
  items: PortfolioItem[];
  currentIndex: number;
  onClose: () => void;
  onStep: (direction: 'next' | 'prev') => void;
}

export function LightboxModal({
  items,
  currentIndex,
  onClose,
  onStep,
}: LightboxModalProps) {
  const activeItem =
    currentIndex >= 0 && currentIndex < items.length ? items[currentIndex] : null;

  useEffect(() => {
    if (!activeItem) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onStep('next');
      if (e.key === 'ArrowLeft') onStep('prev');
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [activeItem, onClose, onStep]);

  if (!activeItem) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Image lightbox: ${activeItem.title}`}
      className="fixed inset-0 z-50 flex flex-col justify-between bg-[#080808]/96 p-4 text-[#F8F5EF] backdrop-blur-md sm:p-8"
      onClick={onClose}
    >
      {/* Top bar */}
      <div
        className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4"
        onClick={(e) => e.stopPropagation()}
      >
        <p className="text-xs tracking-[0.14em] text-[#D8BE8D] uppercase tabular-nums">
          <span data-testid="lightbox-counter">
            {formatOrdinal(currentIndex + 1)} / {formatOrdinal(items.length)}
          </span>
          <span aria-hidden="true" className="mx-2.5 text-white/30">·</span>
          <span className="text-[#F8F5EF]/80">{activeItem.category}</span>
        </p>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close lightbox"
          className="inline-flex h-11 w-11 cursor-pointer items-center justify-center border border-white/20 text-[#F8F5EF] transition-colors hover:border-[#C6A56B] hover:text-[#C6A56B]"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Center image stage */}
      <div
        className="relative mx-auto my-4 flex min-h-0 w-full max-w-6xl flex-1 items-center justify-center gap-3 sm:gap-6"
        onClick={(e) => e.stopPropagation()}
      >
        {items.length > 1 && (
          <button
            type="button"
            onClick={() => onStep('prev')}
            aria-label="Previous photograph"
            className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center border border-white/20 bg-[#111111]/70 text-[#F8F5EF] transition-colors hover:border-[#C6A56B] hover:text-[#C6A56B]"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
        )}

        <div className="flex max-h-[70vh] min-w-0 flex-1 items-center justify-center overflow-hidden">
          <ResilientImage
            src={activeItem.imageUrl}
            alt={activeItem.alt}
            fallbackTitle={activeItem.title}
            loading="eager"
            className="max-h-[70vh] w-auto max-w-full border border-white/10 object-contain"
          />
        </div>

        {items.length > 1 && (
          <button
            type="button"
            onClick={() => onStep('next')}
            aria-label="Next photograph"
            className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center border border-white/20 bg-[#111111]/70 text-[#F8F5EF] transition-colors hover:border-[#C6A56B] hover:text-[#C6A56B]"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        )}
      </div>

      {/* Caption footer */}
      <div
        className="mx-auto flex w-full max-w-6xl flex-col justify-between gap-2 border-t border-white/12 pt-4 sm:flex-row sm:items-end"
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          <h3 className="font-serif text-xl font-medium text-[#FFFFFF] sm:text-2xl">
            {activeItem.title}
          </h3>
          <p className="mt-1 text-sm text-[#F8F5EF]/72">{activeItem.subtitle}</p>
        </div>
        <p className="shrink-0 text-xs tracking-[0.06em] text-[#D8BE8D]">
          {activeItem.source === 'client'
            ? 'Client Photograph'
            : 'Illustrative Preview — Ready for Client Photo'}
        </p>
      </div>
    </div>
  );
}
