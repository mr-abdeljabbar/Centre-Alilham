import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  Globe, 
  Monitor, 
  HeartHandshake, 
  Shield, 
  UserCircle,
  CheckCircle2
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const reasons = [
  {
    icon: Globe,
    title: 'Expertise internationale',
    description: 'Formations spécialisées en France (Brest, Clermont-Ferrand, Rennes, Montpellier) et expérience au CHU Med 6 Marrakech.',
  },
  {
    icon: Monitor,
    title: 'Technologies modernes',
    description: 'Équipements d\'échographie 3D/4D de dernière génération et techniques chirurgicales mini-invasives.',
  },
  {
    icon: HeartHandshake,
    title: 'Approche humaine',
    description: 'Un accompagnement personnalisé et bienveillant, à l\'écoute de vos besoins et de vos préoccupations.',
  },
  {
    icon: Shield,
    title: 'Sécurité & confidentialité',
    description: 'Respect strict de la confidentialité médicale et protocoles de sécurité aux normes internationales.',
  },
  {
    icon: UserCircle,
    title: 'Suivi complet',
    description: 'Accompagnement de la femme à toutes les étapes de sa vie : adolescence, maternité, ménopause.',
  },
];

const WhyChooseUs = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const image = imageRef.current;
    const content = contentRef.current;

    if (!section || !image || !content) return;

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
        }
      });

      // ENTRANCE (0% - 30%)
      scrollTl.fromTo(
        image,
        { x: '-60vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'power2.out' },
        0
      );
      scrollTl.fromTo(
        content,
        { x: '40vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'power2.out' },
        0
      );

      // SETTLE (30% - 70%)

      // EXIT (70% - 100%)
      scrollTl.fromTo(
        image,
        { x: 0, opacity: 1 },
        { x: '-18vw', opacity: 0.25, ease: 'power2.in' },
        0.7
      );
      scrollTl.fromTo(
        content,
        { x: 0, opacity: 1 },
        { x: '18vw', opacity: 0.25, ease: 'power2.in' },
        0.7
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="why-us"
      ref={sectionRef}
      className="relative w-full h-screen overflow-hidden bg-medical-cloud z-40"
    >
      {/* Image Panel */}
      <div
        ref={imageRef}
        className="absolute left-[6vw] top-[14vh] w-[88vw] h-[72vh] rounded-4xl overflow-hidden shadow-image"
      >
        <img
          src="/images/3.jpg"
          alt="Dr Ilham avec nouveau-nés"
          className="w-full h-full object-cover"
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-medical-ink/50 via-medical-ink/20 to-transparent" />
      </div>

      {/* Content Card */}
      <div
        ref={contentRef}
        className="absolute right-[8vw] top-1/2 -translate-y-1/2 w-full max-w-[520px] bg-white rounded-3xl shadow-card p-8 md:p-10"
      >
        {/* Accent rule */}
        <div className="w-16 h-0.5 bg-medical-blue rounded-full mb-6" />

        <div className="flex items-center gap-2 mb-4">
          <CheckCircle2 className="w-5 h-5 text-medical-blue" />
          <span className="text-sm font-medium text-medical-blue uppercase tracking-wide">
            Pourquoi nous choisir
          </span>
        </div>

        <h2 className="font-heading text-2xl md:text-3xl font-bold text-medical-ink leading-tight mb-6">
          L'excellence médicale au service des femmes
        </h2>

        <div className="space-y-5">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <div key={index} className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-medical-blue/10 flex items-center justify-center flex-shrink-0">
                  <Icon className="w-5 h-5 text-medical-blue" />
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-medical-ink mb-1">
                    {reason.title}
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed">
                    {reason.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
