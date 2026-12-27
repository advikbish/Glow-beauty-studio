import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { BUSINESS, NAV_LINKS } from '../data/siteData';
import { SmartLink } from './ScrollToTop';
import { BrandLogo } from './SmartImage';

export function Navbar() {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close mobile menu whenever route changes
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const isLinkActive = (to: string) => {
    if (to === '/') return pathname === '/';
    return pathname === to || pathname.startsWith(`${to}/`);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled || menuOpen
          ? 'bg-white/92 backdrop-blur-md shadow-[0_6px_28px_rgba(42,26,34,0.06)] border-b border-[#ecdbe2]/80'
          : 'bg-[#fffafc]/95 backdrop-blur-sm border-b border-[#ecdbe2]/50'
      }`}
    >
      <div className="mx-auto flex h-[74px] md:h-[80px] max-w-6xl items-center justify-between gap-6 px-5 sm:px-6 lg:gap-8 lg:px-8">
        {/* Zone 1: Brand mark */}
        <SmartLink
          to="/"
          aria-label={`${BUSINESS.name} home`}
          className="inline-flex items-center shrink-0 focus-visible:rounded-md"
        >
          <BrandLogo />
        </SmartLink>

        {/* Zone 2: Single-line navigation links */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-5 lg:gap-7"
        >
          {NAV_LINKS.map((link) => {
            const active = isLinkActive(link.to);
            return (
              <SmartLink
                key={link.to}
                to={link.to}
                data-active={active ? 'true' : 'false'}
                className={`nav-underline whitespace-nowrap shrink-0 text-[14px] font-medium transition-colors duration-200 ${
                  active
                    ? 'text-[#be3d68]'
                    : 'text-[#4c3741] hover:text-[#be3d68]'
                }`}
              >
                {link.label}
              </SmartLink>
            );
          })}
        </nav>

        {/* Zone 3: Single highlighted action + mobile hamburger */}
        <div className="flex items-center gap-3 shrink-0">
          <SmartLink
            to="/contact"
            className={`hidden md:inline-flex items-center justify-center whitespace-nowrap shrink-0 rounded-full px-5 py-2.5 text-[14px] font-medium transition-all duration-200 active:scale-[0.98] ${
              pathname === '/contact'
                ? 'bg-[#8f284b] text-white shadow-[0_6px_18px_rgba(190,61,104,0.28)]'
                : 'bg-[#be3d68] text-white hover:bg-[#a02f55] shadow-[0_4px_14px_rgba(190,61,104,0.2)] hover:shadow-[0_8px_20px_rgba(190,61,104,0.28)]'
            }`}
          >
            Contact
          </SmartLink>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#ecdbe2] bg-white text-[#2a1a22] transition-colors hover:bg-[#fceef3] md:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`grid overflow-hidden transition-[grid-template-rows,opacity] duration-250 ease-out md:hidden ${
          menuOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="min-h-0">
          <nav
            aria-label="Mobile"
            className="border-t border-[#ecdbe2]/80 bg-white px-5 pb-6 pt-3 shadow-[0_14px_30px_rgba(42,26,34,0.08)]"
          >
            <ul className="flex flex-col divide-y divide-[#f3e6ec]">
              {NAV_LINKS.map((link) => {
                const active = isLinkActive(link.to);
                return (
                  <li key={link.to}>
                    <SmartLink
                      to={link.to}
                      onClick={() => setMenuOpen(false)}
                      className={`flex min-h-[48px] items-center justify-between text-[15px] font-medium transition-colors ${
                        active ? 'text-[#be3d68]' : 'text-[#3a2630] hover:text-[#be3d68]'
                      }`}
                    >
                      <span>{link.label}</span>
                      {active ? (
                        <span className="text-xs font-medium text-[#be3d68]">Current</span>
                      ) : null}
                    </SmartLink>
                  </li>
                );
              })}
            </ul>

            <SmartLink
              to="/contact"
              onClick={() => setMenuOpen(false)}
              className="mt-4 flex min-h-[48px] w-full items-center justify-center rounded-full bg-[#be3d68] px-5 py-3 text-[15px] font-medium text-white transition-colors hover:bg-[#a02f55]"
            >
              Contact &amp; Enquiry
            </SmartLink>
          </nav>
        </div>
      </div>
    </header>
  );
}
