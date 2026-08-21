'use client';

import React, { useState } from 'react';
import { Users, Award, Clock, CheckCircle2, UserPlus } from 'lucide-react';
import { Language, Ensemble } from '../types';
import { ENSEMBLES_DATA } from '../data/chitalishteData';

interface EnsemblesSectionProps {
  lang: Language;
  onOpenJoinModal: (ensembleName?: string) => void;
}

export const EnsemblesSection: React.FC<EnsemblesSectionProps> = ({ lang, onOpenJoinModal }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = [
    { id: 'all', labelBg: 'Всички 5 колектива', labelEn: 'All 5 Collectives' },
    { id: 'music', labelBg: 'Певчески фолклор', labelEn: 'Vocal Folklore' },
    { id: 'dance', labelBg: 'Танцово изкуство', labelEn: 'Folk Dance' },
    { id: 'youth', labelBg: 'Детско-юношески', labelEn: 'Youth' },
    { id: 'theatre', labelBg: 'Театър и краезнание', labelEn: 'Theatre & Lore' },
  ];

  const filteredEnsembles = selectedCategory === 'all'
    ? ENSEMBLES_DATA
    : ENSEMBLES_DATA.filter((e) => {
        if (selectedCategory === 'youth') return e.category === 'youth' || e.id === 'zornitsa-dance';
        if (selectedCategory === 'music') return e.category === 'music' || e.category === 'mens';
        return e.category === selectedCategory;
      });

  return (
    <section id="ensembles" className="py-16 bg-[#F5EFE6] dark:bg-[#1A1310] border-b border-[#E8DFC8] dark:border-[#33261F] transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E5D7C2] dark:bg-[#281D17] text-[#8B1E13] dark:text-[#E5A93C] border border-transparent dark:border-[#4A372C] text-xs font-semibold uppercase tracking-wider mb-3">
            <Users className="w-3.5 h-3.5" />
            <span>{lang === 'bg' ? 'Художествена самодейност' : 'Amateur Folk Collectives'}</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#221A15] dark:text-[#F7F2EB] tracking-tight mb-4">
            {lang === 'bg'
              ? '5-те активни самодейни колектива'
              : '5 Active Amateur Collectives'}
          </h2>
          <p className="text-base text-[#615145] dark:text-[#BDB0A4] leading-relaxed">
            {lang === 'bg'
              ? 'Самодейците на читалище „Зора-1912“ с. Чернево поддържат жива песенната, танцовата и театралната традиция, печелейки национални отличия и предавайки наследството на младото поколение.'
              : 'Chernevo\'s community performers keep vocal, dance, and theatrical arts vibrant, earning national accolades and inspiring new generations.'}
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all ${
                selectedCategory === cat.id
                  ? 'bg-[#8B1E13] dark:bg-[#9E2317] text-white shadow-xs'
                  : 'bg-white dark:bg-[#231A16] text-[#5A4B40] dark:text-[#D5C7B8] hover:bg-[#EAE0D0] dark:hover:bg-[#2E221D] border border-[#D8CABE] dark:border-[#3D2D24]'
              }`}
            >
              {lang === 'bg' ? cat.labelBg : cat.labelEn}
            </button>
          ))}
        </div>

        {/* Ensemble Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEnsembles.map((ensemble: Ensemble) => (
            <div
              key={ensemble.id}
              className="p-6 rounded-2xl bg-white dark:bg-[#1E1714] border border-[#E3D7C5] dark:border-[#382B23] shadow-xs hover:border-[#8B1E13] dark:hover:border-[#D99B26] transition-all flex flex-col justify-between"
            >
              <div>
                {/* Header Badge */}
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#FAF4ED] dark:bg-[#281D17] border border-[#E5DAC8] dark:border-[#423126] text-xs font-semibold text-[#8B1E13] dark:text-[#E5A93C]">
                    <Award className="w-3.5 h-3.5" />
                    <span>{lang === 'bg' ? ensemble.badgeBg : ensemble.badgeEn}</span>
                  </span>
                  <span className="text-xs font-medium text-[#7A695B] dark:text-[#A8988B] inline-flex items-center gap-1">
                    <Users className="w-3.5 h-3.5" />
                    <span>{ensemble.membersCount} {lang === 'bg' ? 'участници' : 'members'}</span>
                  </span>
                </div>

                <h3 className="font-serif text-xl font-bold text-[#221A15] dark:text-[#F2ECE4] mb-2">
                  {lang === 'bg' ? ensemble.nameBg : ensemble.nameEn}
                </h3>

                <p className="text-sm text-[#5C4D42] dark:text-[#C4B6A9] leading-relaxed mb-4">
                  {lang === 'bg' ? ensemble.descriptionBg : ensemble.descriptionEn}
                </p>

                {/* Rehearsal schedule */}
                <div className="p-3 rounded-lg bg-[#FAF8F5] dark:bg-[#16100E] border border-[#ECE2D2] dark:border-[#2D211A] text-xs text-[#52443A] dark:text-[#BDB0A4] mb-4 flex items-start gap-2">
                  <Clock className="w-4 h-4 text-[#8B1E13] dark:text-[#E5A93C] flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-[#2D241E] dark:text-[#EAE2D8]">{lang === 'bg' ? 'Репетиции:' : 'Rehearsals:'}</span>{' '}
                    <span>{lang === 'bg' ? ensemble.rehearsalScheduleBg : ensemble.rehearsalScheduleEn}</span>
                  </div>
                </div>

                {/* Distinctions / Awards */}
                <div className="space-y-1.5 mb-4">
                  <span className="text-xs font-semibold text-[#4A3D33] dark:text-[#D5C7B8] uppercase tracking-wider block">
                    {lang === 'bg' ? 'Отличия и изяви:' : 'Distinctions & Events:'}
                  </span>
                  {(lang === 'bg' ? ensemble.awardsBg : ensemble.awardsEn).map((award, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs text-[#6A5A4E] dark:text-[#A8988B]">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#1F4D36] dark:text-[#4EA676] flex-shrink-0 mt-0.5" />
                      <span>{award}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Join Button */}
              <button
                type="button"
                onClick={() => onOpenJoinModal(lang === 'bg' ? ensemble.nameBg : ensemble.nameEn)}
                className="w-full py-2.5 px-4 rounded-lg bg-[#FAF8F5] dark:bg-[#281D17] hover:bg-[#8B1E13] dark:hover:bg-[#9E2317] text-[#8B1E13] dark:text-[#E5A93C] hover:text-white dark:hover:text-white border border-[#D5C6B5] dark:border-[#3D2D24] hover:border-[#8B1E13] text-xs sm:text-sm font-semibold transition-all inline-flex items-center justify-center gap-2"
              >
                <UserPlus className="w-4 h-4" />
                <span>{lang === 'bg' ? 'Запиши се в този колектив' : 'Join this Collective'}</span>
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
