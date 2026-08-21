'use client';

import React from 'react';
import Link from 'next/link';
import { Landmark, Users, Sparkles, Compass, BookOpen, ChevronRight, Phone } from 'lucide-react';
import { Language } from '../types';
import { CHITALISHTE_INFO } from '../data/chitalishteData';

interface HeroSectionProps {
  lang: Language;
  onOpenJoinModal: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ lang, onOpenJoinModal }) => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#F5EFE6] via-[#FAF8F5] to-[#FAF8F5] pt-10 pb-16 border-b border-[#E8DFC8]">
      {/* Background traditional geometric watermark */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none flex items-center justify-center">
        <div className="w-[800px] h-[800px] rounded-full border-[30px] border-[#8B1E13] border-dashed" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          {/* Institutional Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EFE6D8] border border-[#D5C2A5] text-[#7A261D] text-xs sm:text-sm font-semibold mb-6 shadow-xs">
            <Landmark className="w-4 h-4 text-[#8B1E13]" />
            <span>
              {lang === 'bg'
                ? `Основано 1912 г. • Вписано под № ${CHITALISHTE_INFO.regNumber} в Регистъра на народните читалища`
                : `Est. 1912 • Registered No. ${CHITALISHTE_INFO.regNumber} in National Registry`}
            </span>
          </div>

          {/* Main Title */}
          <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-extrabold text-[#221A15] tracking-tight leading-[1.15] mb-4">
            {lang === 'bg' ? (
              <>
                Народно читалище <span className="text-[#8B1E13]">„Зора-1912“</span>
                <br />
                <span className="text-2xl sm:text-4xl text-[#3A2E26] font-serif font-normal">
                  село Чернево, община Суворово
                </span>
              </>
            ) : (
              <>
                National Community Center <span className="text-[#8B1E13]">"Zora-1912"</span>
                <br />
                <span className="text-2xl sm:text-4xl text-[#3A2E26] font-serif font-normal">
                  Chernevo Village, Varna Region
                </span>
              </>
            )}
          </h1>

          {/* Authentic Description */}
          <p className="text-base sm:text-lg text-[#5A4B40] max-w-3xl mx-auto leading-relaxed mb-8">
            {lang === 'bg'
              ? 'Повече от 110 години читалище „Зора-1912“ е духовно огнище, пазител на автентичния добруджански и варненски фолклор, дом на 5 активни самодейни колектива, 11 живи вековни обичая, богата библиотека и музейна сбирка от 1969 г.'
              : 'For over 110 years, "Zora-1912" has been a beacon of enlightenment in Chernevo, safeguarding 11 living folklore traditions, 5 active amateur collectives, a lending library, and a museum collection founded in 1969.'}
          </p>

          {/* Call to Actions */}
          <div className="flex flex-wrap items-center justify-center gap-4 mb-12">
            <Link
              href="/traditsii"
              className="px-6 py-3.5 rounded-lg bg-[#8B1E13] hover:bg-[#72170D] text-white font-semibold text-sm sm:text-base shadow-sm hover:shadow transition-all inline-flex items-center gap-2"
            >
              <Sparkles className="w-5 h-5 text-[#FDE3A7]" />
              <span>{lang === 'bg' ? 'Разгледай 11-те обичая' : 'Explore the 11 Traditions'}</span>
              <ChevronRight className="w-4 h-4" />
            </Link>

            <button
              type="button"
              id="hero-join-collective-btn"
              onClick={onOpenJoinModal}
              className="px-6 py-3.5 rounded-lg bg-[#FAF8F5] hover:bg-[#EFE7D8] text-[#2D241E] border border-[#C5B39A] font-semibold text-sm sm:text-base transition-all inline-flex items-center gap-2 shadow-xs"
            >
              <Users className="w-5 h-5 text-[#8B1E13]" />
              <span>{lang === 'bg' ? 'Записване в колективите' : 'Join Our Collectives'}</span>
            </button>

            <a
              href={`tel:${CHITALISHTE_INFO.phone1}`}
              className="px-5 py-3.5 rounded-lg bg-[#EAE2D4] hover:bg-[#DFCDB7] text-[#4A3D33] font-medium text-sm sm:text-base transition-all inline-flex items-center gap-2"
            >
              <Phone className="w-4 h-4 text-[#8B1E13]" />
              <span>{CHITALISHTE_INFO.phone1}</span>
            </a>
          </div>

          {/* Key Facts Summary Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 text-left">
            <Link
              href="/istoriya"
              className="p-4 rounded-xl bg-white border border-[#E5DAC8] shadow-xs hover:border-[#8B1E13] hover:shadow-md transition-all group"
            >
              <div className="flex items-center gap-2 text-[#8B1E13] mb-1">
                <Landmark className="w-5 h-5 group-hover:scale-110 transition-transform" />
                <span className="font-serif font-bold text-xl text-[#2D241E]">1912 г.</span>
              </div>
              <p className="text-xs text-[#6A5A4E] font-medium">
                {lang === 'bg' ? 'Основано в с. Кара Хюсеин (Чернево)' : 'Founded in Kara Husein'}
              </p>
            </Link>

            <Link
              href="/kolektivi"
              className="p-4 rounded-xl bg-white border border-[#E5DAC8] shadow-xs hover:border-[#8B1E13] hover:shadow-md transition-all group"
            >
              <div className="flex items-center gap-2 text-[#8B1E13] mb-1">
                <Users className="w-5 h-5 group-hover:scale-110 transition-transform" />
                <span className="font-serif font-bold text-xl text-[#2D241E]">5</span>
              </div>
              <p className="text-xs text-[#6A5A4E] font-medium">
                {lang === 'bg' ? 'Активни самодейни колектива' : 'Active Amateur Collectives'}
              </p>
            </Link>

            <Link
              href="/traditsii"
              className="p-4 rounded-xl bg-[#FAF4ED] border border-[#8B1E13]/40 shadow-xs hover:border-[#8B1E13] hover:shadow-md transition-all group"
            >
              <div className="flex items-center gap-2 text-[#8B1E13] mb-1">
                <Sparkles className="w-5 h-5 text-[#C44330] group-hover:scale-110 transition-transform" />
                <span className="font-serif font-bold text-xl text-[#8B1E13]">11</span>
              </div>
              <p className="text-xs text-[#5C231E] font-medium">
                {lang === 'bg' ? 'Живи съхранени народни обичая' : 'Living Preserved Customs'}
              </p>
            </Link>

            <Link
              href="/muzey"
              className="p-4 rounded-xl bg-white border border-[#E5DAC8] shadow-xs hover:border-[#8B1E13] hover:shadow-md transition-all group"
            >
              <div className="flex items-center gap-2 text-[#8B1E13] mb-1">
                <Compass className="w-5 h-5 group-hover:scale-110 transition-transform" />
                <span className="font-serif font-bold text-xl text-[#2D241E]">1969 г.</span>
              </div>
              <p className="text-xs text-[#6A5A4E] font-medium">
                {lang === 'bg' ? 'Музейна етнографска сбирка' : 'Ethnographic Museum Est.'}
              </p>
            </Link>

            <Link
              href="/dokumenti"
              className="p-4 rounded-xl bg-white border border-[#E5DAC8] shadow-xs hover:border-[#8B1E13] hover:shadow-md transition-all col-span-2 sm:col-span-1 group"
            >
              <div className="flex items-center gap-2 text-[#8B1E13] mb-1">
                <BookOpen className="w-5 h-5 group-hover:scale-110 transition-transform" />
                <span className="font-serif font-bold text-xl text-[#2D241E]">№ 1307</span>
              </div>
              <p className="text-xs text-[#6A5A4E] font-medium">
                {lang === 'bg' ? 'Официален регистър на читалищата' : 'National Ministry Register'}
              </p>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
