import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useState } from 'react';

type Language = 'en' | 'es' | 'tr' | 'me';

const Sitemap = () => {
  const [currentLanguage, setCurrentLanguage] = useState<Language>('en');

  const sitePages = [
    { name: 'Home', href: '/', description: 'Main landing page' },
    { name: 'Services', href: '/#services', description: 'Our AI, DevOps, and AWS services' },
    { name: 'Why Choose Us', href: '/#why-us', description: 'Benefits of working with OUTBITS' },
    { name: 'Outcomes', href: '/#outcomes', description: 'Results we deliver' },
    { name: 'Contact', href: '/#contact', description: 'Get in touch with our team' },
    { name: 'Privacy Policy', href: '/privacy-policy', description: 'Our privacy practices' },
    { name: 'Terms of Service', href: '/terms-of-service', description: 'Terms and conditions' },
    { name: 'Cookie Policy', href: '/cookie-policy', description: 'How we use cookies' },
    { name: 'Careers', href: '/careers', description: 'Join our team' },
    { name: 'Sitemap', href: '/sitemap', description: 'Site navigation overview' }
  ];

  return (
    <div className="min-h-screen">
      <Header 
        currentLanguage={currentLanguage} 
        onLanguageChange={setCurrentLanguage} 
      />
      
      <main className="pt-20 section-padding">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl font-bold mb-8">Sitemap</h1>
            
            <p className="text-xl text-muted-foreground mb-12 leading-relaxed">
              Navigate through all pages and sections of the OUTBITS website.
            </p>

            <div className="grid gap-6">
              {sitePages.map((page, index) => (
                <div key={index} className="service-card">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-xl font-semibold mb-2">
                        <a 
                          href={page.href} 
                          className="hover:text-primary transition-colors"
                        >
                          {page.name}
                        </a>
                      </h3>
                      <p className="text-muted-foreground">{page.description}</p>
                    </div>
                    <div className="text-sm text-muted-foreground ml-4">
                      {page.href}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
      
      <Footer currentLanguage={currentLanguage} />
    </div>
  );
};

export default Sitemap;