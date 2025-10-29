import { Github, Linkedin, Mail, Phone, MapPin } from 'lucide-react';
import { getTranslation } from '@/lib/i18n';

type Language = 'en' | 'es' | 'tr' | 'me';

interface FooterProps {
  currentLanguage?: Language;
}

const Footer = ({ currentLanguage = 'en' }: FooterProps) => {
  const footerLinks = {
    legal: [
      { name: getTranslation('footer.privacyPolicy', currentLanguage), href: '/privacy-policy' },
      { name: getTranslation('footer.termsOfService', currentLanguage), href: '/terms-of-service' },
      { name: getTranslation('footer.cookiePolicy', currentLanguage), href: '/cookie-policy' },
    ],
    company: [
      { name: getTranslation('footer.careers', currentLanguage), href: '/careers' },
      { name: getTranslation('footer.sitemap', currentLanguage), href: '/sitemap' },
      { name: getTranslation('footer.contact', currentLanguage), href: '/contact' },
    ]
  };

  return (
    <footer className="bg-foreground text-white">
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <h3 className="text-2xl font-bold gradient-text mb-4">OUTBITS</h3>
            <p className="text-white/80 mb-6 max-w-md">
              {getTranslation('footer.description', currentLanguage)}
            </p>
            
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-primary" />
                <span className="text-sm">+382 67 486 736</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-primary" />
                <span className="text-sm">info@outbits.net</span>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-primary mt-1" />
                <div className="text-sm">
                  <p>NJEGOŠEVA 136</p>
                  <p>HERCEG NOVI, Crna Gora</p>
                </div>
              </div>
            </div>
          </div>

          {/* Legal Links */}
          <div>
            <h4 className="font-semibold mb-4">{getTranslation('footer.legal', currentLanguage)}</h4>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href}
                    className="text-white/80 hover:text-white transition-colors text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="font-semibold mb-4">{getTranslation('footer.company', currentLanguage)}</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href}
                    className="text-white/80 hover:text-white transition-colors text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
            
            <div className="flex gap-4 mt-6">
              <a 
                href="#" 
                className="text-white/80 hover:text-white transition-colors"
                aria-label="Visit our Github"
              >
                <Github className="h-5 w-5" />
              </a>
              <a 
                href="#" 
                className="text-white/80 hover:text-white transition-colors"
                aria-label="Visit our LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/20 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-sm text-white/60">
              <p>{getTranslation('footer.companyInfo', currentLanguage)}</p>
              <p>{getTranslation('footer.established', currentLanguage)}</p>
            </div>
            <div className="text-sm text-white/60">
              {getTranslation('footer.copyright', currentLanguage)}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;