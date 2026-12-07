import { useState } from 'react';

interface OlympiaLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showWordmark?: boolean;
  lightText?: boolean;
}

/**
 * Faithful vector adaptation of the original Olympia Ofitzone emblem:
 * Obsidian rounded tile, bold crimson vertical oval 'O' split horizontally
 * by crisp white slab lettering reading OFITZONE.
 */
export function OlympiaLogo({
  size = 'md',
  showWordmark = true,
  lightText = true,
}: OlympiaLogoProps) {
  const tileDims =
    size === 'sm' ? 'w-9 h-9' : size === 'lg' ? 'w-12 h-12' : 'w-10 h-10';
  const wordmarkSize =
    size === 'sm'
      ? 'text-[15px]'
      : size === 'lg'
        ? 'text-xl'
        : 'text-base';

  return (
    <span className="inline-flex items-center gap-3 whitespace-nowrap shrink-0 select-none">
      <svg
        viewBox="0 0 100 100"
        className={`${tileDims} shrink-0 rounded-[10px] border border-white/10 shadow-sm`}
        role="img"
        aria-label="Olympia Ofitzone emblem"
      >
        <rect width="100" height="100" rx="16" fill="#141312" />
        {/* Upper half of the iconic crimson vertical oval O */}
        <path
          d="M 24 43 C 26 20 37 11 50 11 C 63 11 74 20 76 43 L 64 43 C 62 28 57 22 50 22 C 43 22 38 28 36 43 Z"
          fill="#E11D1D"
        />
        {/* Lower half of the iconic crimson vertical oval O */}
        <path
          d="M 24 57 C 26 80 37 89 50 89 C 63 89 74 80 76 57 L 64 57 C 62 72 57 78 50 78 C 43 78 38 72 36 57 Z"
          fill="#E11D1D"
        />
        {/* Crisp horizontal OFITZONE wordmark slicing the oval */}
        <text
          x="50"
          y="55.5"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="14.5"
          fontWeight="800"
          fontFamily="Georgia, 'Times New Roman', serif"
          letterSpacing="0.8"
        >
          OFITZONE
        </text>
      </svg>
      {showWordmark && (
        <span
          className={`font-display font-bold tracking-[-0.02em] whitespace-nowrap shrink-0 ${wordmarkSize} ${
            lightText ? 'text-[#F7F3EC]' : 'text-[#171411]'
          }`}
        >
          OLYMPIA OFITZONE
        </span>
      )}
    </span>
  );
}

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'lazy' | 'eager';
  fallbackLabel?: string;
}

/**
 * Zero-broken-image wrapper with warm editorial fallback surface.
 */
export function SafeImage({
  src,
  alt,
  className = '',
  loading = 'lazy',
  fallbackLabel,
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#231F1B] via-[#1A1714] to-[#12100E] text-[#B9B0A4] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <OlympiaLogo size="sm" showWordmark={false} />
        <span className="mt-3 text-xs font-medium tracking-wide text-[#D6C4AB]">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
