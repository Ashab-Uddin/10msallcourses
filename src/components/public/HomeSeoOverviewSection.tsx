'use client';

import React, { useState } from 'react';
import {
  Award,
  BookOpen,
  ChevronDown,
  ChevronRight,
  Compass,
  GraduationCap,
  HelpCircle,
  Languages,
  ShoppingBag,
  Sparkles,
} from 'lucide-react';
import { HOMEPAGE_FAQ_ITEMS } from '../../lib/seo.ts';

interface HomeSeoOverviewSectionProps {
  onNavigate: (path: string) => void;
}

interface DirectoryHubItem {
  id: string;
  href: string;
  title: string;
  subtitle: string;
  badge: string;
  icon: React.ComponentType<{ className?: string }>;
  subLinks?: Array<{ label: string; href: string }>;
}

const DIRECTORY_HUB_ITEMS: DirectoryHubItem[] = [
  {
    id: 'online-batch',
    href: '/online-batch',
    title: 'একাডেমিক অনলাইন ব্যাচ (Class 6–10 & HSC)',
    subtitle:
      '৬ষ্ঠ থেকে দ্বাদশ শ্রেণির লাইভ ক্লাস, মাস্টারবুক, ডেইলি ও মান্থলি এক্সামসহ পূর্ণাঙ্গ প্রস্তুতি।',
    badge: 'অনলাইন ব্যাচ',
    icon: GraduationCap,
    subLinks: [
      { label: 'Class 6', href: '/class-6' },
      { label: 'Class 7', href: '/class-7' },
      { label: 'Class 8', href: '/class-8' },
      { label: 'Class 9 (SSC 29)', href: '/class-9' },
    ],
  },
  {
    id: 'hsc-27',
    href: '/hsc/hsc-27',
    title: 'HSC 27 ও HSC 28 অনলাইন ব্যাচ',
    subtitle:
      'বিজ্ঞান, মানবিক, ব্যবসায় শিক্ষা ও BEI বিভাগের বিষয়ভিত্তিক পূর্ণাঙ্গ সিলেবাস ও টেস্ট পেপার সলভ।',
    badge: 'HSC ব্যাচ',
    icon: BookOpen,
    subLinks: [
      { label: 'HSC 27', href: '/hsc/hsc-27' },
      { label: 'HSC 26', href: '/hsc/hsc-26' },
      { label: 'HSC সব প্রোগ্রাম', href: '/programs/hsc-28' },
    ],
  },
  {
    id: 'ssc',
    href: '/ssc/ssc-27',
    title: 'SSC 27, SSC 28 ও Class 10 ব্যাচ',
    subtitle:
      'বোর্ড পরীক্ষার জন্য অধ্যায়ভিত্তিক লাইভ ক্লাস, CQ/MCQ অনুশীলন এবং চূড়ান্ত মডেল টেস্ট।',
    badge: 'SSC ও ক্লাস ১০',
    icon: Sparkles,
    subLinks: [
      { label: 'SSC 27', href: '/ssc/ssc-27' },
      { label: 'SSC 28', href: '/ssc/ssc-28' },
      { label: 'Class 6–12 সবগুলো', href: '/programs/class-6-12' },
    ],
  },
  {
    id: 'admission',
    href: '/programs/admission',
    title: 'বিশ্ববিদ্যালয়, মেডিকেল ও ইঞ্জিনিয়ারিং এডমিশন',
    subtitle:
      'ঢাকা বিশ্ববিদ্যালয়, গুচ্ছ, মেডিকেল ও বুয়েট-ইঞ্জিনিয়ারিং ভর্তি পরীক্ষার পূর্ণাঙ্গ ব্যাচ ও প্রশ্নব্যাংক।',
    badge: 'ভর্তি প্রস্তুতি',
    icon: Award,
  },
  {
    id: 'language-skills',
    href: '/language-learning',
    title: 'Spoken English, IELTS ও ক্যারিয়ার স্কিলস',
    subtitle:
      'ঘরে বসে Spoken English, IELTS Complete, ফ্রিল্যান্সিং ও প্রফেশনাল আইটি স্কিল ডেভেলপমেন্ট কোর্স।',
    badge: 'ভাষা ও স্কিলস',
    icon: Languages,
    subLinks: [
      { label: 'Spoken ও IELTS', href: '/language-learning' },
      { label: 'Skills ও IT', href: '/skills' },
      { label: 'ফ্রি কোর্স', href: '/free-course' },
    ],
  },
  {
    id: 'bookstore',
    href: '/books',
    title: '10MS বুক স্টোর — মাস্টারবুক ও গাইড বই',
    subtitle:
      'HSC, SSC, অষ্টম, ৭ম ও ৬ষ্ঠ শ্রেণির অফিশিয়াল প্রিন্টেড মাস্টারবুক ও প্রয়োজনীয় শিক্ষাউপকরণ।',
    badge: 'বুক স্টোর',
    icon: ShoppingBag,
  },
];

