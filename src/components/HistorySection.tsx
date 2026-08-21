'use client';

import React from 'react';
import { Landmark } from 'lucide-react';
import { Language } from '../types';
import { TIMELINE_MILESTONES } from '../data/chitalishteData';

interface HistorySectionProps {
  lang: Language;
}

export const HistorySection: React.FC<HistorySectionProps> = ({ lang }) => {
  return (
    <section id="history" className="py-16 bg-[#FAF8F5] dark:bg-[#15100E] border-b border-[#E8DFC8] dark:border-[#33261F] transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EFE6D8] dark:bg-[#281D17] text-[#8B1E13] dark:text-[#E5A93C] border border-transparent dark:border-[#4A372C] text-xs font-semibold uppercase tracking-wider mb-3">
            <Landmark className="w-3.5 h-3.5" />
            <span>{lang === 'bg' ? 'Летопис и корени' : 'Annals & Heritage'}</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#221A15] dark:text-[#F7F2EB] tracking-tight mb-4">
            {lang === 'bg'
              ? 'История на НЧ „Зора-1912“ с. Чернево'
              : 'History of Zora-1912 Community Center'}
          </h2>
          <p className="text-base text-[#615145] dark:text-[#BDB0A4] leading-relaxed">
            {lang === 'bg'
              ? 'От първите книги, съхранявани в кафенетата на с. Кара Хюсеин през 1912 г., до модерния културен комплекс с 250-местен салон и музейна сбирка днес.'
              : 'From the earliest book collections kept in village cafes in 1912 to the modern cultural complex with a 250-seat auditorium and ethnographic museum.'}
          </p>
        </div>

        {/* Narrative Box */}
        <div className="mb-12 p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#1E1714] border border-[#E3D7C5] dark:border-[#3D2D24] shadow-xs max-w-4xl mx-auto transition-colors duration-200">
          <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#8B1E13] dark:text-[#E65342] mb-3">
            {lang === 'bg'
              ? 'Началото: Учителят Иван Димов и първите читалищни книги (1912 г.)'
              : 'The Beginning: Schoolmaster Ivan Dimov & The First Books (1912)'}
          </h3>
          <p className="text-[#4A3D33] dark:text-[#D5C7B8] text-sm sm:text-base leading-relaxed mb-4">
            {lang === 'bg'
              ? 'Читалището в село Чернево е основано през 1912 година в тогавашното село Кара Хюсеин. В началото читалищната дейност се развива в трудните години около войните. Тъй като не е имало специална сграда, вестниците и първите книги са се пазели в местните кафенета, а учителите са чели на глас на събралото се население. Първият библиотекар на читалището е учителят Иван Димов.'
              : 'The community center was founded in 1912 in the village then known as Kara Husein. In the absence of a dedicated building during early turbulent years, newspapers and books were housed in village cafes where teachers read aloud to locals. The center\'s first designated librarian was schoolmaster Ivan Dimov.'}
          </p>
          <p className="text-[#4A3D33] dark:text-[#D5C7B8] text-sm sm:text-base leading-relaxed">
            {lang === 'bg'
              ? 'На 20 ноември 1927 г. 30 будни жители на Чернево, заедно с местните учители, официално възстановяват и регистрират дейността на читалището. Открито е вечерно училище за ограмотяване на населението, а през 1928 г. се ражда и първата самодейна театрална трупа. През 1969 г. е създадена постоянната музейна етнографска сбирка, обогатявана с дарения от местните родове и до днес.'
              : 'On November 20, 1927, 30 dedicated residents and local teachers officially re-established the center, launching an evening literacy school. In 1928, the first amateur drama company was created. In 1969, the permanent ethnographic collection was inaugurated with donations from ancestral families.'}
          </p>
        </div>

        {/* Timeline Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TIMELINE_MILESTONES.map((item, idx) => (
            <div
              key={idx}
              className="p-6 rounded-xl bg-white dark:bg-[#1E1714] border border-[#E3D7C5] dark:border-[#382B23] hover:border-[#8B1E13] dark:hover:border-[#D99B26] transition-all shadow-xs flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="px-3 py-1 rounded-md bg-[#8B1E13] dark:bg-[#9E2317] text-[#FDE3A7] font-serif font-bold text-lg">
                    {item.year}
                  </span>
                  <span className="text-xs text-[#8A796D] dark:text-[#A8988B] font-medium">
                    {lang === 'bg' ? 'Етап от летописа' : 'Historical Milestone'}
                  </span>
                </div>
                <h3 className="font-serif text-lg font-bold text-[#221A15] dark:text-[#F2ECE4] mb-2">
                  {lang === 'bg' ? item.titleBg : item.titleEn}
                </h3>
                <p className="text-sm text-[#5C4D42] dark:text-[#C4B6A9] leading-relaxed">
                  {lang === 'bg' ? item.descriptionBg : item.descriptionEn}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
