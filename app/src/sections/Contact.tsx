import { useRef, useLayoutEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Calendar,
  Send,
  CheckCircle
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();
  
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const content = contentRef.current;
    const form = formRef.current;

    if (!section || !content || !form) return;

    const ctx = gsap.context(() => {
      // Content animation
      gsap.fromTo(
        content,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: content,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Form animation
      gsap.fromTo(
        form,
        { y: 60, opacity: 0, scale: 0.98 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: form,
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Contact items stagger
      const items = content.querySelectorAll('.contact-item');
      gsap.fromTo(
        items,
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          stagger: 0.08,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: content,
            start: 'top 70%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    toast({
      title: "Demande envoyée !",
      description: "Nous vous contacterons sous 24h pour confirmer votre rendez-vous.",
    });
  };

  const contactInfo = [
    {
      icon: Phone,
      label: 'Numéro d\'urgence',
      value: '+212 6 49 13 05 93',
      href: 'tel:+212649130593',
      color: 'bg-red-50 text-red-500',
    },
    {
      icon: Phone,
      label: 'Numéro fixe',
      value: '+212 5 24 41 24 67',
      href: 'tel:+212524412467',
      color: 'bg-medical-blue/10 text-medical-blue',
    },
    {
      icon: Mail,
      label: 'Email',
      value: 'contact@centrealilham.ma',
      href: 'mailto:contact@centrealilham.ma',
      color: 'bg-medical-pink/10 text-medical-pink',
    },
    {
      icon: MapPin,
      label: 'Adresse',
      value: 'El Kelâa des Sraghna, 43000, Maroc',
      href: 'https://maps.google.com/?q=El+Kelâa+des+Sraghna',
      color: 'bg-green-50 text-green-500',
    },
    {
      icon: Clock,
      label: 'Horaires',
      value: 'Lun - Ven : 08h30 - 18h30',
      href: null,
      color: 'bg-purple-50 text-purple-500',
    },
  ];

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative w-full min-h-screen py-20 md:py-32 bg-medical-ink z-60"
    >
      {/* Grain overlay for dark section */}
      <div className="absolute inset-0 grain-overlay opacity-80" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left column - Content */}
          <div ref={contentRef} className="text-white">
            <div className="flex items-center gap-2 mb-4">
              <Calendar className="w-5 h-5 text-medical-blue" />
              <span className="text-sm font-medium text-medical-blue uppercase tracking-wide">
                Contact
              </span>
            </div>
            
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
              Prendre rendez-vous
            </h2>
            <p className="text-gray-400 text-lg mb-10">
              Choisissez un créneau ou écrivez-nous. Nous vous confirmons sous 24h.
            </p>

            {/* Contact info */}
            <div className="space-y-4">
              {contactInfo.map((item, index) => {
                const Icon = item.icon;
                const content = (
                  <div className="contact-item flex items-center gap-4 p-4 bg-white/5 rounded-2xl hover:bg-white/10 transition-colors">
                    <div className={`w-12 h-12 rounded-xl ${item.color} flex items-center justify-center`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-400">{item.label}</p>
                      <p className="font-medium text-white">{item.value}</p>
                    </div>
                  </div>
                );
                
                return item.href ? (
                  <a key={index} href={item.href} className="block">
                    {content}
                  </a>
                ) : (
                  <div key={index}>{content}</div>
                );
              })}
            </div>
          </div>

          {/* Right column - Form */}
          <div 
            ref={formRef}
            className="bg-white rounded-3xl p-8 md:p-10 shadow-card"
          >
            {isSubmitted ? (
              <div className="text-center py-12">
                <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
                  <CheckCircle className="w-10 h-10 text-green-500" />
                </div>
                <h3 className="font-heading text-2xl font-bold text-medical-ink mb-2">
                  Demande envoyée !
                </h3>
                <p className="text-gray-600">
                  Nous vous contacterons sous 24h pour confirmer votre rendez-vous.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-medical-ink font-medium">
                      Nom complet *
                    </Label>
                    <Input
                      id="name"
                      placeholder="Votre nom"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                      className="rounded-xl border-gray-200 focus:border-medical-blue focus:ring-medical-blue"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone" className="text-medical-ink font-medium">
                      Téléphone *
                    </Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="Votre numéro"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      required
                      className="rounded-xl border-gray-200 focus:border-medical-blue focus:ring-medical-blue"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email" className="text-medical-ink font-medium">
                    Email
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="votre@email.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="rounded-xl border-gray-200 focus:border-medical-blue focus:ring-medical-blue"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message" className="text-medical-ink font-medium">
                    Message
                  </Label>
                  <Textarea
                    id="message"
                    placeholder="Décrivez votre demande..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    rows={4}
                    className="rounded-xl border-gray-200 focus:border-medical-blue focus:ring-medical-blue resize-none"
                  />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full rounded-full bg-medical-blue hover:bg-medical-blue-dark text-white py-6 text-base font-medium transition-all hover:shadow-lg"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <span className="flex items-center gap-2">
                      <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Envoi en cours...
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      <Send className="w-5 h-5" />
                      Envoyer la demande
                    </span>
                  )}
                </Button>

                <p className="text-xs text-gray-400 text-center">
                  En envoyant ce formulaire, vous acceptez notre politique de confidentialité. 
                  Vos données sont sécurisées et ne seront jamais partagées.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
