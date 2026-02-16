import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Award, GraduationCap, MapPin, Stethoscope, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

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
        }
      });

      // ENTRANCE (0% - 30%)
      scrollTl.fromTo(
        image,
        { x: '60vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'power2.out' },
        0
      );
      scrollTl.fromTo(
        card,
        { x: '-40vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'power2.out' },
        0
      );

      // SETTLE (30% - 70%)

      // EXIT (70% - 100%)
      scrollTl.fromTo(
        image,
        { x: 0, opacity: 1 },
        { x: '18vw', opacity: 0.25, ease: 'power2.in' },
        0.7
      );
      scrollTl.fromTo(
        card,
        { x: 0, opacity: 1 },
        { x: '-18vw', opacity: 0.25, ease: 'power2.in' },
        0.7
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const diplomas = [
    'Diplôme universitaire en échographie gynécologique obstétrique – Brest, France',
    'Diplôme universitaire en chirurgie cœlioscopique – Clermont-Ferrand, France',
    'Diplôme universitaire en stérilité du couple – Rennes, France',
    'Diplôme universitaire en chirurgie vaginale – Montpellier, France',
  ];

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative w-full h-screen overflow-hidden bg-medical-cloud z-20"
    >
      {/* Image Panel */}
      <div
        ref={imageRef}
        className="absolute right-[6vw] top-[14vh] w-[88vw] h-[72vh] rounded-4xl overflow-hidden shadow-image"
      >
        <img
          src="/images/profil.jpg"
          alt="Dr Ilham Yassine"
          className="w-full h-full object-cover object-top"
        />
        {/* Subtle gradient */}
        <div className="absolute inset-0 bg-gradient-to-l from-transparent via-transparent to-medical-cloud/50" />
      </div>

      {/* Text Card */}
      <div
        ref={cardRef}
        className="absolute left-[8vw] top-1/2 -translate-y-1/2 w-full max-w-[560px] bg-white rounded-3xl shadow-card p-8 md:p-10"
      >
        {/* Accent rule */}
        <div className="w-16 h-0.5 bg-medical-blue rounded-full mb-6" />

        <div className="flex items-center gap-2 mb-4">
          <Stethoscope className="w-5 h-5 text-medical-blue" />
          <span className="text-sm font-medium text-medical-blue uppercase tracking-wide">
            À propos de nous
          </span>
        </div>

        <h2 className="font-heading text-2xl md:text-3xl lg:text-4xl font-bold text-medical-ink leading-tight mb-4">
          Dr Ilham YASSINE
        </h2>
        <p className="text-gray-500 font-medium mb-6">
          Spécialiste en gynécologie obstétrique
        </p>

        <p className="text-gray-600 text-base leading-relaxed mb-6">
          Le Centre Alilham réunit gynécologie, maternité et fertilité dans un environnement moderne, 
          chaleureux et respectueux. Notre mission est d'accompagner chaque femme avec expertise et 
          compassion à toutes les étapes de sa vie.
        </p>

        {/* Diplomas */}
        <div className="space-y-3 mb-6">
          <h3 className="font-heading font-semibold text-medical-ink flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-medical-blue" />
            Diplômes & Formations
          </h3>
          <ul className="space-y-2">
            {diplomas.map((diploma, index) => (
              <li key={index} className="flex items-start gap-2 text-sm text-gray-600">
                <Award className="w-4 h-4 text-medical-pink mt-0.5 flex-shrink-0" />
                <span>{diploma}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Experience badge */}
        <div className="flex items-center gap-3 p-4 bg-medical-cloud rounded-2xl mb-6">
          <div className="w-12 h-12 rounded-full bg-medical-blue/10 flex items-center justify-center">
            <MapPin className="w-6 h-6 text-medical-blue" />
          </div>
          <div>
            <p className="font-semibold text-medical-ink">Ex-Médecin au CHU Med 6</p>
            <p className="text-sm text-gray-500">Marrakech, Maroc</p>
          </div>
        </div>

        <Button
          className="rounded-full bg-medical-blue hover:bg-medical-blue-dark text-white px-8 py-5 text-base font-medium transition-all hover:shadow-lg"
          onClick={() => {
            const el = document.querySelector('#contact');
            el?.scrollIntoView({ behavior: 'smooth' });
          }}
        >
          Découvrir le centre
          <ChevronRight className="w-4 h-4 ml-2" />
        </Button>
      </div>
    </section>
  );
};

export default About;
