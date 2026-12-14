import React, { useState } from 'react';
import {
  MapPin,
  Phone,
  MessageCircle,
  Instagram,
  Clock,
  Navigation,
  Check,
  Settings2,
  ExternalLink,
} from 'lucide-react';
import { LaFelicitaEmblem } from './LaFelicitaLogo';
import {
  OFFICIAL_FULL_ADDRESS,
  OFFICIAL_INSTAGRAM_HANDLE,
  OFFICIAL_INSTAGRAM_URL,
  OFFICIAL_MAPS_URL,
  OFFICIAL_PHONE_DISPLAY,
  OFFICIAL_PLUS_CODE,
  OFFICIAL_SWIGGY_URL,
  OFFICIAL_ZOMATO_URL,
  PageId,
  StoreChannelsConfig,
  buildWhatsAppUrl,
  getInstagramUrl,
} from '../utils/ordering';

export const OurPromisePage: React.FC<{ onNavigate: (page: PageId) => void }> = ({
  onNavigate,
}) => {
  return (
    <section className="relative z-10 py-10 sm:py-16 px-4 sm:px-10">
      <div className="max-w-5xl mx-auto">
        <div className="bg-[#0B2118]/80 border border-[#D6C18A]/25 rounded-2xl p-6 sm:p-14 text-center">
          <div className="flex justify-center mb-7">
            <LaFelicitaEmblem size="md" />
          </div>

          <p className="text-xs tracking-[0.3em] uppercase text-[#D6C18A]">
            Our Promise
          </p>

          <h1 className="mt-4 font-display text-3xl sm:text-5xl lg:text-6xl font-normal tracking-[0.03em] text-[#F4EBDD] leading-tight">
            Made With Love.
            <br />
            Shared With Happiness.
          </h1>

          <p className="mt-6 max-w-2xl mx-auto text-base sm:text-lg text-[#D8C5A5]/90 leading-relaxed font-light">
            From slow-cultured cream cheese and single-origin couverture to
            hand-laminated garlic butter pastry, every creation leaves our
            kitchen crafted by hand and meant to gather people around the table.
          </p>

          <div className="mt-10 pt-8 border-t border-[#D6C18A]/20 grid grid-cols-1 sm:grid-cols-3 gap-5 sm:gap-6 text-left">
            <div className="p-5 rounded-2xl bg-[#153528]/65 border border-[#D6C18A]/20">
              <p className="text-xs font-mono tabular-nums text-[#D6C18A]">01</p>
              <h2 className="mt-2 font-display text-2xl text-[#F4EBDD]">
                Honest Ingredients
              </h2>
              <p className="mt-1.5 text-sm text-[#D8C5A5]/80">
                Cultured butter, real cream cheese, fresh fruit reductions, and
                pure vanilla—never shortcuts.
              </p>
            </div>
            <div className="p-5 rounded-2xl bg-[#153528]/65 border border-[#D6C18A]/20">
              <p className="text-xs font-mono tabular-nums text-[#D6C18A]">02</p>
              <h2 className="mt-2 font-display text-2xl text-[#F4EBDD]">
                Small-Batch Baked
              </h2>
              <p className="mt-1.5 text-sm text-[#D8C5A5]/80">
                Every cheesecake, tart, and savoury bake is prepared fresh to
                order with measured precision.
              </p>
            </div>
            <div className="p-5 rounded-2xl bg-[#153528]/65 border border-[#D6C18A]/20">
              <p className="text-xs font-mono tabular-nums text-[#D6C18A]">03</p>
              <h2 className="mt-2 font-display text-2xl text-[#F4EBDD]">
                Luxury Presentation
              </h2>
              <p className="mt-1.5 text-sm text-[#D8C5A5]/80">
                Dressed in signature deep forest green and champagne gold for
                memorable gifting.
              </p>
            </div>
          </div>

          <div className="mt-10 flex justify-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="px-6 py-3 min-h-[44px] text-xs font-semibold tracking-[0.16em] uppercase rounded-xl bg-[#D6C18A] text-[#0B2118] hover:bg-[#F4EBDD] transition-colors cursor-pointer"
            >
              Visit &amp; Contact
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

interface ContactPageProps {
  storeConfig: StoreChannelsConfig;
  onUpdateStoreConfig: (next: StoreChannelsConfig) => void;
  onOpenOrderBag: () => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({
  storeConfig,
  onUpdateStoreConfig,
  onOpenOrderBag,
}) => {
  const [inquiryName, setInquiryName] = useState('');
  const [inquiryMessage, setInquiryMessage] = useState('');
  const [inquirySent, setInquirySent] = useState(false);
  const [showOwnerSetup, setShowOwnerSetup] = useState(false);
  const [draftConfig, setDraftConfig] = useState<StoreChannelsConfig>(storeConfig);
  const [configSaved, setConfigSaved] = useState(false);

  const locationText =
    storeConfig.bakeryAddress.trim() || OFFICIAL_FULL_ADDRESS;
  const phoneText = storeConfig.contactPhone.trim() || OFFICIAL_PHONE_DISPLAY;
  const waText = storeConfig.whatsappNumber.trim() || OFFICIAL_PHONE_DISPLAY;
  const swiggyHref = storeConfig.swiggyUrl.trim() || OFFICIAL_SWIGGY_URL;
  const zomatoHref = storeConfig.zomatoUrl.trim() || OFFICIAL_ZOMATO_URL;
  const mapsHref = storeConfig.mapsUrl.trim() || OFFICIAL_MAPS_URL;
  const instagramHref = getInstagramUrl(storeConfig);
  const instagramHandleText =
    storeConfig.instagramHandle.trim() || OFFICIAL_INSTAGRAM_HANDLE;

  const directWaHref = buildWhatsAppUrl(
    `Hello LA FELICITÀ! I would like to place an order or enquire (Pickup Location: ${locationText}).`,
    waText
  );

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inquiryName.trim() || !inquiryMessage.trim()) return;
    setInquirySent(true);
  };

  const handleSaveConfig = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateStoreConfig(draftConfig);
    setConfigSaved(true);
    window.setTimeout(() => setConfigSaved(false), 2000);
  };

  const directInquiryWaHref = buildWhatsAppUrl(
    `LA FELICITÀ — Consultation Request\nName: ${inquiryName}\nRequest: ${inquiryMessage}\nPickup Location: ${locationText}`,
    waText
  );

  return (
    <section className="relative z-10 py-8 sm:py-12 px-4 sm:px-10">
      <div className="max-w-7xl mx-auto">
        <div className="bg-[#0B2118]/78 border border-[#D6C18A]/25 rounded-2xl p-6 sm:p-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <p className="text-xs tracking-[0.28em] uppercase text-[#D6C18A]">
              Visit &amp; Enquiries
            </p>
            <h1 className="mt-2 font-display text-3xl sm:text-5xl font-normal text-[#F4EBDD]">
              Connect With La Felicità
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <a
              href={`tel:${phoneText}`}
              className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] text-xs font-semibold tracking-[0.14em] uppercase rounded-xl bg-[#D6C18A] text-[#0B2118] hover:bg-[#F4EBDD] transition-colors"
            >
              <Phone className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Call {phoneText}</span>
            </a>

            <a
              href={instagramHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit La Felicità on Instagram"
              className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] text-xs font-medium tracking-[0.14em] uppercase rounded-xl bg-[#153528] border border-[#D6C18A]/45 text-[#F4EBDD] hover:bg-[#D6C18A] hover:text-[#0B2118] transition-colors"
            >
              <Instagram className="w-4 h-4" aria-hidden="true" />
              <span>Instagram</span>
            </a>

            <button
              type="button"
              onClick={() => setShowOwnerSetup((prev) => !prev)}
              className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] text-xs tracking-[0.14em] uppercase rounded-xl bg-[#153528] border border-[#D6C18A]/40 text-[#D6C18A] hover:bg-[#D6C18A] hover:text-[#0B2118] transition-colors cursor-pointer"
            >
              <Settings2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>
                {showOwnerSetup ? 'Hide Settings' : 'Store Settings'}
              </span>
            </button>
          </div>
        </div>

        {/* Optional Owner Store Channel & UPI Settings */}
        {showOwnerSetup && (
          <form
            onSubmit={handleSaveConfig}
            className="mt-6 bg-[#0B2118]/88 border border-[#D6C18A]/40 rounded-2xl p-6 sm:p-8"
          >
            <p className="text-xs tracking-[0.22em] uppercase text-[#D6C18A]">
              Store Channel &amp; UPI Payment Settings
            </p>
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <input
                type="text"
                value={draftConfig.whatsappNumber}
                onChange={(e) =>
                  setDraftConfig({
                    ...draftConfig,
                    whatsappNumber: e.target.value,
                    contactPhone: e.target.value,
                  })
                }
                placeholder="WhatsApp & Contact number"
                className="px-3.5 py-2.5 text-sm rounded-xl bg-[#153528] border border-[#D6C18A]/30 text-[#F4EBDD] placeholder:text-[#D8C5A5]/45 focus:outline-none focus:border-[#D6C18A]"
              />
              <input
                type="text"
                value={draftConfig.upiId}
                onChange={(e) =>
                  setDraftConfig({ ...draftConfig, upiId: e.target.value })
                }
                placeholder="Merchant UPI ID (e.g. name@okaxis)"
                className="px-3.5 py-2.5 text-sm rounded-xl bg-[#153528] border border-[#D6C18A]/30 text-[#F4EBDD] placeholder:text-[#D8C5A5]/45 focus:outline-none focus:border-[#D6C18A]"
              />
              <input
                type="url"
                value={draftConfig.swiggyUrl}
                onChange={(e) =>
                  setDraftConfig({ ...draftConfig, swiggyUrl: e.target.value })
                }
                placeholder="Swiggy store link"
                className="px-3.5 py-2.5 text-sm rounded-xl bg-[#153528] border border-[#D6C18A]/30 text-[#F4EBDD] placeholder:text-[#D8C5A5]/45 focus:outline-none focus:border-[#D6C18A]"
              />
              <input
                type="url"
                value={draftConfig.zomatoUrl}
                onChange={(e) =>
                  setDraftConfig({ ...draftConfig, zomatoUrl: e.target.value })
                }
                placeholder="Zomato store link"
                className="px-3.5 py-2.5 text-sm rounded-xl bg-[#153528] border border-[#D6C18A]/30 text-[#F4EBDD] placeholder:text-[#D8C5A5]/45 focus:outline-none focus:border-[#D6C18A]"
              />
              <input
                type="text"
                value={draftConfig.bakeryAddress}
                onChange={(e) =>
                  setDraftConfig({ ...draftConfig, bakeryAddress: e.target.value })
                }
                placeholder="Bakery address"
                className="px-3.5 py-2.5 text-sm rounded-xl bg-[#153528] border border-[#D6C18A]/30 text-[#F4EBDD] placeholder:text-[#D8C5A5]/45 focus:outline-none focus:border-[#D6C18A]"
              />
              <input
                type="url"
                value={draftConfig.instagramUrl}
                onChange={(e) =>
                  setDraftConfig({
                    ...draftConfig,
                    instagramUrl: e.target.value,
                  })
                }
                placeholder="Instagram URL"
                className="px-3.5 py-2.5 text-sm rounded-xl bg-[#153528] border border-[#D6C18A]/30 text-[#F4EBDD] placeholder:text-[#D8C5A5]/45 focus:outline-none focus:border-[#D6C18A]"
              />
              <input
                type="text"
                value={draftConfig.businessHours}
                onChange={(e) =>
                  setDraftConfig({ ...draftConfig, businessHours: e.target.value })
                }
                placeholder="Business hours"
                className="px-3.5 py-2.5 text-sm rounded-xl bg-[#153528] border border-[#D6C18A]/30 text-[#F4EBDD] placeholder:text-[#D8C5A5]/45 focus:outline-none focus:border-[#D6C18A]"
              />
            </div>

            <div className="mt-4">
              <button
                type="submit"
                className="px-5 py-2.5 min-h-[42px] text-xs font-semibold tracking-[0.14em] uppercase rounded-xl bg-[#D6C18A] text-[#0B2118] hover:bg-[#F4EBDD] transition-colors cursor-pointer"
              >
                {configSaved ? 'Saved' : 'Save Store Channels'}
              </button>
            </div>
          </form>
        )}

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Official Store Channels */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {/* Bakery Location & Google Maps */}
            <a
              href={mapsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="p-6 rounded-2xl bg-[#0B2118]/80 border border-[#D6C18A]/25 hover:border-[#D6C18A]/60 transition-colors block"
            >
              <div className="flex items-center justify-between text-[#D6C18A]">
                <span className="inline-flex items-center gap-2 text-xs tracking-[0.2em] uppercase font-medium">
                  <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Bakery Location</span>
                </span>
                <ExternalLink className="w-3.5 h-3.5 opacity-75" aria-hidden="true" />
              </div>
              <p className="mt-3 font-display text-lg sm:text-xl text-[#F4EBDD] leading-snug">
                {locationText}
              </p>
              <p className="mt-1.5 text-xs text-[#D8C5A5]/75 leading-relaxed">
                {OFFICIAL_PLUS_CODE} · Tap for Google Maps directions &amp; Collect
                Directly pickup.
              </p>
            </a>

            {/* Contact Number with Dedicated Call Button */}
            <div className="p-6 rounded-2xl bg-[#0B2118]/80 border border-[#D6C18A]/25 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-[#D6C18A]">
                  <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span className="text-xs tracking-[0.2em] uppercase font-medium">
                    Contact Number
                  </span>
                </div>
                <p className="mt-3 font-display text-2xl tabular-nums text-[#F4EBDD]">
                  {phoneText}
                </p>
                <p className="mt-1 text-xs text-[#D8C5A5]/75 leading-relaxed">
                  Speak directly with our bakers for daily bakes and custom cakes.
                </p>
              </div>
              <a
                href={`tel:${phoneText}`}
                className="mt-4 inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[42px] text-xs font-semibold tracking-[0.14em] uppercase rounded-xl bg-[#D6C18A] text-[#0B2118] hover:bg-[#F4EBDD] transition-colors"
              >
                <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Call Now</span>
              </a>
            </div>

            {/* WhatsApp Ordering */}
            <a
              href={directWaHref}
              target="_blank"
              rel="noopener noreferrer"
              className="p-6 rounded-2xl bg-[#0B2118]/80 border border-[#D6C18A]/25 hover:border-[#D6C18A]/60 transition-colors block"
            >
              <div className="flex items-center justify-between text-[#D6C18A]">
                <span className="inline-flex items-center gap-2 text-xs tracking-[0.2em] uppercase font-medium">
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>WhatsApp Ordering</span>
                </span>
                <ExternalLink className="w-3.5 h-3.5 opacity-75" aria-hidden="true" />
              </div>
              <p className="mt-3 font-display text-2xl tabular-nums text-[#F4EBDD]">
                {waText}
              </p>
              <p className="mt-1.5 text-xs text-[#D8C5A5]/75 leading-relaxed">
                Send direct website order confirmations &amp; UPI receipts via
                WhatsApp.
              </p>
            </a>

            {/* Swiggy & Zomato */}
            <div className="p-6 rounded-2xl bg-[#0B2118]/80 border border-[#D6C18A]/25">
              <div className="flex items-center gap-2 text-[#D6C18A]">
                <Navigation className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="text-xs tracking-[0.2em] uppercase font-medium">
                  Delivery Partners
                </span>
              </div>
              <p className="mt-3 font-display text-xl text-[#F4EBDD]">
                Swiggy &amp; Zomato · Kaloor, Kochi
              </p>
              <div className="mt-3 flex gap-2">
                <a
                  href={swiggyHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 min-h-[40px] text-xs font-semibold tracking-[0.1em] uppercase rounded-xl bg-[#153528] border border-[#D6C18A]/40 text-[#F4EBDD] hover:bg-[#D6C18A] hover:text-[#0B2118] transition-colors"
                >
                  <span>Swiggy</span>
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>
                <a
                  href={zomatoHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 min-h-[40px] text-xs font-semibold tracking-[0.1em] uppercase rounded-xl bg-[#153528] border border-[#D6C18A]/40 text-[#F4EBDD] hover:bg-[#D6C18A] hover:text-[#0B2118] transition-colors"
                >
                  <span>Zomato</span>
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Official Instagram Page Link */}
            <a
              href={instagramHref}
              target="_blank"
              rel="noopener noreferrer"
              className="p-6 rounded-2xl bg-[#0B2118]/80 border border-[#D6C18A]/25 hover:border-[#D6C18A]/60 transition-colors block"
            >
              <div className="flex items-center justify-between text-[#D6C18A]">
                <span className="inline-flex items-center gap-2 text-xs tracking-[0.2em] uppercase font-medium">
                  <Instagram className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Instagram</span>
                </span>
                <ExternalLink className="w-3.5 h-3.5 opacity-75" aria-hidden="true" />
              </div>
              <p className="mt-3 font-display text-xl text-[#F4EBDD]">
                {instagramHandleText}
              </p>
              <p className="mt-1.5 text-xs text-[#D8C5A5]/75 leading-relaxed">
                Tap to visit our Instagram page for daily bakes and seasonal hampers.
              </p>
            </a>

            {/* Business Hours */}
            <div className="p-6 rounded-2xl bg-[#0B2118]/80 border border-[#D6C18A]/25">
              <div className="flex items-center gap-2 text-[#D6C18A]">
                <Clock className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="text-xs tracking-[0.2em] uppercase font-medium">
                  Business Hours
                </span>
              </div>
              <p className="mt-3 font-display text-xl text-[#F4EBDD]">
                {storeConfig.businessHours.trim() || 'Freshly Baked Daily'}
              </p>
              <p className="mt-1.5 text-xs text-[#D8C5A5]/75 leading-relaxed">
                Call {phoneText} to confirm same-day counter availability.
              </p>
            </div>
          </div>

          {/* Bespoke Order Consultation */}
          <div className="lg:col-span-5 bg-[#0B2118]/82 border border-[#D6C18A]/35 rounded-2xl p-6 sm:p-8">
            <p className="text-xs tracking-[0.22em] uppercase text-[#D6C18A]">
              Bespoke Orders &amp; Hampers
            </p>
            <h2 className="mt-2 font-display text-3xl text-[#F4EBDD]">
              Plan Your Celebration
            </h2>
            <p className="mt-2 text-sm text-[#D8C5A5]/85 leading-relaxed">
              Curate whole cheesecakes, Easter gift hampers, or savoury
              platters for Collect Directly ({locationText}) with UPI payment.
            </p>

            {inquirySent ? (
              <div className="mt-6 p-5 rounded-xl bg-[#153528] border border-[#D6C18A]/40">
                <div className="flex items-center gap-2 text-[#D6C18A] text-xs uppercase tracking-[0.18em]">
                  <Check className="w-4 h-4" />
                  <span>Note Prepared</span>
                </div>
                <p className="mt-2 text-sm text-[#F4EBDD]">
                  Thank you, {inquiryName}. Send your consultation directly to
                  our WhatsApp ({waText}).
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <a
                    href={directInquiryWaHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[42px] text-xs font-semibold tracking-[0.12em] uppercase rounded-xl bg-[#D6C18A] text-[#0B2118] hover:bg-[#F4EBDD] transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Send via WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setInquirySent(false);
                      setInquiryName('');
                      setInquiryMessage('');
                    }}
                    className="px-4 py-2.5 min-h-[42px] text-xs uppercase tracking-[0.14em] rounded-xl border border-[#D6C18A]/35 text-[#D6C18A] hover:border-[#D6C18A] cursor-pointer"
                  >
                    Draft Another
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleInquirySubmit} className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-[11px] tracking-[0.18em] uppercase text-[#D6C18A] mb-1.5"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={inquiryName}
                    onChange={(e) => setInquiryName(e.target.value)}
                    placeholder="Your name"
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl bg-[#153528] border border-[#D6C18A]/30 text-[#F4EBDD] placeholder:text-[#D8C5A5]/45 focus:outline-none focus:border-[#D6C18A]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-msg"
                    className="block text-[11px] tracking-[0.18em] uppercase text-[#D6C18A] mb-1.5"
                  >
                    Event or Cake Request
                  </label>
                  <textarea
                    id="contact-msg"
                    rows={3}
                    required
                    value={inquiryMessage}
                    onChange={(e) => setInquiryMessage(e.target.value)}
                    placeholder="Tell us about your occasion, preferred cake weight, or hamper selection..."
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl bg-[#153528] border border-[#D6C18A]/30 text-[#F4EBDD] placeholder:text-[#D8C5A5]/45 focus:outline-none focus:border-[#D6C18A]"
                  />
                </div>
                <div className="flex flex-wrap gap-3 pt-1">
                  <button
                    type="submit"
                    className="flex-1 px-5 py-3 min-h-[44px] text-xs font-semibold tracking-[0.14em] uppercase rounded-xl bg-[#D6C18A] text-[#0B2118] hover:bg-[#F4EBDD] transition-colors cursor-pointer"
                  >
                    Prepare WhatsApp Note
                  </button>
                  <button
                    type="button"
                    onClick={onOpenOrderBag}
                    className="px-5 py-3 min-h-[44px] text-xs font-medium tracking-[0.12em] uppercase rounded-xl border border-[#D6C18A]/45 text-[#F4EBDD] hover:border-[#D6C18A] transition-colors cursor-pointer"
                  >
                    Open Order Bag
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export const SiteFooter: React.FC<{
  onNavigate: (page: PageId) => void;
  instagramUrl?: string;
}> = ({ onNavigate, instagramUrl = OFFICIAL_INSTAGRAM_URL }) => {
  return (
    <footer className="relative z-10 py-10 px-4 sm:px-10">
      <div className="max-w-7xl mx-auto bg-[#0B2118]/80 border border-[#D6C18A]/20 rounded-2xl px-6 py-7 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <LaFelicitaEmblem size="sm" />
          <div>
            <p className="font-display text-xl tracking-[0.16em] text-[#D6C18A]">
              LA FELICITÀ
            </p>
            <p className="text-[11px] tracking-[0.14em] uppercase text-[#D8C5A5]/75">
              {OFFICIAL_FULL_ADDRESS} · {OFFICIAL_PHONE_DISPLAY}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-5 text-xs tracking-[0.14em] uppercase text-[#D8C5A5]/80">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="py-1.5 hover:text-[#D6C18A] transition-colors cursor-pointer"
          >
            Home
          </button>
          <button
            type="button"
            onClick={() => onNavigate('our-story')}
            className="py-1.5 hover:text-[#D6C18A] transition-colors cursor-pointer"
          >
            Our Story
          </button>
          <button
            type="button"
            onClick={() => onNavigate('cheesecakes')}
            className="py-1.5 hover:text-[#D6C18A] transition-colors cursor-pointer"
          >
            Menu
          </button>
          <button
            type="button"
            onClick={() => onNavigate('promise')}
            className="py-1.5 hover:text-[#D6C18A] transition-colors cursor-pointer"
          >
            Promise
          </button>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="py-1.5 hover:text-[#D6C18A] transition-colors cursor-pointer"
          >
            Contact
          </button>
          <a
            href={instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="La Felicità Instagram"
            className="inline-flex items-center justify-center w-9 h-9 rounded-xl border border-[#D6C18A]/35 text-[#D6C18A] hover:bg-[#D6C18A] hover:text-[#0B2118] transition-colors"
          >
            <Instagram className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
};
