import microsoftLogo from '@/assets/logos/microsoft.png';
import ibmLogo from '@/assets/logos/ibm.png';
import amazonLogo from '@/assets/logos/amazon.png';
import turkishAirlinesLogo from '@/assets/logos/turkish-airlines.png';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";

const PartnersSection = () => {
  const trustLogos = [
    { src: microsoftLogo, alt: 'Microsoft' },
    { src: ibmLogo, alt: 'IBM' },
    { src: amazonLogo, alt: 'Amazon' },
    { src: turkishAirlinesLogo, alt: 'Turkish Airlines' }
  ];

  return (
    <section className="section-padding bg-gradient-to-br from-muted/20 via-background/80 to-muted/30 backdrop-blur-sm border-y border-border/10">
      <div className="container-custom">
        <div className="text-center max-w-5xl mx-auto">
          <p className="text-muted-foreground text-lg mb-8 font-medium">
            Trusted by leading companies worldwide
          </p>
          <Carousel
            opts={{
              align: "start",
              loop: true,
              dragFree: true,
              containScroll: false,
            }}
            className="w-full relative"
          >
            <CarouselContent className="-ml-2 md:-ml-4">
              {[...trustLogos, ...trustLogos].map((logo, index) => (
                <CarouselItem key={index} className="pl-2 md:pl-4 basis-1/2 md:basis-1/3 lg:basis-1/4">
                  <div className="flex items-center justify-center h-48">
                    <div className="w-96 h-48 flex items-center justify-center opacity-80 hover:opacity-100 transition-all duration-300 hover:scale-105 cursor-default">
                      <img 
                        src={logo.src} 
                        alt={logo.alt} 
                        className="w-full h-full object-contain p-6 filter drop-shadow-lg"
                        style={{ transform: 'scale(1.2)' }}
                      />
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden md:flex -left-12" />
            <CarouselNext className="hidden md:flex -right-12" />
          </Carousel>
        </div>
      </div>
    </section>
  );
};

export default PartnersSection;