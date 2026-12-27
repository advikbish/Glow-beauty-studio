import { ArrowLeft } from 'lucide-react';
import { SmartLink, usePageTitle } from '../components/ScrollToTop';

export function NotFoundPage() {
  usePageTitle('Page not found');

  return (
    <section className="page-fade flex min-h-[60vh] items-center justify-center bg-white px-5 py-20 sm:px-6">
      <div className="mx-auto max-w-lg text-center">
        <p className="font-serif text-6xl font-semibold tabular-nums text-[#e6b1c6] sm:text-7xl">
          404
        </p>
        <h1 className="mt-4 font-serif text-3xl font-semibold text-[#2a1a22] sm:text-4xl">
          Page not found
        </h1>
        <p className="mt-3 text-[15.5px] leading-relaxed text-[#5c4550]">
          Sorry, the page you are looking for does not exist or has been moved. Let us take you
          back home.
        </p>
        <SmartLink
          to="/"
          className="mt-8 inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#be3d68] px-7 py-3 text-[15px] font-medium text-white shadow-[0_8px_22px_rgba(190,61,104,0.22)] transition-all duration-200 hover:bg-[#a02f55] active:scale-[0.98]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Home</span>
        </SmartLink>
      </div>
    </section>
  );
}
