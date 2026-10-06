import React from 'react';
import { Phone, Mail, MapPin, Instagram, Facebook, Youtube, Clock, ShieldCheck, Heart } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: string) => void;
  onOpenBooking: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenBooking }) => {
  return (
    <footer className="bg-[#181519] text-white pt-12 sm:pt-16 pb-12 border-t-2 border-gold/40 overflow-x-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Footer Banner */}
        <div className="bg-gradient-to-r from-burgundy-900 via-burgundy to-burgundy-950 p-5 sm:p-8 md:p-12 rounded-2xl sm:rounded-3xl mb-10 sm:mb-16 border border-gold/30 flex flex-col md:flex-row items-center justify-between gap-5 sm:gap-6 shadow-2xl">
          <div className="text-center md:text-left">
            <span className="text-[10px] sm:text-xs uppercase tracking-[0.2em] sm:tracking-[0.25em] text-gold-light font-semibold block mb-1 sm:mb-2">
              Private Consultations & Styling
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-normal text-white leading-tight">
              Ready to Experience Haute Hair & Beauty?
            </h3>
            <p className="text-white/70 text-xs sm:text-sm mt-2 max-w-xl">
              Book a bespoke consultation with our master stylists across Colombo, Kandy, Negombo, and our elite salon network.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-2.5 sm:gap-3 w-full md:w-auto">
            <button
              onClick={onOpenBooking}
              className="w-full sm:w-auto px-7 sm:px-8 py-3.5 rounded-full bg-gold text-[#181519] font-semibold text-xs uppercase tracking-[0.18em] sm:tracking-[0.2em] hover:bg-gold-light transition-all shadow-lg active:scale-95 text-center"
            >
              Book Appointment
            </button>
            <a
              href="https://wa.me/94777123456?text=Hello%20Ramani%20Fernando%20Salons,%20I%20would%20like%20to%20inquire%20about%20a%20booking"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/20 text-white font-medium text-xs uppercase tracking-[0.14em] sm:tracking-[0.15em] transition-all border border-white/20 text-center active:scale-95"
            >
              WhatsApp Us
            </a>
          </div>
        </div>

        {/* Main Footer Content */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 sm:gap-10 pb-10 sm:pb-12 border-b border-white/10">
          
          {/* Brand Info */}
          <div className="sm:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-burgundy border border-gold flex items-center justify-center text-gold font-serif font-bold text-lg flex-shrink-0">
                RF
              </div>
              <div>
                <span className="font-serif text-lg sm:text-2xl tracking-[0.12em] sm:tracking-[0.16em] block text-white">
                  RAMANI FERNANDO
                </span>
                <span className="text-[8px] sm:text-[9px] uppercase tracking-[0.2em] sm:tracking-[0.25em] text-gold block">
                  Haute Beauté & Salons • Sri Lanka
                </span>
              </div>
            </div>
            
            <p className="text-white/70 text-xs sm:text-sm leading-relaxed sm:pr-6 font-light">
              For over three decades, Ramani Fernando has stood as Sri Lanka's foremost pioneer in haute coiffure, bridal aesthetics, and professional beauty education. With 15+ premier salons and an accredited academy, we redefine the standard of luxury self-care.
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
                href="https://www.youtube.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/5 border border-white/15 flex items-center justify-center text-white/80 hover:text-gold hover:border-gold transition-colors active:scale-95"
                aria-label="YouTube"
              >
                <Youtube className="w-4 h-4" />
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
                  About Our Legacy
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
                  Find a Salon (15+ Locations)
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
            <h4 className="font-serif text-base sm:text-lg text-gold-light mb-3 sm:mb-4 tracking-wider">Flagship Inquiries</h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-white/70">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-gold flex-shrink-0 mt-0.5" />
                <span>65/2 Horton Place, Cinnamon Gardens, Colombo 07</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-gold flex-shrink-0" />
                <a href="tel:+94112682981" className="hover:text-gold transition-colors">
                  +94 11 268 2981
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-gold flex-shrink-0" />
                <a href="mailto:info@ramanifernando.com" className="hover:text-gold transition-colors truncate">
                  info@ramanifernando.com
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-gold flex-shrink-0 mt-0.5" />
                <span>Tue - Sun: 9:00 AM – 7:00 PM</span>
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
