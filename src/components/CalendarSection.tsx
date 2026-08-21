'use client';

import React from 'react';
import { Calendar, Clock, MapPin, Sparkles } from 'lucide-react';
import { Language, CulturalEvent } from '../types';
import { CULTURAL_CALENDAR_EVENTS } from '../data/chitalishteData';

interface CalendarSectionProps {
  lang: Language;
}

export const CalendarSection: React.FC<CalendarSectionProps> = ({ lang }) => {
  return (
    <section id="calendar" className="py-16 bg-[#FAF8F5] border-b border-[#E8DFC8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EFE6D8] text-[#8B1E13] text-xs font-semibold uppercase tracking-wider mb-3">
            <Calendar className="w-3.5 h-3.5" />
            <span>{lang === 'bg' ? 'Културен календар' : 'Cultural Calendar'}</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#221A15] tracking-tight mb-4">
            {lang === 'bg'
              ? 'Предстоящи обичаи и читалищни събития'
              : 'Upcoming Customs & Community Events'}
          </h2>
          <p className="text-base text-[#615145] leading-relaxed">
            {lang === 'bg'
              ? 'Празничен годишен график на автентичните обичаи, концерти и традиционни тържества в село Чернево.'
              : 'Annual calendar of authentic folk customs, gala concerts, and village gatherings in Chernevo.'}
          </p>
        </div>

        {/* Calendar Events Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 max-w-6xl mx-auto">
          {CULTURAL_CALENDAR_EVENTS.map((event: CulturalEvent) => (
            <div
              key={event.id}
              className="p-5 rounded-2xl bg-white border border-[#E3D7C5] hover:border-[#8B1E13]/50 transition-all shadow-xs flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="px-2.5 py-1 rounded-md bg-[#8B1E13] text-white font-serif font-bold text-xs">
                    {event.date}
                  </span>
                  <span className="text-xs text-[#7A695B] font-medium flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-[#8B1E13]" />
                    <span>{event.time}</span>
                  </span>
                </div>

                <h3 className="font-serif text-base font-bold text-[#221A15] mb-2 leading-snug">
                  {lang === 'bg' ? event.titleBg : event.titleEn}
                </h3>

                <p className="text-xs text-[#5C4D42] leading-relaxed mb-4">
                  {lang === 'bg' ? event.descriptionBg : event.descriptionEn}
                </p>
              </div>

              <div className="pt-3 border-t border-[#F0E8DC] text-xs text-[#7A695B] flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#8B1E13] flex-shrink-0" />
                <span className="truncate">{lang === 'bg' ? event.locationBg : event.locationEn}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
