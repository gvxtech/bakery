import React from 'react';
import { ArrowRight } from 'lucide-react';
import { PageId } from '../utils/ordering';

interface CinematicHomePageProps {
  onNavigate: (page: PageId) => void;
}

export const CinematicHomePage: React.FC<CinematicHomePageProps> = ({
  onNavigate,
}) => {
  return (
    <section className="relative w-full min-h-dvh flex flex-col items-center justify-end pb-12 sm:pb-16 px-4 sm:px-6 overflow-hidden">
      <div className="flex items-center justify-center">
        <button
          type="button"
          onClick={() => onNavigate('cheesecakes')}
          className="inline-flex items-center gap-2.5 px-7 py-3.5 min-h-[48px] text-xs sm:text-sm font-semibold tracking-[0.18em] uppercase rounded-xl bg-[#D6C18A] text-[#0B2118] hover:bg-[#F4EBDD] transition-colors cursor-pointer shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4EBDD]"
        >
          <span>Explore Menu</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
};
