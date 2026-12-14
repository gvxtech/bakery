import React, { useEffect, useState } from 'react';
import { Instagram, Menu, Phone, ShoppingBag, X } from 'lucide-react';
import {
  OFFICIAL_INSTAGRAM_URL,
  OFFICIAL_PHONE_DISPLAY,
  PAGES,
  PageId,
} from '../utils/ordering';

interface PageSubNavProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  totalItems: number;
  onOpenBag: () => void;
  instagramUrl?: string;
}

export const PageSubNav: React.FC<PageSubNavProps> = ({
  activePage,
  onNavigate,
  totalItems,
  onOpenBag,
  instagramUrl = OFFICIAL_INSTAGRAM_URL,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [activePage]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const currentMeta = PAGES.find((p) => p.id === activePage) ?? PAGES[1];

  const handleNav = (page: PageId) => {
    setMobileOpen(false);
    onNavigate(page);
  };

  return (
    <div className="pt-4 sm:pt-5 pb-2 px-4 sm:px-8 relative z-30">
      <div className="max-w-7xl mx-auto">
        {/* Desktop & Tablet Section Bar (replaces hero top navbar inside sections) */}
        <div
          role="navigation"
          aria-label="Section pages"
          className="hidden md:flex items-center justify-between gap-2 bg-[#0B2118]/88 border border-[#D6C18A]/25 rounded-2xl p-2"
        >
          <div className="flex items-center gap-1.5 overflow-x-auto flex-1 min-w-0">
            {PAGES.map((page) => {
              const active = page.id === activePage;
              return (
                <button
                  key={page.id}
                  type="button"
                  onClick={() => handleNav(page.id)}
                  className={`px-3.5 py-2.5 min-h-[40px] text-xs tracking-[0.12em] uppercase rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#D6C18A] text-[#0B2118] font-semibold'
                      : 'text-[#D8C5A5]/85 hover:text-[#F4EBDD] hover:bg-[#153528]/70'
                  }`}
                >
                  {page.shortLabel}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow La Felicità on Instagram"
              className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#153528] border border-[#D6C18A]/30 text-[#D6C18A] hover:bg-[#D6C18A] hover:text-[#0B2118] transition-colors shrink-0"
            >
              <Instagram className="w-4 h-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={onOpenBag}
              className="inline-flex items-center gap-2 px-3.5 py-2.5 min-h-[40px] text-xs font-semibold tracking-[0.12em] uppercase bg-[#D6C18A] text-[#0B2118] hover:bg-[#F4EBDD] transition-colors rounded-xl whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Order</span>
              <span className="tabular-nums font-bold">({totalItems})</span>
            </button>
          </div>
        </div>

        {/* Mobile Burger Header inside every sub-page */}
        <div className="md:hidden">
          <div className="flex items-center justify-between gap-2 bg-[#0B2118]/90 border border-[#D6C18A]/30 rounded-2xl p-2">
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-[#153528] border border-[#D6C18A]/35 text-[#F4EBDD] hover:text-[#D6C18A] transition-colors shrink-0 cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

            <button
              type="button"
              onClick={() => handleNav('home')}
              className="flex-1 min-w-0 text-center px-2 py-1 cursor-pointer"
            >
              <span className="block font-display text-base tracking-[0.16em] text-[#D6C18A] truncate">
                LA FELICITÀ
              </span>
              <span className="block text-[10px] tracking-[0.16em] uppercase text-[#D8C5A5]/80 truncate">
                {currentMeta.shortLabel}
              </span>
            </button>

            <div className="flex items-center gap-1.5 shrink-0">
              <a
                href={instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow La Felicità on Instagram"
                className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#153528] border border-[#D6C18A]/30 text-[#D6C18A] hover:bg-[#D6C18A] hover:text-[#0B2118] transition-colors"
              >
                <Instagram className="w-4 h-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onOpenBag}
                aria-label={`Open website order bag (${totalItems} items)`}
                className="inline-flex items-center gap-1.5 px-3 py-2.5 min-h-[42px] text-xs font-semibold tracking-[0.1em] uppercase bg-[#D6C18A] text-[#0B2118] hover:bg-[#F4EBDD] transition-colors rounded-xl whitespace-nowrap cursor-pointer"
              >
                <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="tabular-nums font-bold">({totalItems})</span>
              </button>
            </div>
          </div>

          {mobileOpen && (
            <div className="mt-2 bg-[#0B2118]/96 border border-[#D6C18A]/35 rounded-2xl p-3.5 shadow-2xl">
              <nav
                aria-label="Mobile section navigation"
                className="grid grid-cols-2 gap-1.5"
              >
                {PAGES.map((page) => {
                  const active = page.id === activePage;
                  return (
                    <button
                      key={page.id}
                      type="button"
                      onClick={() => handleNav(page.id)}
                      className={`px-3 py-3 min-h-[44px] text-left text-xs tracking-[0.12em] uppercase rounded-xl transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#D6C18A] text-[#0B2118] font-semibold'
                          : 'text-[#F4EBDD]/90 hover:bg-[#153528]'
                      }`}
                    >
                      {page.label}
                    </button>
                  );
                })}
              </nav>

              <div className="mt-3 pt-3 border-t border-[#D6C18A]/20 grid grid-cols-2 gap-2">
                <a
                  href={`tel:${OFFICIAL_PHONE_DISPLAY}`}
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center justify-center gap-2 px-3 py-2.5 min-h-[44px] text-xs font-medium tracking-[0.1em] uppercase rounded-xl bg-[#153528] border border-[#D6C18A]/35 text-[#F4EBDD]"
                >
                  <Phone className="w-3.5 h-3.5 text-[#D6C18A]" aria-hidden="true" />
                  <span>Call Bakery</span>
                </a>
                <a
                  href={instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center justify-center gap-2 px-3 py-2.5 min-h-[44px] text-xs font-medium tracking-[0.1em] uppercase rounded-xl bg-[#153528] border border-[#D6C18A]/35 text-[#F4EBDD]"
                >
                  <Instagram className="w-3.5 h-3.5 text-[#D6C18A]" aria-hidden="true" />
                  <span>Instagram</span>
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
