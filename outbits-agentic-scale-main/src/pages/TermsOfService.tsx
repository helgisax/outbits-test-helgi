import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useState } from 'react';

type Language = 'en' | 'es' | 'tr' | 'me';

const TermsOfService = () => {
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
            <h1 className="text-4xl font-bold mb-8">Terms of Service</h1>
            
            <div className="prose prose-lg max-w-none">
              <p className="text-muted-foreground mb-6">
                Last updated: {new Date().toLocaleDateString()}
              </p>
              
              <section className="mb-8">
                <h2 className="text-2xl font-semibold mb-4">1. Acceptance of Terms</h2>
                <p className="mb-4">
                  By accessing and using our services, you accept and agree to be bound by the terms 
                  and provision of this agreement.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold mb-4">2. Services</h2>
                <p className="mb-4">
                  OUTBITS provides AI development, DevOps, and AWS migration services. We reserve the right 
                  to modify or discontinue any service at any time.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold mb-4">3. User Responsibilities</h2>
                <p className="mb-4">
                  You are responsible for maintaining the confidentiality of your account and password 
                  and for restricting access to your computer.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold mb-4">4. Contact Information</h2>
                <p>
                  For questions about these Terms of Service, contact us at info@outbits.net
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

export default TermsOfService;