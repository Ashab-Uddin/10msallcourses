'use client';

import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { HOMEPAGE_FAQ_ITEMS } from '../../lib/seo.ts';

export const HomeSeoOverviewSection: React.FC = () => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <section
      className="py-8 cv-auto"
      aria-labelledby="home-faq-heading"
    >
      <div className="wrap">
        <div className="glass-surface rounded-3xl p-5 sm:p-8 border border-rose-200/75 space-y-4">
          <div className="flex items-center gap-2">
            <HelpCircle className="w-4 h-4 text-[#B91C1C] shrink-0" aria-hidden="true" />
            <h2
              id="home-faq-heading"
              className="text-base sm:text-lg font-extrabold text-[#2A0F12]"
            >
              সাধারণ জিজ্ঞাসা (FAQ) — 10 Minute School All Courses
            </h2>
          </div>

          <div className="space-y-2.5">
            {HOMEPAGE_FAQ_ITEMS.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={faq.question}
                  className="rounded-2xl bg-white/75 border border-rose-100/90 px-4 py-3 transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-3 text-left cursor-pointer"
                  >
                    <span className="text-xs sm:text-sm font-bold text-[#2A0F12]">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#B91C1C] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  <div
                    hidden={!isOpen}
                    className={
                      isOpen
                        ? 'pt-2 text-xs sm:text-sm text-[#5A3A3D] leading-relaxed'
                        : 'hidden'
                    }
                  >
                    {faq.answer}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
