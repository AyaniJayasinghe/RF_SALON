import React from 'react';
import { Phone, Mail, MapPin, Instagram, Facebook, Twitter, Clock, ShieldCheck, Heart } from 'lucide-react';


interface FooterProps {
  onNavigate: (page: string) => void;
  onOpenBooking: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenBooking }) => {
  return (
    <footer className="bg-[#0D0D0D] text-white pt-12 sm:pt-16 pb-12 border-t border-white/10 overflow-x-hidden font-work">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        

        {/* Main Footer Content */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 sm:gap-10 pb-10 sm:pb-12 border-b border-white/10">
          
          {/* Brand Info */}
          <div className="sm:col-span-2 space-y-4">
            <div className="flex items-center">
              <button
                onClick={() => onNavigate('home')}
                className="text-left transition-opacity hover:opacity-90 inline-block"
                aria-label="Ramani Fernando Salons Home"
              >
                <img
                  src="/images/logo-white.png"
                  alt="Ramani Fernando Salons"
                  className="h-10 sm:h-12 w-auto object-contain"
                />
              </button>
            </div>
            
            <p className="text-white/70 text-xs sm:text-sm leading-relaxed sm:pr-6 font-light">
              Ramani Fernando Salons is a name deeply rooted in Sri Lanka’s hair and beauty industry, built on decades of expertise, trust, and personal connection. Rather than feeling overly polished or clinical, the brand feels warm, considered, and timeless.
            </p>

            <div className="flex items-center gap-3 pt-1">
              <a
                href="https://www.instagram.com/ramanifernando.salons/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/5 border border-white/15 flex items-center justify-center text-white/80 hover:text-gold hover:border-gold transition-colors active:scale-95"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://www.facebook.com/loveramanifernando/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/5 border border-white/15 flex items-center justify-center text-white/80 hover:text-gold hover:border-gold transition-colors active:scale-95"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://twitter.com/ramanifernando"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/5 border border-white/15 flex items-center justify-center text-white/80 hover:text-gold hover:border-gold transition-colors active:scale-95"
                aria-label="Twitter"
              >
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-base sm:text-lg text-gold-light mb-3 sm:mb-4 tracking-wider">Quick Links</h4>
            <ul className="space-y-2 text-xs sm:text-sm text-white/70">
              <li>
                <button onClick={() => onNavigate('home')} className="hover:text-gold transition-colors py-0.5">
                  Home
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('about')} className="hover:text-gold transition-colors py-0.5">
                  Brand Guidelines & Story
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('services')} className="hover:text-gold transition-colors py-0.5">
                  Salon Services
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('gallery')} className="hover:text-gold transition-colors py-0.5">
                  Haute Gallery
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('locations')} className="hover:text-gold transition-colors py-0.5">
                  Find a Salon (10 Branches)
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('offers')} className="hover:text-gold transition-colors py-0.5">
                  Exclusive Packages & Offers
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('contact')} className="hover:text-gold transition-colors py-0.5">
                  Contact & Inquiries
                </button>
              </li>
            </ul>
          </div>

          {/* Service Categories */}
          <div>
            <h4 className="font-serif text-base sm:text-lg text-gold-light mb-3 sm:mb-4 tracking-wider">Saloon Ramani Services</h4>
            <ul className="space-y-2 text-xs sm:text-sm text-white/70">
              <li>
                <button onClick={() => onNavigate('hair')} className="hover:text-gold transition-colors py-0.5 text-left font-medium text-white/90">
                  Haute Hair Services
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('hair')} className="hover:text-gold transition-colors py-0.5 text-left pl-2 text-xs text-white/60">
                  • Precision Cuts, Blowdries & Braids
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('hair')} className="hover:text-gold transition-colors py-0.5 text-left pl-2 text-xs text-white/60">
                  • OWAY & Botanical Hair Colours
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('hair')} className="hover:text-gold transition-colors py-0.5 text-left pl-2 text-xs text-white/60">
                  • Keratin, Nanoplasty & Rebonding
                </button>
              </li>
              <li className="pt-1.5">
                <button onClick={() => onNavigate('beauty')} className="hover:text-gold transition-colors py-0.5 text-left font-medium text-white/90">
                  Beauty & Spa Services
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('beauty')} className="hover:text-gold transition-colors py-0.5 text-left pl-2 text-xs text-white/60">
                  • Sothys Paris & Hydra Facials
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('beauty')} className="hover:text-gold transition-colors py-0.5 text-left pl-2 text-xs text-white/60">
                  • Gel Manicures & Spa Pedicures
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('beauty')} className="hover:text-gold transition-colors py-0.5 text-left pl-2 text-xs text-white/60">
                  • Spa Massages, Body Scrubs & Steam
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('beauty')} className="hover:text-gold transition-colors py-0.5 text-left pl-2 text-xs text-white/60">
                  • Threading, Waxing & Event Makeup
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="font-serif text-base sm:text-lg text-gold-light mb-3 sm:mb-4 tracking-wider">Head Office</h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-white/70">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-gold flex-shrink-0 mt-0.5" />
                <span>70-1/14H, 1st Floor, Lucky Plaza, St. Anthony’s Mawatha, Colombo 3</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-gold flex-shrink-0" />
                <a href="tel:+94112576065" className="hover:text-gold transition-colors">
                  011 257 6065 / 011 257 7362
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-gold flex-shrink-0" />
                <a href="mailto:info@ramanifernandosalons.com" className="hover:text-gold transition-colors truncate">
                  info@ramanifernandosalons.com
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-gold flex-shrink-0 mt-0.5" />
                <span>Mon - Fri: 8:30 AM – 5:00 PM (Salons open 7 days)</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-6 sm:pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] sm:text-xs text-white/50 gap-3 text-center sm:text-left">
          <p>
            &copy; 2026 Ramani Fernando Salons. All Rights Reserved.
          </p>
          <div className="flex items-center space-x-4 sm:space-x-6 flex-wrap justify-center">
            <span className="flex items-center gap-1.5 text-gold-light/80">
              <ShieldCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gold" />
              Certified Salon Hygiene
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              Crafted with <Heart className="w-3 h-3 text-rose-soft fill-rose-soft" /> in Sri Lanka
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
};
