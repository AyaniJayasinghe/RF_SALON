import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, Calendar, ChevronDown, Sparkles } from 'lucide-react';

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
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);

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
    { 
      name: 'Services', 
      id: 'services',
      hasDropdown: true,
      subItems: [
        { name: 'All Services Overview', id: 'services' },
        { name: 'Haute Hair & Cuts', id: 'hair' },
        { name: 'Skin & Aesthetics', id: 'beauty' },
        { name: 'The Nail Bar', id: 'nails' },
        { name: 'Bridal & Saree Draping', id: 'dressing' },
      ]
    },
    { name: 'Gallery', id: 'gallery' },
    { name: 'Locations', id: 'locations' },
    { name: 'Offers', id: 'offers' },
    { name: 'Contact', id: 'contact' },
  ];

  const handleNavClick = (pageId: string) => {
    onNavigate(pageId);
    setMobileMenuOpen(false);
    setServicesDropdownOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#FAF7F2]/95 backdrop-blur-md py-2.5 sm:py-3 shadow-[0_4px_25px_rgba(37,33,38,0.08)] border-b border-[#C9A46C]/25'
            : 'bg-gradient-to-b from-[#181519]/85 via-[#181519]/50 to-transparent py-3 sm:py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-3 lg:gap-4 xl:gap-8">
            
            {/* Brand Logo */}
            <button
              onClick={() => handleNavClick('home')}
              className="text-left group flex items-center gap-2 sm:gap-3 transition-transform duration-300 hover:scale-[1.01] flex-shrink-0 mr-1 sm:mr-2 lg:mr-4"
              aria-label="Ramani Fernando Salons Home"
            >
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-burgundy border border-gold flex items-center justify-center text-gold shadow-md flex-shrink-0">
                <span className="font-serif font-bold text-sm sm:text-base xl:text-lg">RF</span>
              </div>
              <div className="flex-shrink-0">
                <span
                  className={`block font-serif text-[15px] sm:text-lg lg:text-xl xl:text-2xl tracking-[0.08em] sm:tracking-[0.14em] xl:tracking-[0.18em] font-normal leading-tight transition-colors duration-300 whitespace-nowrap ${
                    isScrolled ? 'text-burgundy' : 'text-white'
                  }`}
                >
                  RAMANI FERNANDO
                </span>
                <span
                  className={`block text-[7px] sm:text-[8px] xl:text-[9px] uppercase tracking-[0.18em] sm:tracking-[0.28em] font-light transition-colors duration-300 whitespace-nowrap ${
                    isScrolled ? 'text-charcoal/70' : 'text-gold-light'
                  }`}
                >
                  Haute Beauté & Salons
                </span>
              </div>
            </button>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-2.5 lg:space-x-3 xl:space-x-5 2xl:space-x-7 flex-shrink-0">
              {navLinks.map((link) => (
                <div key={link.id} className="relative group">
                  {link.hasDropdown ? (
                    <div
                      className="relative"
                      onMouseEnter={() => setServicesDropdownOpen(true)}
                      onMouseLeave={() => setServicesDropdownOpen(false)}
                    >
                      <button
                        onClick={() => handleNavClick('services')}
                        className={`flex items-center gap-1 text-[11px] xl:text-[12px] 2xl:text-[13px] uppercase tracking-[0.06em] xl:tracking-[0.12em] font-medium py-2 transition-all duration-300 whitespace-nowrap ${
                          currentPage === 'services' || ['hair', 'beauty', 'nails', 'dressing'].includes(currentPage)
                            ? isScrolled ? 'text-burgundy font-semibold' : 'text-gold-light font-semibold'
                            : isScrolled ? 'text-charcoal hover:text-burgundy' : 'text-white/90 hover:text-gold-light'
                        }`}
                      >
                        <span>{link.name}</span>
                        <ChevronDown className="w-3 h-3 xl:w-3.5 xl:h-3.5 opacity-70 group-hover:rotate-180 transition-transform duration-300" />
                      </button>

                      {/* Dropdown Menu */}
                      {servicesDropdownOpen && (
                        <div className="absolute top-full left-0 w-60 py-3 bg-[#FAF7F2] rounded-xl shadow-2xl border border-gold/30 animation-fade-in z-50">
                          <div className="px-4 py-1 text-[10px] uppercase tracking-[0.2em] text-burgundy font-semibold border-b border-gold/15 mb-2">
                            Select Salon Department
                          </div>
                          {link.subItems?.map((sub) => (
                            <button
                              key={sub.id}
                              onClick={(e) => {
                                e.stopPropagation();
                                handleNavClick(sub.id);
                              }}
                              className={`w-full text-left px-4 py-2.5 text-xs tracking-wider transition-colors duration-200 flex items-center justify-between ${
                                currentPage === sub.id
                                  ? 'bg-burgundy text-white font-medium'
                                  : 'text-charcoal hover:bg-rose-light hover:text-burgundy'
                              }`}
                            >
                              <span>{sub.name}</span>
                              {currentPage === sub.id && <Sparkles className="w-3 h-3 text-gold" />}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  ) : (
                    <button
                      onClick={() => handleNavClick(link.id)}
                      className={`relative text-[11px] xl:text-[12px] 2xl:text-[13px] uppercase tracking-[0.06em] xl:tracking-[0.12em] font-medium py-2 transition-all duration-300 whitespace-nowrap ${
                        currentPage === link.id
                          ? isScrolled ? 'text-burgundy font-semibold' : 'text-gold-light font-semibold'
                          : isScrolled ? 'text-charcoal hover:text-burgundy' : 'text-white/90 hover:text-gold-light'
                      }`}
                    >
                      {link.name}
                      {currentPage === link.id && (
                        <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-gold rounded-full transition-all" />
                      )}
                    </button>
                  )}
                </div>
              ))}
            </nav>

            {/* Desktop Action Buttons */}
            <div className="hidden lg:flex items-center space-x-2.5 xl:space-x-4 flex-shrink-0">
              <a
                href="tel:+94112682981"
                className={`hidden 2xl:flex items-center gap-1.5 text-xs tracking-wider transition-colors duration-300 whitespace-nowrap flex-shrink-0 ${
                  isScrolled ? 'text-charcoal/80 hover:text-burgundy' : 'text-white/80 hover:text-gold-light'
                }`}
                title="Call Flagship Salon"
              >
                <Phone className="w-3.5 h-3.5 text-gold flex-shrink-0" />
                <span className="font-medium whitespace-nowrap">+94 11 268 2981</span>
              </a>

              <button
                onClick={() => onOpenBooking()}
                id="navbar-book-btn"
                className="relative px-3.5 xl:px-5 py-2 xl:py-2.5 rounded-full text-[11px] xl:text-xs uppercase tracking-[0.12em] xl:tracking-[0.18em] font-semibold transition-all duration-300 bg-burgundy text-white border border-gold hover:bg-burgundy-800 hover:shadow-lg hover:shadow-burgundy/20 hover:scale-[1.02] active:scale-95 flex items-center gap-1.5 xl:gap-2 flex-shrink-0 whitespace-nowrap"
              >
                <Calendar className="w-3.5 h-3.5 text-gold flex-shrink-0" />
                <span className="whitespace-nowrap">Book Appointment</span>
              </button>
            </div>

            {/* Mobile Header Actions */}
            <div className="flex items-center gap-2 sm:gap-3 lg:hidden flex-shrink-0">
              <button
                onClick={() => onOpenBooking()}
                className="px-2.5 sm:px-3.5 py-1.5 rounded-full text-[10px] sm:text-xs uppercase tracking-wider font-semibold bg-burgundy text-white border border-gold flex items-center gap-1 shadow-sm active:scale-95 transition-transform flex-shrink-0 whitespace-nowrap"
              >
                <Calendar className="w-3 h-3 text-gold flex-shrink-0" />
                <span>Book</span>
              </button>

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
        <div className="fixed inset-0 z-50 bg-[#181519] text-white flex flex-col justify-between pt-20 pb-28 px-6 overflow-y-auto lg:hidden animate-fade-in">
          
          {/* Header row in mobile menu */}
          <div className="flex items-center justify-between pb-4 border-b border-white/10">
            <div className="text-left">
              <span className="font-serif text-xl tracking-widest text-gold-light block">RAMANI FERNANDO</span>
              <p className="text-[9px] uppercase tracking-widest text-white/60">Haute Beauté & Salons</p>
            </div>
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
                      currentPage === link.id ? 'text-gold font-bold' : 'text-white/90 hover:text-gold-light'
                    }`}
                  >
                    {link.name}
                  </button>

                  {link.hasDropdown && (
                    <div className="flex flex-wrap justify-center gap-1.5 mt-2 mb-2 max-w-xs mx-auto">
                      {link.subItems?.map((sub) => (
                        <button
                          key={sub.id}
                          onClick={() => handleNavClick(sub.id)}
                          className={`text-[11px] px-3 py-1 rounded-full border transition-all ${
                            currentPage === sub.id 
                              ? 'bg-burgundy text-white border-gold font-medium' 
                              : 'bg-white/5 text-white/70 border-white/15'
                          }`}
                        >
                          {sub.name}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </nav>
          </div>

          <div className="space-y-4 pt-4 border-t border-white/10 text-center">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenBooking();
              }}
              className="w-full py-3.5 rounded-full bg-burgundy text-white border border-gold font-semibold uppercase tracking-widest text-xs shadow-lg active:scale-95 transition-transform"
            >
              Request Appointment Now
            </button>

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
