import { ArrowRight } from 'lucide-react';
import type { ProductItem } from '../data/siteData';
import { SmartLink } from './ScrollToTop';
import { SmartImage } from './SmartImage';

interface ProductCardProps {
  product: ProductItem;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <SmartLink
      to={`/products/${product.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#ecdbe2] bg-white transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(190,61,104,0.12)]"
    >
      <div
        className={`relative aspect-[4/3] w-full overflow-hidden ${
          product.imageFit === 'contain' ? 'bg-white p-2' : 'bg-[#fceef3]'
        }`}
      >
        <SmartImage
          src={product.image}
          alt={product.imageAlt}
          fallbackIcon={product.fallbackIcon}
          fallbackTone={product.fallbackTone}
          fallbackLabel={product.category}
          imgClassName={`${
            product.imageFit === 'contain' ? 'object-contain bg-white' : 'object-cover'
          } ${
            product.imagePosition ?? ''
          } transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]`}
        />
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs font-medium tracking-wider text-[#be3d68] uppercase">
          {product.category}
        </p>
        <h3 className="mt-2 font-serif text-xl font-semibold leading-snug text-[#2a1a22] transition-colors group-hover:text-[#be3d68]">
          {product.name}
        </h3>
        <p className="mt-2.5 flex-1 text-[15px] leading-relaxed text-[#664f5a]">
          {product.shortLine}
        </p>

        <div className="mt-5 flex items-center justify-between border-t border-[#f3e6ec] pt-4 text-sm font-medium text-[#2a1a22]">
          <span className="transition-colors group-hover:text-[#be3d68]">
            View details
          </span>
          <ArrowRight
            className="h-4 w-4 text-[#be3d68] transition-transform duration-200 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </div>
      </div>
    </SmartLink>
  );
}
