import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin } from 'lucide-react';

const Footer = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <footer className="bg-navy text-white">
      <div className="container-custom section-padding">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-gold w-10 h-10 rounded-lg flex items-center justify-center">
                <span className="text-navy font-bold text-xl">SS</span>
              </div>
              <span className="font-bold text-xl">SolidSpace Constructions</span>
            </div>
            <p className="text-white/80 leading-relaxed">
              Building quality homes and lasting relationships across Austin, TX since 2009.
            </p>
          </div>

          <div>
            <span className="font-semibold text-lg mb-4 block">Quick Links</span>
            <nav className="flex flex-col gap-3">
              <button
                onClick={() => scrollToSection('services')}
                className="text-white/80 hover:text-gold transition-colors duration-200 text-left"
              >
                Services
              </button>
              <button
                onClick={() => scrollToSection('our-work')}
                className="text-white/80 hover:text-gold transition-colors duration-200 text-left"
              >
                Our Work
              </button>
              <button
                onClick={() => scrollToSection('why-us')}
                className="text-white/80 hover:text-gold transition-colors duration-200 text-left"
              >
                Why Choose Us
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="text-white/80 hover:text-gold transition-colors duration-200 text-left"
              >
                Contact
              </button>
            </nav>
          </div>

          <div>
            <span className="font-semibold text-lg mb-4 block">Contact Info</span>
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-white/80">
                <Phone className="h-5 w-5 text-gold" />
                <span>(512) 847-2931</span>
              </div>
              <div className="flex items-center gap-3 text-white/80">
                <Mail className="h-5 w-5 text-gold" />
                <span>info@solidspaceconstructions.com</span>
              </div>
              <div className="flex items-center gap-3 text-white/80">
                <MapPin className="h-5 w-5 text-gold" />
                <span>Austin, TX & Surrounding Areas</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/60 text-sm">
            © 2025 SolidSpace Constructions. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link to="/privacy" className="text-white/60 hover:text-gold text-sm transition-colors duration-200">
              Privacy Policy
            </Link>
            <Link to="/terms" className="text-white/60 hover:text-gold text-sm transition-colors duration-200">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;