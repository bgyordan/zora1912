'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Language, OfficialDocument } from '../types';
import { JoinModal, DocumentModal } from '../components/Modals';

interface AppContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  openJoinModal: (ensembleName?: string) => void;
  closeJoinModal: () => void;
  openDocModal: (doc: OfficialDocument) => void;
  closeDocModal: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Language>('bg');
  const [joinModalOpen, setJoinModalOpen] = useState(false);
  const [preselectedEnsemble, setPreselectedEnsemble] = useState<string | undefined>(undefined);
  const [selectedDoc, setSelectedDoc] = useState<OfficialDocument | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem('chitalishte_lang') as Language;
    if (saved === 'bg' || saved === 'en') {
      setLangState(saved);
    }
  }, []);

  const setLang = (newLang: Language) => {
    setLangState(newLang);
    localStorage.setItem('chitalishte_lang', newLang);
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
