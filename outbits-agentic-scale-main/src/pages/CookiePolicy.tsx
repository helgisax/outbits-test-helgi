import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useState } from 'react';

type Language = 'en' | 'es' | 'tr' | 'me';

const CookiePolicy = () => {
  const [currentLanguage, setCurrentLanguage] = useState<Language>('en');

  return (
    <div className="min-h-screen">
      <Header 
        currentLanguage={currentLanguage} 
        onLanguageChange={setCurrentLanguage} 
      />
      
      <main className="pt-20 section-padding">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl font-bold mb-8">Cookie Policy</h1>
            
            <div className="prose prose-lg max-w-none">
              <p className="text-muted-foreground mb-6">
                Last updated: {new Date().toLocaleDateString()}
              </p>
              
              <section className="mb-8">
                <h2 className="text-2xl font-semibold mb-4">1. What Are Cookies</h2>
                <p className="mb-4">
                  Cookies are small text files that are placed on your computer or mobile device when 
                  you visit our website. They help us provide you with a better experience.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold mb-4">2. Types of Cookies We Use</h2>
                <p className="mb-4">
                  We use essential cookies for website functionality, analytics cookies to understand 
                  how visitors use our site, and marketing cookies for personalized advertising.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold mb-4">3. Managing Cookies</h2>
                <p className="mb-4">
                  You can control and delete cookies through your browser settings. Please note that 
                  removing cookies may affect the functionality of our website.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold mb-4">4. Contact Us</h2>
                <p>
                  If you have questions about our use of cookies, please contact us at info@outbits.net
                </p>
              </section>
            </div>
          </div>
        </div>
      </main>
      
      <Footer currentLanguage={currentLanguage} />
    </div>
  );
};

export default CookiePolicy;