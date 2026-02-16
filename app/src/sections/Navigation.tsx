import { useState, useEffect } from 'react';
import { Menu, X, Phone, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Accueil', href: '#hero' },
    { label: 'Le centre', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Témoignages', href: '#testimonials' },
    { label: 'Contact', href: '#contact' },
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      {/* Emergency bar - always visible at top */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-medical-ink text-white py-2 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between text-sm">
          <div className="flex items-center gap-2">
            <Phone className="w-4 h-4 text-medical-pink" />
            <span className="hidden sm:inline">Numéro d'urgence :</span>
            <a href="tel:+212649130593" className="font-semibold hover:text-medical-pink transition-colors">
              +212 6 49 13 05 93
            </a>
          </div>
          <div className="hidden md:flex items-center gap-4 text-medical-blue">
            <span>El Kelâa des Sraghna, Maroc</span>
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <nav 
        className={`fixed left-0 right-0 z-40 transition-all duration-500 ${
          isScrolled 
            ? 'top-10 bg-white/95 backdrop-blur-md shadow-lg' 
            : 'top-10 bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <a 
              href="#hero" 
              onClick={(e) => { e.preventDefault(); scrollToSection('#hero'); }}
              className="flex items-center gap-2"
            >
              <img 
                src="/images/logo.png" 
                alt="Centre Alilham" 
                className="h-10 w-auto"
              />
              <span className={`font-heading font-bold text-lg transition-colors ${
                isScrolled ? 'text-medical-ink' : 'text-white'
              }`}>
                Centre Alilham
              </span>
            </a>

            {/* Desktop navigation */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => { e.preventDefault(); scrollToSection(link.href); }}
                  className={`text-sm font-medium transition-colors hover:text-medical-blue ${
                    isScrolled ? 'text-medical-ink' : 'text-white'
                  }`}
                >
                  {link.label}
                </a>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="hidden lg:flex items-center gap-3">
              <Button
                variant="outline"
                size="sm"
                className={`rounded-full border-medical-blue text-medical-blue hover:bg-medical-blue hover:text-white ${
                  !isScrolled && 'border-white text-white hover:bg-white hover:text-medical-ink'
                }`}
                onClick={() => window.open('tel:+212524412467')}
              >
                <Phone className="w-4 h-4 mr-2" />
                Appeler
              </Button>
              <Button
                size="sm"
                className="rounded-full bg-medical-blue hover:bg-medical-blue-dark text-white"
                onClick={() => scrollToSection('#contact')}
              >
                <Calendar className="w-4 h-4 mr-2" />
                Rendez-vous
              </Button>
            </div>

            {/* Mobile menu button */}
            <button
              className="lg:hidden p-2"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? (
                <X className={`w-6 h-6 ${isScrolled ? 'text-medical-ink' : 'text-white'}`} />
              ) : (
                <Menu className={`w-6 h-6 ${isScrolled ? 'text-medical-ink' : 'text-white'}`} />
              )}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <div
          className={`lg:hidden absolute top-full left-0 right-0 bg-white shadow-lg transition-all duration-300 ${
            isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
          }`}
        >
          <div className="px-4 py-4 space-y-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => { e.preventDefault(); scrollToSection(link.href); }}
                className="block py-2 text-medical-ink hover:text-medical-blue font-medium"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-3 space-y-2">
              <Button
                variant="outline"
                className="w-full rounded-full border-medical-blue text-medical-blue"
                onClick={() => window.open('tel:+212524412467')}
              >
                <Phone className="w-4 h-4 mr-2" />
                Appeler
              </Button>
              <Button
                className="w-full rounded-full bg-medical-blue hover:bg-medical-blue-dark text-white"
                onClick={() => scrollToSection('#contact')}
              >
                <Calendar className="w-4 h-4 mr-2" />
                Prendre Rendez-vous
              </Button>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navigation;
