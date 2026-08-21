'use client';

import React from 'react';
import { Building, Users, Sparkles, Phone, Compass, BookOpen } from 'lucide-react';
import { Language } from '../types';
import { CHITALISHTE_INFO } from '../data/chitalishteData';

interface HallFacilitiesSectionProps {
  lang: Language;
}

export const HallFacilitiesSection: React.FC<HallFacilitiesSectionProps> = ({ lang }) => {
  const facilities = [
    {
      titleBg: 'Голям читалищен салон (250 места)',
      titleEn: 'Main Auditorium (250 Seats)',
      descBg: 'Просторна зала с амфитеатрално разположение за празнични концерти, театрални постановки, общоселски събрания и фолклорни надигравания.',
      descEn: 'Spacious 250-seat hall for concerts, theatrical performances, community assemblies, and folk dance competitions.',
      icon: Users,
    },
    {
      titleBg: 'Театрална сцена с озвучаване',
      titleEn: 'Theatrical Stage & Sound',
      descBg: 'Оборудвана сцена за изявите на самодейната театрална трупа и фолклорните колективи към читалището.',
      descEn: 'Equipped performance stage for resident drama troupes and folk music groups.',
      icon: Sparkles,
    },
    {
      titleBg: 'Зала за постоянната музейна сбирка',
      titleEn: 'Museum & Ethnographic Hall',
      descBg: 'Специално обособено пространство, съхраняващо автентичните носии, хлопки и дарени родови реликви от 1969 г.',
      descEn: 'Dedicated gallery showcasing authentic costumes, herd bells, and family heirlooms since 1969.',
      icon: Compass,
    },
    {
      titleBg: 'Библиотека и читалня',
      titleEn: 'Library & Reading Hall',
      descBg: 'Светла зала с обособен читателски кът, компютърно работно място и богат книжен фонд.',
      descEn: 'Bright reading room with study tables, computer terminal, and book stacks.',
      icon: BookOpen,
    },
  ];

  return (
    <section id="hall" className="py-16 bg-[#F5EFE6] dark:bg-[#1A1310] border-b border-[#E8DFC8] dark:border-[#33261F] transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E5D7C2] dark:bg-[#281D17] text-[#8B1E13] dark:text-[#E5A93C] border border-transparent dark:border-[#4A372C] text-xs font-semibold uppercase tracking-wider mb-3">
            <Building className="w-3.5 h-3.5" />
            <span>{lang === 'bg' ? 'Материална база' : 'Cultural Facilities'}</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#221A15] dark:text-[#F7F2EB] tracking-tight mb-4">
            {lang === 'bg'
              ? 'Читалищна сграда и зали'
              : 'Community Center Complex & Facilities'}
          </h2>
          <p className="text-base text-[#615145] dark:text-[#BDB0A4] leading-relaxed">
            {lang === 'bg'
              ? 'Модерен културен комплекс в село Чернево с голям салон за 250 зрители, репетиционни зали, сцена, читалня и музейна експозиция.'
              : 'Cultural complex in Chernevo featuring a 250-seat auditorium, rehearsal rooms, theatrical stage, reading library, and ethnographic museum.'}
          </p>
        </div>

        {/* Facilities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto mb-10">
          {facilities.map((fac, idx) => {
            const IconComp = fac.icon;
            return (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-white dark:bg-[#1E1714] border border-[#E3D7C5] dark:border-[#382B23] shadow-xs flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-[#FAF4ED] dark:bg-[#281D17] text-[#8B1E13] dark:text-[#E5A93C] flex items-center justify-center mb-4">
                    <IconComp className="w-5 h-5" />
                  </div>
                  <h3 className="font-serif text-lg font-bold text-[#221A15] dark:text-[#F2ECE4] mb-2 leading-snug">
                    {lang === 'bg' ? fac.titleBg : fac.titleEn}
                  </h3>
                  <p className="text-xs text-[#5C4D42] dark:text-[#C4B6A9] leading-relaxed">
                    {lang === 'bg' ? fac.descBg : fac.descEn}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Community Note */}
        <div className="max-w-3xl mx-auto p-5 rounded-2xl bg-white dark:bg-[#1E1714] border border-[#E3D7C5] dark:border-[#382B23] shadow-xs text-center">
          <p className="text-sm text-[#4A3D33] dark:text-[#D5C7B8] mb-3">
            {lang === 'bg'
              ? 'Залите на читалището се ползват за репетиции, обществени срещи на жителите на с. Чернево, културни събития и празнични концерти.'
              : 'The facilities host regular ensemble rehearsals, civic village forums, school programs, and regional festival gatherings.'}
          </p>
          <a
            href={`tel:${CHITALISHTE_INFO.phone1}`}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#8B1E13] dark:text-[#E5A93C] hover:underline"
          >
            <Phone className="w-4 h-4" />
            <span>{lang === 'bg' ? 'Запитвания за ползване на залата: ' : 'Auditorium inquiries: '}{CHITALISHTE_INFO.phone1}</span>
          </a>
        </div>
      </div>
    </section>
  );
};
