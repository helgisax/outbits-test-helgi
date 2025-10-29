import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Menu, X } from 'lucide-react';
import LanguageSwitcher from './LanguageSwitcher';

import { getTranslation } from '@/lib/i18n';

type Language = 'en' | 'es' | 'tr' | 'me';

interface HeaderProps {
  currentLanguage: Language;
  onLanguageChange: (lang: Language) => void;
}

const Header = ({ currentLanguage, onLanguageChange }: HeaderProps) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { key: 'nav.services', href: '#services' },
    { key: 'nav.whyUs', href: '#why-us' },
    { key: 'nav.outcomes', href: '#outcomes' },
    { key: 'nav.contact', href: '#contact' },
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-gradient-to-r from-primary/95 to-accent/95 backdrop-blur-md shadow-lg' 
          : 'bg-gradient-to-r from-primary/80 to-accent/80 backdrop-blur-sm'
      }`}
    >
      <div className="container-custom">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <div className="flex items-center">
            <button 
              onClick={() => window.location.href = '/'}
              className="text-2xl font-bold text-white hover:text-white/80 transition-colors"
              aria-label="OUTBITS Home"
            >
              OUTBITS
            </button>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.key}
                onClick={() => scrollToSection(item.href)}
                className="text-white hover:text-white/80 transition-colors font-medium"
              >
                {getTranslation(item.key, currentLanguage)}
              </button>
            ))}
          </nav>

          {/* Right side - Language Switcher & CTA */}
          <div className="flex items-center space-x-4">
            <LanguageSwitcher 
              currentLanguage={currentLanguage} 
              onLanguageChange={onLanguageChange} 
            />
            <Button 
              onClick={() => scrollToSection('#contact')}
              className="bg-white text-primary hover:bg-white/90 px-6 py-2 rounded-lg font-semibold transition-all hidden sm:inline-flex"
            >
              {getTranslation('cta.getQuote', currentLanguage)}
            </Button>
            
            {/* Mobile menu button */}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden"
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="lg:hidden border-t border-white/20 bg-gradient-to-r from-primary/95 to-accent/95 backdrop-blur-md">
            <nav className="py-4 space-y-4">
              {navItems.map((item) => (
                <button
                  key={item.key}
                  onClick={() => scrollToSection(item.href)}
                  className="block w-full text-left px-4 py-2 text-white hover:text-white/80 transition-colors font-medium"
                >
                  {getTranslation(item.key, currentLanguage)}
                </button>
              ))}
              <div className="px-4 pt-4">
                <Button 
                  onClick={() => scrollToSection('#contact')}
                  className="bg-white text-primary hover:bg-white/90 px-6 py-2 rounded-lg font-semibold transition-all w-full"
                >
                  {getTranslation('cta.getQuote', currentLanguage)}
                </Button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;