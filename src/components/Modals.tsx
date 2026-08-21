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
  if (!doc) return null;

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
            <FileText className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-[#8B1E13] dark:text-[#E5A93C] block">
              {doc.year}
            </span>
            <h3 className="font-serif text-lg font-bold text-[#221A15] dark:text-[#F2ECE4]">
              {lang === 'bg' ? doc.titleBg : doc.titleEn}
            </h3>
          </div>
        </div>

        <div className="space-y-4 text-sm text-[#4A3D33] dark:text-[#D5C7B8] leading-relaxed mb-6">
          <p>{lang === 'bg' ? doc.descriptionBg : doc.descriptionEn}</p>
          <div className="p-4 rounded-xl bg-[#FAF4ED] dark:bg-[#281D17] border border-[#E8DAC8] dark:border-[#3D2D24] text-xs">
            <div className="flex items-center gap-2 text-[#1F4D36] dark:text-[#6BD097] font-semibold mb-1">
              <ShieldCheck className="w-4 h-4" />
              <span>{lang === 'bg' ? 'Официален архивен запис' : 'Official Archive Record'}</span>
            </div>
            <p className="text-[#6A5A4E] dark:text-[#BDB0A4]">
              {lang === 'bg'
                ? 'Пълният текст и приложенията са налични на хартиен и електронен носител в канцеларията на читалището в с. Чернево.'
                : 'Full document annexes are available at the administration office in Chernevo.'}
            </p>
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-lg bg-[#8B1E13] dark:bg-[#A82619] text-white text-xs font-semibold hover:bg-[#72170D] dark:hover:bg-[#8B1E13]"
          >
            {lang === 'bg' ? 'Затвори' : 'Close'}
          </button>
        </div>
      </div>
    </div>
  );
};
