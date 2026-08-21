'use client';

import React from 'react';
import Link from 'next/link';
import {
  Landmark,
  Users,
  Sparkles,
  Compass,
  BookOpen,
  FileText,
  Calendar,
  MapPin,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';
import { HeroSection } from '../components/HeroSection';
import { useApp } from '../context/LanguageContext';
import { LIVING_CUSTOMS, ENSEMBLES_DATA } from '../data/chitalishteData';

export default function HomePage() {
  const { lang, openJoinModal } = useApp();

  const sections = [
    {
      href: '/istoriya',
      icon: Landmark,
      color: 'bg-[#8B1E13] text-white',
      badge: '1912 г.',
      titleBg: 'История и летопис',
      titleEn: 'History & Chronicle',
      descBg: 'Основано в с. Кара Хюсеин от учителя Иван Димов. Възстановяване през 1927 г. и театър от 1928 г.',
      descEn: 'Founded in 1912 in Kara Husein village. Revitalized in 1927 with first theater productions in 1928.',
      statBg: '114 години памет',
      statEn: '114 years of heritage',
    },
    {
      href: '/kolektivi',
      icon: Users,
      color: 'bg-[#C44330] text-white',
      badge: '5 колектива',
      titleBg: 'Самодейни колективи',
      titleEn: 'Amateur Collectives',
      descBg: 'Певческа група, Коледарска мъжка дружина, ДТС „Зорница“, младежка фолклорна формация и театър.',
      descEn: 'Folk choir, traditional carolers, children dance troupe "Zornitsa", youth group, and theater.',
      statBg: 'Над 60 самодейци',
      statEn: '60+ active performers',
    },
    {
      href: '/traditsii',
      icon: Sparkles,
      color: 'bg-[#D99B26] text-[#1C1613]',
      badge: '11 обичая',
      titleBg: '11 Автентични традиции',
      titleEn: '11 Living Traditions',
      descBg: 'Васильовден „На алая“ (Кукери), Бабинден, Трифон Зарезан, „На бабуната“, Лазаруване, Коледуване.',
      descEn: 'Vasilovden Kukeri "Na alaya", Babinden, Trifon Zarezan, Sirni Zagovezni, Lazaruvane, and Koleduvane.',
      statBg: '100% автентични',
      statEn: '100% authentic rites',
    },
    {
      href: '/muzey',
      icon: Compass,
      color: 'bg-[#5B4636] text-white',
      badge: 'От 1969 г.',
      titleBg: 'Музейна етнографска сбирка',
      titleEn: 'Ethnographic Museum',
      descBg: 'Автентични носии от Чернево, разбой/стан, кукерски хлопки и маски, земеделски сечива и родови снимки.',
      descEn: 'Village folk costumes, original weaving loom, kukeri bells and masks, historic household relics.',
      statBg: '100+ реликви',
      statEn: '100+ exhibits',
    },
    {
      href: '/biblioteka',
      icon: BookOpen,
      color: 'bg-[#2E5E4E] text-white',
      badge: 'Библиотека',
      titleBg: 'Библиотека и читалня',
      titleEn: 'Library & Reading Room',
      descBg: 'Богат книжен фонд, съхраняван и обновяван от десетилетия, краеведски архив и детски образователен кът.',
      descEn: 'Rich library collection, local historical archive, and comfortable reading space for youth and adults.',
      statBg: 'Книжен фонд',
      statEn: 'Book archives',
    },
    {
      href: '/dokumenti',
      icon: FileText,
      color: 'bg-[#3D405B] text-white',
      badge: 'Рег. № 1307',
      titleBg: 'Официални документи и регистър',
      titleEn: 'Official Documents & Registry',
      descBg: 'Официална регистрация в Министерството на културата, действащ Устав, годишни отчети и планове.',
      descEn: 'Official Ministry of Culture registry details, bylaws, annual activity reports, and transparency.',
      statBg: 'Пълна прозрачност',
      statEn: 'Full transparency',
    },
    {
      href: '/kalendar',
      icon: Calendar,
      color: 'bg-[#7C3F58] text-white',
      badge: 'Календар',
      titleBg: 'Културен календар и събития',
      titleEn: 'Cultural Calendar & Events',
      descBg: 'Годишен график на чествания, фолклорни събори, читалищни концерти, срещи и национални празници.',
      descEn: 'Annual schedule of village celebrations, folklore festivals, community concerts, and holidays.',
      statBg: 'Целогодишни събития',
      statEn: 'Year-round events',
    },
    {
      href: '/kontakti',
      icon: MapPin,
      color: 'bg-[#1C1613] text-white',
      badge: '250 места',
      titleBg: 'Контакти, адрес и салон',
      titleEn: 'Contact, Address & Hall',
      descBg: 'Централна сграда с голям салон за 250 зрители, гримьорни, работно време и директна връзка с нас.',
      descEn: 'Main building with 250-seat auditorium, stage facilities, working hours, and direct inquiries.',
      statBg: 'Голям салон',
      statEn: '250-seat hall',
    },
  ];

  return (
    <div className="transition-colors duration-200">
      {/* Hero Section */}
      <HeroSection lang={lang} onOpenJoinModal={() => openJoinModal()} />

      {/* Institutional Banner */}
      <section className="bg-[#FAF4EB] dark:bg-[#1A1310] border-y border-[#E6DCCF] dark:border-[#33261F] py-6 px-4 transition-colors duration-200">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#8B1E13] dark:bg-[#9E2317] text-[#FDE3A7] flex items-center justify-center font-serif font-bold text-lg shadow-sm border border-[#D99B26]">
              1912
            </div>
            <div>
              <h2 className="font-serif font-bold text-lg text-[#2D241E] dark:text-[#F7F2EB]">
                {lang === 'bg'
                  ? 'Официален дигитален портал на НЧ „Зора-1912“ с. Чернево'
                  : 'Official Digital Portal of CC "Zora-1912" Chernevo Village'}
              </h2>
              <p className="text-xs text-[#7A695B] dark:text-[#BDB0A4]">
                {lang === 'bg'
                  ? 'Вписано под № 1307 в Регистъра на народните читалища към Министерство на културата на Република България'
                  : 'Registered under No. 1307 in the National Register of Public Chitalishta at the Ministry of Culture'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/dokumenti"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#2D231E] dark:bg-[#281D17] text-white text-xs font-semibold hover:bg-[#3D302A] dark:hover:bg-[#382B23] border border-transparent dark:border-[#4A372C] transition-colors"
            >
              <ShieldCheck className="w-4 h-4 text-[#D99B26]" />
              <span>{lang === 'bg' ? 'Виж регистрация и документи' : 'View Registry & Documents'}</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Main Multi-Page Directory Grid */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F2E8DC] dark:bg-[#281D17] text-[#8B1E13] dark:text-[#E5A93C] border border-transparent dark:border-[#4A372C] text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#D99B26]" />
            <span>{lang === 'bg' ? 'Раздели на уеб портала' : 'Portal Pages & Sections'}</span>
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-[#2D241E] dark:text-[#F7F2EB] mb-4">
            {lang === 'bg'
              ? 'Изберете раздел за подробно разглеждане'
              : 'Explore Our Dedicated Pages'}
          </h2>
          <p className="text-sm sm:text-base text-[#6E5D4F] dark:text-[#BDB0A4]">
            {lang === 'bg'
              ? 'Всяка страница съдържа пълната и автентична информация за дейността, фонда, традициите и историята на читалището.'
              : 'Every page features comprehensive, authentic details covering our history, ensembles, customs, library, and community records.'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {sections.map((sec) => {
            const IconComp = sec.icon;
            return (
              <Link
                key={sec.href}
                href={sec.href}
                className="group flex flex-col justify-between bg-white dark:bg-[#1E1714] rounded-2xl p-6 border border-[#E5DAC8] dark:border-[#382B23] hover:border-[#8B1E13] dark:hover:border-[#D99B26] shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
              >
                <div>
                  {/* Top bar with icon and badge */}
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center shadow-sm ${sec.color} group-hover:scale-110 transition-transform`}>
                      <IconComp className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-[#F5EEE4] dark:bg-[#281D17] text-[#8B1E13] dark:text-[#E5A93C] border border-[#E8DFC8] dark:border-[#423126]">
                      {sec.badge}
                    </span>
                  </div>

                  {/* Title and description */}
                  <h3 className="font-serif text-lg font-bold text-[#2D241E] dark:text-[#F2ECE4] group-hover:text-[#8B1E13] dark:group-hover:text-[#D99B26] transition-colors mb-2">
                    {lang === 'bg' ? sec.titleBg : sec.titleEn}
                  </h3>
                  <p className="text-xs text-[#6E5D4F] dark:text-[#C4B6A9] leading-relaxed mb-6">
                    {lang === 'bg' ? sec.descBg : sec.descEn}
                  </p>
                </div>

                {/* Bottom link info */}
                <div className="pt-4 border-t border-[#F0E6D8] dark:border-[#33261F] flex items-center justify-between text-xs font-semibold">
                  <span className="text-[#8B1E13] dark:text-[#E5A93C]">
                    {lang === 'bg' ? sec.statBg : sec.statEn}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[#2D241E] dark:text-[#EAE2D8] group-hover:text-[#8B1E13] dark:group-hover:text-[#D99B26] group-hover:translate-x-1 transition-all">
                    <span>{lang === 'bg' ? 'Отвори' : 'Open'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Quick Showcase Highlights: 5 Ensembles & 11 Customs Teasers */}
      <section className="bg-[#F6EFE6] dark:bg-[#15100E] py-16 px-4 sm:px-6 lg:px-8 border-t border-[#E8DFC8] dark:border-[#33261F] transition-colors duration-200">
        <div className="max-w-7xl mx-auto space-y-12">
          {/* Top block: Traditions preview */}
          <div className="bg-white dark:bg-[#1E1714] rounded-2xl p-6 sm:p-8 border border-[#E5DAC8] dark:border-[#382B23] shadow-sm">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-6">
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#8B1E13] dark:text-[#E5A93C] uppercase tracking-wider mb-1">
                  <Sparkles className="w-3.5 h-3.5 text-[#D99B26]" />
                  <span>{lang === 'bg' ? 'Жива памет' : 'Living Heritage'}</span>
                </div>
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#2D241E] dark:text-[#F2ECE4]">
                  {lang === 'bg' ? '11 Съхранени автентични обичая в с. Чернево' : '11 Preserved Customs in Chernevo'}
                </h3>
              </div>
              <Link
                href="/traditsii"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#8B1E13] dark:bg-[#9E2317] text-white text-xs font-bold hover:bg-[#72170D] dark:hover:bg-[#8B1E13] transition-colors"
              >
                <span>{lang === 'bg' ? 'Виж всички 11 обичая с благословии →' : 'View all 11 customs →'}</span>
              </Link>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
              {LIVING_CUSTOMS.slice(0, 6).map((t) => (
                <Link
                  key={t.id}
                  href="/traditsii"
                  className="p-3 rounded-xl bg-[#FAF8F5] dark:bg-[#16100E] border border-[#EBE1D3] dark:border-[#2D211A] hover:border-[#8B1E13] dark:hover:border-[#D99B26] hover:bg-white dark:hover:bg-[#231A16] transition-all text-center group"
                >
                  <div className="text-xl mb-1 group-hover:scale-110 transition-transform">
                    {t.titleBg.includes('Кукери') ? '👹' : t.titleBg.includes('Бабинден') ? '👵' : t.titleBg.includes('Трифон') ? '🍇' : t.titleBg.includes('бабуната') ? '🔥' : t.titleBg.includes('Лазаруване') ? '🌸' : '🥚'}
                  </div>
                  <h4 className="font-serif text-xs font-bold text-[#2D241E] dark:text-[#EAE2D8] group-hover:text-[#8B1E13] dark:group-hover:text-[#D99B26] transition-colors line-clamp-1">
                    {lang === 'bg' ? t.titleBg.replace(/^\d+\.\s*/, '') : t.titleEn.replace(/^\d+\.\s*/, '')}
                  </h4>
                  <span className="text-[10px] text-[#8A796D] dark:text-[#A8988B] block mt-0.5">
                    {lang === 'bg' ? t.dateBg : t.dateEn}
                  </span>
                </Link>
              ))}
            </div>
          </div>

          {/* Bottom block: 5 Ensembles preview + Join CTA */}
          <div className="bg-gradient-to-r from-[#2A1F1B] to-[#1C1613] text-white rounded-2xl p-6 sm:p-10 shadow-lg relative overflow-hidden border border-[#3D2D24]">
            <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
              <div className="max-w-2xl space-y-3">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#8B1E13] text-[#FDE3A7] text-xs font-bold">
                  <Users className="w-3.5 h-3.5" />
                  <span>{lang === 'bg' ? 'Самодейни състави' : 'Amateur Groups'}</span>
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white">
                  {lang === 'bg'
                    ? 'Пазим песента и танца за бъдещите поколения'
                    : 'Preserving Village Song and Dance for Future Generations'}
                </h3>
                <p className="text-xs sm:text-sm text-[#D5C7B8] leading-relaxed">
                  {lang === 'bg'
                    ? `В читалището работят ${ENSEMBLES_DATA.length} състава: Фолклорна певческа група, Коледарска мъжка дружина, Детски танцов състав „Зорница“, Младежка фолклорна формация и Театрално-краеведска група. Заповядайте и вие!`
                    : `Join one of our ${ENSEMBLES_DATA.length} active collectives: Folk Choir, Traditional Carolers, "Zornitsa" Children Dance Troupe, Youth Folklore Group, or Village Theater.`}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  id="home-join-btn"
                  onClick={() => openJoinModal()}
                  className="px-5 py-3 rounded-lg bg-[#D99B26] hover:bg-[#C08518] text-[#1C1613] text-sm font-bold shadow-md transition-all hover:scale-105"
                >
                  {lang === 'bg' ? 'Запиши се в колектив' : 'Join a Collective'}
                </button>
                <Link
                  href="/kolektivi"
                  className="px-5 py-3 rounded-lg bg-[#3A2C25] hover:bg-[#4D3B32] text-white text-sm font-semibold border border-[#5A453A] transition-colors"
                >
                  {lang === 'bg' ? 'Виж всички колективи →' : 'View Collectives →'}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
