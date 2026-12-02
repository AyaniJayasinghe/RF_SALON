import React, { useState, useEffect } from 'react';
import {
  Calendar,
  ArrowRight,
  ChevronRight,
  MapPin,
  Phone,
  Clock,
} from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { servicesData } from '../data/servicesData';
import { locationsData } from '../data/locationsData';
import { googleReviews } from '../data/googleReviews';
import { GoogleReviewsCarousel } from '../components/GoogleReviewsCarousel';
import { brandsData } from '../data/brandsData';
import { MIO_SALON_BOOKING_URL } from '../config/booking';
import { GalleryItem } from '../types';

interface HomePageProps {
  onNavigate: (page: string) => void;
  onOpenBooking: (prefillService?: string, prefillSalon?: string) => void;
  onOpenLightbox: (item: GalleryItem) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onOpenBooking,
  onOpenLightbox,
}) => {
  const [statsAnimated, setStatsAnimated] = useState(false);
  const [activeLocationFilter, setActiveLocationFilter] = useState('all');

  useEffect(() => {
    const handleScroll = () => {
      const statsElem = document.getElementById('stats-section');
      if (statsElem) {
        const rect = statsElem.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.9) {
          setStatsAnimated(true);
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);


  const displayedLocations = activeLocationFilter === 'all'
    ? locationsData.slice(0, 6)
    : locationsData.filter((l) => l.city.toLowerCase().includes(activeLocationFilter.toLowerCase()));

  return (
    <div className="w-full overflow-x-hidden">

      {/* ========================================================= */}
      {/* 1. LUXURY HERO SECTION                                    */}
      {/* ========================================================= */}
      <section className="relative min-h-[90vh] sm:min-h-screen flex items-center justify-center overflow-hidden py-24 sm:py-32">
        {/* Background Image with Slow Parallax & Luxury Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=2000&q=85"
            alt="Ramani Fernando Salons Luxury Atmosphere"
            className="w-full h-full object-cover object-center scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0D0D0D]/90 via-[#0D0D0D]/70 to-[#0D0D0D]/50" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D] via-transparent to-[#0D0D0D]/60" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white mt-8 sm:mt-12">



          <h1 className="font-heading text-3xl sm:text-5xl md:text-7xl lg:text-8xl tracking-tight leading-[1.1] mb-2 sm:mb-3 text-white drop-shadow-md break-words">
            RAMANI FERNANDO SALONS
          </h1>

          {/* Prominent Official Slogan */}
          <div className="mb-4 sm:mb-6">
            <span className="font-heading text-2xl sm:text-3xl md:text-4xl text-white font-light tracking-[0.08em] block drop-shadow-sm">
              Part of Your Story, Since 1976
            </span>

          </div>



          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 max-w-md mx-auto sm:max-w-none">
            <a
              href={MIO_SALON_BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              id="hero-book-btn"
              className="w-full sm:w-auto px-7 sm:px-8 py-3.5 sm:py-4 rounded-full bg-[#4A0404] hover:bg-[#300202] text-white font-semibold text-xs uppercase tracking-[0.2em] border border-[#4A0404] shadow-2xl hover:shadow-[#4A0404]/50 active:scale-95 transition-all flex items-center justify-center gap-2.5"
            >
              <Calendar className="w-4 h-4 text-white/90 flex-shrink-0" />
              <span>Book an Appointment</span>
            </a>
          </div>

        </div>

        {/* Scroll Indicator (Hidden on very short screens) */}
        <div className="hidden sm:flex absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex-col items-center gap-1.5 text-white/60">
          <span className="text-[9px] uppercase tracking-[0.25em]">Scroll to Discover</span>
          <div className="w-4 h-8 rounded-full border border-gold/40 flex items-start justify-center p-1">
            <div className="w-1 h-2 rounded-full bg-gold animate-bounce" />
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 1.5. BRAND IDENTITY SLOGAN RIBBON                          */}
      {/* ========================================================= */}
      <section className="bg-obsidian border-y border-stone/30 py-10 sm:py-14 text-white relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center">
          <div className="flex items-center justify-center gap-3 sm:gap-4 mb-3">
            <div className="w-8 sm:w-16 h-[1px] bg-stone/40" />

            <div className="w-8 sm:w-16 h-[1px] bg-stone/40" />
          </div>

          <h2 className="font-heading text-3xl sm:text-5xl md:text-6xl tracking-tight text-white leading-tight">
            Part of Your Story, Since 1976
          </h2>




        </div>
      </section>


      {/* ========================================================= */}
      {/* 2. STATISTICS                                             */}
      {/* ========================================================= */}
      <section
        id="stats-section"
        className="bg-white border-y border-black/10 py-16 sm:py-24"
        aria-label="Ramani Fernando Salons in numbers"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">

          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
            <span className="font-sans block text-[10px] sm:text-xs uppercase tracking-[0.25em] text-black font-semibold mb-2 sm:mb-3">
              PART OF YOUR STORY • SINCE 1976
            </span>
            <h2 className="font-heading text-2xl sm:text-4xl md:text-5xl text-black leading-tight">
              Built on Decades of Expertise, Trust & Connection
            </h2>
            <div className="w-16 sm:w-20 h-[2px] bg-black/20 mx-auto my-3 sm:my-4" />
            <p className="font-sans text-black text-xs sm:text-base leading-relaxed px-2">
              What began as a small salon in Ramani Fernando’s home has grown into a recognised destination for professional hair and beauty, while staying true to the personal relationships at the heart of the experience. The direction balances quiet elegance with human warmth, creating a visual world that is premium yet welcoming.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4">
            {[
              { value: '50+', label: 'Years of Excellence' },
              { value: '10', label: 'Salon Locations' },
              { value: '100+', label: 'Beauty Professionals' },
              { value: '20+', label: 'Seasons with CFW' },
            ].map((stat, i) => (
              <div
                key={stat.label}
                className={[
                  'flex flex-col items-center justify-center text-center px-3 py-10 sm:px-6 lg:py-2',
                  i >= 2 ? 'border-t border-black/10 lg:border-t-0' : '',
                  i > 0 ? 'lg:border-l lg:border-black/10' : '',
                  statsAnimated ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2',
                  'transition-all duration-700 ease-out',
                ].join(' ')}
                style={{ transitionDelay: `${(statsAnimated ? 1 : 0) * (i * 90)}ms` }}
              >
                <span className="font-sans font-semibold text-5xl sm:text-6xl md:text-7xl lg:text-[5.25rem] xl:text-[5.75rem] leading-[0.9] tracking-[-0.035em] text-obsidian tabular-nums">
                  {stat.value}
                </span>
                <span className="mt-4 sm:mt-5 font-sans font-semibold text-[10px] sm:text-[11px] uppercase tracking-[0.24em] sm:tracking-[0.28em] text-black leading-[1.6]">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* MOVING BRAND LOGOS MARQUEE                                */}
      {/* ========================================================= */}
      <section className="py-8 sm:py-12 bg-[#ECECEC] border-y border-black/10 overflow-hidden relative select-none">
        {/* Soft edge gradient fades for smooth entry/exit */}
        <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-12 sm:w-24 md:w-32 bg-gradient-to-r from-[#ECECEC] to-transparent z-10" />
        <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-12 sm:w-24 md:w-32 bg-gradient-to-l from-[#ECECEC] to-transparent z-10" />

        {/* Continuous moving ticker line */}
        <div className="animate-brands-marquee flex items-center">
          {[0, 1].map((trackIdx) => (
            <div
              key={trackIdx}
              className="flex items-center flex-shrink-0"
              aria-hidden={trackIdx === 1}
            >
              {[...brandsData, ...brandsData].map((brand, idx) => {
                const sizeClass =
                  brand.id === 'sothys'
                    ? 'h-14 sm:h-16 md:h-20 lg:h-24'
                    : brand.id === 'keune'
                      ? 'h-11 sm:h-14 md:h-16 lg:h-[72px]'
                      : 'h-12 sm:h-14 md:h-[72px] lg:h-[82px]';
                return (
                  <div
                    key={`${trackIdx}-${brand.id}-${idx}`}
                    className="flex-shrink-0 px-10 sm:px-14 md:px-20 lg:px-24 flex items-center justify-center transition-transform duration-300 hover:scale-105"
                  >
                    <img
                      src={brand.logo}
                      alt={trackIdx === 0 ? brand.name : ''}
                      className={`${sizeClass} w-auto max-w-none object-contain opacity-95 hover:opacity-100 transition-opacity`}
                    />
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </section>


      {/* ========================================================= */}
      {/* 4. OUR SIGNATURE SERVICES (All Core Categories)          */}
      {/* ========================================================= */}
      <section className="py-16 sm:py-24 bg-neutral-50 border-t border-black/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <SectionHeading
            
            title="Our Services"
            subtitle="Experience the art of hair, skincare, nail care and bridal beauty"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {servicesData.map((category) => (
              <div
                key={category.id}
                className="bg-white rounded-2xl sm:rounded-3xl overflow-hidden border border-black/10 shadow-sm hover:shadow-md transition-all duration-500 group flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-52 sm:h-64 overflow-hidden">
                    <img
                      src={category.image}
                      alt={category.title}
                      className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />

                    <div className="absolute bottom-4 left-5 right-5">
                      <span className="text-[9px] uppercase tracking-[0.25em] text-white/80 block font-semibold">
                        {category.id.toUpperCase()}
                      </span>
                      <h3 className="font-heading text-xl sm:text-2xl text-white leading-snug">
                        {category.title}
                      </h3>
                    </div>
                  </div>

                  <div className="p-6 sm:p-8">
                    <p className="text-black text-xs sm:text-sm leading-relaxed font-light">
                      {category.description}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 sm:px-8 sm:pb-8">
                  <button
                    onClick={() => {
                      if (['hair', 'beauty', 'nails', 'dressing'].includes(category.id)) {
                        onNavigate(category.id === 'skin' ? 'beauty' : category.id === 'makeup' ? 'dressing' : category.id);
                      } else {
                        onNavigate('services');
                      }
                    }}
                    className="w-full py-3 rounded-full bg-black hover:bg-neutral-800 text-white hover:text-white border border-black hover:border-neutral-800 font-semibold text-xs uppercase tracking-[0.14em] sm:tracking-[0.16em] transition-all flex items-center justify-center gap-2 active:scale-95 shadow-sm"
                  >
                    <span>EXPLORE THE SERVICES</span>
                    <ChevronRight className="w-4 h-4 text-white flex-shrink-0" />
                  </button>
                </div>

              </div>
            ))}
          </div>

          <div className="text-center mt-10 sm:mt-12">
            <button
              onClick={() => onNavigate('services')}
              className="w-full sm:w-auto px-7 py-3.5 sm:py-4 rounded-full bg-black hover:bg-neutral-800 text-white hover:text-white font-semibold text-xs uppercase tracking-[0.18em] border border-black hover:border-neutral-800 transition-all shadow-md inline-flex items-center justify-center gap-2 active:scale-95"
            >
              <span>View Complete Service Catalogue</span>
              <ArrowRight className="w-4 h-4 text-white flex-shrink-0" />
            </button>
          </div>

        </div>
      </section>



      {/* ========================================================= */}
      {/* 10. FIND YOUR SALON / 10 BRANCHES                         */}
      {/* ========================================================= */}
      <section className="py-16 sm:py-24 bg-neutral-50 border-t border-black/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <SectionHeading
            
            title="Find Your Nearest Salon"
            subtitle="Explore our 7 premier salon destinations and 3 dedicated Total Care Day Spas across Colombo, Kandy, Mount Lavinia, and Battaramulla."
          />

          {/* Quick City Filter */}
          <div className="flex items-center justify-start sm:justify-center overflow-x-auto no-scrollbar gap-2 pb-3 mb-8 sm:mb-10 px-1">
            {['all', 'Colombo', 'Kandy', 'Mount Lavinia', 'Kohuwala', 'Battaramulla'].map((city) => (
              <button
                key={city}
                onClick={() => setActiveLocationFilter(city)}
                className={`px-4 py-1.5 rounded-full text-xs font-medium tracking-wider whitespace-nowrap transition-all ${activeLocationFilter === city
                  ? 'bg-[#0D0D0D] text-white border border-black shadow-sm'
                  : 'bg-white text-black border border-neutral-300 hover:border-black/50'
                  }`}
              >
                {city === 'all' ? 'All 10 Branches' : city}
              </button>
            ))}
          </div>

          {/* Location Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {displayedLocations.map((loc) => (
              <div
                key={loc.id}
                className="bg-white rounded-2xl sm:rounded-3xl overflow-hidden border border-black/10 shadow-sm flex flex-col justify-between hover:shadow-md transition-all duration-300"
              >
                <div>
                  <div className="relative h-44 sm:h-48 overflow-hidden">
                    <img
                      src={loc.image}
                      alt={loc.name}
                      className="w-full h-full object-cover grayscale"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

                    <div className="absolute top-3 right-3">
                      {loc.isFlagship && (
                        <span className="bg-[#0D0D0D] text-white text-[9px] uppercase tracking-widest font-semibold px-2.5 py-1 rounded-full border border-white/20">
                          Flagship & Academy
                        </span>
                      )}
                    </div>

                    <div className="absolute bottom-3 left-4 right-4 text-white">
                      <span className="text-[9px] uppercase tracking-[0.2em] text-white/80 block">
                        {loc.city}
                      </span>
                      <h3 className="font-heading text-xl sm:text-2xl leading-tight">
                        {loc.name}
                      </h3>
                    </div>
                  </div>

                  <div className="p-5 sm:p-6 space-y-3 text-xs">
                    <div className="flex items-start gap-2.5 text-black">
                      <MapPin className="w-4 h-4 text-black flex-shrink-0 mt-0.5" />
                      <span>{loc.address}</span>
                    </div>

                    <div className="flex items-center gap-2.5 text-black">
                      <Phone className="w-4 h-4 text-black flex-shrink-0" />
                      <div className="flex flex-wrap gap-2">
                        {loc.phone.map((p, i) => (
                          <a key={i} href={`tel:${p.replace(/\s+/g, '')}`} className="hover:text-black font-medium underline">
                            {p}
                          </a>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5 text-black">
                      <Clock className="w-4 h-4 text-black flex-shrink-0 mt-0.5" />
                      <span>{loc.hours}</span>
                    </div>
                  </div>
                </div>

                <div className="p-5 sm:p-6 pt-0 flex gap-2 border-t border-gray-100">
                  <a
                    href={loc.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-2.5 rounded-full bg-white hover:bg-black text-black hover:text-white border border-black/15 hover:border-black text-xs font-medium text-center transition-colors flex items-center justify-center"
                  >
                    Google Maps
                  </a>
                  <button
                    onClick={() => onOpenBooking(undefined, loc.id)}
                    className="flex-1 py-2.5 rounded-full bg-black hover:bg-neutral-800 text-white hover:text-white text-xs uppercase tracking-wider font-semibold border border-black hover:border-neutral-800 text-center transition-colors active:scale-95 shadow-sm"
                  >
                    Book Here
                  </button>
                </div>

              </div>
            ))}
          </div>

          <div className="text-center mt-10 sm:mt-12">
            <button
              onClick={() => onNavigate('locations')}
              className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-black text-white hover:text-white font-semibold text-xs uppercase tracking-[0.2em] border border-black hover:border-neutral-800 hover:bg-neutral-800 transition-all inline-flex items-center justify-center gap-2 active:scale-95 shadow-md"
            >
              <span>EXPLORE ALL 10 LOCATIONS</span>
              <ArrowRight className="w-4 h-4 text-white flex-shrink-0" />
            </button>
          </div>

        </div>
      </section>


      {/* ========================================================= */}
      {/* 10.5. CRAWLABLE BRAND & SERVICE SUMMARY                   */}
      {/* ========================================================= */}
      <section className="py-16 sm:py-24 bg-white border-t border-black/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl sm:text-4xl text-black leading-tight mb-6 sm:mb-8">
            Ramani Fernando Salons: Hair, Skin, Nails and Bridal Beauty in Sri Lanka
          </h2>

          <div className="space-y-5 text-sm sm:text-base text-black/80 leading-relaxed">
            <p>
              Ramani Fernando Salons is a Sri Lankan hair and beauty salon group founded by
              Ramani Fernando in 1976, when she began styling hair from a small room in her home on
              Elibank Road, Colombo 5. Today the group operates 10 salons across Sri Lanka — in
              Colombo, Mount Lavinia, Kohuwala, Battaramulla and Kandy — supported by a team of
              more than 100 professionals, most of them trained through the Ramani Fernando
              Sunsilk Hair &amp; Beauty Academy.
            </p>
            <p>
              The salons are known for professional hair styling and hair treatments, including
              precision cutting and blowdries, Keune and OWAY hair colour, highlights,
              Bond Fusion, keratin and nanoplasty smoothing, permanent bonding and restorative
              scalp therapies. Skin and beauty services include Sothys Paris facials, advanced
              facials, peels and dermaplaning, brow lamination and microblading, manicures,
              pedicures and Gelish nails, waxing and threading, and therapeutic body spa rituals.
              Bridal hair and make-up, Kandyan Osariya and Indian saree draping, and event
              dressing are handled by the salon's bridal artists, while the Catwalk Team has
              served as the official hair and make-up partner of Colombo Fashion Week.
            </p>
            <p>
              Professional product partnerships include Keune Haircosmetics, Sothys Paris and
              Jeval Italy, alongside certified organic OWAY colour and So Pure therapies. Appointments
              can be booked online at any branch, and each salon publishes its own address,
              telephone number and opening hours.
            </p>
          </div>

          <nav aria-label="Explore salon services and branches" className="mt-8 sm:mt-10">
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 text-sm">
              {[
                { label: 'Hair studio — cuts, colour and treatments', href: '/hair/' },
                { label: 'Skin and glow — facials and advanced skincare', href: '/beauty/' },
                { label: 'Nail bar — manicures, pedicures and gel nails', href: '/nails/' },
                { label: 'Bridal and dressing — hair, make-up and saree draping', href: '/dressing/' },
                { label: 'All 10 salon locations in Sri Lanka', href: '/locations/' },
                { label: 'Contact the head office and branches', href: '/contact/' },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-flex items-center gap-2 text-black underline decoration-black/30 underline-offset-4 hover:decoration-black transition-colors"
                  >
                    <span>{link.label}</span>
                    <ArrowRight className="w-3.5 h-3.5 flex-shrink-0" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 11. GOOGLE REVIEWS                                        */}
      {/* ========================================================= */}
      <section className="py-20 sm:py-28 lg:py-32 bg-[#FAFAFA] border-t border-black/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Section Header */}
          <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16 lg:mb-20">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl text-black leading-[1.15] tracking-tight mb-4 sm:mb-5">
              What Our Clients Say on Google
            </h2>
            <p className="font-sans text-sm sm:text-base text-black/70 font-light leading-relaxed">
              Real experiences shared by our valued clients.
            </p>
          </div>

          {/* Reviews Carousel */}
          <GoogleReviewsCarousel reviews={googleReviews} />

          {/* Section Footer: Book & View Locations */}
          <div className="mt-16 sm:mt-20 lg:mt-24 text-center flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
            <button
              onClick={() => onNavigate('locations')}
              className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-[#0D0D0D] hover:bg-black text-white hover:text-white font-semibold text-xs uppercase tracking-[0.18em] border border-black hover:border-neutral-800 transition-all inline-flex items-center justify-center gap-2 active:scale-95 shadow-md"
            >
              <span>Explore All 10 Branches</span>
              <ArrowRight className="w-4 h-4 text-white flex-shrink-0" />
            </button>
            <button
              onClick={() => onOpenBooking()}
              className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-black hover:bg-neutral-800 text-white hover:text-white font-semibold text-xs uppercase tracking-[0.18em] border border-black hover:border-neutral-800 transition-all inline-flex items-center justify-center gap-2 active:scale-95 shadow-md"
            >
              <span>Book Appointment</span>
              <Calendar className="w-4 h-4 text-white flex-shrink-0" />
            </button>
          </div>

        </div>
      </section>

    </div>
  );
};
