import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Toaster } from 'sonner';
import { Header } from '../components/common/Header';
import { Footer } from '../components/common/Footer';
import { ChatWidget } from '../components/common/ChatWidget';
import { NotificationSimulator } from '../components/common/NotificationSimulator';

import { ScrollToTop } from '../components/common/ScrollToTop';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { pathname } = useLocation();
  const { i18n } = useTranslation();

  useEffect(() => {
    const isRTL = i18n.language === 'ar';
    document.documentElement.setAttribute('dir', isRTL ? 'rtl' : 'ltr');
    if (isRTL) {
      document.documentElement.classList.add('font-arabic');
    } else {
      document.documentElement.classList.remove('font-arabic');
    }
  }, [i18n.language]);

  return (
    <div className="flex flex-col min-h-screen">
      <ScrollToTop />
      <Header />
      <main className="flex-grow pt-24">
        {children}
      </main>
      <ChatWidget />
      <NotificationSimulator />
      <Footer />
      <Toaster position="top-center" richColors closeButton />
    </div>
  );
};
