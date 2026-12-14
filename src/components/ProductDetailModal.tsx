import React, { useEffect } from 'react';
import { X, Plus, Store, ExternalLink, MapPin } from 'lucide-react';
import { BakeryProduct } from '../data/catalog';
import {
  OFFICIAL_PICKUP_LOCATION,
  StoreChannelsConfig,
  getPartnerUrl,
} from '../utils/ordering';

interface ProductDetailModalProps {
  product: BakeryProduct | null;
  storeConfig: StoreChannelsConfig;
  onClose: () => void;
  onAddToOrder: (product: BakeryProduct) => void;
  onOrderDirectlyWithUpi: (product: BakeryProduct) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  storeConfig,
  onClose,
  onAddToOrder,
  onOrderDirectlyWithUpi,
}) => {
  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const pickupLoc = storeConfig.bakeryAddress.trim() || OFFICIAL_PICKUP_LOCATION;
  const swiggyHref = getPartnerUrl('swiggy', storeConfig);
  const zomatoHref = getPartnerUrl('zomato', storeConfig);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90dvh] overflow-y-auto bg-[#0B2118] border border-[#D6C18A]/40 rounded-2xl p-5 sm:p-7 grid grid-cols-1 md:grid-cols-12 gap-6"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute top-4 right-4 z-10 w-10 h-10 flex items-center justify-center rounded-xl bg-[#153528] border border-[#D6C18A]/40 text-[#F4EBDD] hover:text-[#D6C18A] transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Rounded Image */}
        <div className="md:col-span-6 relative min-h-[240px] md:min-h-[420px] rounded-xl overflow-hidden bg-[#153528]">
          <img
            src={product.image}
            alt={product.name}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0B2118]/55 via-transparent to-transparent"
          />
        </div>

        {/* Details */}
        <div className="md:col-span-6 flex flex-col justify-between">
          <div>
            <p className="text-xs tracking-[0.22em] uppercase text-[#D6C18A]">
              <span className="tabular-nums font-mono">{product.number}</span> ·{' '}
              {product.categoryLabel}
            </p>
            <h2
              id="product-modal-title"
              className="mt-2 font-display text-3xl sm:text-4xl font-normal text-[#F4EBDD]"
            >
              {product.name}
            </h2>
            <p className="mt-3 text-sm text-[#D8C5A5] leading-relaxed">
              {product.longDescription}
            </p>

            <div className="mt-5 pt-4 border-t border-[#D6C18A]/20">
              <h3 className="text-[11px] tracking-[0.22em] uppercase text-[#D6C18A]">
                Tasting Notes
              </h3>
              <p className="mt-1.5 text-sm text-[#F4EBDD]/90">
                {product.tastingNotes.join(' · ')}
              </p>
            </div>

            <div className="mt-4">
              <h3 className="text-[11px] tracking-[0.22em] uppercase text-[#D6C18A]">
                Selected Ingredients
              </h3>
              <p className="mt-1.5 text-xs text-[#D8C5A5]/85 leading-relaxed">
                {product.ingredients.join(', ')}
              </p>
            </div>

            <div className="mt-5 pt-4 border-t border-[#D6C18A]/20">
              <p className="inline-flex items-start gap-1.5 text-xs text-[#D6C18A] leading-relaxed">
                <MapPin className="w-3.5 h-3.5 shrink-0 mt-0.5" aria-hidden="true" />
                <span>Direct Pickup: {pickupLoc}</span>
              </p>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-[#D6C18A]/20 space-y-2.5">
            <div className="flex items-center justify-between text-xs mb-2">
              <span className="text-[#D8C5A5] tabular-nums">{product.portion}</span>
              <span className="text-[#D6C18A] font-semibold">
                {product.priceLabel}
              </span>
            </div>

            {/* Website Direct Order Controls */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => {
                  onAddToOrder(product);
                  onClose();
                }}
                className="inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[44px] text-xs font-semibold tracking-[0.12em] uppercase rounded-xl border border-[#D6C18A]/55 text-[#F4EBDD] hover:border-[#D6C18A] transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
                <span>Add to Order Bag</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOrderDirectlyWithUpi(product);
                }}
                className="inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[44px] text-xs font-semibold tracking-[0.12em] uppercase rounded-xl bg-[#D6C18A] text-[#0B2118] hover:bg-[#F4EBDD] transition-colors cursor-pointer"
              >
                <Store className="w-4 h-4" aria-hidden="true" />
                <span>Order &amp; Pay via UPI</span>
              </button>
            </div>

            {/* External Partner Links (do NOT create website order entries) */}
            <div className="grid grid-cols-2 gap-2.5 pt-1">
              <a
                href={swiggyHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 min-h-[42px] text-xs font-medium tracking-[0.12em] uppercase rounded-xl bg-[#153528] border border-[#D6C18A]/30 text-[#D8C5A5] hover:border-[#D6C18A] hover:text-[#F4EBDD] transition-colors"
              >
                <span>Order on Swiggy</span>
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>
              <a
                href={zomatoHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 min-h-[42px] text-xs font-medium tracking-[0.12em] uppercase rounded-xl bg-[#153528] border border-[#D6C18A]/30 text-[#D8C5A5] hover:border-[#D6C18A] hover:text-[#F4EBDD] transition-colors"
              >
                <span>Order on Zomato</span>
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
