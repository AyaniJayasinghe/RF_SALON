import React, { useState, useEffect } from 'react';
import {
  Calendar,
  ArrowRight,
  ChevronRight,
  MapPin,
  Phone,
  Clock,
  Star,
  Check,
  Scissors,
  Sparkle,
  Heart,
  Award,
  Users,
  Building2,
  ExternalLink,
  Maximize2,
  CheckCircle2,
  Instagram
} from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { servicesData } from '../data/servicesData';
import { locationsData } from '../data/locationsData';
import { testimonialsData } from '../data/testimonialsData';
import { galleryData } from '../data/galleryData';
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
  const [activeGalleryFilter, setActiveGalleryFilter] = useState<'all' | 'hair' | 'makeup' | 'nails' | 'beauty' | 'salon' | 'events'>('all');
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const [activeLocationFilter, setActiveLocationFilter] = useState('all');
  const [reviewBranchFilter, setReviewBranchFilter] = useState('all');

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

  useEffect(() => {
    const interval = setInterval(() => {
      setTestimonialIndex((prev) => (prev + 1) % testimonialsData.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const filteredGallery = activeGalleryFilter === 'all'
    ? galleryData
    : galleryData.filter((i) => i.category === activeGalleryFilter);

  const displayedLocations = activeLocationFilter === 'all'
    ? locationsData.slice(0, 6)
    : locationsData.filter((l) => l.city.toLowerCase().includes(activeLocationFilter.toLowerCase()));

  const reviewBranchTabs = [
    { id: 'all', label: 'All 10 Branches' },
    { id: 'colombo-05-elibank', label: 'Elibank' },
    { id: 'colombo-hilton', label: 'Hilton Colombo' },
    { id: 'colombo-cinnamon-grand', label: 'Cinnamon Grand' },
    { id: 'colombo-taj-samudra', label: 'Taj Samudra' },
    { id: 'staple-street-total-care', label: 'Staple St' },
    { id: 'borella-total-care', label: 'Borella Total Care' },
    { id: 'kandy-salon', label: 'Kandy' },
    { id: 'kohuwala', label: 'Kohuwala' },
    { id: 'battaramulla-total-care', label: 'Battaramulla' },
    { id: 'mount-lavinia', label: 'Mount Lavinia' },
  ];

  const displayedReviews = reviewBranchFilter === 'all'
    ? testimonialsData
    : testimonialsData.filter((t) => t.branchId === reviewBranchFilter);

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



          <h1 className="font-futura text-3xl sm:text-5xl md:text-7xl lg:text-8xl font-normal tracking-tight leading-[1.1] mb-2 sm:mb-3 text-white drop-shadow-md break-words">
            RAMANI FERNANDO SALONS.
          </h1>

          {/* Prominent Official Slogan */}
          <div className="mb-4 sm:mb-6">
            <span className="font-serif text-2xl sm:text-3xl md:text-4xl text-white font-light tracking-[0.08em] block drop-shadow-sm">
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

            <button
              onClick={() => onNavigate('about')}
              className="w-full sm:w-auto px-7 sm:px-8 py-3.5 sm:py-4 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md text-white font-medium text-xs uppercase tracking-[0.2em] border border-white/30 hover:border-white active:scale-95 transition-all flex items-center justify-center gap-2"
            >
              <span>Our Story & Guidelines</span>
              <ArrowRight className="w-4 h-4 text-white/90 flex-shrink-0" />
            </button>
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

          <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl tracking-tight font-normal text-white leading-tight">
            Part of Your Story, Since 1976
          </h2>




        </div>
      </section>


      {/* ========================================================= */}
      {/* 2. TRUST / BRAND INTRO & ANIMATED STATISTICS              */}
      {/* ========================================================= */}
      <section id="stats-section" className="py-16 sm:py-20 bg-neutral-50 border-b border-black/10 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
            <span className="text-xs uppercase tracking-[0.25em] text-charcoal font-semibold block mb-2">
              PART OF YOUR STORY • SINCE 1976
            </span>
            <h2 className="font-Playfair Display text-2xl sm:text-4xl md:text-5xl text-charcoal font-Playfair Display">
              Built on Decades of Expertise, Trust & Connection
            </h2>
            <div className="w-16 sm:w-20 h-[2px] bg-black/20 mx-auto my-3 sm:my-4" />
            <p className="font-Proxima Nova text-charcoal/75 text-xs sm:text-base leading-relaxed px-2">
              What began as a small salon in Ramani Fernando’s home has grown into a recognised destination for professional hair and beauty, while staying true to the personal relationships at the heart of the experience. The direction balances quiet elegance with human warmth, creating a visual world that is premium yet welcoming.
            </p>
          </div>

          {/* Responsive Statistics Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">

            {/* Stat 1 */}
            <div className="bg-white p-4 sm:p-8 rounded-2xl border border-black/10 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
              <Award className="w-6 h-6 sm:w-8 sm:h-8 text-charcoal mx-auto mb-2 sm:mb-3" />
              <div className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium text-charcoal mb-1">
                {statsAnimated ? '50+' : '0'}
              </div>
              <div className="font-Proxima Nova text-[10px] sm:text-xs uppercase tracking-[0.14em] sm:tracking-[0.18em] font-semibold text-charcoal">
                Years of Excellence
              </div>

            </div>

            {/* Stat 2 */}
            <div className="bg-white p-4 sm:p-8 rounded-2xl border border-black/10 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
              <Building2 className="w-6 h-6 sm:w-8 sm:h-8 text-charcoal mx-auto mb-2 sm:mb-3" />
              <div className="font-serif text-3xl sm:text-4xl md:text-5xl font-Proxima Nova Black text-charcoal mb-1">
                {statsAnimated ? '10' : '0'}
              </div>
              <div className="font-Proxima Nova text-[10px] sm:text-xs uppercase tracking-[0.14em] sm:tracking-[0.18em] font-semibold text-charcoal">
                Branches
              </div>

            </div>

            {/* Stat 3 */}
            <div className="bg-white p-4 sm:p-8 rounded-2xl border border-black/10 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
              <Users className="w-6 h-6 sm:w-8 sm:h-8 text-charcoal mx-auto mb-2 sm:mb-3" />
              <div className="font-serif text-3xl sm:text-4xl md:text-5xl font-Proxima Nova Black text-charcoal mb-1">
                {statsAnimated ? '100+' : '0'}
              </div>
              <div className="text-[10px] sm:text-xs uppercase tracking-[0.14em] sm:tracking-[0.18em] font-semibold text-charcoal">
                Trained Professionals
              </div>

            </div>

            {/* Stat 4 */}
            <div className="bg-white p-4 sm:p-8 rounded-2xl border border-black/10 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
              <Heart className="w-6 h-6 sm:w-8 sm:h-8 text-charcoal mx-auto mb-2 sm:mb-3" />
              <div className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium text-charcoal mb-1">
                {statsAnimated ? '20+' : '0'}
              </div>
              <div className="text-[10px] sm:text-xs uppercase tracking-[0.14em] sm:tracking-[0.18em] font-semibold text-charcoal">
                Seasons with CFW
              </div>

            </div>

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
      {/* 3. SPLIT-SCREEN ABOUT SECTION                             */}
      {/* ========================================================= */}
      <section className="py-16 sm:py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center">

            {/* Left: Editorial Image with In-bounds Badge */}
            <div className="lg:col-span-6 relative">
              <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl border border-black/10 bg-neutral-100">
                <img
                  src="/images/ramani_red_jumpsuit.png"
                  alt="Ramani Fernando Founder"
                  className="w-full h-80 sm:h-[450px] lg:h-[520px] object-cover object-center transition-transform duration-700 hover:scale-105"
                />
              </div>

              {/* Floating Badge (Kept safely within view) */}
              <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-6 sm:right-4 bg-[#0D0D0D] text-white p-5 sm:p-6 rounded-2xl border border-white/10 shadow-xl sm:max-w-xs">

                <p className="font-serif text-base sm:text-lg leading-tight text-white">
                  "The Ultimate style is in the most minute detail."
                </p>
              </div>
            </div>

            {/* Right: Story & Values */}
            <div className="lg:col-span-6 space-y-4 sm:space-y-6">
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-charcoal font-semibold">
                <Sparkle className="w-3.5 h-3.5 text-charcoal flex-shrink-0" />
                <span>Part of Your Story • Since 1976</span>
              </div>

              <h2 className="font-serif text-2xl sm:text-4xl md:text-5xl text-charcoal font-normal leading-tight">
                Beauty is Deeply Personal
              </h2>

              <p className="text-charcoal/80 text-xs sm:text-base leading-relaxed">
                Born from a passion for hair, artistry and the people behind every style, Ramani Fernando began her journey with a simple belief: <em>beauty is deeply personal</em>. Rather than feeling overly polished or clinical, the brand feels warm, considered, and timeless whilst reflecting the relationships, artistry, and experience that have shaped Ramani Fernando over generations.
              </p>

              <div className="space-y-3 pt-2">
                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-black/5 text-charcoal flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <p className="text-xs sm:text-sm text-charcoal/80">
                    <strong>Quiet Elegance with Human Warmth:</strong> Refined typography, rich grounded tones, tactile details, and intimate imagery creating a visual world that is premium yet welcoming.
                  </p>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-black/5 text-charcoal flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <p className="text-xs sm:text-sm text-charcoal/80">
                    <strong>London & Global Academies:</strong> Trained in London as a junior stylist, shaping master artistry through Vidal Sassoon, Toni & Guy, Keune, and L’Oréal.
                  </p>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-black/5 text-charcoal flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <p className="text-xs sm:text-sm text-charcoal/80">
                    <strong>Generations of Sri Lankan Women:</strong> Weaving together craft, creativity, and connection to bring generations of clients together.
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <button
                  onClick={() => onNavigate('about')}
                  className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-[#4A0404] hover:bg-[#300202] text-white text-xs uppercase tracking-[0.2em] font-semibold border border-[#4A0404] transition-all flex items-center justify-center gap-2 group active:scale-95 shadow-md"
                >
                  <span>Explore Our Brand Story</span>
                  <ArrowRight className="w-4 h-4 text-white group-hover:translate-x-1 transition-transform" />
                </button>
              </div>

            </div>

          </div>
        </div>
      </section>


      {/* ========================================================= */}
      {/* 4. OUR SIGNATURE SERVICES (All Core Categories)          */}
      {/* ========================================================= */}
      <section className="py-16 sm:py-24 bg-neutral-50 border-t border-black/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <SectionHeading
            badge="Tailored Indulgence"
            title="Our Services"
            subtitle="Explore our comprehensive repertoire of haute coiffure, dermatological skincare, luxury nail therapies, and bridal artistry."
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
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />

                    <div className="absolute bottom-4 left-5 right-5">
                      <span className="text-[9px] uppercase tracking-[0.25em] text-white/80 block font-semibold">
                        {category.id.toUpperCase()}
                      </span>
                      <h3 className="font-serif text-xl sm:text-2xl text-white font-normal leading-snug">
                        {category.title}
                      </h3>
                    </div>
                  </div>

                  <div className="p-5 sm:p-7">
                    <p className="text-charcoal/70 text-xs sm:text-sm leading-relaxed mb-5 font-light">
                      {category.description}
                    </p>

                    <div className="space-y-1.5 mb-5">
                      {category.items.slice(0, 3).map((item) => (
                        <div key={item.id} className="flex items-center justify-between text-xs py-1 border-b border-gray-100">
                          <span className="text-charcoal font-medium truncate mr-2">{item.name}</span>
                          <span className="text-charcoal/70 font-medium text-[11px] flex-shrink-0">{item.duration}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="px-5 pb-5 sm:px-6 sm:pb-6 pt-0">
                  <button
                    onClick={() => {
                      if (['hair', 'beauty', 'nails', 'dressing'].includes(category.id)) {
                        onNavigate(category.id === 'skin' ? 'beauty' : category.id === 'makeup' ? 'dressing' : category.id);
                      } else {
                        onNavigate('services');
                      }
                    }}
                    className="w-full py-3 rounded-full bg-[#4A0404] hover:bg-[#300202] text-white border border-[#4A0404] font-semibold text-xs uppercase tracking-[0.14em] sm:tracking-[0.16em] transition-all flex items-center justify-center gap-2 active:scale-95 shadow-sm"
                  >
                    <span>Explore {category.title.split(' ')[0]} Services</span>
                    <ChevronRight className="w-4 h-4 text-white flex-shrink-0" />
                  </button>
                </div>

              </div>
            ))}
          </div>

          <div className="text-center mt-10 sm:mt-12">
            <button
              onClick={() => onNavigate('services')}
              className="w-full sm:w-auto px-7 py-3.5 sm:py-4 rounded-full bg-[#4A0404] hover:bg-[#300202] text-white font-semibold text-xs uppercase tracking-[0.18em] border border-[#4A0404] transition-all shadow-md inline-flex items-center justify-center gap-2 active:scale-95"
            >
              <span>View Complete Treatment Catalogue</span>
              <ArrowRight className="w-4 h-4 text-white flex-shrink-0" />
            </button>
          </div>

        </div>
      </section>



      {/* ========================================================= */}
      {/* 5. FEATURED SERVICES ("Beauty Experiences Designed...")   */}
      {/* ========================================================= */}
      <section className="py-16 sm:py-24 bg-[#0D0D0D] text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <SectionHeading
            badge="Bespoke Transformations"
            title="Beauty Experiences Designed Around You"
            subtitle="Curated ritual therapies orchestrated to revive your senses and reveal your most radiant, elevated self."
            light
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">

            {/* Experience 1: Hair Transformation */}
            <div className="group relative rounded-2xl sm:rounded-3xl overflow-hidden h-[380px] sm:h-[460px] border border-gold/30 shadow-2xl transition-all duration-500">
              <img
                src="https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=800&q=80"
                alt="Haute Hair Transformation"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D] via-[#0D0D0D]/40 to-transparent" />

              <div className="absolute inset-0 p-5 sm:p-6 flex flex-col justify-end">
                <span className="text-[9px] uppercase tracking-[0.25em] text-gold-light font-semibold mb-1">
                  Haute Coiffure
                </span>
                <h3 className="font-serif text-xl sm:text-2xl text-white font-normal mb-2">
                  Hair Transformation
                </h3>
                <p className="text-white/70 text-xs leading-relaxed mb-4">
                  Master balayage color melts, Japanese thermal rebonding, and restorative caviar scalp rituals.
                </p>
                <button
                  onClick={() => onOpenBooking('Haute Couture Hair Transformation')}
                  className="w-full py-2.5 rounded-full bg-[#4A0404] hover:bg-[#300202] text-white text-[10px] sm:text-[11px] uppercase tracking-wider font-semibold border border-[#4A0404] transition-all active:scale-95 shadow-md"
                >
                  Book Transformation
                </button>
              </div>
            </div>

            {/* Experience 2: Skin Renewal */}
            <div className="group relative rounded-2xl sm:rounded-3xl overflow-hidden h-[380px] sm:h-[460px] border border-white/20 shadow-2xl transition-all duration-500">
              <img
                src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=800&q=80"
                alt="Skin Renewal Aesthetics"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D] via-[#0D0D0D]/40 to-transparent" />

              <div className="absolute inset-0 p-5 sm:p-6 flex flex-col justify-end">
                <span className="text-[9px] uppercase tracking-[0.25em] text-white/80 font-semibold mb-1">
                  Clinical Radiance
                </span>
                <h3 className="font-serif text-xl sm:text-2xl text-white font-normal mb-2">
                  Skin Renewal
                </h3>
                <p className="text-white/70 text-xs leading-relaxed mb-4">
                  Hydra-vortex infusions, 24K pure gold cellular lifting, and botanical enzyme exfoliations.
                </p>
                <button
                  onClick={() => onOpenBooking('Hydra-Infusion Glow Facial')}
                  className="w-full py-2.5 rounded-full bg-[#4A0404] hover:bg-[#300202] text-white text-[10px] sm:text-[11px] uppercase tracking-wider font-semibold border border-[#4A0404] transition-all active:scale-95 shadow-md"
                >
                  Reserve Facial
                </button>
              </div>
            </div>

            {/* Experience 3: Nail Care */}
            <div className="group relative rounded-2xl sm:rounded-3xl overflow-hidden h-[380px] sm:h-[460px] border border-white/20 shadow-2xl transition-all duration-500">
              <img
                src="https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=800&q=80"
                alt="The Nail Bar"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D] via-[#0D0D0D]/40 to-transparent" />

              <div className="absolute inset-0 p-5 sm:p-6 flex flex-col justify-end">
                <span className="text-[9px] uppercase tracking-[0.25em] text-white/80 font-semibold mb-1">
                  Nail Lounge
                </span>
                <h3 className="font-serif text-xl sm:text-2xl text-white font-normal mb-2">
                  Nail Indulgence
                </h3>
                <p className="text-white/70 text-xs leading-relaxed mb-4">
                  Himalayan salt whirlpool pedicures, sculpted acrylics, and mirror-finish chrome glazed tips.
                </p>
                <button
                  onClick={() => onOpenBooking('Royal Champagne Spa Pedicure')}
                  className="w-full py-2.5 rounded-full bg-[#4A0404] hover:bg-[#300202] text-white text-[10px] sm:text-[11px] uppercase tracking-wider font-semibold border border-[#4A0404] transition-all active:scale-95 shadow-md"
                >
                  Pamper Nails
                </button>
              </div>
            </div>

            {/* Experience 4: Special Occasion Glam */}
            <div className="group relative rounded-2xl sm:rounded-3xl overflow-hidden h-[380px] sm:h-[460px] border border-white/20 shadow-2xl transition-all duration-500">
              <img
                src="https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=800&q=80"
                alt="Special Occasion Glam"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D] via-[#0D0D0D]/40 to-transparent" />

              <div className="absolute inset-0 p-5 sm:p-6 flex flex-col justify-end">
                <span className="text-[9px] uppercase tracking-[0.25em] text-white/80 font-semibold mb-1">
                  Bridal & Red Carpet
                </span>
                <h3 className="font-serif text-xl sm:text-2xl text-white font-normal mb-2">
                  Special Occasion Glam
                </h3>
                <p className="text-white/70 text-xs leading-relaxed mb-4">
                  Artisanal Kandyan Osariya draping, MAC luxury makeup, and timeless red-carpet waves.
                </p>
                <button
                  onClick={() => onOpenBooking('The Signature Bridal Glamour Experience')}
                  className="w-full py-2.5 rounded-full bg-[#4A0404] hover:bg-[#300202] text-white text-[10px] sm:text-[11px] uppercase tracking-wider font-semibold border border-[#4A0404] transition-all active:scale-95 shadow-md"
                >
                  Book Glamour
                </button>
              </div>
            </div>

          </div>

        </div>
      </section>


      {/* ========================================================= */}
      {/* 6. DEDICATED HAIR SECTION                                 */}
      {/* ========================================================= */}
      <section className="py-16 sm:py-24 bg-white border-b border-black/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">

            <div className="lg:col-span-5 space-y-4 sm:space-y-6">
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-charcoal font-semibold">
                <Scissors className="w-3.5 h-3.5 text-charcoal flex-shrink-0" />
                <span>Haute Hairdressing</span>
              </div>

              <h2 className="font-serif text-2xl sm:text-4xl md:text-5xl text-charcoal font-normal leading-tight">
                Couture Hair Artistry for Every Texture
              </h2>

              <p className="text-charcoal/70 text-xs sm:text-base leading-relaxed">
                Whether you seek an architectural bob, sun-kissed honey balayage, or complete humidity-defying keratin smoothing, our master stylists bring decades of runway precision to your appointment.
              </p>

              {/* Service Badges */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 pt-1">
                {[
                  'Shampoo / Cut / Blow Dry',
                  'Keratin Smoothing',
                  'Japanese Rebonding',
                  'Root Tint & Gloss',
                  'Multidimensional Balayage',
                  'Gents & Kids Haircut',
                  'Roller Setting & Tonging',
                  'Remy Hair Extensions'
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs text-charcoal/80 bg-neutral-100 p-2.5 rounded-xl border border-neutral-200">
                    <Check className="w-3.5 h-3.5 text-charcoal flex-shrink-0" />
                    <span className="font-medium truncate">{item}</span>
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <button
                  onClick={() => onNavigate('hair')}
                  className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-[#4A0404] hover:bg-[#300202] text-white text-xs uppercase tracking-[0.18em] font-semibold border border-[#4A0404] transition-all flex items-center justify-center gap-2 active:scale-95 shadow-md"
                >
                  <span>Explore Hair Department</span>
                  <ArrowRight className="w-4 h-4 text-white flex-shrink-0" />
                </button>
              </div>
            </div>

            {/* Right: Editorial Hair Collage (Optimized heights for mobile) */}
            <div className="lg:col-span-7 grid grid-cols-2 gap-3 sm:gap-4">
              <div className="space-y-3 sm:space-y-4">
                <div className="rounded-2xl sm:rounded-3xl overflow-hidden border border-black/10 shadow-sm">
                  <img
                    src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=800&q=80"
                    alt="Precision Cut and Waves"
                    className="w-full h-44 sm:h-64 object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="rounded-2xl sm:rounded-3xl overflow-hidden border border-black/10 shadow-sm">
                  <img
                    src="https://images.unsplash.com/photo-1522337094846-8a818192de1f?auto=format&fit=crop&w=800&q=80"
                    alt="Dimensional Brunette Balayage"
                    className="w-full h-32 sm:h-44 object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>

              <div className="space-y-3 sm:space-y-4 pt-4 sm:pt-8">
                <div className="rounded-2xl sm:rounded-3xl overflow-hidden border border-black/10 shadow-sm">
                  <img
                    src="https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=800&q=80"
                    alt="Sleek Glass Hair Rebonding"
                    className="w-full h-32 sm:h-44 object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="rounded-2xl sm:rounded-3xl overflow-hidden border border-black/10 shadow-sm">
                  <img
                    src="https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?auto=format&fit=crop&w=800&q=80"
                    alt="Salon Styling Chairs"
                    className="w-full h-44 sm:h-64 object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>


      {/* ========================================================= */}
      {/* 7. DEDICATED NAIL BAR SECTION                             */}
      {/* ========================================================= */}
      <section className="py-16 sm:py-24 bg-neutral-50 border-t border-black/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <SectionHeading
            badge="The Luxury Nail Bar"
            title="Perfectly Polished"
            subtitle="Immerse hands and feet in organic scrubs, botanical masks, long-wear Gelish, and bespoke haute nail art."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mb-10 sm:mb-12">

            <div className="bg-white p-6 sm:p-8 rounded-2xl sm:rounded-3xl border border-black/10 shadow-sm">
              <span className="text-[9px] uppercase tracking-[0.2em] text-charcoal font-semibold block mb-2">
                Manicure Rituals
              </span>
              <h3 className="font-serif text-xl sm:text-2xl text-charcoal mb-2 sm:mb-3">Spa Manicures & Gelish</h3>
              <p className="text-charcoal/70 text-xs sm:text-sm leading-relaxed mb-4 sm:mb-6 font-light">
                European dry-cuticle care, organic sweet almond oil baths, gentle shaping, and chip-free Gelish or OPI high-shine finishes.
              </p>
              <ul className="text-xs space-y-1.5 text-charcoal/80 border-t border-gray-100 pt-3">
                <li>• Classic & French Manicures</li>
                <li>• Gelish LED 3-Week Manicures</li>
                <li>• Warm Paraffin Wax Treatment</li>
              </ul>
            </div>

            <div className="bg-white p-6 sm:p-8 rounded-2xl sm:rounded-3xl border border-black/10 shadow-sm">
              <span className="text-[9px] uppercase tracking-[0.2em] text-charcoal font-semibold block mb-2">
                Pedicure Indulgence
              </span>
              <h3 className="font-serif text-xl sm:text-2xl text-charcoal mb-2 sm:mb-3">Whirlpool Spa Pedicures</h3>
              <p className="text-charcoal/70 text-xs sm:text-sm leading-relaxed mb-4 sm:mb-6 font-light">
                Himalayan salt whirlpool soak, callus removal, botanical sugar cane scrub, and therapeutic foot reflexology pressure massage.
              </p>
              <ul className="text-xs space-y-1.5 text-charcoal/80 border-t border-gray-100 pt-3">
                <li>• Royal Champagne Spa Pedicure</li>
                <li>• Peppermint Foot Reflexology</li>
                <li>• Medical-Grade Autoclave Hygiene</li>
              </ul>
            </div>

            <div className="bg-white p-6 sm:p-8 rounded-2xl sm:rounded-3xl border border-black/10 shadow-sm">
              <span className="text-[9px] uppercase tracking-[0.2em] text-charcoal font-semibold block mb-2">
                Haute Extensions
              </span>
              <h3 className="font-serif text-xl sm:text-2xl text-charcoal mb-2 sm:mb-3">Acrylic & Sculpted Gel</h3>
              <p className="text-charcoal/70 text-xs sm:text-sm leading-relaxed mb-4 sm:mb-6 font-light">
                Lightweight sculpted extensions, ombré pink and white, glazed chrome powders, and hand-painted bespoke miniature floral motifs.
              </p>
              <ul className="text-xs space-y-1.5 text-charcoal/80 border-t border-gray-100 pt-3">
                <li>• Custom Nail Sculpting & Extensions</li>
                <li>• Glazed Chrome & Metallic Art</li>
                <li>• Safe Nail Removal & Repair</li>
              </ul>
            </div>

          </div>

          <div className="text-center">
            <button
              onClick={() => onNavigate('nails')}
              className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-[#4A0404] hover:bg-[#300202] text-white font-semibold text-xs uppercase tracking-[0.18em] border border-[#4A0404] transition-all inline-flex items-center justify-center gap-2 active:scale-95 shadow-md"
            >
              <span>Explore The Nail Bar Menu</span>
              <ArrowRight className="w-4 h-4 text-white flex-shrink-0" />
            </button>
          </div>

        </div>
      </section>


      {/* ========================================================= */}
      {/* 8. BRIDAL, MAKEUP & SAREE DRAPING                         */}
      {/* ========================================================= */}
      <section className="py-16 sm:py-24 bg-gradient-to-b from-[#0D0D0D] to-[#1C1C1C] text-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">

            <div className="lg:col-span-6 relative">
              <div className="rounded-2xl sm:rounded-3xl overflow-hidden border border-white/20 shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=1200&q=80"
                  alt="Sri Lankan Bridal Artistry and Saree Draping"
                  className="w-full h-72 sm:h-96 lg:h-[540px] object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>

            <div className="lg:col-span-6 space-y-4 sm:space-y-6">
              <span className="text-xs uppercase tracking-[0.25em] text-white/80 font-semibold block">
                Bridal Authority Since 1976
              </span>

              <h2 className="font-serif text-2xl sm:text-4xl md:text-5xl text-white font-normal leading-tight">
                Your Moment. Perfectly Styled.
              </h2>

              <p className="text-white/80 text-xs sm:text-base leading-relaxed">
                A bride's special day demands flawless execution. Ramani Fernando Salons is Sri Lanka's most celebrated bridal haven, trusted by generations of brides for traditional Kandyan Osariya draping, Western veil setting, Hindu wedding glamour, and reception transformations.
              </p>

              <div className="space-y-3 pt-1">
                <div className="p-3.5 sm:p-4 rounded-xl sm:rounded-2xl bg-white/5 border border-white/10">
                  <h4 className="font-serif text-base sm:text-lg text-white mb-1">Traditional Kandyan & Indian Saree Draping</h4>
                  <p className="text-xs text-white/70">
                    Precision pleat symmetry, secure pin positioning, and authentic jewellery setting ensuring you move effortlessly with poise.
                  </p>
                </div>

                <div className="p-3.5 sm:p-4 rounded-xl sm:rounded-2xl bg-white/5 border border-white/10">
                  <h4 className="font-serif text-base sm:text-lg text-white mb-1">HD Airbrush & MAC Bridal Makeup</h4>
                  <p className="text-xs text-white/70">
                    High-definition cosmetics formulated to withstand tropical warmth and photography flashes, lasting over 12 hours.
                  </p>
                </div>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row gap-3 sm:gap-4">
                <button
                  onClick={() => onOpenBooking('The Signature Bridal Glamour Experience')}
                  className="w-full sm:w-auto px-7 py-3.5 sm:py-4 rounded-full bg-[#4A0404] hover:bg-[#300202] text-white font-semibold text-xs uppercase tracking-[0.18em] border border-[#4A0404] shadow-lg transition-all active:scale-95 text-center"
                >
                  Book Your Glam Session
                </button>
                <button
                  onClick={() => onNavigate('dressing')}
                  className="w-full sm:w-auto px-7 py-3.5 sm:py-4 rounded-full bg-white/10 hover:bg-white/20 text-white font-medium text-xs uppercase tracking-[0.16em] border border-white/20 transition-all active:scale-95 text-center"
                >
                  View Bridal Packages
                </button>
              </div>

            </div>

          </div>

        </div>
      </section>


      {/* ========================================================= */}
      {/* 9. FILTERABLE MASONRY GALLERY                             */}
      {/* ========================================================= */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <SectionHeading
            badge="The Visual Archive"
            title="Haute Editorial Gallery"
            subtitle="Click any portrait to inspect the artistry, lighting, and precision in our fullscreen lightbox."
          />

          {/* Horizontally scrollable filter pills on mobile without wrapping overflow */}
          <div className="flex items-center justify-start sm:justify-center overflow-x-auto no-scrollbar gap-2 pb-3 mb-8 sm:mb-12 px-1">
            {[
              { id: 'all', label: 'All Portfolios' },
              { id: 'events', label: 'Fashion Runways' },
              { id: 'makeup', label: 'Bridal & Editorial' },
              { id: 'hair', label: 'Haute Hair' },
            ].map((filter) => (
              <button
                key={filter.id}
                onClick={() => setActiveGalleryFilter(filter.id as any)}
                className={`px-4 sm:px-5 py-2 rounded-full text-[11px] sm:text-xs uppercase tracking-wider font-semibold whitespace-nowrap transition-all ${activeGalleryFilter === filter.id
                  ? 'bg-[#0D0D0D] text-white border border-black shadow-sm'
                  : 'bg-neutral-100 text-charcoal/80 hover:bg-neutral-200 hover:text-black border border-neutral-300'
                  }`}
              >
                {filter.label}
              </button>
            ))}
          </div>

          {/* Gallery Grid - Pure Photography */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-7">
            {filteredGallery.map((item) => (
              <div
                key={item.id}
                onClick={() => onOpenLightbox(item)}
                className="group relative aspect-[3/4] sm:aspect-[4/5] rounded-2xl sm:rounded-3xl overflow-hidden bg-neutral-100 border border-black/10 shadow-sm cursor-pointer transition-all duration-500 hover:-translate-y-1.5 hover:shadow-xl"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                  loading="lazy"
                />

                {/* Subtle hover overlay and expand icon */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-colors duration-300" />

                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 bg-black/60 backdrop-blur-md p-2.5 rounded-full text-white transition-all duration-300 border border-white/20 transform scale-90 group-hover:scale-100">
                  <Maximize2 className="w-4 h-4" />
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-10 sm:mt-12">
            <button
              onClick={() => onNavigate('gallery')}
              className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-[#4A0404] hover:bg-[#300202] text-white font-semibold text-xs uppercase tracking-[0.18em] border border-[#4A0404] transition-all inline-flex items-center justify-center gap-2 active:scale-95 shadow-md"
            >
              <span>Explore Complete Gallery</span>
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
            badge="Islandwide Network"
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
                  : 'bg-white text-charcoal/80 border border-neutral-300 hover:border-black/50'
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
                      className="w-full h-full object-cover"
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
                      <h3 className="font-serif text-xl sm:text-2xl font-normal leading-tight">
                        {loc.name}
                      </h3>
                    </div>
                  </div>

                  <div className="p-5 sm:p-6 space-y-3 text-xs">
                    <div className="flex items-start gap-2.5 text-charcoal/80">
                      <MapPin className="w-4 h-4 text-charcoal flex-shrink-0 mt-0.5" />
                      <span>{loc.address}</span>
                    </div>

                    <div className="flex items-center gap-2.5 text-charcoal/80">
                      <Phone className="w-4 h-4 text-charcoal flex-shrink-0" />
                      <div className="flex flex-wrap gap-2">
                        {loc.phone.map((p, i) => (
                          <a key={i} href={`tel:${p.replace(/\s+/g, '')}`} className="hover:text-black font-medium underline">
                            {p}
                          </a>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5 text-charcoal/70">
                      <Clock className="w-4 h-4 text-neutral-500 flex-shrink-0 mt-0.5" />
                      <span>{loc.hours}</span>
                    </div>
                  </div>
                </div>

                <div className="p-5 sm:p-6 pt-0 flex gap-2 border-t border-gray-100">
                  <a
                    href={loc.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-2.5 rounded-full bg-white hover:bg-neutral-100 text-charcoal border border-neutral-300 text-xs font-medium text-center transition-colors flex items-center justify-center"
                  >
                    Google Maps
                  </a>
                  <button
                    onClick={() => onOpenBooking(undefined, loc.id)}
                    className="flex-1 py-2.5 rounded-full bg-[#4A0404] hover:bg-[#300202] text-white text-xs uppercase tracking-wider font-semibold border border-[#4A0404] text-center transition-colors active:scale-95 shadow-sm"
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
              className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-[#4A0404] text-white font-semibold text-xs uppercase tracking-[0.2em] border border-[#4A0404] hover:bg-[#300202] transition-all inline-flex items-center justify-center gap-2 active:scale-95 shadow-md"
            >
              <span>Explore All 15+ Salon Locations</span>
              <ArrowRight className="w-4 h-4 text-white flex-shrink-0" />
            </button>
          </div>

        </div>
      </section>


      {/* ========================================================= */}
      {/* 11. GOOGLE REVIEWS ACROSS ALL 10 BRANCHES                 */}
      {/* ========================================================= */}
      <section className="py-16 sm:py-24 bg-[#FAFAFA] border-t border-black/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Section Header with Official Google Review Badge */}
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-black/10 shadow-sm mb-4">
              {/* Google G icon */}
              <svg className="w-4 h-4 flex-shrink-0" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
              </svg>
              <span className="text-[11px] sm:text-xs font-semibold text-charcoal tracking-wide">
                Google Reviews • 4.9 / 5.0 Rating
              </span>
              <div className="flex items-center gap-0.5 text-[#FBBC05]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-[#FBBC05] text-[#FBBC05]" />
                ))}
              </div>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-charcoal leading-tight mb-3">
              Google Reviews Across All 10 Branches
            </h2>
            <p className="text-xs sm:text-base text-charcoal/70 font-light leading-relaxed">
              Read authentic 5-star Google review feedback from patrons across our flagship boutiques, 5-star hotel salons, and Total Care spas in Sri Lanka.
            </p>
          </div>

          {/* Branch Filter Pills */}
          <div className="flex items-center justify-start sm:justify-center overflow-x-auto no-scrollbar gap-2 pb-3 mb-8 sm:mb-12 px-1">
            {reviewBranchTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setReviewBranchFilter(tab.id)}
                className={`px-4 sm:px-5 py-2 rounded-full text-[11px] sm:text-xs uppercase tracking-wider font-semibold whitespace-nowrap transition-all ${reviewBranchFilter === tab.id
                  ? 'bg-[#0D0D0D] text-white border border-black shadow-sm'
                  : 'bg-white text-charcoal/80 hover:bg-neutral-100 hover:text-black border border-black/10'
                  }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Reviews Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {displayedReviews.map((review) => (
              <div
                key={review.id}
                className="bg-white p-6 sm:p-7 rounded-2xl sm:rounded-3xl border border-black/10 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  {/* Top card row: Reviewer + Google G badge */}
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={review.avatar}
                        alt={review.clientName}
                        className="w-11 h-11 rounded-full object-cover border border-black/10 flex-shrink-0"
                      />
                      <div>
                        <div className="flex items-center gap-1.5">
                          <h4 className="font-semibold text-sm sm:text-base text-charcoal leading-tight">
                            {review.clientName}
                          </h4>
                          <span title="Verified Google Review">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#4285F4] flex-shrink-0" />
                          </span>
                        </div>
                        <span className="text-[11px] text-charcoal/50 block">
                          {review.date} • Verified Google Review
                        </span>
                      </div>
                    </div>

                    {/* Google G small icon */}
                    <div className="w-7 h-7 rounded-full bg-neutral-100 border border-black/5 flex items-center justify-center flex-shrink-0">
                      <svg className="w-4 h-4" viewBox="0 0 24 24">
                        <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                        <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                        <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                        <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                      </svg>
                    </div>
                  </div>

                  {/* Stars + Service tag */}
                  <div className="flex items-center justify-between gap-2 mb-3 pb-3 border-b border-black/5">
                    <div className="flex items-center gap-0.5">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-[#FBBC05] text-[#FBBC05]" />
                      ))}
                    </div>
                    <span className="text-[10px] uppercase tracking-wider font-semibold text-charcoal/70 bg-neutral-100 px-2.5 py-0.5 rounded-full">
                      {review.service}
                    </span>
                  </div>

                  {/* Review Quote */}
                  <p className="text-xs sm:text-sm text-charcoal/80 leading-relaxed font-light mb-4">
                    "{review.comment}"
                  </p>
                </div>

                {/* Card Footer: Branch link on Google Maps */}
                <div className="pt-3 border-t border-black/5 flex items-center justify-between text-xs text-charcoal/60">
                  <div className="flex items-center gap-1.5 truncate">
                    <MapPin className="w-3.5 h-3.5 text-charcoal flex-shrink-0" />
                    <span className="font-medium truncate">{review.location}</span>
                  </div>
                  {review.googleReviewUrl && (
                    <a
                      href={review.googleReviewUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[11px] font-semibold text-[#4285F4] hover:underline flex items-center gap-1 flex-shrink-0 ml-2"
                      title="View review on Google Maps"
                    >
                      <span>Google Map</span>
                      <ExternalLink className="w-3 h-3 flex-shrink-0" />
                    </a>
                  )}
                </div>

              </div>
            ))}
          </div>

          {/* Section Footer: Book & View Locations */}
          <div className="mt-12 sm:mt-16 text-center flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
            <button
              onClick={() => onNavigate('locations')}
              className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-[#0D0D0D] hover:bg-black text-white font-semibold text-xs uppercase tracking-[0.18em] border border-black transition-all inline-flex items-center justify-center gap-2 active:scale-95 shadow-md"
            >
              <span>Explore All 10 Branches</span>
              <ArrowRight className="w-4 h-4 text-white flex-shrink-0" />
            </button>
            <button
              onClick={() => onOpenBooking()}
              className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-[#4A0404] hover:bg-[#300202] text-white font-semibold text-xs uppercase tracking-[0.18em] border border-[#4A0404] transition-all inline-flex items-center justify-center gap-2 active:scale-95 shadow-md"
            >
              <span>Book Appointment</span>
              <Calendar className="w-4 h-4 text-white flex-shrink-0" />
            </button>
          </div>

        </div>
      </section>


      {/* ========================================================= */}
      {/* 12. INSTAGRAM / SOCIAL SECTION                            */}
      {/* ========================================================= */}
      <section className="py-16 sm:py-20 bg-white border-t border-black/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center mb-8 sm:mb-10">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-charcoal font-semibold mb-2">
              <Instagram className="w-4 h-4 text-charcoal flex-shrink-0" />
              <span>@ramanifernando.salons</span>
            </div>
            <h2 className="font-serif text-2xl sm:text-4xl text-charcoal font-normal">
              Follow Our Beauty Journey
            </h2>
            <p className="text-charcoal/60 text-xs sm:text-sm mt-1 sm:mt-2">
              Daily transformations, Colombo Fashion Week highlights, and client portraits.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2.5 sm:gap-4 mb-6 sm:mb-8">
            {[
              'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=400&q=80',
              'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=400&q=80',
              'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=400&q=80',
              'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=400&q=80',
              'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=400&q=80',
              'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=400&q=80',
            ].map((imgUrl, i) => (
              <a
                key={i}
                href="https://www.instagram.com/ramanifernando.salons/"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative h-36 sm:h-44 rounded-xl sm:rounded-2xl overflow-hidden shadow-sm"
              >
                <img
                  src={imgUrl}
                  alt="Ramani Fernando Instagram story"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/75 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white">
                  <Instagram className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                </div>
              </a>
            ))}
          </div>

          <div className="text-center">
            <a
              href="https://www.instagram.com/ramanifernando.salons/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#4A0404] hover:bg-[#300202] text-white font-medium text-xs uppercase tracking-wider transition-all shadow-md active:scale-95 border border-[#4A0404]"
            >
              <Instagram className="w-4 h-4 text-white flex-shrink-0" />
              <span>Follow Us on Instagram</span>
            </a>
          </div>

        </div>
      </section>

    </div>
  );
};
