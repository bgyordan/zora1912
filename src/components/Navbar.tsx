'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Menu,
  X,
  Phone,
  Mail,
  MapPin,
  Landmark,
  BookOpen,
  Users,
  Calendar,
  Sparkles,
  FileText,
  Compass,
  Home,
} from 'lucide-react';
import { Language } from '../types';
import { CHITALISHTE_INFO } from '../data/chitalishteData';
import { useApp } from '../context/LanguageContext';

export const Navbar: React.FC = () => {
  const { lang, setLang, openJoinModal } = useApp();
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '/', labelBg: 'Начало', labelEn: 'Home', icon: Home },
    { href: '/istoriya', labelBg: 'История', labelEn: 'History', icon: Landmark },
    { href: '/kolektivi', labelBg: 'Колективи', labelEn: 'Collectives', icon: Users },
    { href: '/traditsii', labelBg: '11 Традиции', labelEn: '11 Traditions', icon: Sparkles },
    { href: '/muzey', labelBg: 'Музей (1969)', labelEn: 'Museum', icon: Compass },
    { href: '/biblioteka', labelBg: 'Библиотека', labelEn: 'Library', icon: BookOpen },
    { href: '/dokumenti', labelBg: 'Документи', labelEn: 'Documents', icon: FileText },
    { href: '/kalendar', labelBg: 'Календар', labelEn: 'Calendar', icon: Calendar },
    { href: '/kontakti', labelBg: 'Контакти', labelEn: 'Contact', icon: MapPin },
  ];

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-40 w-full transition-all duration-200">
      {/* Top authentic institution bar */}
      <div className="bg-[#1C1613] text-[#E8DFD5] text-xs py-2 px-4 border-b border-[#3A2F29]">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-3">
          <div className="flex items-center gap-4 flex-wrap">
            <span className="inline-flex items-center gap-1.5 text-[#D99B26] font-medium">
              <Landmark className="w-3.5 h-3.5" />
              <span>Рег. № {CHITALISHTE_INFO.regNumber} в Министерството на културата</span>
            </span>
            <span className="hidden sm:inline-block text-[#8A7A6E]">|</span>
            <span className="hidden sm:inline-flex items-center gap-1.5 text-[#B8ACA1]">
              <MapPin className="w-3.5 h-3.5 text-[#C44330]" />
              <span>{lang === 'bg' ? 'с. Чернево, общ. Суворово, обл. Варна' : 'Chernevo, Suvorovo, Varna'}</span>
            </span>
          </div>

          <div className="flex items-center gap-4 flex-wrap ml-auto">
            <a
              href={`tel:${CHITALISHTE_INFO.phone1}`}
              className="inline-flex items-center gap-1.5 text-[#E8DFD5] hover:text-[#D99B26] transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#D99B26]" />
              <span>{CHITALISHTE_INFO.phone1}</span>
            </a>
            <a
              href={`mailto:${CHITALISHTE_INFO.email}`}
              className="hidden md:inline-flex items-center gap-1.5 text-[#E8DFD5] hover:text-[#D99B26] transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-[#D99B26]" />
              <span>{CHITALISHTE_INFO.email}</span>
            </a>

            {/* Language Switcher */}
            <div className="inline-flex items-center bg-[#2D231E] rounded border border-[#4A3C34] p-0.5 ml-2">
              <button
                type="button"
                id="lang-bg-btn"
                onClick={() => setLang('bg')}
                className={`px-2 py-0.5 text-xs font-semibold rounded transition-colors ${
                  lang === 'bg'
                    ? 'bg-[#B33927] text-white'
                    : 'text-[#C5B7A9] hover:text-white'
                }`}
              >
                БГ
              </button>
              <button
                type="button"
                id="lang-en-btn"
                onClick={() => setLang('en')}
                className={`px-2 py-0.5 text-xs font-semibold rounded transition-colors ${
                  lang === 'en'
                    ? 'bg-[#B33927] text-white'
                    : 'text-[#C5B7A9] hover:text-white'
                }`}
              >
                EN
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Shevitsa decorative top border */}
      <div className="shevitsa-border w-full" />

      {/* Main Navbar */}
      <nav
        className={`w-full bg-[#FAF8F5]/95 backdrop-blur-md border-b border-[#E8DFC8] transition-shadow duration-200 ${
          isScrolled ? 'shadow-md' : ''
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo and Emblem */}
            <Link href="/" className="flex items-center gap-3.5 group">
              <div className="w-12 h-12 rounded-lg bg-[#8B1E13] border-2 border-[#D99B26] flex items-center justify-center text-white shadow-sm flex-shrink-0 group-hover:scale-105 transition-transform">
                <span className="font-serif font-bold text-lg text-[#FDE3A7] tracking-wider">1912</span>
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-lg sm:text-xl font-bold text-[#2D241E] leading-tight group-hover:text-[#8B1E13] transition-colors">
                  {lang === 'bg' ? 'НЧ „Зора-1912“' : 'CC "Zora-1912"'}
                </span>
                <span className="text-xs font-medium text-[#7A695B]">
                  {lang === 'bg' ? 'с. Чернево • Община Суворово' : 'Chernevo Village • Suvorovo'}
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <div className="hidden lg:flex items-center gap-1 xl:gap-1.5">
              {navLinks.map((link) => {
                const IconComponent = link.icon;
                const active = isActive(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`px-2.5 py-2 rounded-md text-sm font-medium transition-colors inline-flex items-center gap-1.5 ${
                      active
                        ? 'bg-[#8B1E13] text-white shadow-sm'
                        : 'text-[#4A3D33] hover:text-[#8B1E13] hover:bg-[#F0EAE1]'
                    }`}
                  >
                    <IconComponent className={`w-4 h-4 ${active ? 'text-[#FDE3A7]' : 'text-[#8B1E13]'}`} />
                    <span>{lang === 'bg' ? link.labelBg : link.labelEn}</span>
                  </Link>
                );
              })}

              <button
                type="button"
                id="join-ensemble-btn-nav"
                onClick={() => openJoinModal()}
                className="ml-2 px-3.5 py-2 rounded-md bg-[#D99B26] hover:bg-[#C08518] text-[#1C1613] text-sm font-bold shadow-sm transition-all hover:shadow"
              >
                {lang === 'bg' ? 'Запиши се' : 'Join'}
              </button>
            </div>

            {/* Mobile menu button */}
            <div className="flex items-center lg:hidden">
              <button
                type="button"
                id="mobile-menu-toggle"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-md text-[#4A3D33] hover:text-[#8B1E13] hover:bg-[#EFE9DD] focus:outline-none"
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-[#E8DFC8] bg-[#FAF8F5] px-4 pt-2 pb-6 space-y-1 shadow-lg">
            {navLinks.map((link) => {
              const IconComponent = link.icon;
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-md text-base font-medium transition-colors ${
                    active
                      ? 'bg-[#8B1E13] text-white'
                      : 'text-[#3A2E26] hover:bg-[#EFE9DD] hover:text-[#8B1E13]'
                  }`}
                >
                  <IconComponent className={`w-5 h-5 ${active ? 'text-[#FDE3A7]' : 'text-[#8B1E13]'}`} />
                  <span>{lang === 'bg' ? link.labelBg : link.labelEn}</span>
                </Link>
              );
            })}
            <div className="pt-3">
              <button
                type="button"
                id="join-ensemble-btn-mobile"
                onClick={() => {
                  setMobileMenuOpen(false);
                  openJoinModal();
                }}
                className="w-full py-3 rounded-md bg-[#8B1E13] text-white text-center font-semibold shadow-sm"
              >
                {lang === 'bg' ? 'Запиши се в самодеен колектив' : 'Join a Collective'}
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};
