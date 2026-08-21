'use client';

import React from 'react';
import { AppProvider } from '../context/LanguageContext';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';

export const ClientLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <AppProvider>
      <Navbar />
      <main className="flex-grow">{children}</main>
      <Footer />
    </AppProvider>
  );
};
