import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { BUSINESS, NAV_LINKS } from '../data/siteData';
import { SmartLink } from './ScrollToTop';
import { BrandLogo } from './SmartImage';
import { SocialButtons } from './SocialButtons';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#ecdbe2] bg-[#fceef3]/65 text-[#2a1a22]">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
          {/* Brand column */}
          <div className="md:col-span-5">
            <SmartLink to="/" className="inline-flex items-center">
              <BrandLogo stacked size="footer" />
            </SmartLink>
            <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-[#5c4550]">
              {BUSINESS.shortDescription}
            </p>
            <p className="mt-4 text-sm text-[#664f5a]">
              Curated by <span className="font-medium text-[#2a1a22]">{BUSINESS.owner}</span>
            </p>
          </div>

          {/* Pages column */}
          <div className="md:col-span-3">
            <h2 className="font-sans text-sm font-semibold tracking-wide text-[#2a1a22]">
              Explore
            </h2>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.to}>
                  <SmartLink
                    to={link.to}
                    className="inline-block text-[15px] text-[#5c4550] transition-colors hover:text-[#be3d68]"
                  >
                    {link.label}
                  </SmartLink>
                </li>
              ))}
              <li>
                <SmartLink
                  to="/contact"
                  className="inline-block text-[15px] text-[#5c4550] transition-colors hover:text-[#be3d68]"
                >
                  Contact
                </SmartLink>
              </li>
            </ul>
          </div>

          {/* Contact details column */}
          <div className="md:col-span-4">
            <h2 className="font-sans text-sm font-semibold tracking-wide text-[#2a1a22]">
              Get in touch
            </h2>
            <ul className="mt-4 space-y-3 text-[15px] text-[#5c4550]">
              <li>
                <a
                  href={BUSINESS.phoneHref}
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-[#be3d68]"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#be3d68]" aria-hidden="true" />
                  <span className="tabular-nums">{BUSINESS.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS.emailHref}
                  className="inline-flex items-center gap-2.5 break-all transition-colors hover:text-[#be3d68]"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#be3d68]" aria-hidden="true" />
                  <span>{BUSINESS.email}</span>
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-[#be3d68]" aria-hidden="true" />
                <span>{BUSINESS.city}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-[#be3d68]" aria-hidden="true" />
                <span>{BUSINESS.timing}</span>
              </li>
            </ul>
            <SocialButtons className="mt-5" />
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-[#e7d0da] pt-6 text-sm text-[#664f5a] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {BUSINESS.name}. All rights reserved.
          </p>
          <p>Skincare, makeup essentials &amp; beauty tips · {BUSINESS.city}</p>
        </div>
      </div>
    </footer>
  );
}
