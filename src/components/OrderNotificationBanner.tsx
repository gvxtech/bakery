import React from 'react';
import { Bell, MessageCircle, X, MapPin, QrCode } from 'lucide-react';
import { OFFICIAL_PICKUP_LOCATION, PaymentMethod } from '../utils/ordering';

export interface OrderNotificationData {
  id: number;
  itemNames: string[];
  whatsappUrl: string;
  paymentMethod: PaymentMethod;
  upiAmount?: string;
  upiReference?: string;
}

interface OrderNotificationBannerProps {
  notification: OrderNotificationData | null;
  onDismiss: () => void;
}

export const OrderNotificationBanner: React.FC<OrderNotificationBannerProps> = ({
  notification,
  onDismiss,
}) => {
  if (!notification) return null;

  const itemSummary =
    notification.itemNames.length === 1
      ? notification.itemNames[0]
      : `${notification.itemNames[0]} + ${notification.itemNames.length - 1} more`;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-4 right-4 left-4 sm:left-auto z-50 sm:w-[400px] bg-[#0B2118] border border-[#D6C18A]/50 rounded-2xl p-4 shadow-2xl"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2 text-[#D6C18A]">
          <Bell className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span className="text-[11px] font-semibold tracking-[0.18em] uppercase">
            Direct Website Order Placed
          </span>
        </div>
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss notification"
          className="text-[#D8C5A5]/70 hover:text-[#F4EBDD] p-1 rounded-lg cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <p className="mt-2 font-display text-xl text-[#F4EBDD] leading-snug">
        {itemSummary}
      </p>

      <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-[#D8C5A5]/90">
        <QrCode className="w-3.5 h-3.5 text-[#D6C18A]" aria-hidden="true" />
        <span>
          {notification.paymentMethod === 'upi'
            ? notification.upiReference
              ? `UPI Ref: ${notification.upiReference}`
              : notification.upiAmount
              ? `UPI Payment: ₹${notification.upiAmount}`
              : 'Payment: UPI'
            : 'Payment: Pay on Collection'}
        </span>
      </p>

      <p className="mt-1.5 flex items-start gap-1.5 text-xs text-[#D6C18A] leading-relaxed">
        <MapPin className="w-3.5 h-3.5 shrink-0 mt-0.5" aria-hidden="true" />
        <span>Pickup: {OFFICIAL_PICKUP_LOCATION}</span>
      </p>

      <div className="mt-3.5 flex items-center gap-2">
        <a
          href={notification.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 inline-flex items-center justify-center gap-2 px-3.5 py-2.5 min-h-[42px] text-xs font-semibold tracking-[0.12em] uppercase rounded-xl bg-[#D6C18A] text-[#0B2118] hover:bg-[#F4EBDD] transition-colors whitespace-nowrap"
        >
          <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Send to WhatsApp (08921080673)</span>
        </a>
      </div>
    </div>
  );
};
