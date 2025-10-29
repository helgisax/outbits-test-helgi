import { TrendingUp, Clock, Shield, Zap, DollarSign, Users } from 'lucide-react';

type Language = 'en' | 'es' | 'tr' | 'me';

interface OutcomesSectionProps {
  currentLanguage: Language;
}

const OutcomesSection = ({ currentLanguage }: OutcomesSectionProps) => {
  const outcomes = [
    {
      icon: TrendingUp,
      title: 'Agentic AI (eCommerce Support)',
      outcome: '−70% average handle time, +5% checkout conversion',
      stack: 'Azure OpenAI, LangChain, vector DB, event bus',
      metric: '70%',
      color: 'from-primary to-accent'
    },
    {
      icon: Clock,
      title: 'Agentic AI (Travel Ops)',
      outcome: '−60% manual escalations, MTTR −45%',
      stack: 'Bedrock/Vertex AI, Step Functions, Slack/Teams',
      metric: '60%',
      color: 'from-accent to-brand-blue'
    },
    {
      icon: Shield,
      title: 'Test Automation (Fintech)',
      outcome: '85% regression coverage, 2 weeks → 3 days releases',
      stack: 'Playwright/Pytest, JUnit, GitHub Actions, Allure',
      metric: '85%',
      color: 'from-brand-blue to-brand-teal'
    },
    {
      icon: Zap,
      title: 'DevOps (SaaS Platform)',
      outcome: '4× deployment frequency, −60% MTTR',
      stack: 'Terraform, EKS, Argo CD, Prometheus, OTel',
      metric: '4×',
      color: 'from-brand-teal to-primary'
    },
    {
      icon: DollarSign,
      title: 'AWS Migration (EdTech)',
      outcome: '62% infra cost reduction, 99.95% uptime',
      stack: 'AWS Landing Zone, Control Tower, ALB, RDS',
      metric: '62%',
      color: 'from-primary to-brand-blue'
    },
    {
      icon: Users,
      title: 'Staff Augmentation',
      outcome: '30% faster roadmap delivery, fewer rollbacks',
      stack: 'Senior engineers, agile practices, tooling',
      metric: '30%',
      color: 'from-brand-blue to-accent'
    }
  ];

  return (
    <section id="outcomes" className="section-padding bg-secondary/30">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Featured Outcomes
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Real results from recent client engagements across different industries
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {outcomes.map((outcome, index) => {
            const Icon = outcome.icon;
            return (
              <div key={index} className="service-card group">
                <div className="flex items-center justify-between mb-6">
                  <div className={`w-16 h-16 rounded-xl bg-gradient-to-r ${outcome.color} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                  <div className="text-right">
                    <div className={`text-3xl font-bold bg-gradient-to-r ${outcome.color} bg-clip-text text-transparent`}>
                      {outcome.metric}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      improvement
                    </div>
                  </div>
                </div>
                
                <h3 className="text-lg font-bold mb-3">
                  {outcome.title}
                </h3>
                
                <p className="text-foreground font-medium mb-4">
                  {outcome.outcome}
                </p>

                <div className="pt-4 border-t border-border">
                  <div className="text-xs text-muted-foreground mb-1">Tech Stack:</div>
                  <div className="text-sm text-foreground">
                    {outcome.stack}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default OutcomesSection;