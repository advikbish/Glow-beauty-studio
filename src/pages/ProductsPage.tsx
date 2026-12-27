import { useState } from 'react';
import { PRODUCTS, type ProductCategory } from '../data/siteData';
import { ProductCard } from '../components/ProductCard';
import { Reveal } from '../components/Reveal';
import { SmartLink, usePageTitle } from '../components/ScrollToTop';

type FilterOption = 'All' | ProductCategory;

const FILTERS: FilterOption[] = ['All', 'Skincare', 'Makeup', 'Styling'];

export function ProductsPage() {
  usePageTitle('Products');
  const [activeFilter, setActiveFilter] = useState<FilterOption>('All');

  const filteredProducts =
    activeFilter === 'All'
      ? PRODUCTS
      : PRODUCTS.filter((product) => product.category === activeFilter);

  return (
    <div className="page-fade">
      {/* Header */}
      <section className="border-b border-[#ecdbe2]/80 bg-[#fceef3]/60 py-14 md:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <p className="text-sm font-medium text-[#be3d68]">Products &amp; Routines</p>
          <h1 className="mt-3 max-w-3xl font-serif text-[clamp(2.1rem,4vw,3.25rem)] font-semibold leading-[1.12] text-[#2a1a22]">
            Skincare &amp; makeup essentials curated for everyday glow
          </h1>
          <p className="mt-4 max-w-2xl text-[16px] leading-relaxed text-[#5c4550]">
            Select any item to view full details, simple usage steps, and send a quick enquiry.
          </p>

          {/* Interactive category filter controls */}
          <div
            role="tablist"
            aria-label="Filter products by category"
            className="mt-8 inline-flex flex-wrap items-center gap-1 rounded-full border border-[#e7d0da] bg-white p-1"
          >
            {FILTERS.map((filter) => {
              const active = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFilter(filter)}
                  className={`min-h-[40px] whitespace-nowrap rounded-full px-5 py-2 text-sm font-medium transition-all duration-200 ${
                    active
                      ? 'bg-[#be3d68] text-white shadow-[0_4px_12px_rgba(190,61,104,0.22)]'
                      : 'text-[#5c4550] hover:bg-[#fceef3] hover:text-[#2a1a22]'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <section className="bg-white py-14 md:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="mb-8 flex items-center justify-between text-sm text-[#664f5a]">
            <span>
              Showing <span className="font-medium tabular-nums text-[#2a1a22]">{filteredProducts.length}</span>{' '}
              {filteredProducts.length === 1 ? 'item' : 'items'}
              {activeFilter !== 'All' ? ` in ${activeFilter}` : ''}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
            {filteredProducts.map((product, index) => (
              <Reveal key={product.id} delayMs={index * 60} className="h-full">
                <ProductCard product={product} />
              </Reveal>
            ))}
          </div>

          {/* Quiet enquiry note */}
          <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[#ecdbe2] pt-8 sm:flex-row sm:items-center">
            <p className="text-[15px] text-[#5c4550]">
              Looking for a custom pairing or have questions about shades?
            </p>
            <SmartLink
              to="/contact"
              className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-[#be3d68] px-6 py-2 text-sm font-medium text-[#be3d68] transition-colors hover:bg-[#be3d68] hover:text-white"
            >
              Ask for suggestions
            </SmartLink>
          </div>
        </div>
      </section>
    </div>
  );
}
