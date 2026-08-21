'use client';

import React from 'react';
import { DocumentsSection } from '../../components/DocumentsSection';
import { useApp } from '../../context/LanguageContext';
import Link from 'next/link';
import { ArrowLeft, Landmark, Calendar, MapPin } from 'lucide-react';

export default function DocumentsPage() {
  const { lang, openDocModal } = useApp();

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
            <span>{lang === 'bg' ? 'Регистър в МК № 1307' : 'Ministry Registry No. 1307'}</span>
          </div>
        </div>
      </div>

      <DocumentsSection lang={lang} onOpenDocModal={openDocModal} />

      {/* Next related sections footer banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="bg-[#F4ECE1] dark:bg-[#1E1714] rounded-xl p-6 md:p-8 border border-[#E0D3C1] dark:border-[#382B23] flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="font-serif text-xl font-bold text-[#2D241E] dark:text-[#F2ECE4] mb-2">
              {lang === 'bg' ? 'Свържете се с читалищното ръководство' : 'Contact Chitalishte Management'}
            </h3>
            <p className="text-sm text-[#635345] dark:text-[#BDB0A4]">
              {lang === 'bg'
                ? 'Имате въпроси за членство, документи, дарения или събития? Изпратете официално запитване.'
                : 'Have questions regarding membership, documents, donations, or events? Send us a direct message.'}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/kontakti"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#8B1E13] dark:bg-[#9E2317] text-white text-sm font-semibold hover:bg-[#72170D] dark:hover:bg-[#8B1E13] transition-colors shadow-sm"
            >
              <MapPin className="w-4 h-4" />
              <span>{lang === 'bg' ? 'Контакти и адрес' : 'Contacts & Address'}</span>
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
