import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ContactSection from '@/components/ContactSection';
import { useState } from 'react';

type Language = 'en' | 'es' | 'tr' | 'me';

const ContactPage = () => {
  const [currentLanguage, setCurrentLanguage] = useState<Language>('en');

  return (
    <div className="min-h-screen">
      <Header 
        currentLanguage={currentLanguage} 
        onLanguageChange={setCurrentLanguage} 
      />
      
      <main className="pt-20">
        <ContactSection currentLanguage={currentLanguage} />
      </main>
      
      <Footer currentLanguage={currentLanguage} />
    </div>
  );
};

export default ContactPage;