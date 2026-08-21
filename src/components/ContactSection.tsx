'use client';

import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, Landmark, CheckCircle2, Globe } from 'lucide-react';
import { Language } from '../types';
import { CHITALISHTE_INFO } from '../data/chitalishteData';

interface ContactSectionProps {
  lang: Language;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ lang }) => {
  const [name, setName] = useState('');
  const [emailOrPhone, setEmailOrPhone] = useState('');
  const [topic, setTopic] = useState('general');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-16 bg-[#FAF8F5] dark:bg-[#15100E] transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EFE6D8] dark:bg-[#281D17] text-[#8B1E13] dark:text-[#E5A93C] border border-transparent dark:border-[#4A372C] text-xs font-semibold uppercase tracking-wider mb-3">
            <MapPin className="w-3.5 h-3.5" />
            <span>{lang === 'bg' ? 'Връзка с нас' : 'Contact Us'}</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#221A15] dark:text-[#F7F2EB] tracking-tight mb-4">
            {lang === 'bg'
              ? 'Контакти и адрес на читалището'
              : 'Contact Information & Location'}
          </h2>
          <p className="text-base text-[#615145] dark:text-[#BDB0A4] leading-relaxed">
            {lang === 'bg'
              ? 'За въпроси, записване в самодейните колективи, библиотечни справки и посещения на музейната сбирка.'
              : 'For inquiries, ensemble enrollments, library assistance, and museum collection visits.'}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Contact Details Card */}
          <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#1E1714] border border-[#E3D7C5] dark:border-[#382B23] shadow-xs flex flex-col justify-between space-y-6">
            <div>
              <h3 className="font-serif text-xl font-bold text-[#221A15] dark:text-[#F2ECE4] mb-6 flex items-center gap-2">
                <Landmark className="w-5 h-5 text-[#8B1E13] dark:text-[#E5A93C]" />
                <span>{lang === 'bg' ? 'Официални координати' : 'Official Details'}</span>
              </h3>

              <div className="space-y-4">
                {/* Address */}
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-lg bg-[#FAF4ED] dark:bg-[#281D17] text-[#8B1E13] dark:text-[#E5A93C] flex items-center justify-center flex-shrink-0 mt-0.5">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs font-semibold text-[#8A796D] dark:text-[#A8988B] uppercase tracking-wider block">
                      {lang === 'bg' ? 'Адрес' : 'Address'}
                    </span>
                    <p className="text-sm font-medium text-[#2D241E] dark:text-[#EAE2D8]">
                      {lang === 'bg' ? CHITALISHTE_INFO.addressBg : CHITALISHTE_INFO.addressEn}
                    </p>
                  </div>
                </div>

                {/* Phone Numbers */}
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-lg bg-[#FAF4ED] dark:bg-[#281D17] text-[#8B1E13] dark:text-[#E5A93C] flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs font-semibold text-[#8A796D] dark:text-[#A8988B] uppercase tracking-wider block">
                      {lang === 'bg' ? 'Телефони за контакт' : 'Telephone'}
                    </span>
                    <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm font-bold text-[#8B1E13] dark:text-[#E5A93C]">
                      <a href={`tel:${CHITALISHTE_INFO.phone1}`} className="hover:underline">
                        {CHITALISHTE_INFO.phone1}
                      </a>
                      <span className="text-[#B3A497] dark:text-[#665449]">/</span>
                      <a href={`tel:${CHITALISHTE_INFO.phone2}`} className="hover:underline">
                        {CHITALISHTE_INFO.phone2}
                      </a>
                    </div>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-lg bg-[#FAF4ED] dark:bg-[#281D17] text-[#8B1E13] dark:text-[#E5A93C] flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs font-semibold text-[#8A796D] dark:text-[#A8988B] uppercase tracking-wider block">
                      {lang === 'bg' ? 'Електронна поща' : 'Email'}
                    </span>
                    <a
                      href={`mailto:${CHITALISHTE_INFO.email}`}
                      className="text-sm font-bold text-[#8B1E13] dark:text-[#E5A93C] hover:underline"
                    >
                      {CHITALISHTE_INFO.email}
                    </a>
                  </div>
                </div>

                {/* Website */}
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-lg bg-[#FAF4ED] dark:bg-[#281D17] text-[#8B1E13] dark:text-[#E5A93C] flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Globe className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs font-semibold text-[#8A796D] dark:text-[#A8988B] uppercase tracking-wider block">
                      {lang === 'bg' ? 'Официален уебсайт' : 'Official Portal'}
                    </span>
                    <span className="text-sm font-bold text-[#2D241E] dark:text-[#EAE2D8]">
                      {CHITALISHTE_INFO.website}
                    </span>
                  </div>
                </div>

                {/* Working Hours */}
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-lg bg-[#FAF4ED] dark:bg-[#281D17] text-[#8B1E13] dark:text-[#E5A93C] flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs font-semibold text-[#8A796D] dark:text-[#A8988B] uppercase tracking-wider block">
                      {lang === 'bg' ? 'Работно време' : 'Working Hours'}
                    </span>
                    <p className="text-sm text-[#4A3D33] dark:text-[#D5C7B8]">
                      {lang === 'bg' ? CHITALISHTE_INFO.workingHoursBg : CHITALISHTE_INFO.workingHoursEn}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-[#FAF4ED] dark:bg-[#281D17] border border-[#E8DAC8] dark:border-[#3D2D24] text-xs text-[#6A5A4E] dark:text-[#BDB0A4]">
              <span className="font-semibold text-[#8B1E13] dark:text-[#E5A93C] block mb-0.5">
                {lang === 'bg' ? 'Вписване в Регистъра:' : 'Public Registry:'}
              </span>
              <span>
                {lang === 'bg'
                  ? `Рег. № ${CHITALISHTE_INFO.regNumber} в Министерството на културата • с. Чернево, общ. Суворово`
                  : `Reg. No. ${CHITALISHTE_INFO.regNumber} at Ministry of Culture • Chernevo, Bulgaria`}
              </span>
            </div>
          </div>

          {/* Inquiry Form */}
          <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#1E1714] border border-[#E3D7C5] dark:border-[#382B23] shadow-xs">
            <h3 className="font-serif text-xl font-bold text-[#221A15] dark:text-[#F2ECE4] mb-2">
              {lang === 'bg' ? 'Изпратете съобщение или запитване' : 'Send an Inquiry or Message'}
            </h3>
            <p className="text-xs text-[#7A695B] dark:text-[#A8988B] mb-6">
              {lang === 'bg'
                ? 'Ще се радваме да отговорим на Вашите въпроси относно читалищните дейности, състави и събития.'
                : 'We will be glad to respond to your questions regarding community activities, ensembles, and events.'}
            </p>

            {submitted ? (
              <div className="p-6 rounded-xl bg-[#EDF7F1] dark:bg-[#162A1F] border border-[#B7DEC8] dark:border-[#24523B] text-[#1F4D36] dark:text-[#6BD097] text-center">
                <CheckCircle2 className="w-10 h-10 mx-auto mb-2 text-[#1F4D36] dark:text-[#6BD097]" />
                <h4 className="font-serif font-bold text-lg mb-1">
                  {lang === 'bg' ? 'Съобщението е изпратено успешно!' : 'Message Sent Successfully!'}
                </h4>
                <p className="text-xs text-[#2D664A] dark:text-[#A7E2C2] mb-4">
                  {lang === 'bg'
                    ? 'Благодарим Ви, че се свързахте с Народно читалище „Зора-1912“ с. Чернево.'
                    : 'Thank you for contacting National Community Center "Zora-1912" Chernevo.'}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setMessage('');
                  }}
                  className="px-4 py-2 rounded-lg bg-[#1F4D36] text-white text-xs font-semibold"
                >
                  {lang === 'bg' ? 'Изпрати ново съобщение' : 'Send another message'}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-[#4A3D33] dark:text-[#D5C7B8] mb-1">
                    {lang === 'bg' ? 'Вашето име *' : 'Your Name *'}
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={lang === 'bg' ? 'Име и фамилия' : 'Full Name'}
                    className="w-full px-3 py-2 rounded-lg border border-[#D5C6B5] dark:border-[#4A3A2F] bg-[#FAF8F5] dark:bg-[#15100E] text-[#2D241E] dark:text-[#EAE2D8] text-sm focus:outline-none focus:ring-1 focus:ring-[#8B1E13] dark:focus:ring-[#D99B26]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#4A3D33] dark:text-[#D5C7B8] mb-1">
                    {lang === 'bg' ? 'Телефон или имейл за обратна връзка *' : 'Phone or Email *'}
                  </label>
                  <input
                    type="text"
                    required
                    value={emailOrPhone}
                    onChange={(e) => setEmailOrPhone(e.target.value)}
                    placeholder={lang === 'bg' ? '08... или имейл' : 'Phone or email address'}
                    className="w-full px-3 py-2 rounded-lg border border-[#D5C6B5] dark:border-[#4A3A2F] bg-[#FAF8F5] dark:bg-[#15100E] text-[#2D241E] dark:text-[#EAE2D8] text-sm focus:outline-none focus:ring-1 focus:ring-[#8B1E13] dark:focus:ring-[#D99B26]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#4A3D33] dark:text-[#D5C7B8] mb-1">
                    {lang === 'bg' ? 'Тема на запитването' : 'Inquiry Topic'}
                  </label>
                  <select
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-[#D5C6B5] dark:border-[#4A3A2F] bg-[#FAF8F5] dark:bg-[#15100E] text-[#2D241E] dark:text-[#EAE2D8] text-sm focus:outline-none focus:ring-1 focus:ring-[#8B1E13] dark:focus:ring-[#D99B26]"
                  >
                    <option value="general">{lang === 'bg' ? 'Общо запитване' : 'General Inquiry'}</option>
                    <option value="ensemble">{lang === 'bg' ? 'Записване в самодеен колектив' : 'Joining an Ensemble'}</option>
                    <option value="museum">{lang === 'bg' ? 'Посещение / дарение за музейната сбирка' : 'Museum Visit / Artifact Donation'}</option>
                    <option value="library">{lang === 'bg' ? 'Библиотека и краеведска справка' : 'Library & Historical Reference'}</option>
                    <option value="hall">{lang === 'bg' ? 'Ползване на читалищния салон' : 'Auditorium Booking'}</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#4A3D33] dark:text-[#D5C7B8] mb-1">
                    {lang === 'bg' ? 'Вашето съобщение *' : 'Message *'}
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={lang === 'bg' ? 'Напишете Вашето питане...' : 'Write your message...'}
                    className="w-full px-3 py-2 rounded-lg border border-[#D5C6B5] dark:border-[#4A3A2F] bg-[#FAF8F5] dark:bg-[#15100E] text-[#2D241E] dark:text-[#EAE2D8] text-sm focus:outline-none focus:ring-1 focus:ring-[#8B1E13] dark:focus:ring-[#D99B26]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-lg bg-[#8B1E13] hover:bg-[#72170D] dark:bg-[#A82619] dark:hover:bg-[#8B1E13] text-white text-sm font-semibold transition-all inline-flex items-center justify-center gap-2 shadow-xs"
                >
                  <Send className="w-4 h-4" />
                  <span>{lang === 'bg' ? 'Изпрати съобщението' : 'Send Message'}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
