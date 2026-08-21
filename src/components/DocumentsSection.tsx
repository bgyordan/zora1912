'use client';

import React, { useState } from 'react';
import {
  FileText,
  ShieldCheck,
  Eye,
  Download,
  ExternalLink,
  FolderOpen,
  Copy,
  Check,
  FileCheck,
  Search,
} from 'lucide-react';
import { Language, OfficialDocument } from '../types';
import { OFFICIAL_DOCUMENTS, CHITALISHTE_INFO } from '../data/chitalishteData';

interface DocumentsSectionProps {
  lang: Language;
  onOpenDocModal: (doc: OfficialDocument) => void;
}

export const DocumentsSection: React.FC<DocumentsSectionProps> = ({ lang, onOpenDocModal }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [copiedPath, setCopiedPath] = useState<string | null>(null);

  const categories = [
    { id: 'all', labelBg: 'Всички документи', labelEn: 'All Documents' },
    { id: 'statute', labelBg: 'Регистрация и Устав', labelEn: 'Registry & Statute' },
    { id: 'report', labelBg: 'Отчети за дейността', labelEn: 'Activity Reports' },
    { id: 'financial', labelBg: 'Финансови баланси', labelEn: 'Financial Reports' },
    { id: 'program', labelBg: 'Културни програми', labelEn: 'Cultural Programs' },
  ];

  const filteredDocs = OFFICIAL_DOCUMENTS.filter((doc) => {
    const matchesCategory = selectedCategory === 'all' || doc.category === selectedCategory;
    const q = searchQuery.toLowerCase().trim();
    if (!q) return matchesCategory;

    const matchesSearch =
      doc.titleBg.toLowerCase().includes(q) ||
      doc.titleEn.toLowerCase().includes(q) ||
      doc.descriptionBg.toLowerCase().includes(q) ||
      doc.descriptionEn.toLowerCase().includes(q) ||
      (doc.fileName && doc.fileName.toLowerCase().includes(q));

    return matchesCategory && matchesSearch;
  });

  const handleCopy = (text: string, id: string) => {
    if (typeof navigator !== 'undefined') {
      navigator.clipboard.writeText(text);
      setCopiedPath(id);
      setTimeout(() => setCopiedPath(null), 2500);
    }
  };

  return (
    <section
      id="documents"
      className="py-16 bg-[#F5EFE6] dark:bg-[#1A1310] border-b border-[#E8DFC8] dark:border-[#33261F] transition-colors duration-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E5D7C2] dark:bg-[#281D17] text-[#8B1E13] dark:text-[#E5A93C] border border-transparent dark:border-[#4A372C] text-xs font-semibold uppercase tracking-wider mb-3">
            <FileText className="w-3.5 h-3.5" />
            <span>{lang === 'bg' ? 'Прозрачност, отчетност и файлове' : 'Transparency & Document Files'}</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#221A15] dark:text-[#F7F2EB] tracking-tight mb-4">
            {lang === 'bg'
              ? 'Официални документи и публичен регистър'
              : 'Official Documents & Public Register'}
          </h2>
          <p className="text-base text-[#615145] dark:text-[#BDB0A4] leading-relaxed">
            {lang === 'bg'
              ? `Народно читалище „Зора-1912“ с. Чернево е регистрирано под № ${CHITALISHTE_INFO.regNumber} в Публичния регистър на народните читалища към Министерството на културата на Република България. Всички документи могат да се отварят, преглеждат и изтеглят в PDF формат.`
              : `National Community Center "Zora-1912" Chernevo is registered under No. ${CHITALISHTE_INFO.regNumber} in the Public Register of Community Centers at the Ministry of Culture. All official files can be viewed and downloaded.`}
          </p>
        </div>

        {/* Official Registration Card */}
        <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#1E1714] border border-[#E3D7C5] dark:border-[#382B23] shadow-xs max-w-5xl mx-auto mb-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 rounded-2xl bg-[#8B1E13] dark:bg-[#9E2317] text-[#FDE3A7] flex items-center justify-center shrink-0 font-serif font-bold text-2xl shadow-sm border border-[#D99B26]">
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
                  ? 'Вписано като юридическо лице с нестопанска цел за осъществяване на общественополезна читалищна дейност в с. Чернево, Община Суворово.'
                  : 'Incorporated as a non-profit civic organization for public benefit cultural development in Chernevo.'}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#EDF7F1] dark:bg-[#162A1F] border border-[#B7DEC8] dark:border-[#24523B] text-xs font-semibold text-[#1F4D36] dark:text-[#6BD097]">
              <ShieldCheck className="w-4 h-4" />
              <span>{lang === 'bg' ? 'Активен легитимен статут' : 'Active Legal Status'}</span>
            </div>
            <a
              href="/documents/udostoverenie-mk-1307.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#8B1E13] dark:bg-[#9E2317] text-white text-xs font-bold hover:bg-[#72170D] transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>{lang === 'bg' ? 'Отвори удостоверение (PDF)' : 'Open Certificate (PDF)'}</span>
            </a>
          </div>
        </div>

        {/* Upload & Repository Location Info Card */}
        <div className="max-w-5xl mx-auto mb-10 rounded-2xl bg-gradient-to-br from-[#FAF5EE] to-[#F1E6D8] dark:from-[#231A16] dark:to-[#1A120E] border border-[#E0D2BF] dark:border-[#3D2D24] p-6 sm:p-7 shadow-xs">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E5D7C2] dark:bg-[#33231B] text-[#8B1E13] dark:text-[#E5A93C] text-xs font-bold">
                <FolderOpen className="w-3.5 h-3.5" />
                <span>{lang === 'bg' ? 'Къде се качват документите?' : 'Where to Upload Document Files?'}</span>
              </div>
              <h4 className="font-serif text-lg sm:text-xl font-bold text-[#2D241E] dark:text-[#F2ECE4]">
                {lang === 'bg'
                  ? 'Файловете се качват в папка: /public/documents/'
                  : 'Files are uploaded to: /public/documents/'}
              </h4>
              <p className="text-xs sm:text-sm text-[#615145] dark:text-[#BDB0A4] leading-relaxed max-w-3xl">
                {lang === 'bg'
                  ? 'Можете да качите вашите PDF файлове директно в папка public/documents/. Когато ги именувате със съответните имена, те автоматично се отварят и изтеглят от бутоните по-долу!'
                  : 'Place your PDF or DOCX files into the public/documents/ directory. Naming them accordingly will allow visitors to instantly open and download them.'}
              </p>
            </div>

            <div className="flex items-center gap-2 bg-[#2D241E] text-[#FDE3A7] px-4 py-2.5 rounded-xl font-mono text-xs shadow-inner">
              <span>/public/documents/</span>
              <button
                type="button"
                onClick={() => handleCopy('/public/documents/', 'main-path')}
                className="ml-2 p-1.5 rounded-md bg-[#8B1E13] hover:bg-[#A82619] text-white transition-colors"
                title="Копирай пътя"
              >
                {copiedPath === 'main-path' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Filter and Search Bar */}
        <div className="max-w-5xl mx-auto mb-8 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 bg-white dark:bg-[#1E1714] p-1.5 rounded-xl border border-[#E3D7C5] dark:border-[#382B23]">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  selectedCategory === cat.id
                    ? 'bg-[#8B1E13] dark:bg-[#9E2317] text-white shadow-xs'
                    : 'text-[#615145] dark:text-[#BDB0A4] hover:bg-[#FAF8F5] dark:hover:bg-[#281D17]'
                }`}
              >
                {lang === 'bg' ? cat.labelBg : cat.labelEn}
              </button>
            ))}
          </div>

          {/* Search Bar */}
          <div className="relative min-w-[240px]">
            <Search className="w-4 h-4 text-[#8A7869] dark:text-[#A8988B] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={lang === 'bg' ? 'Търси в документите...' : 'Search documents...'}
              className="w-full pl-9 pr-3 py-2 text-xs rounded-xl bg-white dark:bg-[#1E1714] border border-[#E3D7C5] dark:border-[#382B23] text-[#2D241E] dark:text-[#F2ECE4] focus:outline-none focus:ring-1 focus:ring-[#8B1E13] dark:focus:ring-[#D99B26]"
            />
          </div>
        </div>

        {/* Documents Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-5xl mx-auto">
          {filteredDocs.map((doc: OfficialDocument) => {
            const fileUrl = doc.fileUrl || `/documents/${doc.fileName || 'document.pdf'}`;
            const fileName = doc.fileName || `${doc.id}.pdf`;

            return (
              <div
                key={doc.id}
                className="p-6 rounded-2xl bg-white dark:bg-[#1E1714] border border-[#E3D7C5] dark:border-[#382B23] hover:border-[#8B1E13] dark:hover:border-[#D99B26] transition-all shadow-xs hover:shadow-md flex flex-col justify-between group"
              >
                <div>
                  {/* Top Bar with Badge, Year & File Name */}
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-[#FAF0E4] dark:bg-[#281D17] border border-[#E5DAC8] dark:border-[#3D2D24] text-[#8B1E13] dark:text-[#E5A93C]">
                        {doc.year}
                      </span>
                      {doc.docNumber && (
                        <span className="text-xs font-semibold px-2 py-0.5 rounded bg-[#EDF7F1] dark:bg-[#162A1F] text-[#1F4D36] dark:text-[#6BD097] border border-[#B7DEC8] dark:border-[#24523B]">
                          {doc.docNumber}
                        </span>
                      )}
                    </div>
                    <span className="text-xs text-[#7A695B] dark:text-[#A8988B] font-mono">
                      {doc.fileSize}
                    </span>
                  </div>

                  <h4 className="font-serif font-bold text-base sm:text-lg text-[#221A15] dark:text-[#F2ECE4] mb-2 leading-snug group-hover:text-[#8B1E13] dark:group-hover:text-[#D99B26] transition-colors">
                    {lang === 'bg' ? doc.titleBg : doc.titleEn}
                  </h4>

                  <p className="text-xs text-[#6A5A4E] dark:text-[#BDB0A4] leading-relaxed mb-4">
                    {lang === 'bg' ? doc.descriptionBg : doc.descriptionEn}
                  </p>

                  {/* Summary bullet highlights */}
                  {doc.contentSummaryBg && (
                    <div className="mb-5 bg-[#FAF8F5] dark:bg-[#16100E] p-3 rounded-xl border border-[#EDE2D3] dark:border-[#2E211A]">
                      <span className="text-[11px] font-bold text-[#8B1E13] dark:text-[#E5A93C] uppercase tracking-wider block mb-1.5">
                        {lang === 'bg' ? 'Основни акценти:' : 'Key Highlights:'}
                      </span>
                      <ul className="space-y-1">
                        {(lang === 'bg' ? doc.contentSummaryBg : doc.contentSummaryEn || doc.contentSummaryBg)
                          .slice(0, 2)
                          .map((item, idx) => (
                            <li
                              key={idx}
                              className="text-xs text-[#524337] dark:text-[#C4B7A9] flex items-start gap-1.5 line-clamp-1"
                            >
                              <FileCheck className="w-3.5 h-3.5 text-[#1F4D36] dark:text-[#6BD097] shrink-0 mt-0.5" />
                              <span>{item}</span>
                            </li>
                          ))}
                      </ul>
                    </div>
                  )}
                </div>

                {/* Card Actions */}
                <div className="pt-4 border-t border-[#F0E6D8] dark:border-[#33261F] flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <a
                      href={fileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#8B1E13] dark:bg-[#9E2317] hover:bg-[#72170D] text-white text-xs font-bold transition-all shadow-xs"
                      title={lang === 'bg' ? 'Отвори файла в браузъра' : 'Open file in browser'}
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>{lang === 'bg' ? 'Отвори PDF' : 'Open PDF'}</span>
                    </a>

                    <a
                      href={fileUrl}
                      download={fileName}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FAF8F5] dark:bg-[#281D17] hover:bg-[#F2E8DC] dark:hover:bg-[#33261F] text-[#2D241E] dark:text-[#EAE2D8] border border-[#D5C6B5] dark:border-[#4A3A2F] text-xs font-semibold transition-all"
                      title={lang === 'bg' ? 'Изтегли файла' : 'Download file'}
                    >
                      <Download className="w-3.5 h-3.5 text-[#8B1E13] dark:text-[#E5A93C]" />
                      <span>{lang === 'bg' ? 'Свали' : 'Download'}</span>
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenDocModal(doc)}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-[#8B1E13] dark:text-[#E5A93C] hover:underline"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>{lang === 'bg' ? 'Преглед / Четец' : 'Viewer'}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Empty state if search finds nothing */}
        {filteredDocs.length === 0 && (
          <div className="text-center py-12 bg-white dark:bg-[#1E1714] rounded-2xl border border-[#E3D7C5] dark:border-[#382B23] max-w-md mx-auto">
            <FileText className="w-10 h-10 mx-auto text-[#A8988B] mb-3" />
            <h4 className="font-serif font-bold text-[#2D241E] dark:text-[#F2ECE4] mb-1">
              {lang === 'bg' ? 'Няма намерени документи' : 'No documents found'}
            </h4>
            <p className="text-xs text-[#7A695B] dark:text-[#A8988B] mb-4">
              {lang === 'bg' ? 'Опитайте с друго търсене или изчистете филтрите.' : 'Try different keywords.'}
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('all');
                setSearchQuery('');
              }}
              className="px-4 py-2 rounded-lg bg-[#8B1E13] text-white text-xs font-bold"
            >
              {lang === 'bg' ? 'Покажи всички документи' : 'Show All Documents'}
            </button>
          </div>
        )}

        {/* Dedicated File Upload Helper Box at Bottom */}
        <div className="mt-12 max-w-5xl mx-auto p-6 rounded-2xl bg-white dark:bg-[#1E1714] border border-[#E0D2BF] dark:border-[#3D2D24] shadow-xs">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-[#FAF0E4] dark:bg-[#2D201A] text-[#8B1E13] dark:text-[#E5A93C] flex items-center justify-center font-bold">
              📂
            </div>
            <div>
              <h4 className="font-serif font-bold text-base sm:text-lg text-[#2D241E] dark:text-[#F2ECE4]">
                {lang === 'bg'
                  ? 'Списък с файлове за качване от администратора'
                  : 'Administrator File Upload Checklist'}
              </h4>
              <p className="text-xs text-[#7A695B] dark:text-[#A8988B]">
                {lang === 'bg'
                  ? 'За да замените примерните шаблони с истинските сканирани документи, поставете файловете със следните имена:'
                  : 'Place your authentic scanned PDF files in the public folder using these filenames:'}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
            {OFFICIAL_DOCUMENTS.map((doc) => (
              <div
                key={doc.id}
                className="p-3 rounded-xl bg-[#FAF8F5] dark:bg-[#16100E] border border-[#EDE2D3] dark:border-[#2D211A] flex flex-col justify-between gap-2"
              >
                <div>
                  <span className="font-bold text-[#2D241E] dark:text-[#EAE2D8] block mb-1 truncate">
                    {lang === 'bg' ? doc.titleBg : doc.titleEn}
                  </span>
                  <code className="text-[11px] font-mono text-[#8B1E13] dark:text-[#E5A93C] bg-white dark:bg-[#231A16] px-2 py-1 rounded block border border-[#E5DAC8] dark:border-[#382B23] truncate">
                    {doc.fileName}
                  </code>
                </div>
                <div className="flex items-center justify-between pt-1 border-t border-[#EFE5D6] dark:border-[#2D211A]">
                  <a
                    href={`/documents/${doc.fileName}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#1F4D36] dark:text-[#6BD097] hover:underline font-semibold text-[11px] inline-flex items-center gap-1"
                  >
                    <ExternalLink className="w-3 h-3" />
                    <span>{lang === 'bg' ? 'Тествай линк' : 'Test link'}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(`/public/documents/${doc.fileName}`, doc.id)}
                    className="text-[#8B1E13] dark:text-[#E5A93C] hover:underline font-semibold text-[11px] inline-flex items-center gap-1"
                  >
                    {copiedPath === doc.id ? (
                      <Check className="w-3 h-3 text-[#1F4D36]" />
                    ) : (
                      <Copy className="w-3 h-3" />
                    )}
                    <span>{copiedPath === doc.id ? (lang === 'bg' ? 'Копирано' : 'Copied') : (lang === 'bg' ? 'Копирай път' : 'Copy path')}</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
