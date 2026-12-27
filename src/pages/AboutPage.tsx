import { ArrowRight } from 'lucide-react';
import { ABOUT_DIFFERENCES, BUSINESS } from '../data/siteData';
import { Reveal } from '../components/Reveal';
import { SmartLink, usePageTitle } from '../components/ScrollToTop';
import { SmartImage } from '../components/SmartImage';
import { SocialButtons } from '../components/SocialButtons';

export function AboutPage() {
  usePageTitle('About');

  return (
    <div className="page-fade">
      {/* Page Header */}
      <section className="border-b border-[#ecdbe2]/80 bg-[#fceef3]/60 py-14 md:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <p className="text-sm font-medium text-[#be3d68]">About us</p>
          <h1 className="mt-3 max-w-3xl font-serif text-[clamp(2.1rem,4vw,3.25rem)] font-semibold leading-[1.12] text-[#2a1a22]">
            Modern beauty guided by simplicity and care
          </h1>
          <p className="mt-4 max-w-2xl text-[16px] leading-relaxed text-[#5c4550]">
            {BUSINESS.name} is a modern beauty destination in {BUSINESS.city}, created for
            women and girls who love thoughtful skincare routines, wearable makeup, and honest
            beauty tips.
          </p>
        </div>
      </section>

      {/* Story Split Section */}
      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
            <Reveal className="lg:col-span-5">
              <div className="h-full min-h-[320px] overflow-hidden rounded-3xl border border-[#ecdbe2] bg-[#fceef3]">
                <SmartImage
                  src={BUSINESS.aboutImagePath}
                  alt={`${BUSINESS.owner} — ${BUSINESS.name}`}
                  fallbackIcon="feather"
                  fallbackTone="rose"
                  fallbackLabel={BUSINESS.name}
                  className="h-full w-full"
                />
              </div>
            </Reveal>

            <Reveal delayMs={80} className="flex flex-col justify-center lg:col-span-7">
              <p className="text-sm font-medium text-[#be3d68]">Our story</p>
              <h2 className="mt-3 font-serif text-[clamp(1.75rem,3vw,2.35rem)] font-semibold leading-tight text-[#2a1a22]">
                Curated by {BUSINESS.owner} in {BUSINESS.city}
              </h2>
              <p className="mt-5 text-[15.5px] leading-relaxed text-[#543e49]">
                Beauty shopping often feels crowded with too many confusing products and heavy
                promises. {BUSINESS.name} was started with a calmer idea: bring together
                dependable skincare essentials, flattering pink-to-neutral makeup picks, and
                easy step-by-step routines that fit comfortably into everyday life.
              </p>
              <p className="mt-4 text-[15.5px] leading-relaxed text-[#543e49]">
                Whether you are exploring your first daily skincare routine or searching for
                soft makeup tones for college, work, or festive gatherings, our focus is on
                skin comfort, natural radiance, and practical beauty tips you can actually use.
              </p>

              <dl className="mt-8 grid grid-cols-1 gap-5 border-t border-[#ecdbe2] pt-6 sm:grid-cols-2">
                <div>
                  <dt className="text-xs font-medium tracking-wider text-[#be3d68] uppercase">
                    Founder
                  </dt>
                  <dd className="mt-1 font-serif text-lg font-medium text-[#2a1a22]">
                    {BUSINESS.owner}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-medium tracking-wider text-[#be3d68] uppercase">
                    Contact
                  </dt>
                  <dd className="mt-1 font-serif text-lg font-medium tabular-nums text-[#2a1a22]">
                    <a
                      href={BUSINESS.phoneHref}
                      className="transition-colors hover:text-[#be3d68]"
                    >
                      {BUSINESS.phone}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-medium tracking-wider text-[#be3d68] uppercase">
                    Location
                  </dt>
                  <dd className="mt-1 font-serif text-lg font-medium text-[#2a1a22]">
                    {BUSINESS.city}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-medium tracking-wider text-[#be3d68] uppercase">
                    Hours
                  </dt>
                  <dd className="mt-1 font-serif text-lg font-medium text-[#2a1a22]">
                    {BUSINESS.timing}
                  </dd>
                </div>
              </dl>

              <SocialButtons showLabel className="mt-8 border-t border-[#f3e6ec] pt-6" />
            </Reveal>
          </div>
        </div>
      </section>

      {/* What Makes Us Different */}
      <section className="border-y border-[#ecdbe2]/80 bg-[#fff5f8] py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl">
            <p className="text-sm font-medium text-[#be3d68]">What makes us different</p>
            <h2 className="mt-2 font-serif text-[clamp(1.85rem,3vw,2.5rem)] font-semibold leading-tight text-[#2a1a22]">
              A calm, skin-first approach to modern makeup
            </h2>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-10">
            {ABOUT_DIFFERENCES.map((item, idx) => (
              <Reveal
                key={item.id}
                delayMs={idx * 80}
                className="rounded-2xl border border-[#ecdbe2] bg-white p-7"
              >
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
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-white py-16 md:py-20">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 sm:px-6 md:flex-row md:items-center lg:px-8">
          <div>
            <h2 className="font-serif text-2xl font-semibold text-[#2a1a22] sm:text-3xl">
              Explore our curated products &amp; makeup looks
            </h2>
            <p className="mt-2 text-[15px] text-[#5c4550]">
              Browse every skincare and makeup selection or write to us directly for suggestions.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <SmartLink
              to="/products"
              className="group inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#be3d68] px-6 py-2.5 text-[15px] font-medium text-white transition-colors hover:bg-[#a02f55]"
            >
              <span>View products</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </SmartLink>
            <SmartLink
              to="/contact"
              className="inline-flex min-h-[46px] items-center justify-center rounded-full border border-[#d9bcc8] px-6 py-2.5 text-[15px] font-medium text-[#2a1a22] transition-colors hover:border-[#be3d68] hover:text-[#be3d68]"
            >
              Contact us
            </SmartLink>
          </div>
        </div>
      </section>
    </div>
  );
}
