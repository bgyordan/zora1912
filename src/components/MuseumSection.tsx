'use client';

import React, { useState } from 'react';
import { Compass, Sparkles, Clock, HeartHandshake, ShieldCheck } from 'lucide-react';
import { Language, MuseumExhibit } from '../types';
import { MUSEUM_EXHIBITS } from '../data/chitalishteData';

interface MuseumSectionProps {
  lang: Language;
}

export const MuseumSection: React.FC<MuseumSectionProps> = ({ lang }) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const categories = [
    { id: 'all', labelBg: 'Всички експонати', labelEn: 'All Exhibits' },
    { id: 'costume', labelBg: 'Народни носии и пафти', labelEn: 'Folk Costumes' },
    { id: 'ritual', labelBg: 'Кукерски хлопки', labelEn: 'Ritual Bells' },
    { id: 'craft', labelBg: 'Тъкачен стан и занаяти', labelEn: 'Loom & Crafts' },
    { id: 'archive', labelBg: 'Архиви и летопис', labelEn: 'Archives' },
  ];

  const filteredExhibits = activeCategory === 'all'
    ? MUSEUM_EXHIBITS
    : MUSEUM_EXHIBITS.filter((e) => e.category === activeCategory);

  return (
    <section id="museum" className="py-16 bg-[#F5EFE6] border-b border-[#E8DFC8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E5D7C2] text-[#8B1E13] text-xs font-semibold uppercase tracking-wider mb-3">
            <Compass className="w-3.5 h-3.5" />
            <span>{lang === 'bg' ? 'Основана през 1969 г.' : 'Established in 1969'}</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#221A15] tracking-tight mb-4">
            {lang === 'bg'
              ? 'Постоянна музейна етнографска сбирка'
              : 'Permanent Ethnographic Museum Collection'}
          </h2>
          <p className="text-base text-[#615145] leading-relaxed">
            {lang === 'bg'
              ? 'Открита официално през 1969 г., музейната експозиция към читалище „Зора-1912“ пази стотици автентични вещи, носии, сечива и документи, дарени от жителите и родовете на с. Чернево.'
              : 'Officially inaugurated in 1969, the museum collection preserves hundreds of authentic folk costumes, tools, textiles, and archival documents donated by Chernevo families.'}
          </p>
        </div>

        {/* Info Banner */}
        <div className="max-w-4xl mx-auto mb-10 p-5 rounded-2xl bg-white border border-[#E3D7C5] shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#FAF4ED] text-[#8B1E13] flex items-center justify-center flex-shrink-0">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif font-bold text-base text-[#221A15]">
                {lang === 'bg' ? 'Посещения и беседи' : 'Visits & Guided Tours'}
              </h3>
              <p className="text-xs text-[#6A5A4E]">
                {lang === 'bg'
                  ? 'Свободен вход за жители, ученици и гости в рамките на работното време на читалището.'
                  : 'Free entry for locals, students, and guests during regular community center hours.'}
              </p>
            </div>
          </div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FAF4ED] text-xs font-semibold text-[#8B1E13] border border-[#E5DAC8]">
            <HeartHandshake className="w-4 h-4" />
            <span>{lang === 'bg' ? 'Дарителска родова сбирка' : 'Donated Community Heritage'}</span>
          </div>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all ${
                activeCategory === cat.id
                  ? 'bg-[#8B1E13] text-white shadow-xs'
                  : 'bg-white text-[#5A4B40] hover:bg-[#EAE0D0] border border-[#D8CABE]'
              }`}
            >
              {lang === 'bg' ? cat.labelBg : cat.labelEn}
            </button>
          ))}
        </div>

        {/* Exhibits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredExhibits.map((exhibit: MuseumExhibit) => (
            <div
              key={exhibit.id}
              className="p-6 rounded-2xl bg-white border border-[#E3D7C5] shadow-xs hover:border-[#8B1E13]/50 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#FAF4ED] border border-[#E5DAC8] text-xs font-semibold text-[#8B1E13]">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>{lang === 'bg' ? exhibit.periodBg : exhibit.periodEn}</span>
                  </span>
                </div>

                <h3 className="font-serif text-lg sm:text-xl font-bold text-[#221A15] mb-2 leading-snug">
                  {lang === 'bg' ? exhibit.titleBg : exhibit.titleEn}
                </h3>

                <p className="text-sm text-[#5C4D42] leading-relaxed mb-4">
                  {lang === 'bg' ? exhibit.descriptionBg : exhibit.descriptionEn}
                </p>

                <div className="p-3 rounded-lg bg-[#FAF8F5] border border-[#ECE2D2] text-xs text-[#4A3D33] mb-3">
                  <span className="font-semibold text-[#8B1E13] block mb-0.5">
                    {lang === 'bg' ? 'Културно значение:' : 'Significance:'}
                  </span>
                  <span>{lang === 'bg' ? exhibit.significanceBg : exhibit.significanceEn}</span>
                </div>
              </div>

              <div className="pt-3 border-t border-[#F0E8DC] text-xs text-[#7A695B] flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-[#1F4D36]" />
                <span>{lang === 'bg' ? exhibit.donorBg : exhibit.donorEn}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
