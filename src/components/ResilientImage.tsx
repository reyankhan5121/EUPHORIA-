import { useEffect, useState } from 'react';
import { BrandMark } from './BrandMark';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
  decoding?: 'sync' | 'async';
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'Euphoria Management',
  loading = 'lazy',
  decoding = 'async',
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#1B1917] via-[#141311] to-[#262018] p-6 text-center text-[#C6A56B] ${className}`}
      >
        <BrandMark className="mb-3 h-10 w-10 opacity-80" />
        <span className="font-serif text-base tracking-wide text-[#F8F5EF]">
          {fallbackTitle}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding={decoding}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