export const HomeSeoOverviewSection: React.FC<HomeSeoOverviewSectionProps> = ({
  onNavigate,
}) => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const handleLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0
    ) {
      return;
    }
    event.preventDefault();
    onNavigate(href);
  };

  return (
    <section
      className="py-8 cv-auto"
      aria-labelledby="home-seo-overview-heading"
    >
      <div className="wrap">
        <div className="glass-surface rounded-3xl p-5 sm:p-8 border border-rose-200/75 space-y-7">
          {/* Brand Summary & Keyword-Rich Overview */}
          <div className="space-y-2.5 max-w-4xl">
            <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#B91C1C]">
              <Compass className="w-4 h-4 text-[#E22B2B]" aria-hidden="true" />
              <span>10 Minute School All Courses · সম্পূর্ণ কোর্স ডিরেক্টরি</span>
            </div>
            <h2
              id="home-seo-overview-heading"
              className="text-xl sm:text-2xl lg:text-3xl font-black text-[#2A0F12] leading-snug"
            >
              10 Minute School All Courses — HSC, SSC, Class 6–10, Admission ও Skills কোর্স
            </h2>
            <p className="text-xs sm:text-sm text-[#5A3A3D] leading-relaxed">
              <strong>10 Minute School All Courses</strong> (10msallcourses.com)-এ
              ১০ মিনিট স্কুলের Class 6, Class 7, Class 8, Class 9 (SSC 29), SSC 27/28,
              HSC 27 ও HSC 28 অনলাইন ব্যাচ, ভার্সিটি ও মেডিকেল এডমিশন, Spoken English,
              IELTS, ফ্রি কোর্স এবং 10MS বুক স্টোরের সকল প্রোগ্রাম সর্বোচ্চ ডিসকাউন্টে একসাথে পাবেন।
            </p>
          </div>

          {/* Crawl-Friendly Internal Program Links */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4">
            {DIRECTORY_HUB_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.id}
                  className="glass-card rounded-2xl p-4 border border-white/80 hover:border-rose-300/90 transition-all flex flex-col justify-between gap-3"
                >
                  <a
                    href={item.href}
                    onClick={(e) => handleLinkClick(e, item.href)}
                    className="group flex items-start gap-3 text-left"
                  >
                    <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-rose-50 to-red-100/90 border border-rose-200/80 text-[#E22B2B] flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" />
                    </span>
                    <div className="min-w-0 flex-1 space-y-1">
                      <span className="inline-block text-[10.5px] font-bold text-[#B91C1C]">
                        {item.badge}
                      </span>
                      <h3 className="text-sm font-extrabold text-[#2A0F12] group-hover:text-[#B91C1C] transition-colors flex items-center justify-between gap-1">
                        <span className="leading-snug">{item.title}</span>
                        <ChevronRight
                          className="w-4 h-4 shrink-0 text-[#B91C1C] transition-transform group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </h3>
                      <p className="text-xs text-[#6B4C4F] leading-relaxed">
                        {item.subtitle}
                      </p>
                    </div>
                  </a>

                  {item.subLinks && item.subLinks.length > 0 && (
                    <div className="pt-2.5 border-t border-rose-100/90 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[11px] font-bold text-[#991B1B]">
                      {item.subLinks.map((sub) => (
                        <a
                          key={sub.href}
                          href={sub.href}
                          onClick={(e) => handleLinkClick(e, sub.href)}
                          className="hover:underline hover:text-[#E22B2B] transition-colors"
                        >
                          {sub.label}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* FAQ Accordion (Synced with Homepage FAQPage JSON-LD) */}
          <div className="pt-2 border-t border-rose-200/70 space-y-3.5">
            <div className="flex items-center gap-2">
              <HelpCircle className="w-4 h-4 text-[#B91C1C] shrink-0" aria-hidden="true" />
              <h3 className="text-base sm:text-lg font-extrabold text-[#2A0F12]">
                সাধারণ জিজ্ঞাসা (FAQ) — 10 Minute School All Courses
              </h3>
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
      </div>
    </section>
  );
};
