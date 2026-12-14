/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { BakeryProduct } from './data/catalog';
import { BackgroundCinema } from './components/BackgroundCinema';
import { Navbar } from './components/Navbar';
import { PageSubNav } from './components/PageSubNav';
import { CinematicHomePage } from './components/CinematicHomePage';
import { OurStorySection } from './components/OurStorySection';
import { CollectionPage } from './components/CollectionPage';
import {
  ContactPage,
  OurPromisePage,
  SiteFooter,
} from './components/PromiseAndContactSection';
import { ProductDetailModal } from './components/ProductDetailModal';
import { OrderDrawer, OrderItem } from './components/OrderDrawer';
import {
  OrderNotificationBanner,
  OrderNotificationData,
} from './components/OrderNotificationBanner';
import {
  PAGES,
  PageId,
  PaymentMethod,
  StoreChannelsConfig,
  getInstagramUrl,
  loadStoreConfig,
  saveStoreConfig,
} from './utils/ordering';

const STORAGE_KEY = 'lafelicia_order_selection_v1';

function parseHashToPage(): PageId {
  const hash = window.location.hash.replace(/^#\/?/, '') as PageId;
  return PAGES.some((p) => p.id === hash) ? hash : 'home';
}

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(() => parseHashToPage());
  const [selectedProduct, setSelectedProduct] = useState<BakeryProduct | null>(
    null
  );
  const [isBagOpen, setIsBagOpen] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [storeConfig, setStoreConfig] = useState<StoreChannelsConfig>(() =>
    loadStoreConfig()
  );
  const [notification, setNotification] =
    useState<OrderNotificationData | null>(null);

  const [orderItems, setOrderItems] = useState<OrderItem[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as OrderItem[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(media.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    media.addEventListener('change', handler);
    return () => media.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      const next = parseHashToPage();
      setActivePage(next);
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(orderItems));
    } catch {
      // Ignore storage errors
    }
  }, [orderItems]);

  const navigateTo = useCallback((page: PageId) => {
    setActivePage(page);
    window.location.hash = `#/${page}`;
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  const addItemToBag = useCallback((product: BakeryProduct) => {
    setOrderItems((prev) => {
      const existing = prev.find((i) => i.product.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id
            ? { ...i, quantity: i.quantity + 1 }
            : i
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  }, []);

  const handleCollectDirect = useCallback(
    (product: BakeryProduct) => {
      addItemToBag(product);
      setIsBagOpen(true);
    },
    [addItemToBag]
  );

  // Order entry & notification happen ONLY when a client places an order directly through the website
  const handleDirectOrderPlaced = useCallback(
    (payload: {
      items: OrderItem[];
      whatsappUrl: string;
      paymentMethod: PaymentMethod;
      upiAmount?: string;
      upiReference?: string;
    }) => {
      setNotification({
        id: Date.now(),
        itemNames: payload.items.map((i) => `${i.quantity}x ${i.product.name}`),
        whatsappUrl: payload.whatsappUrl,
        paymentMethod: payload.paymentMethod,
        upiAmount: payload.upiAmount,
        upiReference: payload.upiReference,
      });
    },
    []
  );

  const handleUpdateQty = (productId: string, delta: number) => {
    setOrderItems((prev) =>
      prev
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (productId: string) => {
    setOrderItems((prev) => prev.filter((i) => i.product.id !== productId));
  };

  const handleUpdateStoreConfig = (next: StoreChannelsConfig) => {
    setStoreConfig(next);
    saveStoreConfig(next);
  };

  const totalItems = orderItems.reduce((sum, item) => sum + item.quantity, 0);
  const instagramUrl = getInstagramUrl(storeConfig);

  return (
    <div className="relative min-h-dvh text-[#F4EBDD] flex flex-col">
      {/* Seamless Full-Page Background Animation across hero and EVERY inside page */}
      <BackgroundCinema activePage={activePage} reducedMotion={reducedMotion} />

      {/* Transparent Navbar only on Hero landing page; removed on inside pages */}
      {activePage === 'home' && (
        <Navbar
          activePage={activePage}
          onNavigate={navigateTo}
          totalItems={totalItems}
          onOpenBag={() => setIsBagOpen(true)}
          instagramUrl={instagramUrl}
        />
      )}

      <main className="relative z-10 flex-1">
        {activePage !== 'home' && (
          <PageSubNav
            activePage={activePage}
            onNavigate={navigateTo}
            totalItems={totalItems}
            onOpenBag={() => setIsBagOpen(true)}
            instagramUrl={instagramUrl}
          />
        )}

        {activePage === 'home' && (
          <CinematicHomePage onNavigate={navigateTo} />
        )}

        {activePage === 'our-story' && (
          <OurStorySection onNavigate={navigateTo} />
        )}

        {(activePage === 'cheesecakes' ||
          activePage === 'desserts' ||
          activePage === 'bakery' ||
          activePage === 'whole-cakes' ||
          activePage === 'gift-hampers') && (
          <CollectionPage
            category={activePage}
            storeConfig={storeConfig}
            onSelectProduct={setSelectedProduct}
            onAddToOrder={addItemToBag}
            onCollectDirect={handleCollectDirect}
            onNavigate={navigateTo}
          />
        )}

        {activePage === 'promise' && (
          <OurPromisePage onNavigate={navigateTo} />
        )}

        {activePage === 'contact' && (
          <ContactPage
            storeConfig={storeConfig}
            onUpdateStoreConfig={handleUpdateStoreConfig}
            onOpenOrderBag={() => setIsBagOpen(true)}
          />
        )}
      </main>

      {activePage !== 'home' && (
        <SiteFooter onNavigate={navigateTo} instagramUrl={instagramUrl} />
      )}

      <ProductDetailModal
        product={selectedProduct}
        storeConfig={storeConfig}
        onClose={() => setSelectedProduct(null)}
        onAddToOrder={addItemToBag}
        onOrderDirectlyWithUpi={handleCollectDirect}
      />

      <OrderDrawer
        isOpen={isBagOpen}
        items={orderItems}
        storeConfig={storeConfig}
        onUpdateStoreConfig={handleUpdateStoreConfig}
        onClose={() => setIsBagOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClear={() => setOrderItems([])}
        onDirectOrderPlaced={handleDirectOrderPlaced}
      />

      <OrderNotificationBanner
        notification={notification}
        onDismiss={() => setNotification(null)}
      />
    </div>
  );
}
