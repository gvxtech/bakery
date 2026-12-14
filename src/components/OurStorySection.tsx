import React from 'react';
import { ArrowRight } from 'lucide-react';
import wheatFlourImg from '../assets/stills/wheat_flour.webp';
import butterPastryImg from '../assets/stills/butter_pastry.webp';
import breadHeroImg from '../assets/stills/bread_hero.webp';
import { PageId } from '../utils/ordering';

const STORY_PILLARS = [
  {
    index: '01',
    title: 'Golden Wheat & Flour',
    caption:
      'Stone-milled flour and sunlit grain falling gently onto cultured butter pastry.',
    image: wheatFlourImg,
    alt: 'Golden wheat grains and fine flour falling onto artisan pastry layers',
  },
  {
    index: '02',
    title: 'Slow-Cultured Craft',
    caption:
      'Patience in every knead, fold, and gentle water-bath bake for unforgettable texture.',
    image: butterPastryImg,
    alt: 'Warm cultured butter melting over freshly baked laminated pastry layers',
  },
  {
    index: '03',
    title: 'From Oven to Table',
    caption:
      'Blistered sourdough crusts and delicate desserts meant to be shared with love.',
    image: breadHeroImg,
    alt: 'Handcrafted artisan sourdough loaf illuminated by warm golden light',
  },
];

interface OurStorySectionProps {
  onNavigate: (page: PageId) => void;
}

export const OurStorySection: React.FC<OurStorySectionProps> = ({
  onNavigate,
}) => {
  return (
    <section className="relative z-10 py-12 sm:py-16 px-6 sm:px-10">
      <div className="max-w-7xl mx-auto">
        <div className="bg-[#0B2118]/78 border border-[#D6C18A]/25 rounded-2xl p-8 sm:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
            <div className="lg:col-span-7">
              <p className="text-xs tracking-[0.28em] uppercase text-[#D6C18A] font-medium">
                Our Story
              </p>
              <h1 className="mt-3 font-display text-4xl sm:text-5xl lg:text-6xl font-normal tracking-[0.02em] text-[#F4EBDD] leading-[1.08]">
                The Art of Homemade Happiness
              </h1>
            </div>
            <div className="lg:col-span-5">
              <p className="text-base sm:text-lg text-[#D8C5A5] leading-relaxed font-light">
                Every creation begins with carefully chosen ingredients, a
                passion for baking and a love for bringing people together.
              </p>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-7">
            {STORY_PILLARS.map((item) => (
              <article
                key={item.index}
                className="group flex flex-col bg-[#153528]/70 border border-[#D6C18A]/20 rounded-2xl p-4"
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-[#0B2118]">
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#0B2118]/65 via-transparent to-transparent"
                  />
                </div>

                <div className="mt-5 px-1 flex items-baseline gap-3">
                  <span className="text-xs font-mono tabular-nums text-[#D6C18A]">
                    {item.index}
                  </span>
                  <span aria-hidden="true" className="text-[#B69B62]/50">
                    ·
                  </span>
                  <h2 className="font-display text-2xl font-medium text-[#F4EBDD]">
                    {item.title}
                  </h2>
                </div>
                <p className="mt-2 px-1 pb-2 text-sm text-[#D8C5A5]/90 leading-relaxed">
                  {item.caption}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-[#D8C5A5]/80">
              Continue into our nine signature cheesecakes and European dessert
              creations.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('cheesecakes')}
              className="inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold tracking-[0.16em] uppercase rounded-xl bg-[#D6C18A] text-[#0B2118] hover:bg-[#F4EBDD] transition-colors cursor-pointer"
            >
              <span>Explore Signature Cheesecakes</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
