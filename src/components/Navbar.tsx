import React, { useEffect, useState } from 'react';
import { Instagram, Menu, Phone, ShoppingBag, X } from 'lucide-react';
import {
  OFFICIAL_INSTAGRAM_URL,
  OFFICIAL_PHONE_DISPLAY,
  PAGES,
  PageId,
} from '../utils/ordering';

interface NavbarProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  totalItems: number;
  onOpenBag: () => void;
  instagramUrl?: string;
}

const TOP_LINKS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'our-story', label: 'Our Story' },
  { id: 'cheesecakes', label: 'Menu' },
  { id: 'promise', label: 'Promise' },
  { id: 'contact', label: 'Contact' },
];

export const Navbar: React.FC<NavbarProps> = ({
  activePage,
  onNavigate,
  totalItems,
  onOpenBag,
  instagramUrl = OFFICIAL_INSTAGRAM_URL,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleNav = (page: PageId) => {
    setMobileOpen(false);
    onNavigate(page);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-transparent">
      <div className="max-w-7xl mx-auto h-16 px-4 sm:px-8 flex items-center justify-between gap-3 sm:gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="font-display text-xl sm:text-2xl font-semibold tracking-[0.18em] text-[#D6C18A] hover:text-[#F4EBDD] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6C18A] rounded-lg drop-shadow"
        >
          LA FELICITÀ
        </button>

        {/* Zone 2: Clean Single-Line Nav Links (Desktop & Tablet) */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-xs font-medium tracking-[0.18em] uppercase text-[#F4EBDD]/90"
        >
          {TOP_LINKS.map((link) => {
            const isActive = activePage === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => handleNav(link.id)}
                className={`py-1 border-b transition-colors whitespace-nowrap shrink-0 cursor-pointer drop-shadow ${
                  isActive
                    ? 'text-[#D6C18A] border-[#D6C18A]'
                    : 'border-transparent hover:text-[#D6C18A] hover:border-[#D6C18A]/50'
                }`}
              >
                {link.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Instagram Icon + Order Action + Mobile Burger Trigger */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href={instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Follow La Felicità on Instagram"
            className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#0B2118]/65 border border-[#D6C18A]/35 text-[#D6C18A] hover:bg-[#D6C18A] hover:text-[#0B2118] transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6C18A]"
          >
            <Instagram className="w-4 h-4" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={onOpenBag}
            className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-2.5 min-h-[40px] text-xs font-semibold tracking-[0.14em] uppercase bg-[#D6C18A] text-[#0B2118] hover:bg-[#F4EBDD] transition-colors rounded-xl whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4EBDD]"
          >
            <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Order</span>
            <span className="tabular-nums font-bold">({totalItems})</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl bg-[#0B2118]/80 border border-[#D6C18A]/40 text-[#F4EBDD] hover:text-[#D6C18A] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Burger Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden mx-4 mt-1 bg-[#0B2118]/96 border border-[#D6C18A]/35 rounded-2xl p-3.5 shadow-2xl">
          <nav
            aria-label="Mobile navigation"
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
    </header>
  );
};
