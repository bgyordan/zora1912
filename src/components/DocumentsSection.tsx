'use client';

import React from 'react';
import { FileText, ShieldCheck, Eye } from 'lucide-react';
import { Language, OfficialDocument } from '../types';
import { OFFICIAL_DOCUMENTS, CHITALISHTE_INFO } from '../data/chitalishteData';

interface DocumentsSectionProps {
  lang: Language;
  onOpenDocModal: (doc: OfficialDocument) => void;
}

export const DocumentsSection: React.FC<DocumentsSectionProps> = ({ lang, onOpenDocModal }) => {
  return (
    <section id="documents" className="py-16 bg-[#F5EFE6] dark:bg-[#1A1310] border-b border-[#E8DFC8] dark:border-[#33261F] transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E5D7C2] dark:bg-[#281D17] text-[#8B1E13] dark:text-[#E5A93C] border border-transparent dark:border-[#4A372C] text-xs font-semibold uppercase tracking-wider mb-3">
            <FileText className="w-3.5 h-3.5" />
            <span>{lang === 'bg' ? 'Прозрачност и отчетност' : 'Transparency & Governance'}</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#221A15] dark:text-[#F7F2EB] tracking-tight mb-4">
            {lang === 'bg'
              ? 'Официални документи и регистър'
              : 'Official Documents & Public Register'}
          </h2>
          <p className="text-base text-[#615145] dark:text-[#BDB0A4] leading-relaxed">
            {lang === 'bg'
              ? `Народно читалище „Зора-1912“ с. Чернево е регистрирано под № ${CHITALISHTE_INFO.regNumber} в Публичния регистър на народните читалища към Министерството на културата на Република България.`
              : `National Community Center "Zora-1912" Chernevo is registered under No. ${CHITALISHTE_INFO.regNumber} in the Public Register of Community Centers at the Ministry of Culture.`}
          </p>
        </div>

        {/* Official Registration Card */}
        <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#1E1714] border border-[#E3D7C5] dark:border-[#382B23] shadow-xs max-w-4xl mx-auto mb-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#8B1E13] dark:bg-[#9E2317] text-[#FDE3A7] flex items-center justify-center flex-shrink-0 font-serif font-bold text-xl">
              1307
            </div>
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-[#8B1E13] dark:text-[#E5A93C] block mb-1">
                {lang === 'bg' ? 'Официален държавен регистър' : 'Official State Register'}
              </span>
              <h3 className="font-serif text-lg sm:text-xl font-bold text-[#221A15] dark:text-[#F2ECE4] mb-1">
                {lang === 'bg'
                  ? 'Регистрация № 1307 – Министерство на културата'
                  : 'Registration No. 1307 – Ministry of Culture'}
              </h3>
              <p className="text-xs sm:text-sm text-[#5A4B40] dark:text-[#BDB0A4]">
                {lang === 'bg'
                  ? 'Вписано като юридическо лице с нестопанска цел за осъществяване на общественополезна читалищна дейност.'
                  : 'Incorporated as a non-profit civic organization for public benefit cultural development.'}
              </p>
            </div>
          </div>

          <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#EDF7F1] dark:bg-[#162A1F] border border-[#B7DEC8] dark:border-[#24523B] text-xs font-semibold text-[#1F4D36] dark:text-[#6BD097]">
            <ShieldCheck className="w-4 h-4" />
            <span>{lang === 'bg' ? 'Активен легитимен статут' : 'Active Legal Status'}</span>
          </div>
        </div>

        {/* Documents List */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto">
          {OFFICIAL_DOCUMENTS.map((doc: OfficialDocument) => (
            <div
              key={doc.id}
              className="p-5 rounded-xl bg-white dark:bg-[#1E1714] border border-[#E3D7C5] dark:border-[#382B23] hover:border-[#8B1E13] dark:hover:border-[#D99B26] transition-all shadow-xs flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-xs font-semibold px-2 py-0.5 rounded bg-[#FAF8F5] dark:bg-[#281D17] border border-[#E5DAC8] dark:border-[#3D2D24] text-[#8B1E13] dark:text-[#E5A93C]">
                    {doc.year}
                  </span>
                  <span className="text-xs text-[#7A695B] dark:text-[#A8988B] font-mono">{doc.fileSize}</span>
                </div>
                <h4 className="font-serif font-bold text-base text-[#221A15] dark:text-[#F2ECE4] mb-2 leading-snug">
                  {lang === 'bg' ? doc.titleBg : doc.titleEn}
                </h4>
                <p className="text-xs text-[#6A5A4E] dark:text-[#BDB0A4] leading-relaxed mb-4">
                  {lang === 'bg' ? doc.descriptionBg : doc.descriptionEn}
                </p>
              </div>

              <button
                type="button"
                onClick={() => onOpenDocModal(doc)}
                className="w-full py-2 px-3 rounded-lg bg-[#FAF8F5] dark:bg-[#281D17] hover:bg-[#8B1E13] dark:hover:bg-[#9E2317] text-[#8B1E13] dark:text-[#E5A93C] hover:text-white dark:hover:text-white border border-[#D5C6B5] dark:border-[#3D2D24] hover:border-[#8B1E13] text-xs font-semibold transition-all inline-flex items-center justify-center gap-2"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>{lang === 'bg' ? 'Прегледай информацията' : 'View Document Details'}</span>
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
