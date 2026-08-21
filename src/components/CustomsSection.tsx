'use client';

import React, { useState } from 'react';
import { Sparkles, Calendar, Quote, CheckCircle2, ChevronDown, ChevronUp } from 'lucide-react';
import { Language, LivingCustom } from '../types';
import { LIVING_CUSTOMS } from '../data/chitalishteData';

interface CustomsSectionProps {
  lang: Language;
}

export const CustomsSection: React.FC<CustomsSectionProps> = ({ lang }) => {
  const [selectedSeason, setSelectedSeason] = useState<string>('all');
  const [expandedId, setExpandedId] = useState<string | null>(LIVING_CUSTOMS[0].id);

  const seasons = [
    { id: 'all', labelBg: 'Всички 11 обичая', labelEn: 'All 11 Customs' },
    { id: 'winter', labelBg: 'Зимни обичаи', labelEn: 'Winter Customs' },
    { id: 'spring', labelBg: 'Пролетни обичаи', labelEn: 'Spring Customs' },
    { id: 'autumn', labelBg: 'Есенни обичаи', labelEn: 'Autumn Customs' },
  ];

  const filteredCustoms = selectedSeason === 'all'
    ? LIVING_CUSTOMS
    : LIVING_CUSTOMS.filter((c) => c.season === selectedSeason);

  const toggleExpand = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="customs" className="py-16 bg-[#FAF8F5] border-b border-[#E8DFC8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EFE6D8] text-[#8B1E13] text-xs font-semibold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{lang === 'bg' ? 'Нематериално културно наследство' : 'Intangible Living Heritage'}</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#221A15] tracking-tight mb-4">
            {lang === 'bg'
              ? '11-те живи народни обичая на с. Чернево'
              : 'The 11 Living Preserved Customs of Chernevo'}
          </h2>
          <p className="text-base text-[#615145] leading-relaxed">
            {lang === 'bg'
              ? 'Село Чернево е едно от малкото селища в България, където се поддържат живи и непрекъснати единадесет автентични народни традиции през годината.'
              : 'Chernevo is one of the rare places in Bulgaria where eleven authentic traditional customs continue to be celebrated vibrantly throughout the seasons.'}
          </p>
        </div>

        {/* Season Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {seasons.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setSelectedSeason(s.id)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all ${
                selectedSeason === s.id
                  ? 'bg-[#8B1E13] text-white shadow-xs'
                  : 'bg-white text-[#5A4B40] hover:bg-[#EAE0D0] border border-[#D8CABE]'
              }`}
            >
              {lang === 'bg' ? s.labelBg : s.labelEn}
            </button>
          ))}
        </div>

        {/* Customs Accordion / Grid */}
        <div className="space-y-4 max-w-5xl mx-auto">
          {filteredCustoms.map((custom: LivingCustom) => {
            const isExpanded = expandedId === custom.id;
            return (
              <div
                key={custom.id}
                className={`rounded-2xl border transition-all duration-200 bg-white ${
                  isExpanded
                    ? 'border-[#8B1E13] shadow-md ring-1 ring-[#8B1E13]/20'
                    : 'border-[#E3D7C5] hover:border-[#8B1E13]/40 shadow-xs'
                }`}
              >
                {/* Header Toggle */}
                <button
                  type="button"
                  onClick={() => toggleExpand(custom.id)}
                  className="w-full text-left p-5 sm:p-6 flex items-start sm:items-center justify-between gap-4"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 flex-1">
                    <span className="w-8 h-8 rounded-full bg-[#FAF4ED] border border-[#E5DAC8] text-[#8B1E13] font-serif font-bold text-sm flex items-center justify-center flex-shrink-0">
                      {custom.orderNumber}
                    </span>
                    <div>
                      <h3 className="font-serif text-lg sm:text-xl font-bold text-[#221A15]">
                        {lang === 'bg' ? custom.titleBg : custom.titleEn}
                      </h3>
                      <div className="inline-flex items-center gap-1.5 text-xs text-[#7A695B] mt-0.5 font-medium">
                        <Calendar className="w-3.5 h-3.5 text-[#8B1E13]" />
                        <span>{lang === 'bg' ? custom.dateBg : custom.dateEn}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-[#FAF8F5] text-[#8B1E13] border border-[#E5DAC8] hidden md:inline-block">
                      {custom.season === 'winter'
                        ? lang === 'bg' ? 'Зимен обичай' : 'Winter'
                        : custom.season === 'spring'
                        ? lang === 'bg' ? 'Пролетен обичай' : 'Spring'
                        : lang === 'bg' ? 'Есенен обичай' : 'Autumn'}
                    </span>
                    <div className="p-1 rounded-full bg-[#FAF8F5] text-[#8B1E13]">
                      {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                    </div>
                  </div>
                </button>

                {/* Expanded Details */}
                {isExpanded && (
                  <div className="px-5 sm:px-6 pb-6 pt-2 border-t border-[#F0E8DC] space-y-5">
                    {/* General Description */}
                    <p className="text-sm sm:text-base text-[#4A3D33] leading-relaxed">
                      {lang === 'bg' ? custom.descriptionBg : custom.descriptionEn}
                    </p>

                    {/* Chernevo Specifics Box */}
                    <div className="p-4 rounded-xl bg-[#FAF4ED] border border-[#E8DAC8]">
                      <h4 className="text-xs sm:text-sm font-bold text-[#8B1E13] uppercase tracking-wider mb-1">
                        {lang === 'bg' ? 'Специфика в с. Чернево:' : 'Chernevo Village Local Tradition:'}
                      </h4>
                      <p className="text-sm text-[#4E3F34]">
                        {lang === 'bg' ? custom.chernevoTraditionBg : custom.chernevoTraditionEn}
                      </p>
                    </div>

                    {/* Ritual steps */}
                    <div>
                      <h4 className="text-xs font-bold text-[#5A4B40] uppercase tracking-wider mb-2.5">
                        {lang === 'bg' ? 'Основни ритуални действия:' : 'Core Ritual Elements:'}
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {(lang === 'bg' ? custom.ritualsBg : custom.ritualsEn).map((ritual, idx) => (
                          <div key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-[#5C4D42]">
                            <CheckCircle2 className="w-4 h-4 text-[#1F4D36] flex-shrink-0 mt-0.5" />
                            <span>{ritual}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Blessing Quote */}
                    <div className="p-3.5 rounded-lg bg-[#FAF8F5] border-l-4 border-[#8B1E13] flex items-start gap-3">
                      <Quote className="w-4 h-4 text-[#8B1E13] flex-shrink-0 mt-0.5" />
                      <p className="text-xs sm:text-sm italic font-serif text-[#3D3128]">
                        {lang === 'bg' ? custom.blessingBg : custom.blessingEn}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
