import React, { useState } from 'react';
import { Eye, Plus, Check, Store, UtensilsCrossed } from 'lucide-react';
import { BAKERY_PRODUCTS, BakeryProduct, ProductCategory } from '../data/catalog';
import {
  PageId,
  StoreChannelsConfig,
  getPartnerUrl,
} from '../utils/ordering';

interface CollectionPageProps {
  category: ProductCategory;
  storeConfig: StoreChannelsConfig;
  onSelectProduct: (product: BakeryProduct) => void;
  onAddToOrder: (product: BakeryProduct) => void;
  onCollectDirect: (product: BakeryProduct) => void;
  onNavigate: (page: PageId) => void;
}

const COLLECTION_META: Record<
  ProductCategory,
  { eyebrow: string; title: string; subtitle: string; nextPage: PageId; nextLabel: string }
> = {
  cheesecakes: {
    eyebrow: 'Collection 01 · Nine Signature Recipes',
    title: 'Signature Cheesecakes',
    subtitle:
      'From slow-baked New York velvet to airy Japanese Soufflé, marbled Batik chocolate, toasted hazelnut caramel, and deeply caramelised Basque.',
    nextPage: 'desserts',
    nextLabel: 'Next: Dessert Collection',
  },
  desserts: {
    eyebrow: 'Collection 02 · European Patisserie',
    title: 'Dessert Collection',
    subtitle:
      'Espresso-layered tiramisu, torched meringue lemon tart, triple-layered millionaire shortbread, glass pudding, and fresh fruit roulade.',
    nextPage: 'bakery',
    nextLabel: 'Next: Bakery Collection',
  },
  bakery: {
    eyebrow: 'Collection 03 · Fresh From the Deck Oven',
    title: 'Bakery Collection',
    subtitle:
      'Warm laminated garlic-butter swirls and hand-crimped chicken calzone with molten cheese and fresh garden herbs.',
    nextPage: 'whole-cakes',
    nextLabel: 'Next: Whole Cakes',
  },
  'whole-cakes': {
    eyebrow: 'Collection 04 · Celebration Centerpieces',
    title: 'Whole Cakes',
    subtitle:
      'Complete whole cheesecakes and tarts crafted to order for gatherings, milestone dinners, and refined gifting.',
    nextPage: 'gift-hampers',
    nextLabel: 'Next: Gift Hampers',
  },
  'gift-hampers': {
    eyebrow: 'Collection 05 · Curated Gifting',
    title: 'Gift Hampers',
    subtitle:
      'Bespoke deep forest-green and champagne-gold keepsake hampers dressed for memorable seasonal celebrations.',
    nextPage: 'promise',
    nextLabel: 'Next: Our Promise',
  },
};

interface ProductCardProps {
  product: BakeryProduct;
  storeConfig: StoreChannelsConfig;
  onSelect: (product: BakeryProduct) => void;
  onOrder: (product: BakeryProduct) => void;
  onCollectDirect: (product: BakeryProduct) => void;
}

