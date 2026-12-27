import { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/siteData';
import { Reveal } from '../components/Reveal';
import { usePageTitle } from '../components/ScrollToTop';
import { SmartImage } from '../components/SmartImage';

export function GalleryPage() {
  usePageTitle('Gallery');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const closeModal = useCallback(() => setSelectedIndex(null), []);

  const showPrev = useCallback(() => {
    setSelectedIndex((current) =>
      current === null ? null : (current - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
    );
  }, []);

  const showNext = useCallback(() => {
    setSelectedIndex((current) =>
      current === null ? null : (current + 1) % GALLERY_ITEMS.length
    );
  }, []);

  // Keyboard support & body scroll lock when lightbox is open
  useEffect(() => {
    if (selectedIndex === null) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeModal();
      if (event.key === 'ArrowLeft') showPrev();
      if (event.key === 'ArrowRight') showNext();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedIndex, closeModal, showPrev, showNext]);

  const activeItem = selectedIndex !== null ? GALLERY_ITEMS[selectedIndex] : null;

  return (
    <div className="page-fade">
      {/* Page Header */}
      <section className="border-b border-[#ecdbe2]/80 bg-[#fceef3]/60 py-14 md:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <p className="text-sm font-medium text-[#be3d68]">Visual archive</p>
          <h1 className="mt-3 max-w-3xl font-serif text-[clamp(2.1rem,4vw,3.25rem)] font-semibold leading-[1.12] text-[#2a1a22]">
            Gallery
          </h1>
          <p className="mt-4 max-w-2xl text-[16px] leading-relaxed text-[#5c4550]">
            A look at our skincare pairings, soft makeup palettes, and daily beauty edits. Tap
            any frame to open it larger and browse through.
          </p>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="bg-white py-14 md:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
            {GALLERY_ITEMS.map((item, index) => (
              <Reveal key={item.id} delayMs={index * 50}>
                <button
                  type="button"
                  onClick={() => setSelectedIndex(index)}
                  aria-label={`Open ${item.title} in full view`}
                  className="group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-[#ecdbe2] bg-white text-left transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:border-[#e7b2c7] hover:shadow-[0_22px_44px_rgba(190,61,104,0.18)]"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#fceef3]">
                    <SmartImage
                      src={item.src}
                      alt={item.alt}
                      fallbackIcon={item.fallbackIcon}
                      fallbackTone={item.fallbackTone}
                      fallbackLabel={item.title}
                      imgClassName={`${
                        item.id === 'gal-1' ? 'object-left scale-[1.03]' : ''
                      } transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                        item.id === 'gal-1' ? 'group-hover:scale-[1.11]' : 'group-hover:scale-[1.08]'
                      }`}
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2a1a22]/55 via-transparent to-transparent opacity-0 transition-opacity duration-350 group-hover:opacity-100"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute bottom-3 left-4 translate-y-1 text-xs font-medium text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100"
                    >
                      Tap to view
                    </span>
                    <span
                      aria-hidden="true"
                      className="absolute bottom-3 right-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-[#2a1a22] opacity-90 shadow-md transition-all duration-300 group-hover:scale-110 group-hover:text-[#be3d68] sm:opacity-0 sm:group-hover:opacity-100"
                    >
                      <Expand className="h-4 w-4" />
                    </span>
                  </div>
                  <div className="flex items-baseline justify-between gap-3 px-5 py-4">
                    <h2 className="font-serif text-lg font-medium text-[#2a1a22] transition-colors group-hover:text-[#be3d68]">
                      {item.title}
                    </h2>
                    <span className="shrink-0 text-xs text-[#664f5a]">{item.category}</span>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {activeItem && selectedIndex !== null ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={closeModal}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1f1218]/88 p-4 backdrop-blur-sm sm:p-6"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="relative flex w-full max-w-4xl flex-col overflow-hidden rounded-3xl bg-white shadow-2xl"
          >
            {/* Top bar */}
            <div className="flex items-center justify-between border-b border-[#ecdbe2] px-5 py-3.5 sm:px-6">
              <div className="min-w-0">
                <p className="truncate font-serif text-lg font-semibold text-[#2a1a22]">
                  {activeItem.title}
                </p>
                <p className="text-xs text-[#664f5a]">
                  {activeItem.category} ·{' '}
                  <span className="tabular-nums">
                    {selectedIndex + 1} / {GALLERY_ITEMS.length}
                  </span>
                </p>
              </div>
              <button
                type="button"
                onClick={closeModal}
                aria-label="Close gallery view"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#ecdbe2] bg-white text-[#2a1a22] transition-colors hover:bg-[#fceef3] hover:text-[#be3d68]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Image viewport */}
            <div className="relative aspect-[4/3] max-h-[68vh] w-full bg-[#fceef3]">
              <SmartImage
                src={activeItem.src}
                alt={activeItem.alt}
                fallbackIcon={activeItem.fallbackIcon}
                fallbackTone={activeItem.fallbackTone}
                fallbackLabel={activeItem.title}
                imgClassName="object-contain bg-[#fffafc]"
                priority
              />

              <button
                type="button"
                onClick={showPrev}
                aria-label="Previous image"
                className="absolute left-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/80 bg-white/90 text-[#2a1a22] shadow-md transition-all hover:bg-white hover:text-[#be3d68] active:scale-95 sm:left-4"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <button
                type="button"
                onClick={showNext}
                aria-label="Next image"
                className="absolute right-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/80 bg-white/90 text-[#2a1a22] shadow-md transition-all hover:bg-white hover:text-[#be3d68] active:scale-95 sm:right-4"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            {/* Bottom controls */}
            <div className="flex items-center justify-between border-t border-[#ecdbe2] bg-[#fffafc] px-5 py-3 text-xs text-[#664f5a] sm:px-6">
              <span>Use arrow keys or buttons to navigate</span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={showPrev}
                  className="rounded-full border border-[#e7d0da] bg-white px-3.5 py-1.5 font-medium text-[#2a1a22] transition-colors hover:border-[#be3d68] hover:text-[#be3d68]"
                >
                  Previous
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  className="rounded-full border border-[#e7d0da] bg-white px-3.5 py-1.5 font-medium text-[#2a1a22] transition-colors hover:border-[#be3d68] hover:text-[#be3d68]"
                >
                  Next
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
