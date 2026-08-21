'use client';

import React from 'react';
import Link from 'next/link';
import { Landmark, Phone, Mail, MapPin, ArrowUp } from 'lucide-react';
import { Language } from '../types';
import { CHITALISHTE_INFO } from '../data/chitalishteData';
import { useApp } from '../context/LanguageContext';

export const Footer: React.FC = () => {
  const { lang } = useApp();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#1C1613] text-[#E5DAC8] border-t border-[#3A2F29] relative">
      {/* Decorative Shevitsa accent border */}
      <div className="shevitsa-border w-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
          {/* Institution Column */}
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#8B1E13] border border-[#D99B26] flex items-center justify-center text-white font-serif font-bold text-base">
                1912
              </div>
              <div>
                <h3 className="font-serif text-lg font-bold text-white leading-tight">
                  {lang === 'bg' ? 'НЧ „Зора-1912“' : 'CC "Zora-1912"'}
                </h3>
                <span className="text-xs text-[#B8ACA1]">
                  {lang === 'bg' ? 'село Чернево, общ. Суворово' : 'Chernevo Village, Varna'}
                </span>
              </div>
            </div>
            <p className="text-xs text-[#A8988B] leading-relaxed">
              {lang === 'bg'
                ? 'Духовно огнище и пазител на българските народни традиции, песенен фолклор, библиотека и етнографска сбирка от 1912 година.'
                : 'Center of enlightenment safeguarding Bulgarian folk customs, choral singing, library collections, and village heritage since 1912.'}
            </p>
            <div className="inline-block text-xs font-semibold px-2.5 py-1 rounded bg-[#2D231E] border border-[#4A3C34] text-[#D99B26]">
              {lang === 'bg' ? `Рег. № ${CHITALISHTE_INFO.regNumber} в Министерство на културата` : `Register No. ${CHITALISHTE_INFO.regNumber}`}
            </div>
          </div>

          {/* Navigation links */}
          <div>
            <h4 className="font-serif font-bold text-white text-sm uppercase tracking-wider mb-4 border-b border-[#3A2F29] pb-2">
              {lang === 'bg' ? 'Страници на портала' : 'Portal Pages'}
            </h4>
            <ul className="space-y-2 text-xs text-[#C5B7A9]">
              <li>
                <Link href="/istoriya" className="hover:text-[#D99B26] transition-colors">
                  {lang === 'bg' ? 'История и летопис от 1912 г.' : 'History Since 1912'}
                </Link>
              </li>
              <li>
                <Link href="/kolektivi" className="hover:text-[#D99B26] transition-colors">
                  {lang === 'bg' ? '5-те активни самодейни състава' : '5 Amateur Collectives'}
                </Link>
              </li>
              <li>
                <Link href="/traditsii" className="hover:text-[#D99B26] transition-colors">
                  {lang === 'bg' ? '11 живи автентични обичая' : '11 Living Customs'}
                </Link>
              </li>
              <li>
                <Link href="/muzey" className="hover:text-[#D99B26] transition-colors">
                  {lang === 'bg' ? 'Музейна сбирка (от 1969 г.)' : 'Museum Collection (1969)'}
                </Link>
              </li>
              <li>
                <Link href="/biblioteka" className="hover:text-[#D99B26] transition-colors">
                  {lang === 'bg' ? 'Библиотека и читалня' : 'Library & Reading Room'}
                </Link>
              </li>
              <li>
                <Link href="/dokumenti" className="hover:text-[#D99B26] transition-colors">
                  {lang === 'bg' ? 'Официални документи и регистър' : 'Official Documents'}
                </Link>
              </li>
              <li>
                <Link href="/kalendar" className="hover:text-[#D99B26] transition-colors">
                  {lang === 'bg' ? 'Културен календар' : 'Cultural Calendar'}
                </Link>
              </li>
            </ul>
          </div>

          {/* 11 Customs Quick Mention */}
          <div>
            <h4 className="font-serif font-bold text-white text-sm uppercase tracking-wider mb-4 border-b border-[#3A2F29] pb-2">
              {lang === 'bg' ? 'Съхранени обичаи' : 'Living Customs'}
            </h4>
            <div className="grid grid-cols-1 gap-1.5 text-xs text-[#B8ACA1]">
              <Link href="/traditsii" className="hover:text-[#D99B26]">
                • Васильовден – „На алая“ (Кукери)
              </Link>
              <Link href="/traditsii" className="hover:text-[#D99B26]">
                • Бабинден • Трифон Зарезан
              </Link>
              <Link href="/traditsii" className="hover:text-[#D99B26]">
                • Сирни Заговезни („На бабуната“)
              </Link>
              <Link href="/traditsii" className="hover:text-[#D99B26]">
                • Лазаруване • Великден
              </Link>
              <Link href="/traditsii" className="hover:text-[#D99B26]">
                • Гергьовден (Празник на селото)
              </Link>
              <Link href="/traditsii" className="hover:text-[#D99B26]">
                • Коледуване (Бъдни вечер)
              </Link>
            </div>
          </div>

          {/* Contact Fast Info */}
          <div>
            <h4 className="font-serif font-bold text-white text-sm uppercase tracking-wider mb-4 border-b border-[#3A2F29] pb-2">
              {lang === 'bg' ? 'Контакти и адрес' : 'Contact & Address'}
            </h4>
            <div className="space-y-2.5 text-xs text-[#C5B7A9]">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#C44330] flex-shrink-0 mt-0.5" />
                <span>{lang === 'bg' ? CHITALISHTE_INFO.addressBg : CHITALISHTE_INFO.addressEn}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#D99B26] flex-shrink-0" />
                <a href={`tel:${CHITALISHTE_INFO.phone1}`} className="hover:text-white font-medium">
                  {CHITALISHTE_INFO.phone1}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#D99B26] flex-shrink-0" />
                <a href={`mailto:${CHITALISHTE_INFO.email}`} className="hover:text-white">
                  {CHITALISHTE_INFO.email}
                </a>
              </div>
              <div className="pt-2">
                <Link
                  href="/kontakti"
                  className="inline-block px-3 py-1.5 rounded bg-[#2D231E] border border-[#4A3C34] hover:border-[#D99B26] text-white text-xs font-semibold transition-colors"
                >
                  {lang === 'bg' ? 'Виж пълна информация →' : 'Full contact page →'}
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 border-t border-[#3A2F29] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#8A796D]">
          <p>
            © {new Date().getFullYear()} {CHITALISHTE_INFO.nameBg} с. Чернево. {lang === 'bg' ? 'Всички права запазени.' : 'All rights reserved.'}
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#2D231E] hover:bg-[#3D302A] text-[#E5DAC8] transition-colors"
          >
            <span>{lang === 'bg' ? 'Към началото' : 'Back to top'}</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
