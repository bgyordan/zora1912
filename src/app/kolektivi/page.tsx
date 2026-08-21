'use client';

import React from 'react';
import { EnsemblesSection } from '../../components/EnsemblesSection';
import { useApp } from '../../context/LanguageContext';
import Link from 'next/link';
import { ArrowLeft, UserPlus, Sparkles, Calendar } from 'lucide-react';

export default function EnsemblesPage() {
  const { lang, openJoinModal } = useApp();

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

          <button
            type="button"
            onClick={() => openJoinModal()}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-[#8B1E13] dark:bg-[#9E2317] text-white text-xs font-bold shadow-sm hover:bg-[#72170D] dark:hover:bg-[#8B1E13] transition-colors"
          >
            <UserPlus className="w-3.5 h-3.5" />
            <span>{lang === 'bg' ? 'Онлайн записване в колектив' : 'Join a Collective'}</span>
          </button>
        </div>
      </div>

      <EnsemblesSection lang={lang} onOpenJoinModal={openJoinModal} />

      {/* Next related sections footer banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="bg-[#F4ECE1] dark:bg-[#1E1714] rounded-xl p-6 md:p-8 border border-[#E0D3C1] dark:border-[#382B23] flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="font-serif text-xl font-bold text-[#2D241E] dark:text-[#F2ECE4] mb-2">
              {lang === 'bg' ? 'Участия в обичаи и фестивали' : 'Customs & Events'}
            </h3>
            <p className="text-sm text-[#635345] dark:text-[#BDB0A4]">
              {lang === 'bg'
                ? 'Вижте 11-те съхранени автентични обичая, в които нашите състави оживяват традицията.'
                : 'See the 11 living traditions in which our amateur groups keep the flame alive.'}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/traditsii"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#8B1E13] dark:bg-[#9E2317] text-white text-sm font-semibold hover:bg-[#72170D] dark:hover:bg-[#8B1E13] transition-colors shadow-sm"
            >
              <Sparkles className="w-4 h-4" />
              <span>{lang === 'bg' ? '11-те Традиции' : '11 Traditions'}</span>
            </Link>
            <Link
              href="/kalendar"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#FAF8F5] dark:bg-[#281D17] border border-[#D99B26] text-[#2D241E] dark:text-[#F2ECE4] text-sm font-semibold hover:bg-white dark:hover:bg-[#33261F] transition-colors"
            >
              <Calendar className="w-4 h-4 text-[#D99B26]" />
              <span>{lang === 'bg' ? 'Културен календар' : 'Calendar'}</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
