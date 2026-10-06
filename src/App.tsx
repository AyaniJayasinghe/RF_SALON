import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { MobileBookingBar } from './components/MobileBookingBar';
import { Lightbox } from './components/Lightbox';
import { AppointmentModal } from './components/AppointmentModal';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { HairPage } from './pages/HairPage';
import { BeautyPage } from './pages/BeautyPage';
import { NailsPage } from './pages/NailsPage';
import { DressingPage } from './pages/DressingPage';
import { GalleryPage } from './pages/GalleryPage';
import { LocationsPage } from './pages/LocationsPage';
import { OffersPage } from './pages/OffersPage';
import { ContactPage } from './pages/ContactPage';
import { BookingPage } from './pages/BookingPage';
import { galleryData } from './data/galleryData';
import { GalleryItem } from './types';

export const App: React.FC = () => {
  // Read initial page from hash or default to home
  const getInitialPage = () => {
    const hash = window.location.hash.replace('#', '');
    const validPages = [
      'home', 'about', 'services', 'hair', 'beauty', 'nails', 
      'dressing', 'gallery', 'locations', 'offers', 'contact', 'booking'
    ];
    return validPages.includes(hash) ? hash : 'home';
  };

  const [currentPage, setCurrentPage] = useState<string>(getInitialPage);
  
  // Appointment modal state
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [bookingPrefillService, setBookingPrefillService] = useState<string | undefined>();
  const [bookingPrefillSalon, setBookingPrefillSalon] = useState<string | undefined>();

  // Lightbox state
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  // Sync hash with browser history
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash && hash !== currentPage) {
        setCurrentPage(hash);
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [currentPage]);

  const handleNavigate = (page: string) => {
    setCurrentPage(page);
    window.location.hash = page;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenBooking = (prefillService?: string, prefillSalon?: string) => {
    setBookingPrefillService(prefillService);
    setBookingPrefillSalon(prefillSalon);
    setIsBookingModalOpen(true);
  };

  const handleCloseBooking = () => {
    setIsBookingModalOpen(false);
    setBookingPrefillService(undefined);
    setBookingPrefillSalon(undefined);
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#FAF7F2] text-[#252126] font-sans">
      
      {/* Sticky Luxury Navbar */}
      <Navbar
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onOpenBooking={handleOpenBooking}
      />

      {/* Main Page Content */}
      <main className="flex-grow pb-16 lg:pb-0">
        {currentPage === 'home' && (
          <HomePage
            onNavigate={handleNavigate}
            onOpenBooking={handleOpenBooking}
            onOpenLightbox={(item) => setLightboxItem(item)}
          />
        )}

        {currentPage === 'about' && (
          <AboutPage
            onNavigate={handleNavigate}
            onOpenBooking={() => handleOpenBooking()}
          />
        )}

        {currentPage === 'services' && (
          <ServicesPage
            onOpenBooking={handleOpenBooking}
            onNavigate={handleNavigate}
          />
        )}

        {currentPage === 'hair' && (
          <HairPage
            onOpenBooking={handleOpenBooking}
            onNavigate={handleNavigate}
          />
        )}

        {currentPage === 'beauty' && (
          <BeautyPage
            onOpenBooking={handleOpenBooking}
            onNavigate={handleNavigate}
          />
        )}

        {currentPage === 'nails' && (
          <NailsPage
            onOpenBooking={handleOpenBooking}
            onNavigate={handleNavigate}
          />
        )}

        {currentPage === 'dressing' && (
          <DressingPage
            onOpenBooking={handleOpenBooking}
            onNavigate={handleNavigate}
          />
        )}

        {currentPage === 'gallery' && (
          <GalleryPage
            onOpenLightbox={(item) => setLightboxItem(item)}
          />
        )}

        {currentPage === 'locations' && (
          <LocationsPage
            onOpenBooking={handleOpenBooking}
          />
        )}

        {currentPage === 'offers' && (
          <OffersPage
            onOpenBooking={handleOpenBooking}
          />
        )}

        {currentPage === 'contact' && (
          <ContactPage />
        )}

        {currentPage === 'booking' && (
          <BookingPage
            initialService={bookingPrefillService}
            initialSalon={bookingPrefillSalon}
          />
        )}
      </main>

      {/* Large Premium Footer */}
      <Footer
        onNavigate={handleNavigate}
        onOpenBooking={() => handleOpenBooking()}
      />

      {/* Floating Bottom Mobile Booking Bar */}
      <MobileBookingBar
        onOpenBooking={() => handleOpenBooking()}
      />

      {/* Global Appointment Booking Modal */}
      <AppointmentModal
        isOpen={isBookingModalOpen}
        onClose={handleCloseBooking}
        prefillService={bookingPrefillService}
        prefillSalon={bookingPrefillSalon}
      />

      {/* Global Fullscreen Lightbox for Gallery */}
      <Lightbox
        item={lightboxItem}
        items={galleryData}
        onClose={() => setLightboxItem(null)}
        onNavigate={(item) => setLightboxItem(item)}
      />

    </div>
  );
};

export default App;
