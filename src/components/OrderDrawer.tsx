import React, { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import {
  X,
  Minus,
  Plus,
  Trash2,
  Check,
  Copy,
  MessageCircle,
  MapPin,
  QrCode,
  Smartphone,
  Wallet,
} from 'lucide-react';
import { BakeryProduct } from '../data/catalog';
import {
  OFFICIAL_PICKUP_LOCATION,
  PaymentMethod,
  StoreChannelsConfig,
  buildDirectOrderWhatsAppMessage,
  buildUpiPaymentUrl,
  buildWhatsAppUrl,
} from '../utils/ordering';

export interface OrderItem {
  product: BakeryProduct;
  quantity: number;
}

interface OrderDrawerProps {
  isOpen: boolean;
  items: OrderItem[];
  storeConfig: StoreChannelsConfig;
  onUpdateStoreConfig: (next: StoreChannelsConfig) => void;
  onClose: () => void;
  onUpdateQty: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onClear: () => void;
  onDirectOrderPlaced: (payload: {
    items: OrderItem[];
    whatsappUrl: string;
    paymentMethod: PaymentMethod;
    upiAmount?: string;
    upiReference?: string;
  }) => void;
}

export const OrderDrawer: React.FC<OrderDrawerProps> = ({
  isOpen,
  items,
  storeConfig,
  onUpdateStoreConfig,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClear,
  onDirectOrderPlaced,
}) => {
  const [customerName, setCustomerName] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [notes, setNotes] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('upi');
  const [upiAmount, setUpiAmount] = useState('');
  const [upiReference, setUpiReference] = useState('');
  const [qrDataUrl, setQrDataUrl] = useState('');
  const [editingUpiId, setEditingUpiId] = useState(false);
  const [draftUpiId, setDraftUpiId] = useState(storeConfig.upiId);
  const [copiedUpi, setCopiedUpi] = useState(false);
  const [copiedSummary, setCopiedSummary] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setDraftUpiId(storeConfig.upiId);
  }, [storeConfig.upiId]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const activeUpiId = storeConfig.upiId.trim();
  const upiNote =
    items.length > 0
      ? `La Felicita: ${items.map((i) => `${i.quantity}x ${i.product.name}`).join(', ')}`
      : 'La Felicita Direct Order';

  const upiUrl = activeUpiId
    ? buildUpiPaymentUrl({
        upiId: activeUpiId,
        payeeName: storeConfig.upiPayeeName || 'LA FELICITA',
        amount: upiAmount,
        note: upiNote,
      })
    : '';

  useEffect(() => {
    let active = true;
    if (!isOpen || paymentMethod !== 'upi' || !upiUrl) {
      setQrDataUrl('');
      return;
    }
    QRCode.toDataURL(upiUrl, {
      width: 220,
      margin: 2,
      color: {
        dark: '#0B2118',
        light: '#F4EBDD',
      },
    })
      .then((dataUrl) => {
        if (active) setQrDataUrl(dataUrl);
      })
      .catch(() => {
        if (active) setQrDataUrl('');
      });

    return () => {
      active = false;
    };
  }, [isOpen, paymentMethod, upiUrl]);

  if (!isOpen) return null;

  const totalCount = items.reduce((acc, item) => acc + item.quantity, 0);
  const pickupLoc = storeConfig.bakeryAddress.trim()
    ? `${storeConfig.bakeryAddress.trim()} (X7XW+C3 Kochi, Keralam)`
    : OFFICIAL_PICKUP_LOCATION;

  const summaryText = buildDirectOrderWhatsAppMessage({
    items,
    customerName: customerName.trim(),
    preferredDate,
    notes: notes.trim(),
    pickupLocation: pickupLoc,
    paymentMethod,
    upiAmount,
    upiReference,
  });

  const whatsappUrl = buildWhatsAppUrl(summaryText, storeConfig.whatsappNumber);

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopiedSummary(true);
      window.setTimeout(() => setCopiedSummary(false), 2000);
    } catch {
      // Clipboard fallback
    }
  };

  const handleCopyUpi = async () => {
    if (!activeUpiId) return;
    try {
      await navigator.clipboard.writeText(activeUpiId);
      setCopiedUpi(true);
      window.setTimeout(() => setCopiedUpi(false), 2000);
    } catch {
      // Clipboard fallback
    }
  };

  const handleSaveUpiId = () => {
    const trimmed = draftUpiId.trim();
    onUpdateStoreConfig({
      ...storeConfig,
      upiId: trimmed,
    });
    setEditingUpiId(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;
    setSubmitted(true);
    onDirectOrderPlaced({
      items,
      whatsappUrl,
      paymentMethod,
      upiAmount: upiAmount.trim() || undefined,
      upiReference: upiReference.trim() || undefined,
    });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Direct Website Order & UPI Checkout"
      className="fixed inset-0 z-50 flex justify-end bg-black/75"
      onClick={onClose}
    >
      <aside
        className="w-full max-w-md h-full bg-[#0B2118] border-l border-[#D6C18A]/35 rounded-l-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#D6C18A]/20 flex items-center justify-between">
          <div>
            <p className="text-[10px] tracking-[0.24em] uppercase text-[#D6C18A]">
              Direct Website Order
            </p>
            <h2 className="font-display text-2xl text-[#F4EBDD]">
              Order Bag ({totalCount})
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close order drawer"
            className="w-10 h-10 flex items-center justify-center rounded-xl border border-[#D6C18A]/35 text-[#F4EBDD] hover:text-[#D6C18A] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <p className="font-display text-2xl text-[#D6C18A]">
                Your direct order bag is empty
              </p>
              <p className="mt-2 text-sm text-[#D8C5A5]/80 max-w-xs">
                Add cheesecakes, desserts, savoury bakes, or whole cakes from
                the menu to place a direct pickup order and pay via UPI.
              </p>
            </div>
          ) : (
            <div className="space-y-5">
              {/* Pickup Location Notice */}
              <div className="p-3.5 rounded-2xl bg-[#153528]/80 border border-[#D6C18A]/25">
                <p className="inline-flex items-start gap-2 text-xs text-[#D6C18A] leading-relaxed">
                  <MapPin className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    Collect Directly from La Felicità · {pickupLoc}
                  </span>
                </p>
              </div>

              {/* Items List */}
              {items.map(({ product, quantity }) => (
                <div
                  key={product.id}
                  className="flex gap-4 p-3 rounded-2xl bg-[#153528]/60 border border-[#D6C18A]/15"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    referrerPolicy="no-referrer"
                    className="w-20 h-16 object-cover rounded-xl bg-[#153528] shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <h3 className="font-display text-lg text-[#F4EBDD] truncate">
                      {product.name}
                    </h3>
                    <p className="text-xs text-[#D8C5A5]/75 tabular-nums">
                      {product.portion}
                    </p>
                    <div className="mt-2 flex items-center justify-between">
                      <div className="inline-flex items-center rounded-xl border border-[#D6C18A]/35 overflow-hidden">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(product.id, -1)}
                          aria-label={`Decrease ${product.name} quantity`}
                          className="w-8 h-8 flex items-center justify-center text-[#F4EBDD] hover:bg-[#153528] cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2.5 text-xs font-mono tabular-nums text-[#D6C18A]">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(product.id, 1)}
                          aria-label={`Increase ${product.name} quantity`}
                          className="w-8 h-8 flex items-center justify-center text-[#F4EBDD] hover:bg-[#153528] cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(product.id)}
                        aria-label={`Remove ${product.name}`}
                        className="text-[#D8C5A5]/65 hover:text-[#F4EBDD] p-2 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}

              {/* Payment Method & UPI Panel */}
              <div className="p-4 rounded-2xl bg-[#153528]/70 border border-[#D6C18A]/30 space-y-3.5">
                <p className="text-[11px] tracking-[0.18em] uppercase text-[#D6C18A]">
                  Website Payment Method
                </p>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('upi')}
                    className={`inline-flex items-center justify-center gap-1.5 px-3 py-2.5 min-h-[42px] text-[11px] font-semibold tracking-[0.08em] uppercase rounded-xl border transition-colors cursor-pointer ${
                      paymentMethod === 'upi'
                        ? 'bg-[#D6C18A] text-[#0B2118] border-[#D6C18A]'
                        : 'bg-[#0B2118] text-[#F4EBDD] border-[#D6C18A]/25 hover:border-[#D6C18A]'
                    }`}
                  >
                    <QrCode className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>Pay via UPI</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('pay-on-collection')}
                    className={`inline-flex items-center justify-center gap-1.5 px-3 py-2.5 min-h-[42px] text-[11px] font-semibold tracking-[0.08em] uppercase rounded-xl border transition-colors cursor-pointer ${
                      paymentMethod === 'pay-on-collection'
                        ? 'bg-[#D6C18A] text-[#0B2118] border-[#D6C18A]'
                        : 'bg-[#0B2118] text-[#F4EBDD] border-[#D6C18A]/25 hover:border-[#D6C18A]'
                    }`}
                  >
                    <Wallet className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>Pay on Pickup</span>
                  </button>
                </div>

                {paymentMethod === 'upi' && (
                  <div className="space-y-3 pt-1">
                    <div>
                      <label
                        htmlFor="upi-amount"
                        className="block text-[10px] tracking-[0.18em] uppercase text-[#D8C5A5]/85 mb-1"
                      >
                        Order Amount (₹ INR · Optional if confirmed via quote)
                      </label>
                      <input
                        id="upi-amount"
                        type="number"
                        min="1"
                        step="1"
                        inputMode="numeric"
                        value={upiAmount}
                        onChange={(e) => setUpiAmount(e.target.value)}
                        placeholder="Enter ₹ amount (e.g. 950)"
                        className="w-full px-3.5 py-2.5 text-sm rounded-xl bg-[#0B2118] border border-[#D6C18A]/30 text-[#F4EBDD] placeholder:text-[#D8C5A5]/45 focus:outline-none focus:border-[#D6C18A]"
                      />
                    </div>

                    {activeUpiId && !editingUpiId ? (
                      <div className="p-4 rounded-xl bg-[#0B2118] border border-[#D6C18A]/35 flex flex-col items-center text-center">
                        {qrDataUrl && (
                          <div className="p-2.5 rounded-xl bg-[#F4EBDD]">
                            <img
                              src={qrDataUrl}
                              alt={`UPI QR code for ${activeUpiId}`}
                              className="w-40 h-40 block"
                            />
                          </div>
                        )}
                        <p className="mt-3 text-xs font-mono text-[#D6C18A] break-all">
                          {activeUpiId}
                        </p>
                        <p className="mt-1 text-[11px] text-[#D8C5A5]/75">
                          Scan with Google Pay, PhonePe, Paytm, or any UPI app
                        </p>

                        <div className="mt-3 w-full grid grid-cols-2 gap-2">
                          <a
                            href={upiUrl}
                            className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 min-h-[42px] text-[11px] font-semibold tracking-[0.08em] uppercase rounded-xl bg-[#D6C18A] text-[#0B2118] hover:bg-[#F4EBDD] transition-colors"
                          >
                            <Smartphone className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Open UPI App</span>
                          </a>
                          <button
                            type="button"
                            onClick={handleCopyUpi}
                            className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 min-h-[42px] text-[11px] font-medium tracking-[0.08em] uppercase rounded-xl border border-[#D6C18A]/40 text-[#F4EBDD] hover:border-[#D6C18A] cursor-pointer"
                          >
                            {copiedUpi ? (
                              <>
                                <Check className="w-3.5 h-3.5" />
                                <span>Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5" />
                                <span>Copy UPI ID</span>
                              </>
                            )}
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => setEditingUpiId(true)}
                          className="mt-2.5 text-[10px] tracking-[0.14em] uppercase text-[#D8C5A5]/70 hover:text-[#D6C18A] cursor-pointer"
                        >
                          Change Merchant UPI ID
                        </button>
                      </div>
                    ) : (
                      <div className="p-3.5 rounded-xl bg-[#0B2118] border border-[#D6C18A]/35 space-y-2.5">
                        <p className="text-xs text-[#D8C5A5] leading-relaxed">
                          {activeUpiId
                            ? 'Update your Merchant UPI ID to generate the live UPI QR code and payment link.'
                            : 'Enter La Felicità Merchant UPI ID to generate your live QR & UPI app payment link, or submit your order below to receive our UPI QR on WhatsApp (08921080673).'}
                        </p>
                        <div className="flex gap-2">
                          <input
                            type="text"
                            value={draftUpiId}
                            onChange={(e) => setDraftUpiId(e.target.value)}
                            placeholder="merchant@upi (e.g. name@okaxis)"
                            className="flex-1 min-w-0 px-3 py-2 text-xs rounded-xl bg-[#153528] border border-[#D6C18A]/30 text-[#F4EBDD] placeholder:text-[#D8C5A5]/45 focus:outline-none focus:border-[#D6C18A]"
                          />
                          <button
                            type="button"
                            onClick={handleSaveUpiId}
                            className="px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.1em] rounded-xl bg-[#D6C18A] text-[#0B2118] hover:bg-[#F4EBDD] cursor-pointer shrink-0"
                          >
                            Set UPI
                          </button>
                        </div>
                      </div>
                    )}

                    <div>
                      <label
                        htmlFor="upi-ref"
                        className="block text-[10px] tracking-[0.18em] uppercase text-[#D8C5A5]/85 mb-1"
                      >
                        UPI Transaction Ref / UTR (Optional after paying)
                      </label>
                      <input
                        id="upi-ref"
                        type="text"
                        value={upiReference}
                        onChange={(e) => setUpiReference(e.target.value)}
                        placeholder="12-digit UTR / Ref number"
                        className="w-full px-3.5 py-2.5 text-sm rounded-xl bg-[#0B2118] border border-[#D6C18A]/30 text-[#F4EBDD] placeholder:text-[#D8C5A5]/45 focus:outline-none focus:border-[#D6C18A]"
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Direct Order Form or Placed Confirmation */}
              {submitted ? (
                <div className="p-5 rounded-2xl bg-[#153528] border border-[#D6C18A]/45">
                  <p className="text-xs tracking-[0.2em] uppercase text-[#D6C18A]">
                    Direct Website Order Entry Recorded
                  </p>
                  <pre className="mt-3 p-3 rounded-xl bg-[#0B2118] text-[11px] text-[#D8C5A5] font-mono whitespace-pre-wrap border border-[#D6C18A]/20">
                    {summaryText}
                  </pre>

                  <div className="mt-4 flex flex-col gap-2">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[44px] text-xs font-semibold tracking-[0.14em] uppercase rounded-xl bg-[#D6C18A] text-[#0B2118] hover:bg-[#F4EBDD] transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>Send Order to WhatsApp (08921080673)</span>
                    </a>

                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={handleCopySummary}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 min-h-[40px] text-xs uppercase tracking-[0.12em] rounded-xl border border-[#D6C18A]/35 text-[#F4EBDD] hover:border-[#D6C18A] cursor-pointer"
                      >
                        {copiedSummary ? (
                          <>
                            <Check className="w-3.5 h-3.5" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => setSubmitted(false)}
                        className="px-4 py-2.5 min-h-[40px] text-xs uppercase tracking-[0.12em] rounded-xl border border-[#D6C18A]/35 text-[#F4EBDD] hover:border-[#D6C18A] cursor-pointer"
                      >
                        Edit
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 pt-1">
                  <div>
                    <label
                      htmlFor="order-name"
                      className="block text-[11px] tracking-[0.18em] uppercase text-[#D6C18A] mb-1.5"
                    >
                      Your Name
                    </label>
                    <input
                      id="order-name"
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Full name"
                      className="w-full px-3.5 py-2.5 text-sm rounded-xl bg-[#153528] border border-[#D6C18A]/30 text-[#F4EBDD] placeholder:text-[#D8C5A5]/45 focus:outline-none focus:border-[#D6C18A]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="order-date"
                      className="block text-[11px] tracking-[0.18em] uppercase text-[#D6C18A] mb-1.5"
                    >
                      Preferred Pickup Date
                    </label>
                    <input
                      id="order-date"
                      type="date"
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm rounded-xl bg-[#153528] border border-[#D6C18A]/30 text-[#F4EBDD] focus:outline-none focus:border-[#D6C18A]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="order-notes"
                      className="block text-[11px] tracking-[0.18em] uppercase text-[#D6C18A] mb-1.5"
                    >
                      Customisation or Gift Note
                    </label>
                    <textarea
                      id="order-notes"
                      rows={2}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Celebration message, ribbon preference, dietary notes..."
                      className="w-full px-3.5 py-2.5 text-sm rounded-xl bg-[#153528] border border-[#D6C18A]/30 text-[#F4EBDD] placeholder:text-[#D8C5A5]/45 focus:outline-none focus:border-[#D6C18A]"
                    />
                  </div>

                  <div className="pt-2 flex flex-col gap-2.5">
                    <button
                      type="submit"
                      className="w-full py-3 min-h-[44px] text-xs font-semibold tracking-[0.14em] uppercase rounded-xl bg-[#D6C18A] text-[#0B2118] hover:bg-[#F4EBDD] transition-colors cursor-pointer"
                    >
                      Place Direct Order &amp; Notify WhatsApp
                    </button>
                    <button
                      type="button"
                      onClick={onClear}
                      className="w-full py-2.5 text-[11px] tracking-[0.16em] uppercase text-[#D8C5A5]/70 hover:text-[#F4EBDD] cursor-pointer"
                    >
                      Clear Selection
                    </button>
                  </div>
                </form>
              )}
            </div>
          )}
        </div>
      </aside>
    </div>
  );
};
