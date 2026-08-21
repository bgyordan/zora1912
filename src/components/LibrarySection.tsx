'use client';

import React, { useState } from 'react';
import { BookOpen, Clock, CheckCircle2, Bookmark, Send } from 'lucide-react';
import { Language } from '../types';
import { CHITALISHTE_INFO } from '../data/chitalishteData';

interface LibrarySectionProps {
  lang: Language;
}

export const LibrarySection: React.FC<LibrarySectionProps> = ({ lang }) => {
  const [requestTitle, setRequestTitle] = useState('');
  const [requestAuthor, setRequestAuthor] = useState('');
  const [requestReaderName, setRequestReaderName] = useState('');
  const [requestPhone, setRequestPhone] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmitRequest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!requestTitle.trim() || !requestReaderName.trim()) return;
    setSubmitted(true);
  };

  const librarySections = [
    {
      titleBg: 'Краезнание и местна памет',
      titleEn: 'Regional History & Village Lore',
      descBg: 'Изследвания за село Кара Хюсеин / Чернево, родословни дървета, етнография и читалищен летопис от 1912 г.',
      descEn: 'Historical surveys of Kara Husein / Chernevo, ancestral trees, ethnographic studies, and center archives.',
    },
    {
      titleBg: 'Българска и световна класика',
      titleEn: 'Bulgarian & World Classics',
      descBg: 'Богат фонд от художествена литература, поезия, драматургия, исторически романи и енциклопедии.',
      descEn: 'Extensive fiction collections, poetry, theatrical plays, historical novels, and encyclopedias.',
    },
    {
      titleBg: 'Детски и юношески отдел',
      titleEn: 'Children\'s & Youth Corner',
      descBg: 'Приказки, задължителна училищна литература, детски илюстровани енциклопедии и помагала.',
      descEn: 'Fairy tales, required school reading lists, illustrated encyclopedias, and educational guides.',
    },
    {
      titleBg: 'Читалня и свободен интернет',
      titleEn: 'Reading Room & Free Internet',
      descBg: 'Уютна зала за самостоятелна работа, периодични издания, вестници и достъп до компютър с интернет.',
      descEn: 'Cozy study spaces, periodicals, newspapers, and computer terminal with internet access.',
    },
  ];

  return (
    <section id="library" className="py-16 bg-[#FAF8F5] dark:bg-[#15100E] border-b border-[#E8DFC8] dark:border-[#33261F] transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EFE6D8] dark:bg-[#281D17] text-[#8B1E13] dark:text-[#E5A93C] border border-transparent dark:border-[#4A372C] text-xs font-semibold uppercase tracking-wider mb-3">
            <BookOpen className="w-3.5 h-3.5" />
            <span>{lang === 'bg' ? 'Книжовно огнище от 1912 г.' : 'Literary Hearth Since 1912'}</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#221A15] dark:text-[#F7F2EB] tracking-tight mb-4">
            {lang === 'bg'
              ? 'Библиотека и читалня към НЧ „Зора-1912“'
              : 'Community Library & Reading Room'}
          </h2>
          <p className="text-base text-[#615145] dark:text-[#BDB0A4] leading-relaxed">
            {lang === 'bg'
              ? 'Първият библиотекар е бил учителят Иван Димов през 1912 г. Днес читалищната библиотека обслужва читатели от всички възрасти, осигурявайки свободен достъп до книги, краеведски архив и читалня.'
              : 'Originally established by schoolmaster Ivan Dimov in 1912, today the library serves readers of all generations with access to classic and contemporary literature, local history archives, and reading areas.'}
          </p>
        </div>

        {/* Library Info & Working Hours Box */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="p-6 rounded-2xl bg-white dark:bg-[#1E1714] border border-[#E3D7C5] dark:border-[#382B23] shadow-xs md:col-span-2">
            <h3 className="font-serif text-xl font-bold text-[#221A15] dark:text-[#F2ECE4] mb-4">
              {lang === 'bg' ? 'Отдели и фондове на библиотеката' : 'Library Collections & Services'}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {librarySections.map((sec, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-[#FAF8F5] dark:bg-[#16100E] border border-[#ECE2D2] dark:border-[#2D211A]">
                  <h4 className="font-serif font-bold text-base text-[#8B1E13] dark:text-[#E65342] mb-1">
                    {lang === 'bg' ? sec.titleBg : sec.titleEn}
                  </h4>
                  <p className="text-xs text-[#5A4B40] dark:text-[#C4B6A9] leading-relaxed">
                    {lang === 'bg' ? sec.descBg : sec.descEn}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-[#FAF4ED] dark:bg-[#231A16] border border-[#E5DAC8] dark:border-[#3D2D24] shadow-xs flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-full bg-white dark:bg-[#15100E] text-[#8B1E13] dark:text-[#E5A93C] flex items-center justify-center mb-4 shadow-xs">
                <Clock className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-lg font-bold text-[#221A15] dark:text-[#F2ECE4] mb-2">
                {lang === 'bg' ? 'Работно време за читатели' : 'Reading Hours'}
              </h3>
              <p className="text-sm font-semibold text-[#8B1E13] dark:text-[#E5A93C] mb-4">
                {lang === 'bg' ? CHITALISHTE_INFO.workingHoursBg : CHITALISHTE_INFO.workingHoursEn}
              </p>
              <div className="space-y-2 text-xs text-[#6A5A4E] dark:text-[#BDB0A4]">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#1F4D36] dark:text-[#4EA676]" />
                  <span>{lang === 'bg' ? 'Безплатно издаване на читателска карта' : 'Free library card registration'}</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#1F4D36] dark:text-[#4EA676]" />
                  <span>{lang === 'bg' ? 'Заемане на книги за дома' : 'Home book lending'}</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#1F4D36] dark:text-[#4EA676]" />
                  <span>{lang === 'bg' ? 'Консултации за краеведски справки' : 'Local historical references'}</span>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-[#E8DAC8] dark:border-[#3D2D24] text-xs text-[#7A695B] dark:text-[#A8988B]">
              <span className="font-medium">{lang === 'bg' ? 'Телефон за справки:' : 'Information phone:'}</span>{' '}
              <a href={`tel:${CHITALISHTE_INFO.phone1}`} className="font-bold text-[#8B1E13] dark:text-[#E5A93C]">
                {CHITALISHTE_INFO.phone1}
              </a>
            </div>
          </div>
        </div>

        {/* Book Request / Inquiry Form */}
        <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#1E1714] border border-[#E3D7C5] dark:border-[#382B23] shadow-xs max-w-3xl mx-auto">
          <div className="flex items-center gap-3 mb-4">
            <Bookmark className="w-6 h-6 text-[#8B1E13] dark:text-[#E5A93C]" />
            <div>
              <h3 className="font-serif text-xl font-bold text-[#221A15] dark:text-[#F2ECE4]">
                {lang === 'bg' ? 'Заявка за книга или справка' : 'Book Request & Inquiry'}
              </h3>
              <p className="text-xs text-[#7A695B] dark:text-[#A8988B]">
                {lang === 'bg'
                  ? 'Потърсете заглавие или автор, или изпратете запитване до читалищния библиотекар.'
                  : 'Inquire about a book title, author, or contact the librarian.'}
              </p>
            </div>
          </div>

          {submitted ? (
            <div className="p-4 rounded-xl bg-[#EDF7F1] dark:bg-[#162A1F] border border-[#B7DEC8] dark:border-[#24523B] text-[#1F4D36] dark:text-[#6BD097] text-sm">
              <p className="font-bold mb-1">
                {lang === 'bg' ? 'Благодарим Ви! Вашата заявка е приета успешно.' : 'Thank you! Your request was received.'}
              </p>
              <p className="text-xs text-[#2D664A] dark:text-[#A7E2C2]">
                {lang === 'bg'
                  ? 'Читалищният служител ще провери наличността и ще се свърже с Вас при необходимост.'
                  : 'The librarian will check availability and reach out if necessary.'}
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setRequestTitle('');
                  setRequestAuthor('');
                }}
                className="mt-3 text-xs font-bold text-[#1F4D36] dark:text-[#6BD097] underline"
              >
                {lang === 'bg' ? 'Подай нова заявка' : 'Submit another request'}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmitRequest} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#4A3D33] dark:text-[#D5C7B8] mb-1">
                    {lang === 'bg' ? 'Заглавие на търсена книга / тема *' : 'Book Title / Topic *'}
                  </label>
                  <input
                    type="text"
                    required
                    value={requestTitle}
                    onChange={(e) => setRequestTitle(e.target.value)}
                    placeholder={lang === 'bg' ? 'напр. История на с. Чернево' : 'e.g. History of Chernevo'}
                    className="w-full px-3 py-2 rounded-lg border border-[#D5C6B5] dark:border-[#4A3A2F] bg-[#FAF8F5] dark:bg-[#15100E] text-[#2D241E] dark:text-[#EAE2D8] text-sm focus:outline-none focus:ring-1 focus:ring-[#8B1E13] dark:focus:ring-[#D99B26]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#4A3D33] dark:text-[#D5C7B8] mb-1">
                    {lang === 'bg' ? 'Автор (ако е известен)' : 'Author (Optional)'}
                  </label>
                  <input
                    type="text"
                    value={requestAuthor}
                    onChange={(e) => setRequestAuthor(e.target.value)}
                    placeholder={lang === 'bg' ? 'напр. Иван Вазов' : 'e.g. Ivan Vazov'}
                    className="w-full px-3 py-2 rounded-lg border border-[#D5C6B5] dark:border-[#4A3A2F] bg-[#FAF8F5] dark:bg-[#15100E] text-[#2D241E] dark:text-[#EAE2D8] text-sm focus:outline-none focus:ring-1 focus:ring-[#8B1E13] dark:focus:ring-[#D99B26]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#4A3D33] dark:text-[#D5C7B8] mb-1">
                    {lang === 'bg' ? 'Вашето име *' : 'Your Name *'}
                  </label>
                  <input
                    type="text"
                    required
                    value={requestReaderName}
                    onChange={(e) => setRequestReaderName(e.target.value)}
                    placeholder={lang === 'bg' ? 'Име и фамилия' : 'Full Name'}
                    className="w-full px-3 py-2 rounded-lg border border-[#D5C6B5] dark:border-[#4A3A2F] bg-[#FAF8F5] dark:bg-[#15100E] text-[#2D241E] dark:text-[#EAE2D8] text-sm focus:outline-none focus:ring-1 focus:ring-[#8B1E13] dark:focus:ring-[#D99B26]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#4A3D33] dark:text-[#D5C7B8] mb-1">
                    {lang === 'bg' ? 'Телефон за обратна връзка' : 'Contact Phone'}
                  </label>
                  <input
                    type="tel"
                    value={requestPhone}
                    onChange={(e) => setRequestPhone(e.target.value)}
                    placeholder="08..."
                    className="w-full px-3 py-2 rounded-lg border border-[#D5C6B5] dark:border-[#4A3A2F] bg-[#FAF8F5] dark:bg-[#15100E] text-[#2D241E] dark:text-[#EAE2D8] text-sm focus:outline-none focus:ring-1 focus:ring-[#8B1E13] dark:focus:ring-[#D99B26]"
                  />
                </div>
              </div>

              <div className="text-right">
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-lg bg-[#8B1E13] hover:bg-[#72170D] dark:bg-[#A82619] dark:hover:bg-[#8B1E13] text-white text-xs sm:text-sm font-semibold transition-all inline-flex items-center gap-2 shadow-xs"
                >
                  <Send className="w-4 h-4" />
                  <span>{lang === 'bg' ? 'Изпрати заявка за книга' : 'Submit Book Request'}</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
