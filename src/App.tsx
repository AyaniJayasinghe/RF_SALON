import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { MobileBookingBar } from './components/MobileBookingBar';
import { Lightbox } from './components/Lightbox';
import { AppointmentModal } from './components/AppointmentModal';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { NailsPage } from './pages/NailsPage';
import { DressingPage } from './pages/DressingPage';
import { GalleryPage } from './pages/GalleryPage';
import { LocationsPage } from './pages/LocationsPage';
import { OffersPage } from './pages/OffersPage';
import { ContactPage } from './pages/ContactPage';
import { BookingPage } from './pages/BookingPage';
import { galleryData } from './data/galleryData';
import { GalleryItem } from './types';
import { openMioSalonBooking } from './config/booking';
import { pageFromPath, pathForPage, routeForPage, ROUTES } from './seo/routes';
import { useSeo } from './seo/useSeo';

interface AppProps {
  /** Set when a route is prerendered at build time. */
  initialPage?: string;
}

const readPageFromLocation = (): string => {
  if (typeof window === 'undefined') return 'home';
  const fromPath = pageFromPath(window.location.pathname);
  const legacyHash = window.location.hash.replace('#', '');
  if (fromPath === 'home' && ROUTES.some((route) => route.page === legacyHash)) {
    return legacyHash;
  }
  return fromPath;
};

export const App: React.FC<AppProps> = ({ initialPage }) => {
  const [currentPage, setCurrentPage] = useState<string>(() => initialPage ?? readPageFromLocation());

  // Appointment modal state (kept for backward compatibility)
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [bookingPrefillService, setBookingPrefillService] = useState<string | undefined>();
  const [bookingPrefillSalon, setBookingPrefillSalon] = useState<string | undefined>();

  // Lightbox state
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  // Real URLs for every page, with history support.
  useEffect(() => {
    if (typeof window === 'undefined') return;

    // Old #hash links (e.g. /#about) are rewritten to their clean URL.
    const legacyHash = window.location.hash.replace('#', '');
    if (legacyHash && ROUTES.some((route) => route.page === legacyHash)) {
      window.history.replaceState(null, '', pathForPage(legacyHash));
      setCurrentPage(legacyHash);
    }

    const handlePopState = () => setCurrentPage(readPageFromLocation());
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Keep title, description, canonical and structured data in step with the page.
  useSeo(routeForPage(currentPage));

  const handleNavigate = (page: string) => {
    const path = pathForPage(page);
    if (typeof window !== 'undefined' && window.location.pathname !== path) {
      window.history.pushState(null, '', path);
    }
    setCurrentPage(page);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleOpenBooking = (_prefillService?: string, _prefillSalon?: string) => {
    openMioSalonBooking();
  };

  const handleCloseBooking = () => {
    setIsBookingModalOpen(false);
    setBookingPrefillService(undefined);
    setBookingPrefillSalon(undefined);
  };

  return (
    <div className="flex flex-col min-h-screen bg-white text-black font-sans">
      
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
            initialDepartment="all"
          />
        )}

        {currentPage === 'hair' && (
          <ServicesPage
            onOpenBooking={handleOpenBooking}
            initialDepartment="hair"
          />
        )}

        {currentPage === 'beauty' && (
          <ServicesPage
            onOpenBooking={handleOpenBooking}
            initialDepartment="beauty"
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
