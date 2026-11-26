import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, Calendar } from 'lucide-react';
import { MIO_SALON_BOOKING_URL } from '../config/booking';

interface NavbarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
  onOpenBooking: (prefillService?: string, prefillSalon?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  onNavigate,
  onOpenBooking,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent background scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [mobileMenuOpen]);

  const navLinks = [
    { name: 'Home', id: 'home' },
    { name: 'About', id: 'about' },
    { name: 'Services', id: 'services' },
    { name: 'Gallery', id: 'gallery' },
    { name: 'Locations', id: 'locations' },
    { name: 'Offers', id: 'offers' },
    { name: 'Contact', id: 'contact' },
  ];

  const handleNavClick = (pageId: string) => {
    onNavigate(pageId);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md py-2.5 sm:py-3 shadow-sm border-b border-black/10'
            : 'bg-gradient-to-b from-[#0D0D0D]/90 via-[#0D0D0D]/50 to-transparent py-3 sm:py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-3 lg:gap-4 xl:gap-8">
            
            {/* Brand Logo */}
            <button
              onClick={() => handleNavClick('home')}
              className="text-left group flex items-center transition-transform duration-300 hover:opacity-90 flex-shrink-0 mr-1 sm:mr-2 lg:mr-4"
              aria-label="Ramani Fernando Salons Home"
            >
              <img
                src="/images/logo-white.png"
                alt="Ramani Fernando Salons"
                className={`h-7 sm:h-9 md:h-10 w-auto object-contain transition-opacity duration-300 ${
                  isScrolled ? 'hidden' : 'block'
                }`}
              />
              <img
                src="/images/logo-black.png"
                alt="Ramani Fernando Salons"
                className={`h-7 sm:h-9 md:h-10 w-auto object-contain transition-opacity duration-300 ${
                  isScrolled ? 'block' : 'hidden'
                }`}
              />
            </button>

            {/* Desktop Navigation */}
            <nav className="hidden xl:flex items-center space-x-2.5 xl:space-x-5 flex-shrink-0">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.id)}
                  className={`relative text-[11px] xl:text-[12px] uppercase tracking-[0.06em] xl:tracking-[0.12em] font-medium py-2 transition-all duration-300 whitespace-nowrap ${
                    currentPage === link.id
                      ? isScrolled ? 'text-charcoal font-bold' : 'text-white font-bold'
                      : isScrolled ? 'text-neutral-700 hover:text-charcoal' : 'text-white/80 hover:text-white'
                  }`}
                >
                  {link.name}
                  {currentPage === link.id && (
                    <span className={`absolute bottom-0 left-0 right-0 h-[2px] rounded-full transition-all ${isScrolled ? 'bg-black' : 'bg-white'}`} />
                  )}
                </button>
              ))}
            </nav>

            {/* Desktop Action Buttons */}
            <div className="hidden xl:flex items-center space-x-2.5 xl:space-x-4 flex-shrink-0">
              <a
                href="tel:+94112682981"
                className={`hidden items-center gap-1.5 text-xs tracking-wider transition-colors duration-300 whitespace-nowrap flex-shrink-0 ${
                  isScrolled ? 'text-charcoal/80 hover:text-burgundy' : 'text-white/80 hover:text-gold-light'
                }`}
                title="Call Flagship Salon"
              >
                <Phone className="w-3.5 h-3.5 text-gold flex-shrink-0" />
                <span className="font-medium whitespace-nowrap">+94 11 268 2981</span>
              </a>

              <a
                href={MIO_SALON_BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                id="navbar-book-btn"
                className="relative px-3.5 xl:px-5 py-2 xl:py-2.5 rounded-full text-[11px] xl:text-xs uppercase tracking-[0.12em] xl:tracking-[0.18em] font-semibold transition-all duration-300 bg-[#4A0404] text-white border border-[#4A0404] hover:bg-[#300202] hover:shadow-lg hover:shadow-black/20 hover:scale-[1.02] active:scale-95 flex items-center gap-1.5 xl:gap-2 flex-shrink-0 whitespace-nowrap"
              >
                <Calendar className="w-3.5 h-3.5 text-white flex-shrink-0" />
                <span className="whitespace-nowrap">Book Appointment</span>
              </a>
            </div>

            {/* Mobile Header Actions */}
            <div className="flex items-center gap-2 sm:gap-3 xl:hidden flex-shrink-0">
              <a
                href={MIO_SALON_BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="px-2.5 sm:px-3.5 py-1.5 rounded-full text-[10px] sm:text-xs uppercase tracking-wider font-semibold bg-[#4A0404] text-white border border-[#4A0404] hover:bg-[#300202] flex items-center gap-1 shadow-sm active:scale-95 transition-transform flex-shrink-0 whitespace-nowrap"
              >
                <Calendar className="w-3 h-3 text-white flex-shrink-0" />
                <span>Book</span>
              </a>

              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className={`p-2 rounded-lg transition-colors active:scale-95 flex-shrink-0 ${
                  isScrolled ? 'text-charcoal' : 'text-white'
                }`}
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6 text-gold" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>

          </div>
        </div>
      </header>

      {/* Elegant Mobile Fullscreen Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 bg-[#0D0D0D] text-white flex flex-col justify-between pt-20 pb-28 px-6 overflow-y-auto lg:hidden animate-fade-in">
          
          {/* Header row in mobile menu */}
          <div className="flex items-center justify-between pb-4 border-b border-white/10">
            <button
              onClick={() => handleNavClick('home')}
              className="text-left"
              aria-label="Ramani Fernando Salons Home"
            >
              <img
                src="/images/logo-white.png"
                alt="Ramani Fernando Salons"
                className="h-8 sm:h-9 w-auto object-contain"
              />
            </button>
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="p-2 text-white/80 hover:text-white rounded-full bg-white/10 active:scale-95"
              aria-label="Close navigation menu"
            >
              <X className="w-5 h-5 text-gold" />
            </button>
          </div>

          <div className="my-6">
            <nav className="flex flex-col space-y-3 text-center">
              {navLinks.map((link) => (
                <div key={link.id} className="py-0.5">
                  <button
                    onClick={() => handleNavClick(link.id)}
                    className={`font-serif text-xl sm:text-2xl py-1 tracking-wide transition-colors ${
                      currentPage === link.id ? 'text-white font-bold underline underline-offset-8 decoration-white' : 'text-white/80 hover:text-white'
                    }`}
                  >
                    {link.name}
                  </button>
                </div>
              ))}
            </nav>
          </div>

          <div className="space-y-4 pt-4 border-t border-white/10 text-center">
            <a
              href={MIO_SALON_BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="block w-full py-3.5 rounded-full bg-[#4A0404] hover:bg-[#300202] text-white border border-[#4A0404] font-semibold uppercase tracking-widest text-xs shadow-lg active:scale-95 transition-transform text-center"
            >
              Book Appointment Now
            </a>

            <div className="flex justify-center items-center gap-3 text-xs text-white/75 flex-wrap">
              <a href="tel:+94112682981" className="flex items-center gap-1.5 hover:text-gold-light py-1">
                <Phone className="w-3.5 h-3.5 text-gold" />
                <span>+94 11 268 2981</span>
              </a>
              <span>•</span>
              <a href="https://wa.me/94777123456" target="_blank" rel="noopener noreferrer" className="text-emerald-400 hover:underline py-1">
                WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
