'use client';

import React from 'react';
import { HistorySection } from '../../components/HistorySection';
import { useApp } from '../../context/LanguageContext';
import Link from 'next/link';
import { ArrowLeft, Users, Sparkles } from 'lucide-react';

export default function HistoryPage() {
  const { lang } = useApp();

  return (
    <div className="py-6 transition-colors duration-200">
      {/* Breadcrumb / Page Header Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-4">
        <div className="flex items-center justify-between flex-wrap gap-3 pb-4 border-b border-[#E8DFC8] dark:border-[#33261F]">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#7A695B] dark:text-[#A8988B] hover:text-[#8B1E13] dark:hover:text-[#E5A93C] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{lang === 'bg' ? 'Към начална страница' : 'Back to Home'}</span>
          </Link>

          <div className="flex items-center gap-2 text-xs font-semibold text-[#8B1E13] dark:text-[#E5A93C]">
            <span>{lang === 'bg' ? 'Основано: 1912 г. (Кара Хюсеин)' : 'Founded: 1912 (Kara Husein)'}</span>
          </div>
        </div>
      </div>

      <HistorySection lang={lang} />

      {/* Next related sections footer banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="bg-[#F4ECE1] dark:bg-[#1E1714] rounded-xl p-6 md:p-8 border border-[#E0D3C1] dark:border-[#382B23] flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="font-serif text-xl font-bold text-[#2D241E] dark:text-[#F2ECE4] mb-2">
              {lang === 'bg' ? 'Продължете да разглеждате' : 'Continue Exploring'}
            </h3>
            <p className="text-sm text-[#635345] dark:text-[#BDB0A4]">
              {lang === 'bg'
                ? 'Запознайте се с нашите 5 самодейни състава и 11-те съхранени живи обичая на село Чернево.'
                : 'Explore our 5 active folk collectives and 11 preserved authentic customs.'}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/kolektivi"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#8B1E13] dark:bg-[#9E2317] text-white text-sm font-semibold hover:bg-[#72170D] dark:hover:bg-[#8B1E13] transition-colors shadow-sm"
            >
              <Users className="w-4 h-4" />
              <span>{lang === 'bg' ? 'Самодейни колективи' : 'Collectives'}</span>
            </Link>
            <Link
              href="/traditsii"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#FAF8F5] dark:bg-[#281D17] border border-[#D99B26] text-[#2D241E] dark:text-[#F2ECE4] text-sm font-semibold hover:bg-white dark:hover:bg-[#33261F] transition-colors"
            >
              <Sparkles className="w-4 h-4 text-[#D99B26]" />
              <span>{lang === 'bg' ? '11-те Традиции' : '11 Traditions'}</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
