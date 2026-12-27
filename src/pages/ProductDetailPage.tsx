import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import { BUSINESS, PRODUCTS } from '../data/siteData';
import { ProductCard } from '../components/ProductCard';
import { SmartLink, usePageTitle } from '../components/ScrollToTop';
import { SmartImage } from '../components/SmartImage';

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();

  const product = PRODUCTS.find((p) => p.slug === slug);

  usePageTitle(product ? product.name : 'Product not found');

  if (!product) {
    return (
      <div className="page-fade mx-auto max-w-3xl px-5 py-24 text-center sm:px-6">
        <p className="text-sm font-medium text-[#be3d68]">Product not found</p>
        <h1 className="mt-3 font-serif text-3xl font-semibold text-[#2a1a22] sm:text-4xl">
          We could not find that item
        </h1>
        <p className="mt-4 text-[15.5px] text-[#5c4550]">
          The product link may have changed. Browse all skincare and makeup essentials below.
        </p>
        <SmartLink
          to="/products"
          className="mt-8 inline-flex min-h-[48px] items-center justify-center rounded-full bg-[#be3d68] px-7 py-3 text-[15px] font-medium text-white transition-colors hover:bg-[#a02f55]"
        >
          Back to products
        </SmartLink>
      </div>
    );
  }

  const related = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 3);

  const handleEnquire = () => {
    navigate(`/contact?item=${encodeURIComponent(product.name)}`);
  };

  return (
    <div className="page-fade">
      {/* Back navigation bar */}
      <div className="border-b border-[#ecdbe2]/70 bg-[#fff5f8]">
        <div className="mx-auto max-w-6xl px-5 py-4 sm:px-6 lg:px-8">
          <SmartLink
            to="/products"
            className="group inline-flex items-center gap-2 text-sm font-medium text-[#5c4550] transition-colors hover:text-[#be3d68]"
          >
            <ArrowLeft
              className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-0.5"
              aria-hidden="true"
            />
            <span>Back to products</span>
          </SmartLink>
        </div>
      </div>

      {/* Main Detail Section */}
      <section className="bg-white py-12 md:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Image column */}
            <div className="lg:col-span-6">
              <div
                className={`aspect-[4/3] w-full overflow-hidden rounded-3xl border border-[#ecdbe2] ${
                  product.imageFit === 'contain' ? 'bg-white p-3 sm:p-5' : 'bg-[#fceef3]'
                }`}
              >
                <SmartImage
                  src={product.image}
                  alt={product.imageAlt}
                  fallbackIcon={product.fallbackIcon}
                  fallbackTone={product.fallbackTone}
                  fallbackLabel={product.name}
                  imgClassName={`${
                    product.imageFit === 'contain' ? 'object-contain bg-white' : 'object-cover'
                  } ${product.imagePosition ?? ''}`}
                  priority
                />
              </div>
            </div>

            {/* Info column */}
            <div className="lg:col-span-6">
              <p className="text-sm font-medium text-[#be3d68]">
                {product.category} · {BUSINESS.name}
              </p>
              <h1 className="mt-2 font-serif text-[clamp(2rem,3.6vw,2.85rem)] font-semibold leading-[1.15] text-[#2a1a22]">
                {product.name}
              </h1>
              <p className="mt-4 text-[16px] leading-relaxed text-[#543e49]">
                {product.description}
              </p>

              {/* Key points */}
              <div className="mt-7 border-t border-[#ecdbe2] pt-6">
                <h2 className="font-sans text-sm font-semibold tracking-wide text-[#2a1a22]">
                  Key highlights
                </h2>
                <ul className="mt-4 space-y-3">
                  {product.keyPoints.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 text-[15px] leading-relaxed text-[#543e49]"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#be3d68]"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Usage & Best for */}
              <div className="mt-7 grid grid-cols-1 gap-5 rounded-2xl border border-[#ecdbe2] bg-[#fff5f8] p-5 sm:p-6">
                <div>
                  <h2 className="font-sans text-xs font-semibold tracking-wider text-[#be3d68] uppercase">
                    Simple way to use
                  </h2>
                  <p className="mt-1.5 text-[14.5px] leading-relaxed text-[#543e49]">
                    {product.howToUse}
                  </p>
                </div>
                <div className="border-t border-[#ecdbe2] pt-4">
                  <h2 className="font-sans text-xs font-semibold tracking-wider text-[#be3d68] uppercase">
                    Best suited for
                  </h2>
                  <p className="mt-1.5 text-[14.5px] text-[#2a1a22]">{product.bestFor}</p>
                </div>
              </div>

              {/* Primary CTA */}
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <button
                  type="button"
                  onClick={handleEnquire}
                  className="group inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#be3d68] px-8 py-3 text-[15px] font-medium text-white shadow-[0_8px_22px_rgba(190,61,104,0.24)] transition-all duration-200 hover:bg-[#a02f55] active:scale-[0.98]"
                >
                  <span>Enquire now</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </button>
                <a
                  href={BUSINESS.phoneHref}
                  className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-[#d9bcc8] px-6 py-3 text-[15px] font-medium text-[#2a1a22] tabular-nums transition-colors hover:border-[#be3d68] hover:text-[#be3d68]"
                >
                  Call {BUSINESS.phone}
                </a>
              </div>
              <p className="mt-3 text-xs text-[#664f5a]">
                Clicking &ldquo;Enquire now&rdquo; opens the Contact form with this item
                already selected.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      <section className="border-t border-[#ecdbe2]/80 bg-[#fff5f8] py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-medium text-[#be3d68]">More to explore</p>
              <h2 className="mt-1.5 font-serif text-2xl font-semibold text-[#2a1a22] sm:text-3xl">
                Pair with these selections
              </h2>
            </div>
            <SmartLink
              to="/products"
              className="group inline-flex items-center gap-1.5 text-sm font-medium text-[#2a1a22] hover:text-[#be3d68]"
            >
              <span>All products</span>
              <ArrowRight
                className="h-4 w-4 text-[#be3d68] transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </SmartLink>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-7">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
