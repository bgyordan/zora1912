import React from 'react';
import type { Metadata } from 'next';
import './globals.css';
import { ClientLayout } from './ClientLayout';

export const metadata: Metadata = {
  title: 'Народно читалище „Зора-1912“ с. Чернево | Официален портал',
  description: 'Официален дигитален портал на Народно читалище „Зора-1912“ с. Чернево, общ. Суворово, обл. Варна. Основано 1912 г. (с. Кара Хюсеин), 5 самодейни състава, 11 съхранени традиции, библиотека и музейна сбирка от 1969 г.',
  keywords: [
    'читалище Зора 1912',
    'Чернево',
    'село Чернево',
    'читалище Чернево',
    'Суворово',
    'Варна',
    'български фолклор',
    'автентични традиции',
    'Кукери На алая',
    'Лазаруване',
    'Коледуване',
    'етнографски музей Чернево',
    'библиотека Чернево',
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="bg" className="scroll-smooth" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" sizes="any" />
      </head>
      <body className="bg-[#FAF8F5] dark:bg-[#15100E] text-[#2D241E] dark:text-[#EAE2D8] antialiased min-h-screen flex flex-col selection:bg-[#B33927] selection:text-white transition-colors duration-200">
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
