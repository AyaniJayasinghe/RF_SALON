import React, { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { MIO_SALON_BOOKING_URL } from '../config/booking';
import { pathForPage } from '../seo/routes';

interface NavbarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
  onOpenBooking: (prefillService?: string, prefillSalon?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  onNavigate,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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

  const leftNavLinks = [
    { name: 'Home', id: 'home' },
    { name: 'About', id: 'about' },
    { name: 'Services', id: 'services' },
  ];

  const rightNavLinks = [
    { name: 'Gallery', id: 'gallery' },
    { name: 'Locations', id: 'locations' },
    { name: 'Offers', id: 'offers' },
    { name: 'Contact', id: 'contact' },
  ];

  const allNavLinks = [...leftNavLinks, ...rightNavLinks];

  const handleNavClick = (pageId: string) => {
    onNavigate(pageId);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderNavLink = (link: { name: string; id: string }) => {
    const isActive = currentPage === link.id;
    return (
      <a
        key={link.id}
        href={pathForPage(link.id)}
        onClick={(event) => {
          if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
          event.preventDefault();
          handleNavClick(link.id);
        }}
        aria-current={isActive ? 'page' : undefined}
        className={`relative uppercase text-[10px] lg:text-[11px] xl:text-xs tracking-[0.14em] lg:tracking-[0.2em] xl:tracking-[0.22em] py-1.5 transition-colors duration-300 whitespace-nowrap ${
          isActive
            ? 'text-white font-semibold'
            : 'text-white/80 hover:text-white font-semibold'
        }`}
      >
        {link.name}
        {isActive && (
          <span className="absolute bottom-0 left-0 right-0 h-[1px] bg-white transition-all" />
        )}
      </a>
    );
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-40 bg-[#000000] h-16 sm:h-20 border-b border-white/10">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-10">
          {/* Symmetric 3-column grid keeps the RF monogram at exact 50% horizontal center */}
          <div className="grid grid-cols-[1fr_auto_1fr] items-center h-full">

            {/* Left Column: Mobile Spacer + Desktop/Tablet Left Links */}
            <div className="flex items-center">
              <div className="md:hidden" aria-hidden="true" />
              <nav
                className="hidden md:flex items-center justify-evenly w-full pr-4 lg:pr-8 xl:pr-12"
                aria-label="Primary left navigation"
              >
                {leftNavLinks.map(renderNavLink)}
              </nav>
            </div>

            {/* Center Column: White RF Monogram Logo (Exact 50% Horizontal Center) */}
            <div className="flex items-center justify-center">
              <button
                onClick={() => handleNavClick('home')}
                className="flex items-center justify-center transition-opacity duration-300 hover:opacity-80 focus:outline-none"
                aria-label="Ramani Fernando Salons Home"
              >
                <img
                  src="/images/rf-logo-white.png"
                  alt="RF — Ramani Fernando Salons"
                  className="h-9 sm:h-10 lg:h-11 w-auto object-contain select-none"
                />
              </button>
            </div>

            {/* Right Column: Desktop/Tablet Right Links + Mobile Hamburger */}
            <div className="flex items-center justify-end">
              <nav
                className="hidden md:flex items-center justify-evenly w-full pl-4 lg:pl-8 xl:pl-12"
                aria-label="Primary right navigation"
              >
                {rightNavLinks.map(renderNavLink)}
              </nav>

              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden p-2 -mr-2 text-white hover:text-white/80 transition-colors active:scale-95"
                aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>

          </div>
        </div>
      </header>

      {/* Mobile Fullscreen Navigation Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 bg-[#000000] text-white flex flex-col justify-between pt-4 pb-24 px-6 overflow-y-auto md:hidden animate-fade-in">

          {/* Mobile Drawer Top Bar with Centered RF Logo & Close Button */}
          <div className="grid grid-cols-[1fr_auto_1fr] items-center h-12 pb-4 border-b border-white/10">
            <div aria-hidden="true" />
            <button
              onClick={() => handleNavClick('home')}
              className="flex items-center justify-center"
              aria-label="Ramani Fernando Salons Home"
            >
              <img
                src="/images/rf-logo-white.png"
                alt="RF — Ramani Fernando Salons"
                className="h-9 w-auto object-contain"
              />
            </button>
            <div className="flex justify-end">
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 -mr-2 text-white/80 hover:text-white active:scale-95 transition-colors"
                aria-label="Close navigation menu"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
          </div>

          {/* Mobile Nav Links */}
          <nav className="my-8 flex flex-col space-y-5 text-center" aria-label="Mobile navigation">
            {allNavLinks.map((link) => {
              const isActive = currentPage === link.id;
              return (
                <a
                  key={link.id}
                  href={pathForPage(link.id)}
                  onClick={(event) => {
                    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                    event.preventDefault();
                    handleNavClick(link.id);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`uppercase text-sm tracking-[0.22em] py-1.5 transition-colors ${
                    isActive
                      ? 'text-white font-semibold underline underline-offset-8 decoration-white'
                      : 'text-white/75 hover:text-white font-semibold'
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
          </nav>

          {/* Mobile Drawer Footer Actions */}
          <div className="space-y-4 pt-5 border-t border-white/10 text-center">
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
              <a href="tel:+94112682981" className="flex items-center gap-1.5 hover:text-white py-1">
                <Phone className="w-3.5 h-3.5" />
                <span>+94 11 268 2981</span>
              </a>
              <span>•</span>
              <a
                href="https://wa.me/94777123456"
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-400 hover:underline py-1"
              >
                WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
