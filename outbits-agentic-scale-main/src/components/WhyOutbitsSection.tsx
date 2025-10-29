import { Check, X } from 'lucide-react';

type Language = 'en' | 'es' | 'tr' | 'me';

interface WhyOutbitsSectionProps {
  currentLanguage: Language;
}

const WhyOutbitsSection = ({ currentLanguage }: WhyOutbitsSectionProps) => {
  const comparisons = [
    {
      feature: 'Ramp-up Time',
      outbits: 'Days, not months',
      typical: 'Slow staffing'
    },
    {
      feature: 'Timezone Coverage',
      outbits: '24/7 global',
      typical: 'Limited coverage'
    },
    {
      feature: 'Seniority Mix',
      outbits: 'Lead-heavy squads',
      typical: 'Junior-heavy'
    },
    {
      feature: 'Cost Control',
      outbits: 'Transparent. Cloud savings plan',
      typical: 'Opaque billing'
    },
    {
      feature: 'Security',
      outbits: 'ISO 27001/SOC 2 practices, GDPR-ready',
      typical: 'Undefined'
    },
    {
      feature: 'Trial Period',
      outbits: 'Start with a 2-week pilot',
      typical: 'No pilot'
    }
  ];

  return (
    <section id="why-us" className="section-padding">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Why OUTBITS?
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            See how we compare to typical IT outsourcing vendors
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            <div className="grid grid-cols-3 bg-gradient-to-r from-primary to-accent text-white">
              <div className="p-6">
                <h3 className="font-bold text-lg">Feature</h3>
              </div>
              <div className="p-6 border-l border-white/20">
                <h3 className="font-bold text-lg">OUTBITS</h3>
              </div>
              <div className="p-6 border-l border-white/20">
                <h3 className="font-bold text-lg">Typical Vendor</h3>
              </div>
            </div>

            {comparisons.map((item, index) => (
              <div key={index} className={`grid grid-cols-3 ${index % 2 === 0 ? 'bg-secondary/30' : 'bg-white'}`}>
                <div className="p-6">
                  <span className="font-semibold">{item.feature}</span>
                </div>
                <div className="p-6 border-l border-border flex items-center">
                  <Check className="h-5 w-5 text-green-600 mr-3 flex-shrink-0" />
                  <span className="text-green-800 font-medium">{item.outbits}</span>
                </div>
                <div className="p-6 border-l border-border flex items-center">
                  <X className="h-5 w-5 text-red-500 mr-3 flex-shrink-0" />
                  <span className="text-red-700">{item.typical}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <p className="text-sm text-muted-foreground">
              * ISO 27001/SOC 2 practices mentioned are followed but certifications not displayed as badges
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyOutbitsSection;