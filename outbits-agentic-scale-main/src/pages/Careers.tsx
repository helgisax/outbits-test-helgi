import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Mail } from 'lucide-react';
import { useState } from 'react';

type Language = 'en' | 'es' | 'tr' | 'me';

const Careers = () => {
  const [currentLanguage, setCurrentLanguage] = useState<Language>('en');

  const openPositions = [
    {
      title: "Senior AI Engineer",
      location: "Remote",
      type: "Full-time",
      description: "Lead the development of cutting-edge AI solutions for enterprise clients."
    },
    {
      title: "DevOps Engineer",
      location: "Remote",
      type: "Full-time", 
      description: "Design and implement scalable infrastructure solutions on AWS."
    },
    {
      title: "Full-Stack Developer",
      location: "Remote",
      type: "Full-time",
      description: "Build end-to-end web applications using modern technologies."
    }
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
            <h1 className="text-4xl font-bold mb-8">Careers at OUTBITS</h1>
            
            <p className="text-xl text-muted-foreground mb-12 leading-relaxed">
              Join our team of talented engineers and help shape the future of AI and cloud technologies. 
              We offer remote work, competitive compensation, and the opportunity to work on cutting-edge projects.
            </p>

            <div className="space-y-8 mb-12">
              <h2 className="text-2xl font-semibold">Open Positions</h2>
              
              {openPositions.map((position, index) => (
                <div key={index} className="service-card">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-semibold">{position.title}</h3>
                    <div className="text-sm text-muted-foreground">
                      {position.location} • {position.type}
                    </div>
                  </div>
                  <p className="text-muted-foreground mb-4">{position.description}</p>
                  <Button className="btn-hero">
                    Apply Now
                  </Button>
                </div>
              ))}
            </div>

            <div className="bg-muted/50 rounded-xl p-8 text-center">
              <h3 className="text-xl font-semibold mb-4">Don't see a position that fits?</h3>
              <p className="text-muted-foreground mb-6">
                We're always looking for talented individuals to join our team. Send us your resume 
                and tell us how you can contribute to OUTBITS.
              </p>
              <Button className="btn-hero">
                <Mail className="mr-2 h-4 w-4" />
                Send Resume
              </Button>
            </div>
          </div>
        </div>
      </main>
      
      <Footer currentLanguage={currentLanguage} />
    </div>
  );
};

export default Careers;