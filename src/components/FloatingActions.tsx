import { Phone } from 'lucide-react';
import { BUSINESS } from '../data/siteData';
import { WhatsAppIcon } from './SocialButtons';

/**
 * Fixed floating WhatsApp and Call buttons visible across every page.
 */
export function FloatingActions() {
  return (
    <div
      aria-label="Quick contact actions"
      className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-2.5 sm:bottom-6 sm:right-6 sm:gap-3"
    >
      {/* WhatsApp Floating Button */}
      <a
        href={BUSINESS.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat with ${BUSINESS.name} on WhatsApp`}
        className="icon-animate-wa group inline-flex h-12 w-12 items-center justify-center gap-2 rounded-full bg-[#25D366] text-white shadow-[0_10px_26px_rgba(37,211,102,0.38)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1fba59] hover:shadow-[0_14px_30px_rgba(37,211,102,0.48)] active:scale-95 sm:h-auto sm:w-auto sm:px-4 sm:py-3"
      >
        <WhatsAppIcon className="icon-bob h-5 w-5 shrink-0 transition-transform duration-200 group-hover:scale-110" />
        <span className="hidden text-sm font-medium whitespace-nowrap sm:inline">
          WhatsApp
        </span>
      </a>

      {/* Call Floating Button */}
      <a
        href={BUSINESS.phoneHref}
        aria-label={`Call ${BUSINESS.name} at ${BUSINESS.phone}`}
        className="group inline-flex h-12 w-12 items-center justify-center gap-2 rounded-full bg-[#be3d68] text-white shadow-[0_10px_26px_rgba(190,61,104,0.38)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#a02f55] hover:shadow-[0_14px_30px_rgba(190,61,104,0.48)] active:scale-95 sm:h-auto sm:w-auto sm:px-4 sm:py-3"
      >
        <Phone
          className="h-5 w-5 shrink-0 transition-transform duration-200 group-hover:scale-110"
          aria-hidden="true"
        />
        <span className="hidden text-sm font-medium whitespace-nowrap tabular-nums sm:inline">
          Call now
        </span>
      </a>
    </div>
  );
}
