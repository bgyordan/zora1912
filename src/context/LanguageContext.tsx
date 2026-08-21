'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Language, OfficialDocument } from '../types';
import { JoinModal, DocumentModal } from '../components/Modals';

export type ThemeMode = 'light' | 'dark';

interface AppContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  theme: ThemeMode;
  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;
  openJoinModal: (ensembleName?: string) => void;
  closeJoinModal: () => void;
  openDocModal: (doc: OfficialDocument) => void;
  closeDocModal: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Language>('bg');
  const [theme, setThemeState] = useState<ThemeMode>('light');
  const [joinModalOpen, setJoinModalOpen] = useState(false);
  const [preselectedEnsemble, setPreselectedEnsemble] = useState<string | undefined>(undefined);
  const [selectedDoc, setSelectedDoc] = useState<OfficialDocument | null>(null);

  useEffect(() => {
    // Language init
    const savedLang = localStorage.getItem('chitalishte_lang') as Language;
    if (savedLang === 'bg' || savedLang === 'en') {
      setLangState(savedLang);
    }

    // Theme init
    const savedTheme = localStorage.getItem('chitalishte_theme') as ThemeMode;
    if (savedTheme === 'light' || savedTheme === 'dark') {
      setThemeState(savedTheme);
      if (savedTheme === 'dark') {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setThemeState('dark');
      document.documentElement.classList.add('dark');
    }
  }, []);

  const setLang = (newLang: Language) => {
    setLangState(newLang);
    localStorage.setItem('chitalishte_lang', newLang);
  };

  const setTheme = (newTheme: ThemeMode) => {
    setThemeState(newTheme);
    localStorage.setItem('chitalishte_theme', newTheme);
    if (newTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  const toggleTheme = () => {
    const next = theme === 'light' ? 'dark' : 'light';
    setTheme(next);
  };

  const openJoinModal = (ensembleName?: string) => {
    setPreselectedEnsemble(ensembleName);
    setJoinModalOpen(true);
  };

  const closeJoinModal = () => {
    setJoinModalOpen(false);
    setPreselectedEnsemble(undefined);
  };

  const openDocModal = (doc: OfficialDocument) => {
    setSelectedDoc(doc);
  };

  const closeDocModal = () => {
    setSelectedDoc(null);
  };

  return (
    <AppContext.Provider
      value={{
        lang,
        setLang,
        theme,
        setTheme,
        toggleTheme,
        openJoinModal,
        closeJoinModal,
        openDocModal,
        closeDocModal,
      }}
    >
      {children}
      <JoinModal
        isOpen={joinModalOpen}
        onClose={closeJoinModal}
        lang={lang}
        preselectedEnsemble={preselectedEnsemble}
      />
      <DocumentModal
        doc={selectedDoc}
        onClose={closeDocModal}
        lang={lang}
      />
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
