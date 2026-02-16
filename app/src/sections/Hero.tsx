import { useEffect, useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Calendar, Phone, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const ruleRef = useRef<HTMLDivElement>(null);

  // Auto-play entrance animation on load
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power2.out' } });

      // Image entrance
      tl.fromTo(
        imageRef.current,
        { opacity: 0, scale: 1.06 },
        { opacity: 1, scale: 1, duration: 0.9 }
      );

      // Card entrance
      tl.fromTo(
        cardRef.current,
        { x: 120, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.8 },
        '-=0.6'
      );

      // Accent rule
      tl.fromTo(
        ruleRef.current,
        { scaleX: 0 },
        { scaleX: 1, duration: 0.5 },
        '-=0.4'
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Scroll-driven animation
  useLayoutEffect(() => {
    const section = sectionRef.current;
    const image = imageRef.current;
    const card = cardRef.current;

    if (!section || !image || !card) return;

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
          onLeaveBack: () => {
            // Reset to visible when scrolling back to top
            gsap.set(image, { x: 0, opacity: 1 });
            gsap.set(card, { x: 0, opacity: 1 });
          }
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
        card,
        { x: '40vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'power2.out' },
        0
      );

      // SETTLE (30% - 70%) - elements hold position

      // EXIT (70% - 100%)
      scrollTl.fromTo(
        image,
        { x: 0, opacity: 1 },
        { x: '-18vw', opacity: 0.25, ease: 'power2.in' },
        0.7
      );
      scrollTl.fromTo(
        card,
        { x: 0, opacity: 1 },
        { x: '18vw', opacity: 0.25, ease: 'power2.in' },
        0.7
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const scrollToContact = () => {
    const element = document.querySelector('#contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative w-full h-screen overflow-hidden bg-medical-cloud z-10"
    >
      {/* Hero Image Panel */}
      <div
        ref={imageRef}
        className="absolute left-[6vw] top-[14vh] w-[88vw] h-[72vh] rounded-4xl overflow-hidden shadow-image"
      >
        <img
          src="/images/hero_bg.jpg"
          alt="Centre médical moderne"
          className="w-full h-full object-cover"
        />
        {/* Gradient overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-medical-ink/60 via-medical-ink/30 to-transparent" />
      </div>

      {/* Text Card */}
      <div
        ref={cardRef}
        className="absolute right-[8vw] top-1/2 -translate-y-1/2 w-full max-w-[520px] bg-white rounded-3xl shadow-card p-8 md:p-10"
      >
        {/* Accent rule */}
        <div
          ref={ruleRef}
          className="w-16 h-0.5 bg-medical-blue rounded-full mb-6 origin-left"
        />

        <h1 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-medical-ink leading-tight mb-4">
          Dr Ilham YASSINE
        </h1>
        <p className="text-medical-blue font-medium text-lg mb-4">
          Spécialiste en Gynécologie Obstétrique
        </p>
        <p className="text-gray-600 text-base md:text-lg leading-relaxed mb-8">
          Accompagnement médical personnalisé pour la santé et le bien-être de la femme. De la prévention à la maternité, nous sommes à vos côtés.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4">
          <Button
            size="lg"
            className="rounded-full bg-medical-blue hover:bg-medical-blue-dark text-white px-8 py-6 text-base font-medium transition-all hover:shadow-lg hover:scale-105"
            onClick={scrollToContact}
          >
            <Calendar className="w-5 h-5 mr-2" />
            Prendre Rendez-vous
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="rounded-full border-2 border-medical-ink text-medical-ink hover:bg-medical-ink hover:text-white px-8 py-6 text-base font-medium transition-all"
            onClick={() => {
              const el = document.querySelector('#services');
              el?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            <Phone className="w-5 h-5 mr-2" />
            Appeler Maintenant
            <ChevronRight className="w-4 h-4 ml-1" />
          </Button>
        </div>

        {/* Emergency number */}
        <div className="mt-8 pt-6 border-t border-gray-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center">
              <Phone className="w-5 h-5 text-red-500" />
            </div>
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-wide">Numéro d'urgence 24/7</p>
              <a 
                href="tel:+212649130593" 
                className="text-lg font-bold text-medical-ink hover:text-medical-blue transition-colors"
              >
                +212 6 49 13 05 93
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
