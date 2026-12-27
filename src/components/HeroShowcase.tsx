import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { BUSINESS, type FallbackIconKind } from '../data/siteData';
import { SmartLink } from './ScrollToTop';
import { SmartImage } from './SmartImage';

export interface HeroSlide {
  id: string;
  src: string;
  alt: string;
  eyebrow: string;
  title: string;
  to: string;
  imageFit: 'cover' | 'contain';
  imagePosition?: string;
  fallbackIcon: FallbackIconKind;
  fallbackTone: 'rose' | 'blush' | 'ivory' | 'petal' | 'mauve';
}

/**
 * The 4 featured studio photos moved right up into the Home Hero section,
 * rotating one by one with smooth crossfade, zoom, and synced highlight cards.
 */
export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-hair-nails',
    src: '/assets/aistudio/images__1__3f5ff1f1.jfif',
    alt: 'Bridal hairstyles and nail art looks from Glow beauty studio',
    eyebrow: 'Styling',
    title: 'Nail Art & Hairstyle Looks',
    to: '/products/hair-styling',
    imageFit: 'cover',
    fallbackIcon: 'gem',
    fallbackTone: 'rose',
  },
  {
    id: 'slide-french-nails',
    src: '/assets/aistudio/images__2__a12ef9aa.jfif',
    alt: 'Glossy pink French tip nail art with delicate crystals',
    eyebrow: 'Nails · Gallery',
    title: 'Glossy French Tip Nail Art',
    to: '/gallery',
    imageFit: 'cover',
    fallbackIcon: 'flower',
    fallbackTone: 'petal',
  },
  {
    id: 'slide-bridal-kit',
    src: '/assets/aistudio/images__3__3ecb78d1.jfif',
    alt: 'Bridal Makeup kit with primer, foundation, concealer, compact and palette',
    eyebrow: 'Makeup',
    title: 'Bridal Makeup',
    to: '/products/bridal-makeup',
    imageFit: 'contain',
    fallbackIcon: 'palette',
    fallbackTone: 'ivory',
  },
  {
    id: 'slide-skincare',
    src: '/assets/aistudio/images__5__ed6cd987.jfif',
    alt: 'Face Wash and daily skincare essentials at Glow beauty studio',
    eyebrow: 'Skincare',
    title: 'Face Wash & Skincare',
    to: '/products/face-wash',
    imageFit: 'cover',
    imagePosition: 'object-top',
    fallbackIcon: 'droplets',
    fallbackTone: 'blush',
  },
];

interface HeroBackgroundProps {
  activeIndex: number;
}

/**
 * Subtle full-bleed animated background crossfade behind the Hero section.
 */
export function HeroBackground({ activeIndex }: HeroBackgroundProps) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {HERO_SLIDES.map((slide, index) => {
        const isActive = index === activeIndex;
        return (
          <div
            key={`bg-${slide.id}`}
            className={`absolute inset-0 transition-opacity duration-500 ease-in-out ${
              isActive ? 'opacity-28' : 'opacity-0'
            }`}
          >
            <img
              src={slide.src}
              alt=""
              referrerPolicy="no-referrer"
              className={`h-full w-full ${
                slide.imageFit === 'contain' ? 'object-cover blur-sm scale-110' : 'object-cover'
              } ${slide.imagePosition ?? ''} ${isActive ? 'hero-bg-pan' : ''}`}
            />
          </div>
        );
      })}
      <div className="absolute inset-0 bg-gradient-to-r from-[#fffafc]/95 via-[#fff5f8]/86 to-[#fceef3]/65" />
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#fffafc]/90 to-transparent" />
    </div>
  );
}

interface HeroShowcaseProps {
  activeIndex: number;
  paused: boolean;
  onSelect: (index: number) => void;
  onPrev: () => void;
  onNext: () => void;
  onHoverChange: (hovered: boolean) => void;
}

