import { useEffect, useState, type FormEvent } from 'react';
import { ChevronDown, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { BUSINESS, ENQUIRY_OPTIONS, FAQS } from '../data/siteData';
import { submitContactForm } from '../utils/contactService';
import { Reveal } from '../components/Reveal';
import { usePageTitle } from '../components/ScrollToTop';

interface FormErrors {
  name?: string;
  phone?: string;
  item?: string;
  message?: string;
}

export function ContactPage() {
  usePageTitle('Contact');
  const [searchParams] = useSearchParams();
  const preselectedParam = searchParams.get('item') ?? '';

  const matchedOption = ENQUIRY_OPTIONS.find(
    (option) => option.toLowerCase() === preselectedParam.toLowerCase()
  );

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [item, setItem] = useState(matchedOption ?? '');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [feedback, setFeedback] = useState('');
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQS[0]?.id ?? null);

  // Sync item dropdown whenever user arrives via an "Enquire now" button
  useEffect(() => {
    if (matchedOption) {
      setItem(matchedOption);
      setErrors((prev) => ({ ...prev, item: undefined }));
    }
  }, [matchedOption]);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    const trimmedName = name.trim();
    const digitsOnly = phone.replace(/\D/g, '');
    const trimmedMessage = message.trim();

    if (!trimmedName) {
      next.name = 'Please enter your name.';
    }
    if (!phone.trim()) {
      next.phone = 'Please enter your 10-digit phone number.';
    } else if (!/^\d{10}$/.test(digitsOnly)) {
      next.phone = 'Phone number must be exactly 10 digits.';
    }
    if (!item) {
      next.item = 'Please select an item of interest.';
    }
    if (!trimmedMessage) {
      next.message = 'Please write a short message.';
    }

    return next;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFeedback('');

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    const result = submitContactForm({
      name: name.trim(),
      phone: phone.replace(/\D/g, ''),
      item,
      message: message.trim(),
    });

    if (result.ok) {
      setFeedback(result.message);
      setName('');
      setPhone('');
      setItem('');
      setMessage('');
    }
  };

  const toggleFaq = (id: string) => {
    setOpenFaqId((current) => (current === id ? null : id));
  };

  return (
    <div className="page-fade">
      {/* Header */}
      <section className="border-b border-[#ecdbe2]/80 bg-[#fceef3]/60 py-14 md:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <p className="text-sm font-medium text-[#be3d68]">Contact &amp; Enquiry</p>
          <h1 className="mt-3 max-w-3xl font-serif text-[clamp(2.1rem,4vw,3.25rem)] font-semibold leading-[1.12] text-[#2a1a22]">
            Let us help with your skincare &amp; makeup picks
          </h1>
          <p className="mt-4 max-w-2xl text-[16px] leading-relaxed text-[#5c4550]">
            Send a message using the form below, call us directly, or email {BUSINESS.name}{' '}
            during studio hours.
          </p>
        </div>
      </section>

      {/* Form + Details */}
      <section className="bg-white py-14 md:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Enquiry Form */}
            <Reveal className="lg:col-span-7">
              <div className="rounded-3xl border border-[#ecdbe2] bg-[#fffafd] p-6 sm:p-9">
                <h2 className="font-serif text-2xl font-semibold text-[#2a1a22]">
                  Send an enquiry
                </h2>
                <p className="mt-1.5 text-sm text-[#664f5a]">
                  All fields are required so we can respond accurately.
                </p>

                {feedback ? (
                  <div
                    role="status"
                    aria-live="polite"
                    className="mt-6 rounded-2xl border border-[#f2bdd1] bg-[#fceef3] px-5 py-4 text-[15px] font-medium text-[#7e2141]"
                  >
                    {feedback}
                  </div>
                ) : null}

                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-medium text-[#2a1a22]"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
                      }}
                      placeholder="Your full name"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      className={`mt-1.5 block min-h-[46px] w-full rounded-xl border bg-white px-4 py-2.5 text-[15px] text-[#2a1a22] placeholder:text-[#a28b96] transition-colors focus:border-[#be3d68] focus:outline-none ${
                        errors.name ? 'border-[#b91c4c]' : 'border-[#dfc8d2]'
                      }`}
                    />
                    {errors.name ? (
                      <p
                        id="contact-name-error"
                        className="mt-1.5 text-sm font-medium text-[#b91c4c]"
                      >
                        {errors.name}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-sm font-medium text-[#2a1a22]"
                    >
                      Phone number
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      inputMode="numeric"
                      maxLength={10}
                      value={phone}
                      onChange={(e) => {
                        const digits = e.target.value.replace(/\D/g, '').slice(0, 10);
                        setPhone(digits);
                        if (errors.phone) setErrors((p) => ({ ...p, phone: undefined }));
                      }}
                      placeholder="10-digit mobile number"
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'contact-phone-error' : undefined}
                      className={`mt-1.5 block min-h-[46px] w-full rounded-xl border bg-white px-4 py-2.5 text-[15px] tabular-nums text-[#2a1a22] placeholder:text-[#a28b96] transition-colors focus:border-[#be3d68] focus:outline-none ${
                        errors.phone ? 'border-[#b91c4c]' : 'border-[#dfc8d2]'
                      }`}
                    />
                    {errors.phone ? (
                      <p
                        id="contact-phone-error"
                        className="mt-1.5 text-sm font-medium text-[#b91c4c]"
                      >
                        {errors.phone}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-item"
                      className="block text-sm font-medium text-[#2a1a22]"
                    >
                      Item of interest
                    </label>
                    <select
                      id="contact-item"
                      name="item"
                      value={item}
                      onChange={(e) => {
                        setItem(e.target.value);
                        if (errors.item) setErrors((p) => ({ ...p, item: undefined }));
                      }}
                      aria-invalid={Boolean(errors.item)}
                      aria-describedby={errors.item ? 'contact-item-error' : undefined}
                      className={`mt-1.5 block min-h-[46px] w-full rounded-xl border bg-white px-4 py-2.5 text-[15px] text-[#2a1a22] transition-colors focus:border-[#be3d68] focus:outline-none ${
                        errors.item ? 'border-[#b91c4c]' : 'border-[#dfc8d2]'
                      }`}
                    >
                      <option value="">Choose a product, routine, or topic</option>
                      {ENQUIRY_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                    {errors.item ? (
                      <p
                        id="contact-item-error"
                        className="mt-1.5 text-sm font-medium text-[#b91c4c]"
                      >
                        {errors.item}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-medium text-[#2a1a22]"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        if (errors.message) setErrors((p) => ({ ...p, message: undefined }));
                      }}
                      placeholder="Tell us what skincare routine, product, or makeup look you are looking for..."
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'contact-message-error' : undefined}
                      className={`mt-1.5 block w-full resize-y rounded-xl border bg-white px-4 py-3 text-[15px] text-[#2a1a22] placeholder:text-[#a28b96] transition-colors focus:border-[#be3d68] focus:outline-none ${
                        errors.message ? 'border-[#b91c4c]' : 'border-[#dfc8d2]'
                      }`}
                    />
                    {errors.message ? (
                      <p
                        id="contact-message-error"
                        className="mt-1.5 text-sm font-medium text-[#b91c4c]"
                      >
                        {errors.message}
                      </p>
                    ) : null}
                  </div>

                  <button
                    type="submit"
                    className="inline-flex min-h-[50px] w-full items-center justify-center rounded-full bg-[#be3d68] px-8 py-3 text-[15px] font-medium text-white shadow-[0_10px_22px_rgba(190,61,104,0.22)] transition-all duration-200 hover:bg-[#a02f55] active:scale-[0.99] sm:w-auto"
                  >
                    Submit enquiry
                  </button>
                </form>
              </div>
            </Reveal>

            {/* Direct Contact Details */}
            <Reveal delayMs={80} className="lg:col-span-5">
              <div className="rounded-3xl border border-[#ecdbe2] bg-[#fceef3]/65 p-6 sm:p-8">
                <h2 className="font-serif text-2xl font-semibold text-[#2a1a22]">
                  Studio details
                </h2>
                <p className="mt-2 text-[15px] leading-relaxed text-[#5c4550]">
                  Reach out directly to {BUSINESS.owner} during working hours for product
                  details and beauty tip suggestions.
                </p>

                <ul className="mt-7 divide-y divide-[#e7d0da]">
                  <li className="py-4 first:pt-0">
                    <div className="flex items-start gap-3.5">
                      <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-[#be3d68] shadow-sm">
                        <Phone className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-xs font-medium tracking-wider text-[#be3d68] uppercase">
                          Phone
                        </p>
                        <a
                          href={BUSINESS.phoneHref}
                          className="mt-0.5 inline-block text-lg font-medium tabular-nums text-[#2a1a22] transition-colors hover:text-[#be3d68]"
                        >
                          {BUSINESS.phone}
                        </a>
                      </div>
                    </div>
                  </li>

                  <li className="py-4">
                    <div className="flex items-start gap-3.5">
                      <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-[#be3d68] shadow-sm">
                        <Mail className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs font-medium tracking-wider text-[#be3d68] uppercase">
                          Email
                        </p>
                        <a
                          href={BUSINESS.emailHref}
                          className="mt-0.5 inline-block break-all text-[16px] font-medium text-[#2a1a22] transition-colors hover:text-[#be3d68]"
                        >
                          {BUSINESS.email}
                        </a>
                      </div>
                    </div>
                  </li>

                  <li className="py-4">
                    <div className="flex items-start gap-3.5">
                      <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-[#be3d68] shadow-sm">
                        <Clock className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-xs font-medium tracking-wider text-[#be3d68] uppercase">
                          Timing
                        </p>
                        <p className="mt-0.5 text-[16px] font-medium text-[#2a1a22]">
                          {BUSINESS.timing}
                        </p>
                      </div>
                    </div>
                  </li>

                  <li className="py-4 last:pb-0">
                    <div className="flex items-start gap-3.5">
                      <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-[#be3d68] shadow-sm">
                        <MapPin className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-xs font-medium tracking-wider text-[#be3d68] uppercase">
                          City
                        </p>
                        <p className="mt-0.5 text-[16px] font-medium text-[#2a1a22]">
                          {BUSINESS.city}
                        </p>
                      </div>
                    </div>
                  </li>
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="border-t border-[#ecdbe2]/80 bg-[#fff5f8] py-16 md:py-24">
        <div className="mx-auto max-w-4xl px-5 sm:px-6 lg:px-8">
          <Reveal className="text-center">
            <p className="text-sm font-medium text-[#be3d68]">Common questions</p>
            <h2 className="mt-2 font-serif text-[clamp(1.85rem,3vw,2.5rem)] font-semibold leading-tight text-[#2a1a22]">
              Frequently asked questions
            </h2>
          </Reveal>

          <div className="mt-10 divide-y divide-[#e7d0da] rounded-3xl border border-[#ecdbe2] bg-white px-6 sm:px-8">
            {FAQS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div key={faq.id} className="py-1">
                  <button
                    type="button"
                    onClick={() => toggleFaq(faq.id)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${faq.id}`}
                    className="flex min-h-[58px] w-full items-center justify-between gap-4 py-4 text-left font-medium text-[#2a1a22] transition-colors hover:text-[#be3d68]"
                  >
                    <span className="font-serif text-lg font-medium leading-snug">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#be3d68] transition-transform duration-250 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  <div
                    id={`faq-panel-${faq.id}`}
                    className={`grid overflow-hidden transition-[grid-template-rows,opacity] duration-250 ease-out ${
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="min-h-0">
                      <p className="pb-5 pr-6 text-[15px] leading-relaxed text-[#5c4550]">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
