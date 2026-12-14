import { BakeryProduct } from '../data/catalog';

export type PageId =
  | 'home'
  | 'our-story'
  | 'cheesecakes'
  | 'desserts'
  | 'bakery'
  | 'whole-cakes'
  | 'gift-hampers'
  | 'promise'
  | 'contact';

export type PaymentMethod = 'upi' | 'pay-on-collection';

export interface StoreChannelsConfig {
  whatsappNumber: string;
  contactPhone: string;
  swiggyUrl: string;
  zomatoUrl: string;
  bakeryAddress: string;
  mapsUrl: string;
  businessHours: string;
  instagramHandle: string;
  instagramUrl: string;
  upiId: string;
  upiPayeeName: string;
}

const STORE_CONFIG_KEY = 'lafelicia_store_channels_v4';

export const OFFICIAL_SWIGGY_URL =
  'https://www.swiggy.com/city/kochi/la-felicita-bakers-st-anthonys-church-kaloor-rest623391';
export const OFFICIAL_ZOMATO_URL =
  'https://www.zomato.com/kochi/la-felicita-bakers-1-kaloor/order';
export const OFFICIAL_INSTAGRAM_URL =
  'https://www.instagram.com/la_felicita_bakers?bqrl=NnJ5cjBqbnNtNTJ5';
export const OFFICIAL_INSTAGRAM_HANDLE = '@la_felicita_bakers';
export const OFFICIAL_FULL_ADDRESS =
  "Lenthaparambil House, St. Antony's Road, SARRA-27, Kaloor, Kochi, Ernakulam, Keralam 682017";
export const OFFICIAL_PLUS_CODE = 'X7XW+C3 Kochi, Keralam';
export const OFFICIAL_PICKUP_LOCATION = `${OFFICIAL_FULL_ADDRESS} (${OFFICIAL_PLUS_CODE})`;
export const OFFICIAL_PHONE_DISPLAY = '08921080673';
export const OFFICIAL_WHATSAPP_DIGITS = '918921080673';
export const OFFICIAL_MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Lenthaparambil+House,+St.+Antony's+Road,+SARRA-27,+Kaloor,+Kochi,+Ernakulam,+Keralam+682017";

export const DEFAULT_STORE_CONFIG: StoreChannelsConfig = {
  whatsappNumber: OFFICIAL_PHONE_DISPLAY,
  contactPhone: OFFICIAL_PHONE_DISPLAY,
  swiggyUrl: OFFICIAL_SWIGGY_URL,
  zomatoUrl: OFFICIAL_ZOMATO_URL,
  bakeryAddress: OFFICIAL_FULL_ADDRESS,
  mapsUrl: OFFICIAL_MAPS_URL,
  businessHours: '',
  instagramHandle: OFFICIAL_INSTAGRAM_HANDLE,
  instagramUrl: OFFICIAL_INSTAGRAM_URL,
  upiId: '',
  upiPayeeName: 'LA FELICITA',
};

export function loadStoreConfig(): StoreChannelsConfig {
  try {
    const raw = localStorage.getItem(STORE_CONFIG_KEY);
    if (!raw) return DEFAULT_STORE_CONFIG;
    return {
      ...DEFAULT_STORE_CONFIG,
      ...(JSON.parse(raw) as Partial<StoreChannelsConfig>),
    };
  } catch {
    return DEFAULT_STORE_CONFIG;
  }
}

export function saveStoreConfig(config: StoreChannelsConfig): void {
  try {
    localStorage.setItem(STORE_CONFIG_KEY, JSON.stringify(config));
  } catch {
    // Ignore storage errors
  }
}

export interface PageNavMeta {
  id: PageId;
  label: string;
  shortLabel: string;
  /** Scene frame range [start, end] in 0..1 normalized film progress for live page animation */
  sceneRange: [number, number];
}

