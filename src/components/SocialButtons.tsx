import { BUSINESS } from '../data/siteData';

interface SocialButtonsProps {
  className?: string;
  showLabel?: boolean;
}

export function WhatsAppIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
      <path d="M9.5 9.5c.3 1.4 1.6 2.7 3 3 .5.1.9-.2 1.2-.5l.8.5c.3.2.4.6.2.9-.4.7-1.2 1.1-2 1-2.5-.3-4.6-2.4-4.9-4.9-.1-.8.3-1.6 1-2 .3-.2.7-.1.9.2l.5.8c-.3.3-.6.7-.5 1.2z" />
    </svg>
  );
}

export function TelegramIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M22 3 2 10.5l7 2.5L19 6l-7 9.5L17.5 20 22 3Z" />
      <path d="m9 13 0 6 3.5-3.5" />
    </svg>
  );
}

export function InstagramIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="18" height="18" x="3" y="3" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export function SocialButtons({ className = '', showLabel = false }: SocialButtonsProps) {
  return (
    <div className={className}>
      {showLabel ? (
        <p className="mb-2.5 text-xs font-medium tracking-wider text-[#664f5a] uppercase">
          Connect with us
        </p>
      ) : null}
      <div className="flex flex-wrap items-center gap-2.5">
        <a
          href={BUSINESS.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Message ${BUSINESS.name} on WhatsApp (${BUSINESS.phone})`}
          className="icon-animate-wa group inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-full border border-[#a9e2bf] bg-white px-4 py-2 text-sm font-medium text-[#1b7a43] transition-all duration-250 hover:-translate-y-0.5 hover:border-[#25D366] hover:bg-[#25D366] hover:text-white hover:shadow-[0_12px_26px_rgba(37,211,102,0.34)] active:scale-[0.97]"
        >
          <WhatsAppIcon className="icon-bob h-4 w-4 shrink-0 transition-transform duration-200 group-hover:scale-125" />
          <span>WhatsApp</span>
        </a>

        <a
          href={BUSINESS.telegramUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Connect with ${BUSINESS.name} on Telegram (${BUSINESS.phone})`}
          className="icon-animate-tg group inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-full border border-[#add8f0] bg-white px-4 py-2 text-sm font-medium text-[#1673a6] transition-all duration-250 hover:-translate-y-0.5 hover:border-[#229ED9] hover:bg-[#229ED9] hover:text-white hover:shadow-[0_12px_26px_rgba(34,158,217,0.34)] active:scale-[0.97]"
        >
          <TelegramIcon className="icon-bob h-4 w-4 shrink-0 transition-transform duration-200 group-hover:scale-125" />
          <span>Telegram</span>
        </a>

        <a
          href={BUSINESS.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Visit ${BUSINESS.name} on Instagram`}
          className="group inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-full border border-[#f2c8d9] bg-white px-4 py-2 text-sm font-medium text-[#be2c66] shadow-[0_4px_12px_rgba(190,44,102,0.08)] transition-all duration-250 hover:-translate-y-0.5 hover:border-transparent hover:bg-gradient-to-r hover:from-[#d62976] hover:via-[#e1306c] hover:to-[#f58529] hover:text-white hover:shadow-[0_12px_26px_rgba(225,48,108,0.32)] active:scale-[0.97]"
        >
          <InstagramIcon className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:scale-125" />
          <span>Instagram</span>
        </a>
      </div>
    </div>
  );
}
