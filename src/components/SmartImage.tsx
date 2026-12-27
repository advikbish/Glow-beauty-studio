import { useState } from 'react';
import {
  Brush,
  Droplets,
  Feather,
  Flower2,
  Gem,
  Heart,
  Palette,
  Sun,
} from 'lucide-react';
import { BUSINESS, type FallbackIconKind } from '../data/siteData';

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  fallbackIcon?: FallbackIconKind;
  fallbackTone?: 'blush' | 'rose' | 'pearl' | 'petal' | 'mauve' | 'ivory';
  fallbackLabel?: string;
  isHero?: boolean;
  priority?: boolean;
}

const TONE_CLASSES: Record<NonNullable<SmartImageProps['fallbackTone']>, string> = {
  blush:
    'from-[#fcebf2] via-[#f7d8e5] to-[#fff5f9]',
  rose:
    'from-[#f8dbe6] via-[#efc1d3] to-[#fceef3]',
  pearl:
    'from-[#fff7fa] via-[#f6e2ea] to-[#eed3de]',
  petal:
    'from-[#fceff4] via-[#f3d1df] to-[#faeaf0]',
  mauve:
    'from-[#f4e0e9] via-[#e9c8d6] to-[#faf0f4]',
  ivory:
    'from-[#fff9f9] via-[#f8e6ec] to-[#f1d5e0]',
};

const ICON_MAP = {
  droplets: Droplets,
  sun: Sun,
  heart: Heart,
  palette: Palette,
  brush: Brush,
  feather: Feather,
  flower: Flower2,
  gem: Gem,
} as const;

export function SmartImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  fallbackIcon = 'flower',
  fallbackTone = 'blush',
  fallbackLabel,
  isHero = false,
  priority = false,
}: SmartImageProps) {
  const [failed, setFailed] = useState(false);
  const Icon = ICON_MAP[fallbackIcon] ?? Flower2;

  if (failed) {
    if (isHero) {
      return (
        <div
          role="img"
          aria-label={alt}
          className={`relative overflow-hidden bg-gradient-to-br from-[#fcebf2] via-[#f6d6e4] to-[#fff7fa] ${className}`}
        >
          <div className="pointer-events-none absolute -top-24 -right-20 h-96 w-96 rounded-full bg-white/55 blur-3xl" />
          <div className="pointer-events-none absolute bottom-0 left-1/4 h-72 w-72 rounded-full bg-[#e9a8c2]/30 blur-3xl" />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_75%_35%,rgba(190,61,104,0.12),transparent_55%)]" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-[#ecdbe2]/80" />
        </div>
      );
    }

    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br ${TONE_CLASSES[fallbackTone]} ${className}`}
      >
        <div className="pointer-events-none absolute -top-10 -right-10 h-36 w-36 rounded-full bg-white/50 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-10 -left-10 h-32 w-32 rounded-full bg-[#e7a6c0]/25 blur-2xl" />
        <div className="relative z-10 flex flex-col items-center gap-3 px-6 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-full border border-white/80 bg-white/65 text-[#be3d68] shadow-[0_8px_24px_rgba(190,61,104,0.12)] backdrop-blur-sm">
            <Icon className="h-6 w-6 stroke-[1.5]" aria-hidden="true" />
          </div>
          {fallbackLabel ? (
            <span className="max-w-[200px] font-serif text-sm font-medium tracking-wide text-[#5a3b48]">
              {fallbackLabel}
            </span>
          ) : null}
        </div>
      </div>
    );
  }

  const hasObjectFit = /\bobject-(cover|contain|fill|none|scale-down)\b/.test(imgClassName);

  return (
    <img
      src={src}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`h-full w-full ${hasObjectFit ? '' : 'object-cover'} ${imgClassName} ${className}`}
    />
  );
}

interface BrandLogoProps {
  inverted?: boolean;
  stacked?: boolean;
  size?: 'nav' | 'footer';
  className?: string;
}

/**
 * Displays the Glow beauty studio logo emblem keeping its natural aspect ratio.
 * Supports stacked layout with "Glow beauty studio" written cleanly underneath the logo.
 */
export function BrandLogo({
  inverted = false,
  stacked = false,
  size = 'nav',
  className = '',
}: BrandLogoProps) {
  const [logoFailed, setLogoFailed] = useState(false);

  if (size === 'footer' || stacked) {
    return (
      <span
        className={`group inline-flex flex-col items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}
      >
        {!logoFailed && (
          <span
            className={`inline-flex items-center justify-center overflow-hidden rounded-full border border-[#f2d6e2] bg-white shadow-[0_8px_24px_rgba(190,61,104,0.14)] transition-transform duration-300 group-hover:scale-[1.06] ${
              size === 'footer' ? 'h-[76px] w-[76px] p-1.5' : 'h-11 w-11 p-1'
            }`}
          >
            <img
              src={BUSINESS.logoPath}
              alt={`${BUSINESS.name} logo`}
              referrerPolicy="no-referrer"
              onError={() => setLogoFailed(true)}
              className="h-full w-full object-contain mix-blend-multiply"
            />
          </span>
        )}
        <span
          className={`font-serif font-semibold tracking-tight leading-none transition-colors ${
            size === 'footer' ? 'text-2xl' : 'text-[13px]'
          } ${inverted ? 'text-white' : 'text-[#2a1a22] group-hover:text-[#be3d68]'}`}
        >
          {BUSINESS.name}
        </span>
      </span>
    );
  }

  return (
    <span
      className={`group inline-flex flex-col items-center justify-center gap-0.5 whitespace-nowrap shrink-0 ${className}`}
    >
      {!logoFailed && (
        <span className="inline-flex h-11 w-11 items-center justify-center overflow-hidden rounded-full border border-[#f0d8e2] bg-white p-1 shadow-[0_4px_12px_rgba(190,61,104,0.12)] transition-all duration-300 group-hover:scale-[1.06] group-hover:border-[#e6b1c6] group-hover:shadow-[0_6px_16px_rgba(190,61,104,0.2)]">
          <img
            src={BUSINESS.logoPath}
            alt={`${BUSINESS.name} logo`}
            referrerPolicy="no-referrer"
            onError={() => setLogoFailed(true)}
            className="h-full w-full object-contain mix-blend-multiply"
          />
        </span>
      )}
      <span
        className={`font-serif text-[12px] sm:text-[13px] font-semibold tracking-[0.01em] leading-none transition-colors ${
          inverted ? 'text-white' : 'text-[#2a1a22] group-hover:text-[#be3d68]'
        }`}
      >
        {BUSINESS.name}
      </span>
    </span>
  );
}
