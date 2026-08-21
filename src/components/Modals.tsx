'use client';

import React, { useState } from 'react';
import { X, CheckCircle2, UserPlus, FileText, Send, ShieldCheck } from 'lucide-react';
import { Language, OfficialDocument } from '../types';
import { ENSEMBLES_DATA } from '../data/chitalishteData';

interface JoinModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  preselectedEnsemble?: string;
}

export const JoinModal: React.FC<JoinModalProps> = ({
  isOpen,
  onClose,
  lang,
  preselectedEnsemble,
}) => {
  const [selectedEnsemble, setSelectedEnsemble] = useState(
    preselectedEnsemble || (lang === 'bg' ? ENSEMBLES_DATA[0].nameBg : ENSEMBLES_DATA[0].nameEn)
  );
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [age, setAge] = useState('');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs">
      <div className="relative w-full max-w-lg rounded-2xl bg-white dark:bg-[#1E1714] p-6 sm:p-8 shadow-2xl border border-[#E3D7C5] dark:border-[#3D2D24] transition-colors duration-200">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full text-[#7A695B] dark:text-[#A8988B] hover:text-[#8B1E13] dark:hover:text-[#F2ECE4] hover:bg-[#FAF4ED] dark:hover:bg-[#2E221D]"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-[#FAF4ED] dark:bg-[#2D201A] text-[#8B1E13] dark:text-[#E5A93C] flex items-center justify-center">
            <UserPlus className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-serif text-xl font-bold text-[#221A15] dark:text-[#F2ECE4]">
              {lang === 'bg' ? 'Записване в самодеен колектив' : 'Join a Folk Collective'}
            </h3>
            <p className="text-xs text-[#7A695B] dark:text-[#A8988B]">
              {lang === 'bg' ? 'НЧ „Зора-1912“ с. Чернево' : 'CC "Zora-1912" Chernevo'}
            </p>
          </div>
        </div>

        {submitted ? (
          <div className="p-6 rounded-xl bg-[#EDF7F1] dark:bg-[#162A1F] border border-[#B7DEC8] dark:border-[#24523B] text-[#1F4D36] dark:text-[#6BD097] text-center space-y-3">
            <CheckCircle2 className="w-12 h-12 mx-auto text-[#1F4D36] dark:text-[#6BD097]" />
            <h4 className="font-serif font-bold text-lg">
              {lang === 'bg' ? 'Благодарим за интереса!' : 'Thank you for enrolling!'}
            </h4>
            <p className="text-xs text-[#2D664A] dark:text-[#A7E2C2]">
              {lang === 'bg'
                ? 'Вашето заявление е прието. Ръководителят на колектива ще се свърже с Вас за графика на първата репетиция.'
                : 'Your application has been received. The collective leader will contact you with the rehearsal schedule.'}
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-4 px-5 py-2 rounded-lg bg-[#1F4D36] text-white text-xs font-semibold hover:bg-[#163827]"
            >
              {lang === 'bg' ? 'Затвори' : 'Close'}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[#4A3D33] dark:text-[#D5C7B8] mb-1">
                {lang === 'bg' ? 'Изберете колектив *' : 'Select Collective *'}
              </label>
              <select
                value={selectedEnsemble}
                onChange={(e) => setSelectedEnsemble(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-[#D5C6B5] dark:border-[#4A3A2F] bg-[#FAF8F5] dark:bg-[#15100E] text-[#2D241E] dark:text-[#EAE2D8] text-sm focus:outline-none focus:ring-1 focus:ring-[#8B1E13] dark:focus:ring-[#D99B26]"
              >
                {ENSEMBLES_DATA.map((ens) => (
                  <option key={ens.id} value={lang === 'bg' ? ens.nameBg : ens.nameEn}>
                    {lang === 'bg' ? ens.nameBg : ens.nameEn}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#4A3D33] dark:text-[#D5C7B8] mb-1">
                  {lang === 'bg' ? 'Име и фамилия *' : 'Full Name *'}
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={lang === 'bg' ? 'Иван Иванов' : 'Full Name'}
                  className="w-full px-3 py-2 rounded-lg border border-[#D5C6B5] dark:border-[#4A3A2F] bg-[#FAF8F5] dark:bg-[#15100E] text-[#2D241E] dark:text-[#EAE2D8] text-sm focus:outline-none focus:ring-1 focus:ring-[#8B1E13] dark:focus:ring-[#D99B26]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#4A3D33] dark:text-[#D5C7B8] mb-1">
                  {lang === 'bg' ? 'Телефон за връзка *' : 'Phone Number *'}
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="08..."
                  className="w-full px-3 py-2 rounded-lg border border-[#D5C6B5] dark:border-[#4A3A2F] bg-[#FAF8F5] dark:bg-[#15100E] text-[#2D241E] dark:text-[#EAE2D8] text-sm focus:outline-none focus:ring-1 focus:ring-[#8B1E13] dark:focus:ring-[#D99B26]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#4A3D33] dark:text-[#D5C7B8] mb-1">
                {lang === 'bg' ? 'Възраст / клас на участника' : 'Age / School Grade (Optional)'}
              </label>
              <input
                type="text"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                placeholder={lang === 'bg' ? 'напр. 12 г. / възрастен' : 'e.g. 12 years / adult'}
                className="w-full px-3 py-2 rounded-lg border border-[#D5C6B5] dark:border-[#4A3A2F] bg-[#FAF8F5] dark:bg-[#15100E] text-[#2D241E] dark:text-[#EAE2D8] text-sm focus:outline-none focus:ring-1 focus:ring-[#8B1E13] dark:focus:ring-[#D99B26]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#4A3D33] dark:text-[#D5C7B8] mb-1">
                {lang === 'bg' ? 'Бележки или предишен опит' : 'Notes / Prior Experience'}
              </label>
              <textarea
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder={lang === 'bg' ? 'Любител, предишен опит в танци/пеене...' : 'Any previous experience...'}
                className="w-full px-3 py-2 rounded-lg border border-[#D5C6B5] dark:border-[#4A3A2F] bg-[#FAF8F5] dark:bg-[#15100E] text-[#2D241E] dark:text-[#EAE2D8] text-sm focus:outline-none focus:ring-1 focus:ring-[#8B1E13] dark:focus:ring-[#D99B26]"
              />
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-lg border border-[#D5C6B5] dark:border-[#4A3A2F] text-xs font-semibold text-[#5A4B40] dark:text-[#BDB0A4] hover:bg-[#FAF8F5] dark:hover:bg-[#281D17]"
              >
                {lang === 'bg' ? 'Отказ' : 'Cancel'}
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-lg bg-[#8B1E13] hover:bg-[#72170D] dark:bg-[#A82619] dark:hover:bg-[#8B1E13] text-white text-xs font-semibold transition-all inline-flex items-center gap-2"
              >
                <Send className="w-3.5 h-3.5" />
                <span>{lang === 'bg' ? 'Подай заявление' : 'Submit Enrollment'}</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

interface DocumentModalProps {
  doc: OfficialDocument | null;
  onClose: () => void;
  lang: Language;
}

export const DocumentModal: React.FC<DocumentModalProps> = ({ doc, onClose, lang }) => {
  const [activeTab, setActiveTab] = useState<'summary' | 'preview' | 'info'>('summary');
  const [copied, setCopied] = useState(false);

  if (!doc) return null;

  const fileUrl = doc.fileUrl || `/documents/${doc.fileName || 'document.pdf'}`;
  const fileName = doc.fileName || `${doc.id}.pdf`;
  const serverPath = `/public/documents/${fileName}`;

  const copyPath = () => {
    if (typeof navigator !== 'undefined') {
      navigator.clipboard.writeText(serverPath);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs overflow-y-auto">
      <div className="relative w-full max-w-3xl my-8 rounded-2xl bg-white dark:bg-[#1E1714] p-6 sm:p-8 shadow-2xl border border-[#E3D7C5] dark:border-[#3D2D24] transition-colors duration-200 flex flex-col max-h-[90vh]">
        {/* Close button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full text-[#7A695B] dark:text-[#A8988B] hover:text-[#8B1E13] dark:hover:text-[#F2ECE4] hover:bg-[#FAF4ED] dark:hover:bg-[#2E221D] transition-colors z-10"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-start gap-4 mb-4 pr-8">
          <div className="w-12 h-12 rounded-xl bg-[#FAF4ED] dark:bg-[#2D201A] text-[#8B1E13] dark:text-[#E5A93C] flex items-center justify-center shrink-0 border border-[#E8DAC8] dark:border-[#423126]">
            <FileText className="w-6 h-6" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <span className="text-xs font-bold px-2 py-0.5 rounded bg-[#8B1E13] dark:bg-[#9E2317] text-white">
                {doc.year}
              </span>
              {doc.docNumber && (
                <span className="text-xs font-semibold px-2 py-0.5 rounded bg-[#FAF4ED] dark:bg-[#281D17] border border-[#E5DAC8] dark:border-[#3D2D24] text-[#8B1E13] dark:text-[#E5A93C]">
                  {doc.docNumber}
                </span>
              )}
              <span className="text-xs text-[#7A695B] dark:text-[#A8988B] font-mono">
                {doc.fileSize}
              </span>
            </div>
            <h3 className="font-serif text-lg sm:text-xl font-bold text-[#221A15] dark:text-[#F2ECE4] leading-snug">
              {lang === 'bg' ? doc.titleBg : doc.titleEn}
            </h3>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-2 border-b border-[#E8DFC8] dark:border-[#33261F] pb-2 mb-4 text-xs font-semibold">
          <button
            type="button"
            onClick={() => setActiveTab('summary')}
            className={`px-3 py-1.5 rounded-lg transition-colors ${
              activeTab === 'summary'
                ? 'bg-[#8B1E13] dark:bg-[#9E2317] text-white'
                : 'text-[#635345] dark:text-[#BDB0A4] hover:bg-[#FAF4ED] dark:hover:bg-[#281D17]'
            }`}
          >
            {lang === 'bg' ? 'Обобщение и структура' : 'Summary & Sections'}
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('preview')}
            className={`px-3 py-1.5 rounded-lg transition-colors ${
              activeTab === 'preview'
                ? 'bg-[#8B1E13] dark:bg-[#9E2317] text-white'
                : 'text-[#635345] dark:text-[#BDB0A4] hover:bg-[#FAF4ED] dark:hover:bg-[#281D17]'
            }`}
          >
            {lang === 'bg' ? 'Преглед на файл (PDF)' : 'Document Viewer (PDF)'}
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('info')}
            className={`px-3 py-1.5 rounded-lg transition-colors ${
              activeTab === 'info'
                ? 'bg-[#8B1E13] dark:bg-[#9E2317] text-white'
                : 'text-[#635345] dark:text-[#BDB0A4] hover:bg-[#FAF4ED] dark:hover:bg-[#281D17]'
            }`}
          >
            {lang === 'bg' ? 'Място на файла и качване' : 'File Path & Upload Info'}
          </button>
        </div>

        {/* Modal Body Content */}
        <div className="flex-1 overflow-y-auto space-y-4 pr-1 text-sm text-[#4A3D33] dark:text-[#D5C7B8]">
          {activeTab === 'summary' && (
            <div className="space-y-4">
              <p className="leading-relaxed bg-[#FAF8F5] dark:bg-[#16100E] p-3.5 rounded-xl border border-[#EBE1D3] dark:border-[#2E211A]">
                {lang === 'bg' ? doc.descriptionBg : doc.descriptionEn}
              </p>

              {doc.contentSummaryBg && doc.contentSummaryBg.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#8B1E13] dark:text-[#E5A93C] mb-2">
                    {lang === 'bg' ? 'Основни раздели и съдържание:' : 'Key Content & Chapters:'}
                  </h4>
                  <ul className="space-y-2">
                    {(lang === 'bg' ? doc.contentSummaryBg : doc.contentSummaryEn || doc.contentSummaryBg).map(
                      (item, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-xs text-[#524337] dark:text-[#C9BDB0] bg-white dark:bg-[#231A16] p-2.5 rounded-lg border border-[#EDE2D3] dark:border-[#382B23]"
                        >
                          <span className="w-5 h-5 rounded-full bg-[#FAF0E4] dark:bg-[#33231B] text-[#8B1E13] dark:text-[#E5A93C] flex items-center justify-center font-bold text-[10px] shrink-0">
                            {idx + 1}
                          </span>
                          <span className="pt-0.5">{item}</span>
                        </li>
                      )
                    )}
                  </ul>
                </div>
              )}

              <div className="p-4 rounded-xl bg-[#FAF4ED] dark:bg-[#281D17] border border-[#E8DAC8] dark:border-[#3D2D24] text-xs">
                <div className="flex items-center gap-2 text-[#1F4D36] dark:text-[#6BD097] font-semibold mb-1">
                  <ShieldCheck className="w-4 h-4" />
                  <span>{lang === 'bg' ? 'Официален архивен запис' : 'Official Archive Record'}</span>
                </div>
                <p className="text-[#6A5A4E] dark:text-[#BDB0A4]">
                  {lang === 'bg'
                    ? 'Файлът е наличен за директно отваряне и сваляне. Пълният оригинал на хартиен носител с мокри печати се съхранява в читалищната канцелария в с. Чернево.'
                    : 'The file is available for direct viewing and download. Physical originals with official stamps are archived in Chernevo.'}
                </p>
              </div>
            </div>
          )}

          {activeTab === 'preview' && (
            <div className="space-y-3">
              <div className="w-full h-80 rounded-xl overflow-hidden border border-[#E5DAC8] dark:border-[#3D2D24] bg-[#221A15]">
                <iframe
                  src={`${fileUrl}#toolbar=0&navpanes=0`}
                  title={doc.titleBg}
                  className="w-full h-full border-0"
                />
              </div>
              <div className="flex items-center justify-between text-xs text-[#7A695B] dark:text-[#A8988B]">
                <span>{lang === 'bg' ? 'Вграден PDF четец' : 'Embedded PDF Reader'}</span>
                <a
                  href={fileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#8B1E13] dark:text-[#E5A93C] hover:underline font-semibold"
                >
                  {lang === 'bg' ? 'Отвори в нов прозорец на цял екран ↗' : 'Open Full Screen in New Tab ↗'}
                </a>
              </div>
            </div>
          )}

          {activeTab === 'info' && (
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-[#FAF8F5] dark:bg-[#16100E] border border-[#EBE1D3] dark:border-[#2E211A] space-y-3">
                <h4 className="font-serif font-bold text-sm text-[#2D241E] dark:text-[#F2ECE4]">
                  {lang === 'bg' ? 'Къде се намира файлът в системата?' : 'File Location in Repository:'}
                </h4>
                <p className="text-xs text-[#635345] dark:text-[#BDB0A4]">
                  {lang === 'bg'
                    ? 'За да замените този документ с Вашия оригинален сканиран PDF или Word документ, качете Вашия файл на следния път:'
                    : 'To replace this document with your authentic scanned PDF, upload your file to the following path:'}
                </p>

                <div className="flex items-center justify-between gap-2 p-2.5 rounded-lg bg-[#2D241E] text-white font-mono text-xs">
                  <span className="truncate">{serverPath}</span>
                  <button
                    type="button"
                    onClick={copyPath}
                    className="px-2 py-1 rounded bg-[#8B1E13] hover:bg-[#A82619] text-[10px] font-sans font-bold text-white shrink-0"
                  >
                    {copied ? (lang === 'bg' ? 'Копирано!' : 'Copied!') : (lang === 'bg' ? 'Копирай път' : 'Copy')}
                  </button>
                </div>

                <div className="text-xs text-[#635345] dark:text-[#BDB0A4] space-y-1 pt-1">
                  <p>
                    <span className="font-semibold text-[#2D241E] dark:text-[#EAE2D8]">
                      {lang === 'bg' ? 'Име на файл:' : 'File name:'}
                    </span>{' '}
                    <code className="px-1.5 py-0.5 rounded bg-[#FAF0E4] dark:bg-[#281D17] text-[#8B1E13] dark:text-[#E5A93C] font-mono">
                      {fileName}
                    </code>
                  </p>
                  <p>
                    <span className="font-semibold text-[#2D241E] dark:text-[#EAE2D8]">
                      {lang === 'bg' ? 'Директен уеб адрес:' : 'Direct Web URL:'}
                    </span>{' '}
                    <code className="px-1.5 py-0.5 rounded bg-[#FAF0E4] dark:bg-[#281D17] text-[#8B1E13] dark:text-[#E5A93C] font-mono">
                      {fileUrl}
                    </code>
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 mt-4 border-t border-[#E8DFC8] dark:border-[#33261F]">
          <div className="flex flex-wrap items-center gap-2">
            <a
              href={fileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#8B1E13] dark:bg-[#9E2317] text-white text-xs font-bold hover:bg-[#72170D] dark:hover:bg-[#8B1E13] transition-colors shadow-xs"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>{lang === 'bg' ? 'Отвори PDF файл' : 'Open PDF File'}</span>
            </a>

            <a
              href={fileUrl}
              download={fileName}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#FAF8F5] dark:bg-[#281D17] border border-[#D5C6B5] dark:border-[#4A3A2F] text-[#2D241E] dark:text-[#EAE2D8] text-xs font-semibold hover:bg-white dark:hover:bg-[#33261F] transition-colors"
            >
              <svg
                className="w-3.5 h-3.5 text-[#8B1E13] dark:text-[#E5A93C]"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                />
              </svg>
              <span>{lang === 'bg' ? 'Изтегли' : 'Download'}</span>
            </a>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg border border-[#D5C6B5] dark:border-[#4A3A2F] text-xs font-semibold text-[#5A4B40] dark:text-[#BDB0A4] hover:bg-[#FAF8F5] dark:hover:bg-[#281D17]"
          >
            {lang === 'bg' ? 'Затвори' : 'Close'}
          </button>
        </div>
      </div>
    </div>
  );
};
