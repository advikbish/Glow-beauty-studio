import { ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { BEAUTY_TIPS, MAKEUP_EDITS } from '../data/siteData';
import { Reveal } from '../components/Reveal';
import { SmartLink, usePageTitle } from '../components/ScrollToTop';
import { SmartImage } from '../components/SmartImage';

export function MakeupCollectionPage() {
  usePageTitle('Makeup Collection');
  const navigate = useNavigate();

  const handleEnquireLook = (title: string) => {
    navigate(`/contact?item=${encodeURIComponent(title)}`);
  };

  return (
    <div className="page-fade">
      {/* Page Header */}
      <section className="border-b border-[#ecdbe2]/80 bg-[#fceef3]/60 py-14 md:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <p className="text-sm font-medium text-[#be3d68]">Curated edits</p>
          <h1 className="mt-3 max-w-3xl font-serif text-[clamp(2.1rem,4vw,3.25rem)] font-semibold leading-[1.12] text-[#2a1a22]">
            Makeup Collection
          </h1>
          <p className="mt-4 max-w-2xl text-[16px] leading-relaxed text-[#5c4550]">
            Wearable pink, rose, and natural finishes arranged into simple looks — from quick
            morning freshness to luminous festive evenings.
          </p>
        </div>
      </section>

      {/* Alternating Editorial Makeup Edits */}
      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-6xl space-y-20 px-5 sm:px-6 lg:px-8">
          {MAKEUP_EDITS.map((edit, index) => {
            const reverse = index % 2 === 1;
            return (
              <Reveal
                key={edit.id}
                className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14"
              >
                <div className={`lg:col-span-5 ${reverse ? 'lg:order-2' : ''}`}>
                  <div className="aspect-[4/3] w-full overflow-hidden rounded-3xl border border-[#ecdbe2] bg-[#fceef3]">
                    <SmartImage
                      src={edit.image}
                      alt={edit.imageAlt}
                      fallbackIcon={edit.fallbackIcon}
                      fallbackTone={edit.fallbackTone}
                      fallbackLabel={edit.title}
                    />
                  </div>
                </div>

                <div className={`lg:col-span-7 ${reverse ? 'lg:order-1' : ''}`}>
                  <p className="text-xs font-medium tracking-wider text-[#be3d68] uppercase">
                    {edit.occasion} · {edit.finish}
                  </p>
                  <h2 className="mt-2 font-serif text-[clamp(1.75rem,3vw,2.35rem)] font-semibold leading-tight text-[#2a1a22]">
                    {edit.title}
                  </h2>
                  <p className="mt-3.5 text-[15.5px] leading-relaxed text-[#543e49]">
                    {edit.summary}
                  </p>

                  <div className="mt-6 border-t border-[#ecdbe2] pt-5">
                    <h3 className="font-sans text-xs font-semibold tracking-wider text-[#2a1a22] uppercase">
                      Inside this look
                    </h3>
                    <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {edit.essentials.map((item) => (
                        <li
                          key={item}
                          className="text-[14.5px] leading-snug text-[#5c4550]"
                        >
                          <span aria-hidden="true" className="mr-2 text-[#be3d68]">
                            ·
                          </span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5 rounded-2xl bg-[#fff5f8] px-5 py-4">
                    <p className="text-sm leading-relaxed text-[#543e49]">
                      <span className="font-semibold text-[#be3d68]">Beauty tip: </span>
                      {edit.tip}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-4">
                    <SmartLink
                      to={`/products/${edit.relatedProductSlug}`}
                      className="group inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#be3d68] px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#a02f55]"
                    >
                      <span>View matching product</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </SmartLink>
                    <button
                      type="button"
                      onClick={() => handleEnquireLook('Makeup Collection Enquiry')}
                      className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-[#d9bcc8] px-6 py-2.5 text-sm font-medium text-[#2a1a22] transition-colors hover:border-[#be3d68] hover:text-[#be3d68]"
                    >
                      Enquire about this look
                    </button>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Everyday Beauty Tips */}
      <section className="border-t border-[#ecdbe2]/80 bg-[#fff5f8] py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl">
            <p className="text-sm font-medium text-[#be3d68]">Quick beauty tips</p>
            <h2 className="mt-2 font-serif text-[clamp(1.85rem,3vw,2.5rem)] font-semibold leading-tight text-[#2a1a22]">
              Four habits that make every makeup look smoother
            </h2>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:gap-7">
            {BEAUTY_TIPS.map((tip, index) => (
              <Reveal
                key={tip.id}
                delayMs={index * 60}
                className="rounded-2xl border border-[#ecdbe2] bg-white p-7"
              >
                <div className="flex items-center justify-between text-xs font-medium text-[#be3d68]">
                  <span className="tabular-nums">{tip.number}</span>
                  <span>{tip.focus}</span>
                </div>
                <h3 className="mt-3 font-serif text-xl font-semibold text-[#2a1a22]">
                  {tip.title}
                </h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-[#5c4550]">
                  {tip.advice}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
