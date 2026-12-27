import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { BUSINESS, PRODUCTS, WHY_CHOOSE_US } from '../data/siteData';
import { ProductCard } from '../components/ProductCard';
import { Reveal } from '../components/Reveal';
import { SmartLink, usePageTitle } from '../components/ScrollToTop';
import { SocialButtons } from '../components/SocialButtons';
import {
  HERO_SLIDES,
  HeroBackground,
  HeroPhotoStrip,
  HeroShowcase,
} from '../components/HeroShowcase';

const HERO_SLIDE_MS = 1000;

export function HomePage() {
  usePageTitle('Home');
  const [heroIndex, setHeroIndex] = useState(0);
  const [heroPaused, setHeroPaused] = useState(false);

  useEffect(() => {
    if (heroPaused) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, HERO_SLIDE_MS);

    return () => window.clearInterval(timer);
  }, [heroPaused, heroIndex]);

  const featuredProducts = PRODUCTS.filter((p) => p.featured).slice(0, 3);

  return (
    <div className="page-fade">
      {/* Hero Section with synchronized full-bleed animated background + floating showcase */}
      <section className="relative overflow-hidden border-b border-[#ecdbe2]/80 bg-gradient-to-br from-[#fff9fb] via-[#fceef3] to-[#f8dce7]">
        <HeroBackground activeIndex={heroIndex} />

        {/* Soft animated ambient blush glows */}
        <div
          aria-hidden="true"
          className="hero-orb pointer-events-none absolute -top-24 -right-24 h-[420px] w-[420px] rounded-full bg-white/55 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="hero-orb-delayed pointer-events-none absolute -bottom-24 left-10 h-[340px] w-[340px] rounded-full bg-[#e9a9c2]/30 blur-3xl"
        />

        <div className="relative mx-auto max-w-6xl px-5 pt-8 pb-12 sm:px-6 sm:pt-12 sm:pb-14 md:pt-14 md:pb-16 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-9 lg:grid-cols-12 lg:gap-10">
            {/* Animated 4-Photo Slideshow — shown FIRST at the very top on mobile */}
            <div className="order-1 hero-enter-2 relative lg:order-2 lg:col-span-6 lg:pl-4">
              <HeroShowcase
                activeIndex={heroIndex}
                paused={heroPaused}
                onSelect={setHeroIndex}
                onPrev={() =>
                  setHeroIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
                }
                onNext={() => setHeroIndex((prev) => (prev + 1) % HERO_SLIDES.length)}
                onHoverChange={setHeroPaused}
              />
            </div>

            {/* Copy Column */}
            <div className="order-2 lg:order-1 lg:col-span-6">
              <p className="hero-enter-1 text-sm font-medium text-[#be3d68]">
                {BUSINESS.city} · Skincare &amp; Makeup
              </p>
              <h1 className="hero-enter-2 mt-3 font-serif text-[clamp(2.2rem,4.5vw,3.65rem)] font-semibold leading-[1.1] tracking-tight text-[#2a1a22]">
                Soft, modern skincare &amp; everyday beauty routines
              </h1>
              <p className="hero-enter-2 mt-4 max-w-xl text-[15.5px] leading-relaxed text-[#543e49] sm:text-[17px]">
                Discover curated skincare products, comfortable makeup essentials, and simple
                daily beauty tips created for women and girls at {BUSINESS.name}.
              </p>

              <div className="hero-enter-3 mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
                <SmartLink
                  to="/products"
                  className="group inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#be3d68] px-7 py-3 text-[15px] font-medium text-white shadow-[0_10px_24px_rgba(190,61,104,0.24)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#a02f55] hover:shadow-[0_14px_28px_rgba(190,61,104,0.32)] active:scale-[0.98]"
                >
                  <span>Explore products</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </SmartLink>
                <SmartLink
                  to="/makeup-collection"
                  className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-[#d9bcc8] bg-white/90 px-7 py-3 text-[15px] font-medium text-[#2a1a22] backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#be3d68] hover:bg-white hover:text-[#be3d68] hover:shadow-[0_10px_22px_rgba(190,61,104,0.12)] active:scale-[0.98]"
                >
                  Makeup collection
                </SmartLink>
              </div>

              <SocialButtons showLabel className="hero-enter-3 mt-6" />
            </div>
          </div>

          {/* Synced 4-Photo Animated Row right inside Hero */}
          <HeroPhotoStrip activeIndex={heroIndex} onSelect={setHeroIndex} />
        </div>
      </section>

      {/* Short Intro Section */}
      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <Reveal className="grid grid-cols-1 items-end gap-8 md:grid-cols-12 md:gap-12">
            <div className="md:col-span-7">
              <p className="text-sm font-medium text-[#be3d68]">Welcome to {BUSINESS.name}</p>
              <h2 className="mt-3 font-serif text-[clamp(1.85rem,3vw,2.6rem)] font-semibold leading-tight text-[#2a1a22]">
                Beauty kept calm, clear, and easy to follow every day
              </h2>
            </div>
            <div className="md:col-span-5">
              <p className="text-[15.5px] leading-relaxed text-[#5c4550]">
                Founded by {BUSINESS.owner} in {BUSINESS.city}, our studio brings together
                thoughtful skincare routines, modern makeup products, and practical beauty tips
                so getting ready feels effortless.
              </p>
              <SmartLink
                to="/about"
                className="group mt-5 inline-flex items-center gap-2 text-[15px] font-medium text-[#be3d68] transition-colors hover:text-[#a02f55]"
              >
                <span>Read our story</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </SmartLink>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3 Featured Items */}
      <section className="border-y border-[#ecdbe2]/80 bg-[#fff5f8] py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-medium text-[#be3d68]">Featured essentials</p>
              <h2 className="mt-2 font-serif text-[clamp(1.85rem,3vw,2.5rem)] font-semibold leading-tight text-[#2a1a22]">
                Popular skincare &amp; makeup picks
              </h2>
            </div>
            <SmartLink
              to="/products"
              className="group inline-flex shrink-0 items-center gap-2 text-[15px] font-medium text-[#2a1a22] transition-colors hover:text-[#be3d68]"
            >
              <span>View all products</span>
              <ArrowRight
                className="h-4 w-4 text-[#be3d68] transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </SmartLink>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-7">
            {featuredProducts.map((product, index) => (
              <Reveal key={product.id} delayMs={index * 80} className="h-full">
                <ProductCard product={product} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us — editorial ruled layout */}
      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl">
            <p className="text-sm font-medium text-[#be3d68]">Why choose us</p>
            <h2 className="mt-2 font-serif text-[clamp(1.85rem,3vw,2.5rem)] font-semibold leading-tight text-[#2a1a22]">
              Designed around simple, healthy beauty habits
            </h2>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-8 border-t border-[#ecdbe2] pt-10 md:grid-cols-3 md:gap-10">
            {WHY_CHOOSE_US.map((item, index) => (
              <Reveal key={item.id} delayMs={index * 80}>
                <span className="font-serif text-2xl font-medium tabular-nums text-[#be3d68]">
                  {item.number}
                </span>
                <h3 className="mt-3 font-serif text-xl font-semibold text-[#2a1a22]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-[#5c4550]">
                  {item.description}
                </p>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-[#f3e6ec] pt-8">
            <SmartLink
              to="/makeup-collection"
              className="group inline-flex items-center gap-2 text-[15px] font-medium text-[#2a1a22] transition-colors hover:text-[#be3d68]"
            >
              <span>Browse the Makeup Collection</span>
              <ArrowRight
                className="h-4 w-4 text-[#be3d68] transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </SmartLink>
            <SmartLink
              to="/gallery"
              className="group inline-flex items-center gap-2 text-[15px] font-medium text-[#2a1a22] transition-colors hover:text-[#be3d68]"
            >
              <span>Open studio Gallery</span>
              <ArrowRight
                className="h-4 w-4 text-[#be3d68] transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </SmartLink>
          </Reveal>
        </div>
      </section>

      {/* Call-to-action Band */}
      <section className="border-t border-[#ecdbe2]/80 bg-[#fff5f8] px-5 py-16 sm:px-6 md:py-24 lg:px-8">
        <Reveal className="mx-auto max-w-6xl overflow-hidden rounded-3xl bg-[#be3d68] px-7 py-14 text-white shadow-[0_20px_50px_rgba(190,61,104,0.22)] sm:px-12 md:py-16">
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <p className="text-sm font-medium text-[#ffdce8]">
                Open {BUSINESS.timing} · {BUSINESS.city}
              </p>
              <h2 className="mt-3 font-serif text-[clamp(1.75rem,3vw,2.4rem)] font-semibold leading-tight text-white">
                Need help picking a skincare routine or makeup shade?
              </h2>
              <p className="mt-3 text-[15.5px] leading-relaxed text-[#fff0f5]">
                Send an enquiry anytime or give us a call for product details and personalized
                routine tips.
              </p>
            </div>
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <SmartLink
                to="/contact"
                className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-white px-7 py-3 text-[15px] font-medium text-[#a02f55] transition-all duration-200 hover:bg-[#fff2f6] active:scale-[0.98]"
              >
                Send an enquiry
              </SmartLink>
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-white/50 px-7 py-3 text-[15px] font-medium text-white tabular-nums transition-all duration-200 hover:bg-white/12 active:scale-[0.98]"
              >
                Call {BUSINESS.phone}
              </a>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
