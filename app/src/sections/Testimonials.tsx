import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Star, Quote, MessageCircle } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    name: 'Fatima B.',
    location: 'El Kelâa des Sraghna',
    rating: 5,
    text: 'Une expérience exceptionnelle ! Dr Yassine m\'a accompagnée tout au long de ma grossesse avec une grande professionnalisme et beaucoup de douceur. L\'accouchement s\'est déroulé dans les meilleures conditions. Je recommande vivement !',
    service: 'Suivi de grossesse',
  },
  {
    name: 'Amina K.',
    location: 'Marrakech',
    rating: 5,
    text: 'Après plusieurs années de difficultés pour concevoir, le Centre Alilham nous a offert un accompagnement complet et sur mesure. Grâce à leur expertise, nous sommes aujourd\'hui les heureux parents d\'un magnifique bébé. Merci infiniment !',
    service: 'Fertilité',
  },
  {
    name: 'Sofia M.',
    location: 'Safi',
    rating: 5,
    text: 'J\'ai été opérée par Dr Yassine pour une chirurgie cœlioscopique. Les explications étaient claires, le suivi post-opératoire impeccable et la récupération très rapide. Une équipe à l\'écoute et très compétente.',
    service: 'Chirurgie',
  },
  {
    name: 'Laila H.',
    location: 'El Kelâa des Sraghna',
    rating: 5,
    text: 'La première échographie 4D de mon bébé restera un moment magique grâce à la qualité des images et à la bienveillance de l\'équipe. Un cabinet moderne avec du matériel de pointe.',
    service: 'Échographie 4D',
  },
];

const Testimonials = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const header = headerRef.current;
    const cards = cardsRef.current;

    if (!section || !header || !cards) return;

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

      // Cards stagger animation
      const cardElements = cards.querySelectorAll('.testimonial-card');
      gsap.fromTo(
        cardElements,
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: cards,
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
      id="testimonials"
      ref={sectionRef}
      className="relative w-full min-h-screen py-20 md:py-32 bg-medical-cloud z-50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div ref={headerRef} className="text-center mb-16">
          <div className="flex items-center justify-center gap-2 mb-4">
            <MessageCircle className="w-5 h-5 text-medical-blue" />
            <span className="text-sm font-medium text-medical-blue uppercase tracking-wide">
              Témoignages
            </span>
          </div>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-medical-ink mb-4">
            Ce que disent nos patientes
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            La satisfaction et le bien-être de nos patientes sont notre plus belle récompense. 
            Découvrez leurs témoignages.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div 
          ref={cardsRef}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8"
        >
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="testimonial-card bg-white rounded-3xl p-8 shadow-card hover:shadow-hover transition-all duration-300 relative"
            >
              {/* Quote icon */}
              <div className="absolute top-6 right-6 w-12 h-12 rounded-full bg-medical-pink/10 flex items-center justify-center">
                <Quote className="w-6 h-6 text-medical-pink" />
              </div>

              {/* Rating */}
              <div className="flex items-center gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              {/* Text */}
              <p className="text-gray-600 text-base leading-relaxed mb-6">
                "{testimonial.text}"
              </p>

              {/* Author */}
              <div className="flex items-center justify-between pt-6 border-t border-gray-100">
                <div>
                  <p className="font-heading font-semibold text-medical-ink">
                    {testimonial.name}
                  </p>
                  <p className="text-sm text-gray-500">
                    {testimonial.location}
                  </p>
                </div>
                <span className="text-xs font-medium text-medical-blue bg-medical-blue/10 px-3 py-1 rounded-full">
                  {testimonial.service}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Trust badges */}
        <div className="mt-16 flex flex-wrap items-center justify-center gap-8">
          <div className="flex items-center gap-3 bg-white rounded-2xl px-6 py-4 shadow-card">
            <div className="w-12 h-12 rounded-full bg-medical-blue/10 flex items-center justify-center">
              <Star className="w-6 h-6 text-medical-blue" />
            </div>
            <div>
              <p className="font-heading font-bold text-2xl text-medical-ink">4.9/5</p>
              <p className="text-sm text-gray-500">Note moyenne</p>
            </div>
          </div>
          <div className="flex items-center gap-3 bg-white rounded-2xl px-6 py-4 shadow-card">
            <div className="w-12 h-12 rounded-full bg-medical-pink/10 flex items-center justify-center">
              <MessageCircle className="w-6 h-6 text-medical-pink" />
            </div>
            <div>
              <p className="font-heading font-bold text-2xl text-medical-ink">500+</p>
              <p className="text-sm text-gray-500">Patientes satisfaites</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
