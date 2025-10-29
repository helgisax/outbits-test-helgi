type Language = 'en' | 'es' | 'tr' | 'me';

interface Translations {
  [key: string]: {
    [lang in Language]: string;
  };
}

export const translations: Translations = {
  // Header
  'nav.services': {
    en: 'Services',
    es: 'Servicios',
    tr: 'Hizmetler',
    me: 'Usluge'
  },
  'nav.whyUs': {
    en: 'Why OUTBITS',
    es: 'Por qué OUTBITS',
    tr: 'Neden OUTBITS',
    me: 'Zašto OUTBITS'
  },
  'nav.outcomes': {
    en: 'Outcomes',
    es: 'Resultados',
    tr: 'Sonuçlar',
    me: 'Rezultati'
  },
  'nav.contact': {
    en: 'Contact',
    es: 'Contacto',
    tr: 'İletişim',
    me: 'Kontakt'
  },
  'cta.getQuote': {
    en: 'Get a quote',
    es: 'Solicitar presupuesto',
    tr: 'Teklif Al',
    me: 'Zatražite ponudu'
  },
  'cta.bookCall': {
    en: 'Book a 30-min discovery call',
    es: 'Reservar llamada de 30 min',
    tr: '30 dakikalık görüşme rezervasyonu',
    me: 'Rezervišite 30-min razgovor'
  },

  // Hero
  'hero.headline': {
    en: 'Ship Agentic AI\nCut AWS costs\nScale with confidence',
    es: 'Implementa IA Agéntica\nReduce costos AWS\nEscala con confianza',
    tr: 'Acentik AI Dağıt\nAWS Maliyetlerini Düşür\nGüvenle Büyü',
    me: 'Implementirajte Agentic AI\nSmanjite AWS troškove\nSkalirajte sa povjerenjem'
  },
  'hero.subheadline': {
    en: 'We deliver Agentic AI, DevOps, AWS migrations, and full-stack teams with 24/7 global coverage 🚀',
    es: 'Entregamos IA Agéntica, DevOps, migraciones AWS y equipos full-stack con cobertura global 24/7 🚀',
    tr: 'Acentik AI, DevOps, AWS göçleri ve 7/24 küresel kapsama sahip tam yığın ekipleri sunuyoruz 🚀',
    me: 'Dostavljamo Agentic AI, DevOps, AWS migracije i full-stack timove sa 24/7 globalnim pokrivanjem 🚀'
  },

  // Services
  'services.title': {
    en: 'Our Services',
    es: 'Nuestros Servicios',
    tr: 'Hizmetlerimiz',
    me: 'Naše usluge'
  },
  'services.ai.title': {
    en: 'Agentic AI',
    es: 'IA Agéntica',
    tr: 'Acentik AI',
    me: 'Agentic AI'
  },
  'services.ai.desc': {
    en: 'Design, deploy, and operate real-world agents that automate support, sales, and ops.',
    es: 'Diseña, despliega y opera agentes del mundo real que automatizan soporte, ventas y operaciones.',
    tr: 'Destek, satış ve operasyonları otomatikleştiren gerçek dünya acentelerini tasarlayın, dağıtın ve işletin.',
    me: 'Dizajnirajte, implementirajte i upravljajte stvarnim agentima koji automatizuju podršku, prodaju i operacije.'
  },
  'services.testing.title': {
    en: 'Test Automation',
    es: 'Automatización de Pruebas',
    tr: 'Test Otomasyonu',
    me: 'Automatizacija testiranja'
  },
  'services.testing.desc': {
    en: 'Language-agnostic frameworks with CI from day one. Targets agreed upfront.',
    es: 'Frameworks agnósticos del lenguaje con CI desde el primer día. Objetivos acordados por adelantado.',
    tr: 'İlk günden CI ile dil agnostik çerçeveler. Hedefler önceden kararlaştırıldı.',
    me: 'Jezički-nezavisni okviri sa CI od prvog dana. Ciljevi dogovoreni unaprijed.'
  },
  'services.devops.title': {
    en: 'DevOps',
    es: 'DevOps',
    tr: 'DevOps',
    me: 'DevOps'
  },
  'services.devops.desc': {
    en: 'IaC, CI/CD, SRE, and observability to move faster with less risk.',
    es: 'IaC, CI/CD, SRE y observabilidad para moverse más rápido con menos riesgo.',
    tr: 'Daha az riskle daha hızlı hareket etmek için IaC, CI/CD, SRE ve gözlemlenebilirlik.',
    me: 'IaC, CI/CD, SRE i posmatranje da biste se kretali brže sa manjim rizikom.'
  },

  // Footer
  'footer.description': {
    en: 'Agentic AI, DevOps, and AWS solutions with 24/7 global coverage. Senior engineers delivering outcomes that matter.',
    es: 'Soluciones de IA Agéntica, DevOps y AWS con cobertura global 24/7. Ingenieros senior entregando resultados que importan.',
    tr: '7/24 küresel kapsama ile Acentik AI, DevOps ve AWS çözümleri. Önemli sonuçlar sunan kıdemli mühendisler.',
    me: 'Agentic AI, DevOps i AWS rješenja sa 24/7 globalnim pokrivanjem. Iskusni inženjeri koji dostavljaju rezultate koji su bitni.'
  },
  'footer.legal': {
    en: 'Legal',
    es: 'Legal',
    tr: 'Yasal',
    me: 'Pravno'
  },
  'footer.company': {
    en: 'Company',
    es: 'Empresa',
    tr: 'Şirket',
    me: 'Kompanija'
  },
  'footer.privacyPolicy': {
    en: 'Privacy Policy',
    es: 'Política de Privacidad',
    tr: 'Gizlilik Politikası',
    me: 'Politika privatnosti'
  },
  'footer.termsOfService': {
    en: 'Terms of Service',
    es: 'Términos de Servicio',
    tr: 'Hizmet Şartları',
    me: 'Uslovi korištenja'
  },
  'footer.cookiePolicy': {
    en: 'Cookie Policy',
    es: 'Política de Cookies',
    tr: 'Çerez Politikası',
    me: 'Politika kolačića'
  },
  'footer.careers': {
    en: 'Careers',
    es: 'Carreras',
    tr: 'Kariyer',
    me: 'Karijera'
  },
  'footer.sitemap': {
    en: 'Sitemap',
    es: 'Mapa del Sitio',
    tr: 'Site Haritası',
    me: 'Mapa sajta'
  },
  'footer.contact': {
    en: 'Contact',
    es: 'Contacto',
    tr: 'İletişim',
    me: 'Kontakt'
  },
  'footer.companyInfo': {
    en: 'DRUŠTVO SA OGRANICENOM ODGOVORNOŠĆU NEW SOLUTIONS DOO',
    es: 'DRUŠTVO SA OGRANICENOM ODGOVORNOŠĆU NEW SOLUTIONS DOO',
    tr: 'DRUŠTVO SA OGRANICENOM ODGOVORNOŠĆU NEW SOLUTIONS DOO',
    me: 'DRUŠTVO SA OGRANIČENOM ODGOVORNOŠĆU NEW SOLUTIONS DOO'
  },
  'footer.established': {
    en: 'Established: 23.02.2023 | Montenegro',
    es: 'Establecido: 23.02.2023 | Montenegro',
    tr: 'Kuruluş: 23.02.2023 | Karadağ',
    me: 'Osnovano: 23.02.2023 | Crna Gora'
  },
  'footer.copyright': {
    en: '© 2024 OUTBITS. All rights reserved.',
    es: '© 2024 OUTBITS. Todos los derechos reservados.',
    tr: '© 2024 OUTBITS. Tüm hakları saklıdır.',
    me: '© 2024 OUTBITS. Sva prava zadržana.'
  }
};

export const getTranslation = (key: string, lang: Language): string => {
  return translations[key]?.[lang] || translations[key]?.['en'] || key;
};

export const isRTL = (lang: Language): boolean => {
  return false;
};

export const languages = [
  { code: 'en' as Language, name: 'English', flag: '🇺🇸' },
  { code: 'es' as Language, name: 'Español', flag: '🇪🇸' },
  { code: 'tr' as Language, name: 'Türkçe', flag: '🇹🇷' },
  { code: 'me' as Language, name: 'Crnogorski', flag: '🇲🇪' },
];