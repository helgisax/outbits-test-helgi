import { useState, useEffect } from 'react';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import PartnersSection from '@/components/PartnersSection';
import ServicesSection from '@/components/ServicesSection';
import WhyOutbitsSection from '@/components/WhyOutbitsSection';
import OutcomesSection from '@/components/OutcomesSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import CookieConsent from '@/components/CookieConsent';
import { isRTL } from '@/lib/i18n';

type Language = 'en' | 'es' | 'tr' | 'me';

const Index = () => {
  const [currentLanguage, setCurrentLanguage] = useState<Language>('en');

  useEffect(() => {
    // Set initial direction and language
    const direction = isRTL(currentLanguage) ? 'rtl' : 'ltr';
    document.documentElement.setAttribute('dir', direction);
    document.documentElement.lang = currentLanguage;
  }, [currentLanguage]);

  const handleLanguageChange = (language: Language) => {
    setCurrentLanguage(language);
  };

  return (
    <div className="min-h-screen">
      <Header 
        currentLanguage={currentLanguage} 
        onLanguageChange={handleLanguageChange} 
      />
      
      <main>
        <Hero currentLanguage={currentLanguage} />
        <PartnersSection />
        <ServicesSection currentLanguage={currentLanguage} />
        <WhyOutbitsSection currentLanguage={currentLanguage} />
        <OutcomesSection currentLanguage={currentLanguage} />
        <ContactSection currentLanguage={currentLanguage} />
      </main>
      
      <Footer currentLanguage={currentLanguage} />
      <CookieConsent />
    </div>
  );
};

export default Index;
