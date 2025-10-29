import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Calendar, Send, Phone, Mail, MapPin } from 'lucide-react';
import { getTranslation } from '@/lib/i18n';
import { toast } from '@/hooks/use-toast';

type Language = 'en' | 'es' | 'tr' | 'me';

interface ContactSectionProps {
  currentLanguage: Language;
}

const ContactSection = ({ currentLanguage }: ContactSectionProps) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    website: '',
    message: '',
    nda: false
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Simulate form submission
    try {
      // Here you would send to your webhook endpoint
      console.log('Form submitted:', formData);
      
      toast({
        title: "Message sent successfully!",
        description: "We'll get back to you within 24 hours.",
      });
      
      // Reset form
      setFormData({
        name: '',
        email: '',
        phone: '',
        website: '',
        message: '',
        nda: false
      });
    } catch (error) {
      toast({
        title: "Error sending message",
        description: "Please try again or contact us directly.",
        variant: "destructive",
      });
    }
  };

  const contactTranslations = {
    'contact.title': {
      en: 'Ready to Scale Your Business?',
      es: '¿Listo para Escalar tu Negocio?',
      tr: 'İşinizi Büyütmeye Hazır mısınız?',
      me: 'Spremni da Povećate Svoj Posao?'
    },
    'contact.subtitle': {
      en: "Let's discuss your project and see how OUTBITS can accelerate your growth.",
      es: 'Hablemos de tu proyecto y veamos cómo OUTBITS puede acelerar tu crecimiento.',
      tr: 'Projenizi tartışalım ve OUTBITS\'in büyümenizi nasıl hızlandırabileceğini görelim.',
      me: 'Razgovarajmo o vašem projektu i vidimo kako OUTBITS može ubrzati vaš rast.'
    },
    'form.name': {
      en: 'Full Name',
      es: 'Nombre Completo',
      tr: 'Ad Soyad',
      me: 'Puno Ime'
    },
    'form.email': {
      en: 'Email Address',
      es: 'Dirección de Correo',
      tr: 'E-posta Adresi',
      me: 'Email Adresa'
    },
    'form.phone': {
      en: 'Phone Number',
      es: 'Número de Teléfono',
      tr: 'Telefon Numarası',
      me: 'Broj Telefona'
    },
    'form.website': {
      en: 'Company Website',
      es: 'Sitio Web de la Empresa',
      tr: 'Şirket Web Sitesi',
      me: 'Web Stranica Kompanije'
    },
    'form.message': {
      en: 'Tell us about your project...',
      es: 'Cuéntanos sobre tu proyecto...',
      tr: 'Projeniz hakkında bize anlatın...',
      me: 'Recite nam o vašem projektu...'
    },
    'form.nda': {
      en: 'I agree to sign an NDA for this discussion',
      es: 'Acepto firmar un NDA para esta discusión',
      tr: 'Bu tartışma için bir gizlilik anlaşması imzalamayı kabul ediyorum',
      me: 'Slažem se da potpišem NDA za ovu diskusiju'
    },
    'form.submit': {
      en: 'Send Message',
      es: 'Enviar Mensaje',
      tr: 'Mesaj Gönder',
      me: 'Pošaljite Poruku'
    },
    'contact.prefer': {
      en: 'Prefer to talk?',
      es: '¿Prefieres hablar?',
      tr: 'Konuşmayı mı tercih ediyorsunuz?',
      me: 'Preferirate da razgovarate?'
    },
    'contact.schedule': {
      en: 'Schedule a Call',
      es: 'Programar una Llamada',
      tr: 'Arama Planla',
      me: 'Zakazivanje Poziva'
    }
  };

  const getContactTranslation = (key: string): string => {
    return contactTranslations[key]?.[currentLanguage] || key;
  };

  return (
    <section id="contact" className="section-padding bg-gradient-to-r from-primary/5 to-accent/5">
      <div className="container-custom">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
              {getContactTranslation('contact.title')}
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              {getContactTranslation('contact.subtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Input
                      placeholder={getContactTranslation('form.name')}
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      required
                      aria-label={getContactTranslation('form.name')}
                      name="name"
                    />
                  </div>
                  <div>
                    <Input
                      type="email"
                      placeholder={getContactTranslation('form.email')}
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      required
                      aria-label={getContactTranslation('form.email')}
                      name="email"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Input
                      placeholder={getContactTranslation('form.phone')}
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      aria-label={getContactTranslation('form.phone')}
                      name="phone"
                    />
                  </div>
                  <div>
                    <Input
                      placeholder={getContactTranslation('form.website')}
                      value={formData.website}
                      onChange={(e) => setFormData({...formData, website: e.target.value})}
                      aria-label={getContactTranslation('form.website')}
                      name="website"
                    />
                  </div>
                </div>

                <div>
                  <Textarea
                    placeholder={getContactTranslation('form.message')}
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    required
                    aria-label={getContactTranslation('form.message')}
                    name="message"
                  />
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="nda-checkbox"
                    checked={formData.nda}
                    onCheckedChange={(checked) => setFormData({...formData, nda: !!checked})}
                    aria-label={getContactTranslation('form.nda')}
                  />
                  <label htmlFor="nda-checkbox" className="text-sm text-muted-foreground cursor-pointer">
                    {getContactTranslation('form.nda')}
                  </label>
                </div>

                <Button 
                  type="submit" 
                  className="btn-hero w-full"
                  aria-label={getContactTranslation('form.submit')}
                >
                  <Send className="mr-2 h-5 w-5" />
                  {getContactTranslation('form.submit')}
                </Button>
              </form>
            </div>

            {/* Contact Info */}
            <div className="space-y-8">
              <div className="bg-white rounded-2xl p-8 shadow-lg">
                <h3 className="text-2xl font-bold mb-6">{getContactTranslation('contact.prefer')}</h3>
                <Button 
                  className="btn-hero-outline w-full mb-6"
                  aria-label={getContactTranslation('contact.schedule')}
                  type="button"
                >
                  <Calendar className="mr-2 h-5 w-5" />
                  {getContactTranslation('contact.schedule')}
                </Button>
                
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Phone className="h-5 w-5 text-primary" aria-hidden="true" />
                    <a href="tel:+38267486736" className="hover:text-primary transition-colors">+382 67 486 736</a>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="h-5 w-5 text-primary" aria-hidden="true" />
                    <a href="mailto:info@outbits.net" className="hover:text-primary transition-colors">info@outbits.net</a>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="h-5 w-5 text-primary mt-1" />
                    <div>
                      <p className="font-semibold">OUTBITS</p>
                      <p className="text-sm text-muted-foreground">
                        NJEGOŠEVA 136<br />
                        HERCEG NOVI, Montenegro
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-primary to-accent rounded-2xl p-8 text-white">
                <h3 className="text-xl font-bold mb-4">🚀 Ready to start?</h3>
                <p className="mb-4">Get a pilot project running in just 2 weeks.</p>
                <ul className="space-y-2 text-sm opacity-90">
                  <li>✓ 24/7 global coverage</li>
                  <li>✓ Senior-led teams</li>
                  <li>✓ Transparent pricing</li>
                  <li>✓ NDA by default</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;