export function HeroShowcase({
  activeIndex,
  paused,
  onSelect,
  onPrev,
  onNext,
  onHoverChange,
}: HeroShowcaseProps) {
  const current = HERO_SLIDES[activeIndex];

  return (
    <div
      className="relative mx-auto max-w-xl lg:max-w-none"
      onMouseEnter={() => onHoverChange(true)}
      onMouseLeave={() => onHoverChange(false)}
    >
      {/* Floating Logo Medallion */}
      <div
        aria-hidden="true"
        className="hero-float absolute -top-4 -right-2 z-20 flex h-[60px] w-[60px] items-center justify-center rounded-full border-2 border-white bg-white p-1 shadow-[0_14px_34px_rgba(190,61,104,0.26)] ring-4 ring-[#fceef3]/90 transition-transform duration-300 hover:scale-110 sm:-top-5 sm:-right-3 sm:h-[76px] sm:w-[76px] sm:p-1.5"
      >
        <img
          src={BUSINESS.logoPath}
          alt=""
          referrerPolicy="no-referrer"
          className="h-full w-full object-contain mix-blend-multiply"
        />
      </div>

      {/* Main Animated 4-Photo Slideshow Card */}
      <div className="group relative overflow-hidden rounded-[2rem] border-2 border-white bg-white p-2 shadow-[0_24px_56px_rgba(190,61,104,0.22)] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:border-[#f4c6d7] hover:shadow-[0_34px_72px_rgba(190,61,104,0.32)]">
        <div
          className={`relative aspect-[4/3] w-full overflow-hidden rounded-[1.5rem] ${
            current.imageFit === 'contain' ? 'bg-white' : 'bg-[#f8e1ea]'
          }`}
        >
          {HERO_SLIDES.map((slide, index) => {
            const isActive = index === activeIndex;
            return (
              <SmartLink
                key={slide.id}
                to={slide.to}
                tabIndex={isActive ? 0 : -1}
                aria-hidden={!isActive}
                aria-label={`${slide.title} — ${slide.eyebrow}`}
                className={`absolute inset-0 block transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  isActive
                    ? 'z-10 scale-100 opacity-100'
                    : 'pointer-events-none z-0 scale-[1.03] opacity-0'
                }`}
              >
                <div
                  className={`h-full w-full ${
                    slide.imageFit === 'contain' ? 'bg-white p-4' : ''
                  }`}
                >
                  <SmartImage
                    key={`${slide.id}-${isActive ? 'on' : 'off'}`}
                    src={slide.src}
                    alt={slide.alt}
                    fallbackIcon={slide.fallbackIcon}
                    fallbackTone={slide.fallbackTone}
                    fallbackLabel={slide.title}
                    priority={index === 0}
                    imgClassName={`${
                      slide.imageFit === 'contain' ? 'object-contain bg-white' : 'object-cover'
                    } ${slide.imagePosition ?? ''} ${
                      isActive && !paused && slide.imageFit === 'cover'
                        ? 'hero-ken-burns'
                        : ''
                    } transition-transform duration-700 group-hover:scale-[1.07]`}
                  />
                </div>

                {/* Animated caption bar */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-[#2a1a22]/82 via-[#2a1a22]/32 to-transparent px-5 pb-4 pt-12">
                  <div key={`cap-${activeIndex}`} className={isActive ? 'hero-caption-in' : ''}>
                    <p className="text-[11px] font-medium tracking-wider text-[#ffdce8] uppercase">
                      {slide.eyebrow} ·{' '}
                      <span className="tabular-nums">
                        {index + 1}/{HERO_SLIDES.length}
                      </span>
                    </p>
                    <p className="mt-0.5 font-serif text-lg font-semibold text-white sm:text-xl">
                      {slide.title}
                    </p>
                  </div>
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/95 text-[#be3d68] shadow-md transition-transform duration-300 group-hover:translate-x-1">
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </SmartLink>
            );
          })}

          {/* Subtle shimmer sweep on hover */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-1000 ease-out group-hover:translate-x-full"
          />

          {/* Prev / Next arrows */}
          <button
            type="button"
            onClick={onPrev}
            aria-label="Previous hero photo"
            className="absolute left-3 top-1/2 z-30 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/80 bg-white/88 text-[#2a1a22] shadow-md backdrop-blur-sm transition-all duration-200 hover:scale-105 hover:bg-white hover:text-[#be3d68] sm:opacity-0 sm:group-hover:opacity-100"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={onNext}
            aria-label="Next hero photo"
            className="absolute right-3 top-1/2 z-30 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/80 bg-white/88 text-[#2a1a22] shadow-md backdrop-blur-sm transition-all duration-200 hover:scale-105 hover:bg-white hover:text-[#be3d68] sm:opacity-0 sm:group-hover:opacity-100"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        {/* Animated 4-bar progress indicator */}
        <div
          role="tablist"
          aria-label="Hero showcase slides"
          className="mt-2.5 flex items-center gap-2 px-2 pb-1"
        >
          {HERO_SLIDES.map((slide, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Show ${slide.title}`}
                onClick={() => onSelect(index)}
                className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-[#f3e1e9] transition-colors hover:bg-[#e9c8d6]"
              >
                {isActive ? (
                  <span
                    key={`progress-${activeIndex}-${paused ? 'p' : 'r'}`}
                    className={`block h-full w-full rounded-full bg-[#be3d68] ${
                      paused ? '' : 'hero-progress-bar'
                    }`}
                  />
                ) : null}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

interface HeroPhotoStripProps {
  activeIndex: number;
  onSelect: (index: number) => void;
}

/**
 * Synced 4-photo animated preview row right inside the top Hero section
 * so all 4 studio photos are immediately visible at the top and highlight one by one.
 */
export function HeroPhotoStrip({ activeIndex, onSelect }: HeroPhotoStripProps) {
  return (
    <div
      aria-label="Featured Hero Photos"
      className="mt-8 grid grid-cols-2 gap-3 sm:mt-10 sm:grid-cols-4 sm:gap-4"
    >
      {HERO_SLIDES.map((slide, index) => {
        const isActive = index === activeIndex;
        return (
          <button
            key={`strip-${slide.id}`}
            type="button"
            onClick={() => onSelect(index)}
            onMouseEnter={() => onSelect(index)}
            aria-label={`Show ${slide.title} in Hero`}
            aria-pressed={isActive}
            className={`group flex flex-col overflow-hidden rounded-2xl border-2 bg-white p-1.5 text-left transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-2 hover:scale-[1.02] hover:border-[#be3d68] hover:shadow-[0_20px_40px_rgba(190,61,104,0.28)] ${
              isActive
                ? '-translate-y-1.5 border-[#be3d68] shadow-[0_16px_34px_rgba(190,61,104,0.24)] ring-2 ring-[#be3d68]/15'
                : 'border-white shadow-[0_8px_22px_rgba(42,26,34,0.08)]'
            }`}
          >
            <div
              className={`relative aspect-[16/10] w-full overflow-hidden rounded-xl ${
                slide.imageFit === 'contain' ? 'bg-white p-1' : 'bg-[#fceef3]'
              }`}
            >
              <SmartImage
                src={slide.src}
                alt={slide.alt}
                fallbackIcon={slide.fallbackIcon}
                fallbackTone={slide.fallbackTone}
                imgClassName={`${
                  slide.imageFit === 'contain' ? 'object-contain bg-white' : 'object-cover'
                } ${slide.imagePosition ?? ''} transition-transform duration-500 ${
                  isActive ? 'scale-[1.07]' : 'group-hover:scale-[1.12]'
                }`}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#be3d68]/35 via-transparent to-white/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              />
            </div>
            <div className="flex items-center justify-between gap-2 px-1.5 pb-1 pt-2">
              <span
                className={`truncate font-serif text-[13px] font-semibold transition-colors sm:text-sm ${
                  isActive ? 'text-[#be3d68]' : 'text-[#2a1a22] group-hover:text-[#be3d68]'
                }`}
              >
                {slide.title}
              </span>
              <span
                className={`shrink-0 text-[11px] tabular-nums transition-colors ${
                  isActive ? 'font-semibold text-[#be3d68]' : 'text-[#8c727e]'
                }`}
              >
                0{index + 1}
              </span>
            </div>
          </button>
        );
      })}
    </div>
  );
}
