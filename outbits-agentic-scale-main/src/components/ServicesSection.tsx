import { Bot, ShieldCheck, Settings, Cloud, Users, UserPlus } from 'lucide-react';
import { getTranslation } from '@/lib/i18n';

type Language = 'en' | 'es' | 'tr' | 'me';

interface ServicesSectionProps {
  currentLanguage: Language;
}

const ServicesSection = ({ currentLanguage }: ServicesSectionProps) => {
  const services = [
    {
      icon: Bot,
      titleKey: 'services.ai.title',
      descKey: 'services.ai.desc',
      gradient: 'from-primary to-accent'
    },
    {
      icon: ShieldCheck,
      titleKey: 'services.testing.title',
      descKey: 'services.testing.desc',
      gradient: 'from-accent to-brand-blue'
    },
    {
      icon: Settings,
      titleKey: 'services.devops.title',
      descKey: 'services.devops.desc',
      gradient: 'from-brand-blue to-primary'
    },
    {
      icon: Cloud,
      titleKey: 'services.aws.title',
      descKey: 'services.aws.desc',
      gradient: 'from-primary to-brand-teal'
    },
    {
      icon: Users,
      titleKey: 'services.outsourcing.title',
      descKey: 'services.outsourcing.desc',
      gradient: 'from-brand-teal to-accent'
    },
    {
      icon: UserPlus,
      titleKey: 'services.staffaug.title',
      descKey: 'services.staffaug.desc',
      gradient: 'from-accent to-primary'
    }
  ];

  // Expanded translations for services
  const serviceTranslations = {
    'services.aws.title': {
      en: 'AWS Migrations',
      es: 'Migraciones AWS',
      tr: 'AWS Göçleri',
      me: 'AWS Migracije'
    },
    'services.aws.desc': {
      en: 'Migrate, modernize, and optimize costs using credits and best practices.',
      es: 'Migra, moderniza y optimiza costos usando créditos y mejores prácticas.',
      tr: 'Krediler ve en iyi uygulamaları kullanarak göç edin, modernize edin ve maliyetleri optimize edin.',
      me: 'Migrirajte, modernizirajte i optimizirajte troškove koristeći kredite i najbolje prakse.'
    },
    'services.outsourcing.title': {
      en: 'Outsourcing',
      es: 'Outsourcing',
      tr: 'Dış Kaynak',
      me: 'Autsorsing'
    },
    'services.outsourcing.desc': {
      en: 'Cross-functional squads that own outcomes.',
      es: 'Equipos multifuncionales que son dueños de los resultados.',
      tr: 'Sonuçlara sahip çok fonksiyonlu ekipler.',
      me: 'Multifunkcionalni timovi koji posjeduju rezultate.'
    },
    'services.staffaug.title': {
      en: 'Staff Augmentation',
      es: 'Aumento de Personal',
      tr: 'Personel Artırma',
      me: 'Proširivanje kadra'
    },
    'services.staffaug.desc': {
      en: 'Senior engineers embedded into your team.',
      es: 'Ingenieros senior integrados en tu equipo.',
      tr: 'Ekibinize entegre kıdemli mühendisler.',
      me: 'Iskusni inženjeri integrisani u vaš tim.'
    }
  };

  const getServiceTranslation = (key: string): string => {
    return serviceTranslations[key]?.[currentLanguage] || 
           getTranslation(key, currentLanguage);
  };

  return (
    <section id="services" className="section-padding bg-secondary/30">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            {getTranslation('services.title', currentLanguage)}
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            End-to-end technology solutions that drive growth and reduce operational overhead
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div key={index} className="service-card group">
                <div className={`w-16 h-16 rounded-xl bg-gradient-to-r ${service.gradient} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  <Icon className="h-8 w-8 text-white" />
                </div>
                
                <h3 className="text-xl font-bold mb-4">
                  {getServiceTranslation(service.titleKey)}
                </h3>
                
                <p className="text-muted-foreground leading-relaxed">
                  {getServiceTranslation(service.descKey)}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;