const RoundedProductCard: React.FC<ProductCardProps> = ({
  product,
  storeConfig,
  onSelect,
  onOrder,
  onCollectDirect,
}) => {
  const [imgFailed, setImgFailed] = useState(false);
  const [justAdded, setJustAdded] = useState(false);

  const swiggyHref = getPartnerUrl('swiggy', storeConfig);
  const zomatoHref = getPartnerUrl('zomato', storeConfig);

  const handleOrder = () => {
    onOrder(product);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <article className="group flex flex-col bg-[#0B2118]/82 border border-[#D6C18A]/25 hover:border-[#D6C18A]/60 rounded-2xl p-4 transition-all duration-300 hover:-translate-y-0.5">
      {/* 4:3 Rounded Photo */}
      <button
        type="button"
        onClick={() => onSelect(product)}
        aria-label={`View details for ${product.name}`}
        className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#153528] cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6C18A]"
      >
        {!imgFailed ? (
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#153528] to-[#0B2118]">
            <span className="font-display text-2xl text-[#D6C18A]">
              {product.name}
            </span>
            <span className="mt-1 text-xs text-[#D8C5A5]/70">
              {product.categoryLabel}
            </span>
          </div>
        )}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0B2118]/70 via-transparent to-transparent opacity-60 group-hover:opacity-35 transition-opacity"
        />
      </button>

      {/* Card Body */}
      <div className="flex-1 flex flex-col pt-4 px-1">
        <div className="flex items-center gap-2 text-xs text-[#B69B62] tracking-[0.14em] uppercase">
          <span className="tabular-nums font-mono">{product.number}</span>
          <span aria-hidden="true">·</span>
          <span>{product.categoryLabel}</span>
        </div>

        <h2 className="mt-1.5 font-display text-2xl font-medium text-[#F4EBDD] leading-snug">
          {product.name}
        </h2>

        <p className="mt-2 text-sm text-[#D8C5A5]/85 leading-relaxed line-clamp-2 flex-1">
          {product.shortDescription}
        </p>

        <div className="mt-4 pt-3 border-t border-[#D6C18A]/15 flex items-center justify-between gap-2 text-xs">
          <span className="text-[#D8C5A5]/80 tabular-nums">{product.portion}</span>
          <span className="font-medium text-[#D6C18A] tabular-nums">
            {product.priceLabel}
          </span>
        </div>

        {/* Direct Website Actions */}
        <div className="mt-3.5 grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => onSelect(product)}
            className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 min-h-[42px] text-xs font-medium tracking-[0.1em] uppercase rounded-xl border border-[#D6C18A]/40 text-[#F4EBDD] hover:border-[#D6C18A] hover:text-[#D6C18A] transition-colors whitespace-nowrap cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5" aria-hidden="true" />
            <span>View Details</span>
          </button>
          <button
            type="button"
            onClick={handleOrder}
            className={`inline-flex items-center justify-center gap-1.5 px-3 py-2.5 min-h-[42px] text-xs font-semibold tracking-[0.1em] uppercase rounded-xl transition-colors whitespace-nowrap cursor-pointer ${
              justAdded
                ? 'bg-[#F4EBDD] text-[#0B2118]'
                : 'bg-[#D6C18A] text-[#0B2118] hover:bg-[#F4EBDD]'
            }`}
          >
            {justAdded ? (
              <>
                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Added</span>
              </>
            ) : (
              <>
                <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Add to Bag</span>
              </>
            )}
          </button>
        </div>

        {/* Collect Directly (Website Order) or External Delivery Partners (Pure External Links) */}
        <div className="mt-2.5 grid grid-cols-3 gap-1.5">
          <button
            type="button"
            onClick={() => onCollectDirect(product)}
            className="inline-flex items-center justify-center gap-1 px-2 py-2.5 min-h-[40px] text-[10px] tracking-[0.08em] uppercase rounded-xl bg-[#153528]/90 border border-[#D6C18A]/25 text-[#D8C5A5] hover:border-[#D6C18A] hover:text-[#F4EBDD] transition-colors whitespace-nowrap cursor-pointer"
          >
            <Store className="w-3 h-3 text-[#D6C18A]" aria-hidden="true" />
            <span>Collect</span>
          </button>
          <a
            href={swiggyHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1 px-2 py-2.5 min-h-[40px] text-[10px] tracking-[0.08em] uppercase rounded-xl bg-[#153528]/90 border border-[#D6C18A]/25 text-[#D8C5A5] hover:border-[#D6C18A] hover:text-[#F4EBDD] transition-colors whitespace-nowrap"
          >
            <UtensilsCrossed className="w-3 h-3 text-[#D6C18A]" aria-hidden="true" />
            <span>Swiggy</span>
          </a>
          <a
            href={zomatoHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1 px-2 py-2.5 min-h-[40px] text-[10px] tracking-[0.08em] uppercase rounded-xl bg-[#153528]/90 border border-[#D6C18A]/25 text-[#D8C5A5] hover:border-[#D6C18A] hover:text-[#F4EBDD] transition-colors whitespace-nowrap"
          >
            <UtensilsCrossed className="w-3 h-3 text-[#D6C18A]" aria-hidden="true" />
            <span>Zomato</span>
          </a>
        </div>
      </div>
    </article>
  );
};

export const CollectionPage: React.FC<CollectionPageProps> = ({
  category,
  storeConfig,
  onSelectProduct,
  onAddToOrder,
  onCollectDirect,
  onNavigate,
}) => {
  const meta = COLLECTION_META[category];
  const products = BAKERY_PRODUCTS.filter((p) => p.category === category);
  const swiggyHref = getPartnerUrl('swiggy', storeConfig);
  const zomatoHref = getPartnerUrl('zomato', storeConfig);

  return (
    <section className="relative z-10 py-8 sm:py-12 px-4 sm:px-10">
      <div className="max-w-7xl mx-auto">
        {/* Header Card */}
        <div className="bg-[#0B2118]/78 border border-[#D6C18A]/25 rounded-2xl p-6 sm:p-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <p className="text-xs tracking-[0.26em] uppercase text-[#D6C18A]">
              {meta.eyebrow}
            </p>
            <h1 className="mt-2 font-display text-3xl sm:text-5xl font-normal text-[#F4EBDD]">
              {meta.title}
            </h1>
          </div>
          <p className="max-w-lg text-sm sm:text-base text-[#D8C5A5]/90 leading-relaxed">
            {meta.subtitle}
          </p>
        </div>

        {/* Gift Hamper Featured Layout vs Product Grid */}
        {category === 'gift-hampers' && products[0] ? (
          <div className="mt-8 bg-[#0B2118]/82 border border-[#D6C18A]/35 rounded-2xl p-5 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-7 relative min-h-[260px] sm:min-h-[380px] overflow-hidden rounded-xl bg-[#153528]">
              <img
                src={products[0].image}
                alt={products[0].name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="lg:col-span-5 flex flex-col justify-center">
              <p className="text-xs tracking-[0.22em] uppercase text-[#D6C18A]">
                {products[0].number} · {products[0].categoryLabel}
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl text-[#F4EBDD]">
                {products[0].name}
              </h2>
              <p className="mt-4 text-sm sm:text-base text-[#D8C5A5]/90 leading-relaxed">
                {products[0].longDescription}
              </p>
              <div className="mt-6 pt-4 border-t border-[#D6C18A]/20 flex items-center justify-between text-xs">
                <span className="text-[#D8C5A5]">{products[0].portion}</span>
                <span className="text-[#D6C18A] font-semibold">
                  {products[0].priceLabel}
                </span>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => onSelectProduct(products[0])}
                  className="px-4 py-3 min-h-[44px] text-xs font-medium tracking-[0.12em] uppercase rounded-xl border border-[#D6C18A]/45 text-[#F4EBDD] hover:border-[#D6C18A] cursor-pointer"
                >
                  View Details
                </button>
                <button
                  type="button"
                  onClick={() => onAddToOrder(products[0])}
                  className="px-4 py-3 min-h-[44px] text-xs font-semibold tracking-[0.12em] uppercase rounded-xl bg-[#D6C18A] text-[#0B2118] hover:bg-[#F4EBDD] cursor-pointer"
                >
                  Add to Bag
                </button>
              </div>

              <div className="mt-3 grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => onCollectDirect(products[0])}
                  className="px-3 py-2.5 min-h-[42px] text-[11px] uppercase tracking-[0.1em] rounded-xl bg-[#153528] border border-[#D6C18A]/30 text-[#F4EBDD] hover:border-[#D6C18A] cursor-pointer"
                >
                  Collect
                </button>
                <a
                  href={swiggyHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-3 py-2.5 min-h-[42px] text-[11px] uppercase tracking-[0.1em] rounded-xl bg-[#153528] border border-[#D6C18A]/30 text-[#F4EBDD] hover:border-[#D6C18A]"
                >
                  Swiggy
                </a>
                <a
                  href={zomatoHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-3 py-2.5 min-h-[42px] text-[11px] uppercase tracking-[0.1em] rounded-xl bg-[#153528] border border-[#D6C18A]/30 text-[#F4EBDD] hover:border-[#D6C18A]"
                >
                  Zomato
                </a>
              </div>
            </div>
          </div>
        ) : (
          <div
            className={`mt-8 grid grid-cols-1 sm:grid-cols-2 ${
              products.length === 2 ? 'lg:grid-cols-2' : 'lg:grid-cols-3'
            } gap-5 sm:gap-7`}
          >
            {products.map((product) => (
              <RoundedProductCard
                key={product.id}
                product={product}
                storeConfig={storeConfig}
                onSelect={onSelectProduct}
                onOrder={onAddToOrder}
                onCollectDirect={onCollectDirect}
              />
            ))}
          </div>
        )}

        {/* Next Page Action */}
        <div className="mt-10 flex justify-end">
          <button
            type="button"
            onClick={() => onNavigate(meta.nextPage)}
            className="px-5 py-3 min-h-[44px] text-xs font-semibold tracking-[0.16em] uppercase rounded-xl bg-[#0B2118]/85 border border-[#D6C18A]/40 text-[#D6C18A] hover:bg-[#D6C18A] hover:text-[#0B2118] transition-colors cursor-pointer"
          >
            {meta.nextLabel}
          </button>
        </div>
      </div>
    </section>
  );
};