export const PAGES: PageNavMeta[] = [
  { id: 'home', label: 'Home', shortLabel: 'Home', sceneRange: [0, 1] },
  { id: 'our-story', label: 'Our Story', shortLabel: 'Story', sceneRange: [0.12, 0.23] },
  { id: 'cheesecakes', label: 'Signature Cheesecakes', shortLabel: 'Cheesecakes', sceneRange: [0.23, 0.54] },
  { id: 'desserts', label: 'Dessert Collection', shortLabel: 'Desserts', sceneRange: [0.54, 0.68] },
  { id: 'bakery', label: 'Bakery Collection', shortLabel: 'Bakery', sceneRange: [0.68, 0.8] },
  { id: 'whole-cakes', label: 'Whole Cakes', shortLabel: 'Whole Cakes', sceneRange: [0.8, 0.9] },
  { id: 'gift-hampers', label: 'Gift Hampers', shortLabel: 'Hampers', sceneRange: [0.88, 0.98] },
  { id: 'promise', label: 'Our Promise', shortLabel: 'Promise', sceneRange: [0.02, 0.14] },
  { id: 'contact', label: 'Contact', shortLabel: 'Contact', sceneRange: [0.88, 1.0] },
];

export function normalizeWhatsAppDigits(raw?: string): string {
  const digits = (raw || OFFICIAL_PHONE_DISPLAY).replace(/[^\d]/g, '');
  if (!digits) return OFFICIAL_WHATSAPP_DIGITS;
  if (digits.length === 11 && digits.startsWith('0')) {
    return `91${digits.slice(1)}`;
  }
  if (digits.length === 10) {
    return `91${digits}`;
  }
  return digits;
}

export function buildUpiPaymentUrl(params: {
  upiId: string;
  payeeName?: string;
  amount?: string;
  note?: string;
}): string {
  const pa = params.upiId.trim();
  if (!pa) return '';
  const query = new URLSearchParams({
    pa,
    pn: (params.payeeName || 'LA FELICITA').trim(),
    cu: 'INR',
  });
  const numericAmount = params.amount ? Number(params.amount) : NaN;
  if (!Number.isNaN(numericAmount) && numericAmount > 0) {
    query.set('am', numericAmount.toFixed(2));
  }
  if (params.note?.trim()) {
    query.set('tn', params.note.trim().slice(0, 50));
  }
  return `upi://pay?${query.toString()}`;
}

export interface DirectOrderDetails {
  items: { product: BakeryProduct; quantity: number }[];
  customerName: string;
  preferredDate?: string;
  notes?: string;
  pickupLocation?: string;
  paymentMethod: PaymentMethod;
  upiAmount?: string;
  upiReference?: string;
}

export function buildDirectOrderWhatsAppMessage(details: DirectOrderDetails): string {
  const itemLines = details.items.map(
    (i) => `• ${i.quantity}x ${i.product.name} (${i.product.portion})`
  );
  const paymentSummary =
    details.paymentMethod === 'upi'
      ? details.upiReference?.trim()
        ? `UPI Payment Sent (Ref: ${details.upiReference.trim()}${
            details.upiAmount?.trim() ? `, ₹${details.upiAmount.trim()}` : ''
          })`
        : `UPI Payment${
            details.upiAmount?.trim() ? ` (₹${details.upiAmount.trim()})` : ' Requested'
          }`
      : 'Pay on Collection';

  const lines = [
    'LA FELICITÀ — Direct Website Order',
    'Items Ordered:',
    ...itemLines,
    'Fulfillment: Collect Directly from La Felicità',
    `Pickup Location: ${details.pickupLocation || OFFICIAL_PICKUP_LOCATION}`,
    `Payment: ${paymentSummary}`,
    details.customerName ? `Customer: ${details.customerName}` : '',
    details.preferredDate ? `Preferred Date: ${details.preferredDate}` : '',
    details.notes ? `Notes: ${details.notes}` : '',
  ].filter(Boolean);

  return lines.join('\n');
}

export function buildWhatsAppUrl(message: string, whatsappNumber?: string): string {
  const digits = normalizeWhatsAppDigits(whatsappNumber);
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${digits}?text=${encoded}`;
}

export function getPartnerUrl(
  channel: 'swiggy' | 'zomato',
  config: StoreChannelsConfig
): string {
  if (channel === 'swiggy') {
    return config.swiggyUrl.trim() || OFFICIAL_SWIGGY_URL;
  }
  return config.zomatoUrl.trim() || OFFICIAL_ZOMATO_URL;
}

export function getInstagramUrl(config?: StoreChannelsConfig): string {
  return config?.instagramUrl?.trim() || OFFICIAL_INSTAGRAM_URL;
}
