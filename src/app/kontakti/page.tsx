'use client';

import React from 'react';
import { ContactSection } from '../../components/ContactSection';
import { HallFacilitiesSection } from '../../components/HallFacilitiesSection';
import { useApp } from '../../context/LanguageContext';
import Link from 'next/link';
import { ArrowLeft, Landmark, Users, BookOpen } from 'lucide-react';

export default function ContactsPage() {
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

          <div className="flex items-center gap-2 text-xs font-bold text-[#8B1E13] dark:text-[#E5A93C] bg-[#F4ECE1] dark:bg-[#281D17] px-3 py-1.5 rounded-full border border-[#E0D3C1] dark:border-[#423126]">
            <Landmark className="w-3.5 h-3.5 text-[#D99B26]" />
            <span>{lang === 'bg' ? 'с. Чернево, ул. „Централна“ № 1' : 'Chernevo, 1 Tsentralna Str.'}</span>
          </div>
        </div>
      </div>

      <HallFacilitiesSection lang={lang} />

      <ContactSection lang={lang} />

      {/* Next related sections footer banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="bg-[#F4ECE1] dark:bg-[#1E1714] rounded-xl p-6 md:p-8 border border-[#E0D3C1] dark:border-[#382B23] flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="font-serif text-xl font-bold text-[#2D241E] dark:text-[#F2ECE4] mb-2">
              {lang === 'bg' ? 'Включете се в читалищния живот' : 'Join Our Community Life'}
            </h3>
            <p className="text-sm text-[#635345] dark:text-[#BDB0A4]">
              {lang === 'bg'
                ? 'Станете част от нашите самодейни групи, посетете библиотеката или станете наш читалищен дарител.'
                : 'Join our amateur performance groups, visit the library, or become a community patron.'}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/kolektivi"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#8B1E13] dark:bg-[#9E2317] text-white text-sm font-semibold hover:bg-[#72170D] dark:hover:bg-[#8B1E13] transition-colors shadow-sm"
            >
              <Users className="w-4 h-4" />
              <span>{lang === 'bg' ? 'Самодейни състави' : 'Folk Collectives'}</span>
            </Link>
            <Link
              href="/biblioteka"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#FAF8F5] dark:bg-[#281D17] border border-[#D99B26] text-[#2D241E] dark:text-[#F2ECE4] text-sm font-semibold hover:bg-white dark:hover:bg-[#33261F] transition-colors"
            >
              <BookOpen className="w-4 h-4 text-[#D99B26]" />
              <span>{lang === 'bg' ? 'Библиотека' : 'Library'}</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
