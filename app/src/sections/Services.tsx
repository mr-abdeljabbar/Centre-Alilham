import { useRef, useLayoutEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  Baby, 
  Activity, 
  Scan, 
  Heart, 
  Users, 
  Sparkles,
  Microscope,
  Stethoscope,
  ClipboardList,
  ChevronRight,
  X
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';

gsap.registerPlugin(ScrollTrigger);

interface Service {
  icon: React.ElementType;
  title: string;
  shortDesc: string;
  fullDesc: string;
}

const services: Service[] = [
  {
    icon: Baby,
    title: 'Suivi de grossesse',
    shortDesc: 'Accompagnement complet de la conception à la naissance',
    fullDesc: 'Notre service de suivi de grossesse offre un accompagnement personnalisé tout au long de votre grossesse. Nous réalisons des consultations régulières, des échographies de surveillance, des bilans sanguins et vous préparons sereinement à l\'accouchement.',
  },
  {
    icon: Activity,
    title: 'Cœlioscopie',
    shortDesc: 'Chirurgie mini-invasive par laparoscopie',
    fullDesc: 'La cœlioscopie est une technique chirurgicale mini-invasive qui permet de diagnostiquer et traiter diverses pathologies gynécologiques (endométriose, kystes, stérilité) avec des incisions minimes et une récupération rapide.',
  },
  {
    icon: Microscope,
    title: 'Hystéroscopie',
    shortDesc: 'Examen endoscopique de la cavité utérine',
    fullDesc: 'L\'hystéroscopie permet d\'explorer la cavité utérine à l\'aide d\'un endoscope. Cet examen est essentiel pour diagnostiquer et traiter les polypes, fibromes sous-muqueux, adhérences et autres anomalies utérines.',
  },
  {
    icon: Heart,
    title: 'Accouchement',
    shortDesc: 'Prise en charge de l\'accouchement en toute sécurité',
    fullDesc: 'Nous assurons la prise en charge complète de votre accouchement, de l\'arrivée à la maternité jusqu\'à votre retour à domicile. Notre équipe veille à votre confort et à la sécurité de vous et de votre bébé.',
  },
  {
    icon: Scan,
    title: 'Échographie 3D-4D',
    shortDesc: 'Imagerie fœtale de haute précision',
    fullDesc: 'Nos équipements d\'échographie 3D et 4D de dernière génération permettent d\'observer votre bébé avec une précision exceptionnelle. Ces examens sont réalisés dans un cadre rassurant et chaleureux.',
  },
  {
    icon: Stethoscope,
    title: 'Chirurgie gynécologique',
    shortDesc: 'Interventions chirurgicales spécialisées',
    fullDesc: 'Nous réalisons toutes les interventions chirurgicales gynécologiques, des interventions les plus courantes aux procédures les plus complexes, en utilisant les techniques les plus modernes et mini-invasives.',
  },
  {
    icon: Users,
    title: 'Stérilité du couple',
    shortDesc: 'Diagnostic et traitement de l\'infertilité',
    fullDesc: 'Notre service de fertilité accompagne les couples dans leur parcours de conception. Nous proposons un diagnostic complet, des traitements adaptés et un soutien émotionnel tout au long du processus.',
  },
  {
    icon: Sparkles,
    title: 'Troubles sexuels',
    shortDesc: 'Prise en charge des dysfonctionnements sexuels',
    fullDesc: 'Nous offrons une prise en charge discrète et professionnelle des troubles sexuels féminins. Notre approche combine expertise médicale et sensibilité pour vous aider à retrouver une vie sexuelle épanouie.',
  },
  {
    icon: ClipboardList,
    title: 'Gynécologie médicale',
    shortDesc: 'Prévention et suivi gynécologique régulier',
    fullDesc: 'Le suivi gynécologique régulier est essentiel pour préserver votre santé. Nous proposons des bilans complets, le dépistage des cancers, la contraception et le suivi de la ménopause.',
  },
  {
    icon: Microscope,
    title: 'Colposcopie',
    shortDesc: 'Examen du col de l\'utérus',
    fullDesc: 'La colposcopie est un examen qui permet d\'observer le col de l\'utérus en grandissant son image. Elle est réalisée lorsque le frottis cervical montre des anomalies ou en cas de suivi particulier.',
  },
  {
    icon: Activity,
    title: 'Chirurgie du cancer',
    shortDesc: 'Prise en charge oncologique gynécologique',
    fullDesc: 'Nous assurons la prise en charge chirurgicale des cancers gynécologiques (col, endomètre, ovaires) en collaboration avec une équipe pluridisciplinaire pour un traitement optimal.',
  },
  {
    icon: Heart,
    title: 'Chirurgie du sein',
    shortDesc: 'Diagnostic et traitement des pathologies mammaires',
    fullDesc: 'Notre service prend en charge le diagnostic et le traitement chirurgical des pathologies bénignes et malignes du sein, avec une approche conservatrice et esthétique privilégiée.',
  },
];

const Services = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const header = headerRef.current;
    const grid = gridRef.current;

    if (!section || !header || !grid) return;

    const ctx = gsap.context(() => {
      // Header animation
      gsap.fromTo(
        header,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: header,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Grid items stagger animation
      const cards = grid.querySelectorAll('.service-card');
      gsap.fromTo(
        cards,
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.08,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: grid,
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative w-full min-h-screen py-20 md:py-32 bg-medical-cloud z-30"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div ref={headerRef} className="text-center mb-16">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Stethoscope className="w-5 h-5 text-medical-blue" />
            <span className="text-sm font-medium text-medical-blue uppercase tracking-wide">
              Nos Services
            </span>
          </div>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-medical-ink mb-4">
            Une gamme complète de soins
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Du suivi de routine aux interventions spécialisées, nous vous offrons des services 
            médicaux de haute qualité dans un environnement moderne et rassurant.
          </p>
        </div>

        {/* Services Grid */}
        <div 
          ref={gridRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="service-card group bg-white rounded-3xl p-6 shadow-card hover:shadow-hover transition-all duration-300 hover:-translate-y-1 cursor-pointer"
                onClick={() => setSelectedService(service)}
              >
                <div className="w-14 h-14 rounded-2xl bg-medical-blue/10 flex items-center justify-center mb-4 group-hover:bg-medical-blue transition-colors duration-300">
                  <Icon className="w-7 h-7 text-medical-blue group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="font-heading font-semibold text-medical-ink text-lg mb-2 group-hover:text-medical-blue transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-4">
                  {service.shortDesc}
                </p>
                <div className="flex items-center text-medical-blue text-sm font-medium">
                  <span>En savoir plus</span>
                  <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Service Detail Dialog */}
      <Dialog open={!!selectedService} onOpenChange={() => setSelectedService(null)}>
        <DialogContent className="max-w-lg rounded-3xl p-0 overflow-hidden">
          {selectedService && (
            <>
              <div className="bg-medical-blue p-6">
                <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center mb-4">
                  <selectedService.icon className="w-8 h-8 text-white" />
                </div>
                <DialogHeader>
                  <DialogTitle className="text-white text-2xl font-heading">
                    {selectedService.title}
                  </DialogTitle>
                </DialogHeader>
              </div>
              <div className="p-6">
                <DialogDescription className="text-gray-600 text-base leading-relaxed">
                  {selectedService.fullDesc}
                </DialogDescription>
                <div className="mt-6 flex gap-3">
                  <Button
                    className="flex-1 rounded-full bg-medical-blue hover:bg-medical-blue-dark text-white"
                    onClick={() => {
                      setSelectedService(null);
                      const el = document.querySelector('#contact');
                      el?.scrollIntoView({ behavior: 'smooth' });
                    }}
                  >
                    Prendre rendez-vous
                  </Button>
                  <Button
                    variant="outline"
                    className="rounded-full"
                    onClick={() => setSelectedService(null)}
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default Services;
