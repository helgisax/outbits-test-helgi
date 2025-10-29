import { Button } from '@/components/ui/button';
import { ArrowRight, Play } from 'lucide-react';
import { getTranslation } from '@/lib/i18n';
import heroImage from '@/assets/hero-bg.jpg';

type Language = 'en' | 'es' | 'tr' | 'me';

interface HeroProps {
  currentLanguage: Language;
}

const Hero = ({ currentLanguage }: HeroProps) => {
  const trustLogos = [
    'Microsoft', 'IBM', 'Amazon', 'SGI Strategies Group', 
    'Microsoft Dynamics AX', 'Turkish Airlines'
  ];

  const scrollToContact = () => {
    const element = document.querySelector('#contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Cyberpunk Animated Background */}
      <div className="absolute inset-0 z-0">
        {/* Base gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900"></div>
        
        {/* Cyberpunk grid */}
        <div className="cyber-grid"></div>
        
        {/* Neon accents */}
        <div className="neon-accent"></div>
        
        {/* Floating particles */}
        <div className="absolute inset-0">
          {Array.from({ length: 10 }).map((_, i) => (
            <div key={i} className="particle"></div>
          ))}
        </div>
        
        {/* Overlay gradient for text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-black/20"></div>
      </div>

      {/* Content - Split Layout */}
      <div className="relative z-10 container-custom">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-5xl mx-auto">
            {/* Main Headlines */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white mb-8 leading-tight whitespace-pre-line">
              {getTranslation('hero.headline', currentLanguage)}
            </h1>
            
            {/* Description */}
            <p className="text-xl md:text-2xl text-white/95 mb-12 leading-relaxed max-w-3xl mx-auto">
              {getTranslation('hero.subheadline', currentLanguage)}
            </p>
            
            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 mb-16 justify-center">
              <Button 
                onClick={scrollToContact}
                className="btn-hero text-lg px-8 py-4 font-semibold"
              >
                {getTranslation('cta.getQuote', currentLanguage)}
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              
              <Button 
                onClick={scrollToContact}
                className="btn-hero-outline text-lg px-8 py-4 font-semibold text-white border-2 border-white hover:bg-white hover:text-primary"
              >
                <Play className="mr-2 h-5 w-5" />
                {getTranslation('cta.bookCall', currentLanguage)}
              </Button>
            </div>
          </div>
        </div>
      </div>

    </section>
  );
};

export default Hero;