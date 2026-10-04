import React, { useState, useEffect } from 'react';
import { 
  Sparkles, 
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
  Instagram
} from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { servicesData } from '../data/servicesData';
import { locationsData } from '../data/locationsData';
import { testimonialsData } from '../data/testimonialsData';
import { galleryData } from '../data/galleryData';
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
    ? galleryData.slice(0, 8)
    : galleryData.filter((i) => i.category === activeGalleryFilter);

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
          <div className="absolute inset-0 bg-gradient-to-r from-[#181519]/90 via-[#181519]/70 to-[#181519]/50" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#181519] via-transparent to-[#181519]/60" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white mt-8 sm:mt-12">
          
          <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-gold/40 text-gold-light text-[10px] sm:text-xs uppercase tracking-[0.2em] sm:tracking-[0.25em] mb-4 sm:mb-6">
            <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-gold flex-shrink-0" />
            <span>Sri Lanka's Premier Beauty Icon Since 1976</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl md:text-7xl lg:text-8xl font-normal tracking-tight leading-[1.1] mb-4 sm:mb-6 text-white drop-shadow-md break-words">
            Beauty, Refined.
          </h1>

          <p className="font-serif italic text-lg sm:text-2xl md:text-3xl text-gold-light font-light max-w-3xl mx-auto mb-4 sm:mb-6 leading-snug">
            Professional Hair & Beauty Care for the Modern Woman
          </p>

          <p className="text-xs sm:text-base md:text-lg text-white/85 font-light max-w-2xl mx-auto mb-8 sm:mb-10 leading-relaxed px-2">
            Discover exceptional hair, beauty and wellness experiences delivered by master professionals in an atmosphere of timeless grace and relaxing indulgence.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 max-w-md mx-auto sm:max-w-none">
            <button
              onClick={() => onOpenBooking()}
              id="hero-book-btn"
              className="w-full sm:w-auto px-7 sm:px-8 py-3.5 sm:py-4 rounded-full bg-burgundy hover:bg-burgundy-800 text-white font-semibold text-xs uppercase tracking-[0.2em] border border-gold shadow-2xl hover:shadow-burgundy/40 active:scale-95 transition-all flex items-center justify-center gap-2.5"
            >
              <Calendar className="w-4 h-4 text-gold flex-shrink-0" />
              <span>Book an Appointment</span>
            </button>

            <button
              onClick={() => onNavigate('services')}
              className="w-full sm:w-auto px-7 sm:px-8 py-3.5 sm:py-4 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md text-white font-medium text-xs uppercase tracking-[0.2em] border border-white/30 hover:border-gold active:scale-95 transition-all flex items-center justify-center gap-2"
            >
              <span>Explore Services</span>
              <ArrowRight className="w-4 h-4 text-gold-light flex-shrink-0" />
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
      {/* 2. TRUST / BRAND INTRO & ANIMATED STATISTICS              */}
      {/* ========================================================= */}
      <section id="stats-section" className="py-16 sm:py-20 bg-[#FAF7F2] border-b border-gold/20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
            <span className="text-xs uppercase tracking-[0.25em] text-burgundy font-semibold block mb-2">
              Four Decades of Distinction
            </span>
            <h2 className="font-serif text-2xl sm:text-4xl md:text-5xl text-charcoal font-normal">
              Where Experience Meets Beauty
            </h2>
            <div className="w-16 sm:w-20 h-[2px] bg-gold mx-auto my-3 sm:my-4" />
            <p className="text-charcoal/70 text-xs sm:text-base leading-relaxed px-2">
              Established through a singular passion for hair artistry and beauty excellence, Ramani Fernando Salons has nurtured Sri Lanka’s standard of coiffure for over 30 years. Our legacy thrives upon continuous global training, certified hygiene, and an unwavering commitment to personalized luxury care.
            </p>
          </div>

          {/* Responsive Statistics Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
            
            {/* Stat 1 */}
            <div className="bg-white p-4 sm:p-8 rounded-2xl border border-gold/25 text-center shadow-luxury transition-all duration-300 hover:-translate-y-1 hover:shadow-luxury-hover">
              <Award className="w-6 h-6 sm:w-8 sm:h-8 text-gold mx-auto mb-2 sm:mb-3" />
              <div className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium text-burgundy mb-1">
                {statsAnimated ? '30+' : '0'}
              </div>
              <div className="text-[10px] sm:text-xs uppercase tracking-[0.14em] sm:tracking-[0.18em] font-semibold text-charcoal">
                Years of Experience
              </div>
              <p className="text-[10px] sm:text-[11px] text-charcoal/50 mt-1 hidden sm:block">Pioneering Sri Lankan salon styling</p>
            </div>

            {/* Stat 2 */}
            <div className="bg-white p-4 sm:p-8 rounded-2xl border border-gold/25 text-center shadow-luxury transition-all duration-300 hover:-translate-y-1 hover:shadow-luxury-hover">
              <Building2 className="w-6 h-6 sm:w-8 sm:h-8 text-gold mx-auto mb-2 sm:mb-3" />
              <div className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium text-burgundy mb-1">
                {statsAnimated ? '15+' : '0'}
              </div>
              <div className="text-[10px] sm:text-xs uppercase tracking-[0.14em] sm:tracking-[0.18em] font-semibold text-charcoal">
                Salon Locations
              </div>
              <p className="text-[10px] sm:text-[11px] text-charcoal/50 mt-1 hidden sm:block">Colombo, 5-Star Hotels & Islandwide</p>
            </div>

            {/* Stat 3 */}
            <div className="bg-white p-4 sm:p-8 rounded-2xl border border-gold/25 text-center shadow-luxury transition-all duration-300 hover:-translate-y-1 hover:shadow-luxury-hover">
              <Users className="w-6 h-6 sm:w-8 sm:h-8 text-gold mx-auto mb-2 sm:mb-3" />
              <div className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium text-burgundy mb-1">
                {statsAnimated ? '200+' : '0'}
              </div>
              <div className="text-[10px] sm:text-xs uppercase tracking-[0.14em] sm:tracking-[0.18em] font-semibold text-charcoal">
                Beauty Professionals
              </div>
              <p className="text-[10px] sm:text-[11px] text-charcoal/50 mt-1 hidden sm:block">Academy trained & certified stylists</p>
            </div>

            {/* Stat 4 */}
            <div className="bg-white p-4 sm:p-8 rounded-2xl border border-gold/25 text-center shadow-luxury transition-all duration-300 hover:-translate-y-1 hover:shadow-luxury-hover">
              <Heart className="w-6 h-6 sm:w-8 sm:h-8 text-gold mx-auto mb-2 sm:mb-3" />
              <div className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium text-burgundy mb-1">
                {statsAnimated ? '1000s' : '0'}
              </div>
              <div className="text-[10px] sm:text-xs uppercase tracking-[0.14em] sm:tracking-[0.18em] font-semibold text-charcoal">
                Of Happy Clients
              </div>
              <p className="text-[10px] sm:text-[11px] text-charcoal/50 mt-1 hidden sm:block">Generations of brides & modern women</p>
            </div>

          </div>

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
              <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl border-2 border-gold/30">
                <img
                  src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1200&q=80"
                  alt="Ramani Fernando Master Stylist at work"
                  className="w-full h-72 sm:h-96 lg:h-[500px] object-cover object-center transition-transform duration-700 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
              </div>

              {/* Floating Badge (Kept safely within view) */}
              <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-6 sm:right-4 bg-burgundy text-white p-5 sm:p-6 rounded-2xl border border-gold shadow-xl sm:max-w-xs">
                <span className="text-[9px] uppercase tracking-[0.2em] text-gold-light block font-semibold mb-1">
                  The Gold Standard
                </span>
                <p className="font-serif text-base sm:text-lg leading-tight text-white">
                  "True style is when the hair, face, and spirit find perfect harmony."
                </p>
              </div>
            </div>

            {/* Right: Story & Values */}
            <div className="lg:col-span-6 space-y-4 sm:space-y-6">
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-burgundy font-semibold">
                <Sparkle className="w-3.5 h-3.5 text-gold flex-shrink-0" />
                <span>Our Heritage & Vision</span>
              </div>

              <h2 className="font-serif text-2xl sm:text-4xl md:text-5xl text-charcoal font-normal leading-tight">
                A Legacy of Beauty & Excellence
              </h2>

              <p className="text-charcoal/80 text-xs sm:text-base leading-relaxed">
                Ramani Fernando is a name synonymous with high fashion, precision hair artistry, and pioneering cosmetology in Sri Lanka. Since our inception, we have championed modern hairdressing, training hundreds of skilled young professionals through the Ramani Fernando Sunsilk Hair & Beauty Academy.
              </p>

              <div className="space-y-3 pt-2">
                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-burgundy/10 text-burgundy flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <p className="text-xs sm:text-sm text-charcoal/80">
                    <strong>Pioneering Sri Lankan Hairdressing:</strong> First to introduce modern thermal straightening, balayage, and clinical skincare to the island.
                  </p>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-burgundy/10 text-burgundy flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <p className="text-xs sm:text-sm text-charcoal/80">
                    <strong>Continuous Staff Mastery:</strong> Every stylist undertakes rigorous certifications and ongoing training in global trends and technique.
                  </p>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-burgundy/10 text-burgundy flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <p className="text-xs sm:text-sm text-charcoal/80">
                    <strong>Runway & Fashion Week Authority:</strong> Official hair and makeup partner for Colombo Fashion Week and premier haute couture showcases.
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <button
                  onClick={() => onNavigate('about')}
                  className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-burgundy text-white text-xs uppercase tracking-[0.2em] font-semibold border border-gold hover:bg-burgundy-800 transition-all flex items-center justify-center gap-2 group active:scale-95"
                >
                  <span>Discover Our Story</span>
                  <ArrowRight className="w-4 h-4 text-gold group-hover:translate-x-1 transition-transform" />
                </button>
              </div>

            </div>

          </div>
        </div>
      </section>


      {/* ========================================================= */}
      {/* 4. OUR SIGNATURE SERVICES (All Core Categories)          */}
      {/* ========================================================= */}
      <section className="py-16 sm:py-24 bg-[#FAF7F2] border-t border-gold/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <SectionHeading
            badge="Tailored Indulgence"
            title="Our Signature Services"
            subtitle="Explore our comprehensive repertoire of haute coiffure, dermatological skincare, luxury nail therapies, and bridal artistry."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {servicesData.map((category) => (
              <div
                key={category.id}
                className="bg-white rounded-2xl sm:rounded-3xl overflow-hidden border border-gold/25 shadow-luxury hover:shadow-luxury-hover transition-all duration-500 group flex flex-col justify-between"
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
                      <span className="text-[9px] uppercase tracking-[0.25em] text-gold-light block font-semibold">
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
                          <span className="text-burgundy font-semibold text-[11px] flex-shrink-0">{item.duration}</span>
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
                    className="w-full py-3 rounded-full bg-rose-light text-burgundy hover:bg-burgundy hover:text-white border border-burgundy/20 font-semibold text-xs uppercase tracking-[0.14em] sm:tracking-[0.16em] transition-all flex items-center justify-center gap-2 group-hover:border-gold active:scale-95"
                  >
                    <span>Explore {category.title.split(' ')[0]} Services</span>
                    <ChevronRight className="w-4 h-4 text-gold flex-shrink-0" />
                  </button>
                </div>

              </div>
            ))}
          </div>

          <div className="text-center mt-10 sm:mt-12">
            <button
              onClick={() => onNavigate('services')}
              className="w-full sm:w-auto px-7 py-3.5 sm:py-4 rounded-full bg-burgundy text-white font-semibold text-xs uppercase tracking-[0.18em] border border-gold hover:bg-burgundy-800 transition-all shadow-md inline-flex items-center justify-center gap-2 active:scale-95"
            >
              <span>View Complete Treatment Catalogue</span>
              <ArrowRight className="w-4 h-4 text-gold flex-shrink-0" />
            </button>
          </div>

        </div>
      </section>


      {/* ========================================================= */}
      {/* 5. FEATURED SERVICES ("Beauty Experiences Designed...")   */}
      {/* ========================================================= */}
      <section className="py-16 sm:py-24 bg-[#181519] text-white relative overflow-hidden">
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
              <div className="absolute inset-0 bg-gradient-to-t from-[#181519] via-[#181519]/40 to-transparent" />
              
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
                  className="w-full py-2.5 rounded-full bg-burgundy/90 hover:bg-burgundy text-white text-[10px] sm:text-[11px] uppercase tracking-wider font-semibold border border-gold transition-all active:scale-95"
                >
                  Book Transformation
                </button>
              </div>
            </div>

            {/* Experience 2: Skin Renewal */}
            <div className="group relative rounded-2xl sm:rounded-3xl overflow-hidden h-[380px] sm:h-[460px] border border-gold/30 shadow-2xl transition-all duration-500">
              <img
                src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=800&q=80"
                alt="Skin Renewal Aesthetics"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#181519] via-[#181519]/40 to-transparent" />
              
              <div className="absolute inset-0 p-5 sm:p-6 flex flex-col justify-end">
                <span className="text-[9px] uppercase tracking-[0.25em] text-gold-light font-semibold mb-1">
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
                  className="w-full py-2.5 rounded-full bg-burgundy/90 hover:bg-burgundy text-white text-[10px] sm:text-[11px] uppercase tracking-wider font-semibold border border-gold transition-all active:scale-95"
                >
                  Reserve Facial
                </button>
              </div>
            </div>

            {/* Experience 3: Nail Care */}
            <div className="group relative rounded-2xl sm:rounded-3xl overflow-hidden h-[380px] sm:h-[460px] border border-gold/30 shadow-2xl transition-all duration-500">
              <img
                src="https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=800&q=80"
                alt="The Nail Bar"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#181519] via-[#181519]/40 to-transparent" />
              
              <div className="absolute inset-0 p-5 sm:p-6 flex flex-col justify-end">
                <span className="text-[9px] uppercase tracking-[0.25em] text-gold-light font-semibold mb-1">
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
                  className="w-full py-2.5 rounded-full bg-burgundy/90 hover:bg-burgundy text-white text-[10px] sm:text-[11px] uppercase tracking-wider font-semibold border border-gold transition-all active:scale-95"
                >
                  Pamper Nails
                </button>
              </div>
            </div>

            {/* Experience 4: Special Occasion Glam */}
            <div className="group relative rounded-2xl sm:rounded-3xl overflow-hidden h-[380px] sm:h-[460px] border border-gold/30 shadow-2xl transition-all duration-500">
              <img
                src="https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=800&q=80"
                alt="Special Occasion Glam"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#181519] via-[#181519]/40 to-transparent" />
              
              <div className="absolute inset-0 p-5 sm:p-6 flex flex-col justify-end">
                <span className="text-[9px] uppercase tracking-[0.25em] text-gold-light font-semibold mb-1">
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
                  className="w-full py-2.5 rounded-full bg-burgundy/90 hover:bg-burgundy text-white text-[10px] sm:text-[11px] uppercase tracking-wider font-semibold border border-gold transition-all active:scale-95"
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
      <section className="py-16 sm:py-24 bg-white border-b border-gold/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            <div className="lg:col-span-5 space-y-4 sm:space-y-6">
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-burgundy font-semibold">
                <Scissors className="w-3.5 h-3.5 text-gold flex-shrink-0" />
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
                  <div key={idx} className="flex items-center gap-2 text-xs text-charcoal/80 bg-[#FAF7F2] p-2.5 rounded-xl border border-gold/15">
                    <Check className="w-3.5 h-3.5 text-gold flex-shrink-0" />
                    <span className="font-medium truncate">{item}</span>
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <button
                  onClick={() => onNavigate('hair')}
                  className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-burgundy text-white text-xs uppercase tracking-[0.18em] font-semibold border border-gold hover:bg-burgundy-800 transition-all flex items-center justify-center gap-2 active:scale-95"
                >
                  <span>Explore Hair Department</span>
                  <ArrowRight className="w-4 h-4 text-gold flex-shrink-0" />
                </button>
              </div>
            </div>

            {/* Right: Editorial Hair Collage (Optimized heights for mobile) */}
            <div className="lg:col-span-7 grid grid-cols-2 gap-3 sm:gap-4">
              <div className="space-y-3 sm:space-y-4">
                <div className="rounded-2xl sm:rounded-3xl overflow-hidden border border-gold/25 shadow-md">
                  <img
                    src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=800&q=80"
                    alt="Precision Cut and Waves"
                    className="w-full h-44 sm:h-64 object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="rounded-2xl sm:rounded-3xl overflow-hidden border border-gold/25 shadow-md">
                  <img
                    src="https://images.unsplash.com/photo-1522337094846-8a818192de1f?auto=format&fit=crop&w=800&q=80"
                    alt="Dimensional Brunette Balayage"
                    className="w-full h-32 sm:h-44 object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>

              <div className="space-y-3 sm:space-y-4 pt-4 sm:pt-8">
                <div className="rounded-2xl sm:rounded-3xl overflow-hidden border border-gold/25 shadow-md">
                  <img
                    src="https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=800&q=80"
                    alt="Sleek Glass Hair Rebonding"
                    className="w-full h-32 sm:h-44 object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="rounded-2xl sm:rounded-3xl overflow-hidden border border-gold/25 shadow-md">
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
      <section className="py-16 sm:py-24 bg-[#FAF7F2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <SectionHeading
            badge="The Luxury Nail Bar"
            title="Perfectly Polished"
            subtitle="Immerse hands and feet in organic scrubs, botanical masks, long-wear Gelish, and bespoke haute nail art."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mb-10 sm:mb-12">
            
            <div className="bg-white p-6 sm:p-8 rounded-2xl sm:rounded-3xl border border-gold/25 shadow-luxury">
              <span className="text-[9px] uppercase tracking-[0.2em] text-burgundy font-semibold block mb-2">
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

            <div className="bg-white p-6 sm:p-8 rounded-2xl sm:rounded-3xl border border-gold/25 shadow-luxury">
              <span className="text-[9px] uppercase tracking-[0.2em] text-burgundy font-semibold block mb-2">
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

            <div className="bg-white p-6 sm:p-8 rounded-2xl sm:rounded-3xl border border-gold/25 shadow-luxury">
              <span className="text-[9px] uppercase tracking-[0.2em] text-burgundy font-semibold block mb-2">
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
              className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-burgundy text-white font-semibold text-xs uppercase tracking-[0.18em] border border-gold hover:bg-burgundy-800 transition-all inline-flex items-center justify-center gap-2 active:scale-95"
            >
              <span>Explore The Nail Bar Menu</span>
              <ArrowRight className="w-4 h-4 text-gold flex-shrink-0" />
            </button>
          </div>

        </div>
      </section>


      {/* ========================================================= */}
      {/* 8. BRIDAL, MAKEUP & SAREE DRAPING                         */}
      {/* ========================================================= */}
      <section className="py-16 sm:py-24 bg-gradient-to-b from-[#181519] to-[#252126] text-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            <div className="lg:col-span-6 relative">
              <div className="rounded-2xl sm:rounded-3xl overflow-hidden border-2 border-gold/40 shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=1200&q=80"
                  alt="Sri Lankan Bridal Artistry and Saree Draping"
                  className="w-full h-72 sm:h-96 lg:h-[540px] object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>

            <div className="lg:col-span-6 space-y-4 sm:space-y-6">
              <span className="text-xs uppercase tracking-[0.25em] text-gold-light font-semibold block">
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
                  <h4 className="font-serif text-base sm:text-lg text-gold-light mb-1">Traditional Kandyan & Indian Saree Draping</h4>
                  <p className="text-xs text-white/70">
                    Precision pleat symmetry, secure pin positioning, and authentic jewellery setting ensuring you move effortlessly with poise.
                  </p>
                </div>

                <div className="p-3.5 sm:p-4 rounded-xl sm:rounded-2xl bg-white/5 border border-white/10">
                  <h4 className="font-serif text-base sm:text-lg text-gold-light mb-1">HD Airbrush & MAC Bridal Makeup</h4>
                  <p className="text-xs text-white/70">
                    High-definition cosmetics formulated to withstand tropical warmth and photography flashes, lasting over 12 hours.
                  </p>
                </div>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row gap-3 sm:gap-4">
                <button
                  onClick={() => onOpenBooking('The Signature Bridal Glamour Experience')}
                  className="w-full sm:w-auto px-7 py-3.5 sm:py-4 rounded-full bg-burgundy hover:bg-burgundy-800 text-white font-semibold text-xs uppercase tracking-[0.18em] border border-gold shadow-lg transition-all active:scale-95 text-center"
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
              { id: 'all', label: 'All Creations' },
              { id: 'hair', label: 'Hair' },
              { id: 'makeup', label: 'Bridal & Makeup' },
              { id: 'nails', label: 'Nails' },
              { id: 'beauty', label: 'Skincare' },
              { id: 'salon', label: 'Salons' },
              { id: 'events', label: 'Runway' },
            ].map((filter) => (
              <button
                key={filter.id}
                onClick={() => setActiveGalleryFilter(filter.id as any)}
                className={`px-4 sm:px-5 py-2 rounded-full text-[11px] sm:text-xs uppercase tracking-wider font-medium whitespace-nowrap transition-all ${
                  activeGalleryFilter === filter.id
                    ? 'bg-burgundy text-white border border-gold shadow-md'
                    : 'bg-[#FAF7F2] text-charcoal/70 hover:bg-rose-light hover:text-burgundy border border-gold/15'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>

          {/* Gallery Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {filteredGallery.map((item) => (
              <div
                key={item.id}
                onClick={() => onOpenLightbox(item)}
                className="group relative h-72 sm:h-80 rounded-2xl overflow-hidden border border-gold/25 shadow-md cursor-pointer transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent opacity-85 group-hover:opacity-100 transition-opacity" />

                <div className="absolute inset-0 p-4 sm:p-5 flex flex-col justify-end text-white">
                  <span className="text-[9px] uppercase tracking-[0.25em] text-gold-light font-semibold mb-1">
                    {item.category}
                  </span>
                  <h3 className="font-serif text-base sm:text-lg font-normal leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-[11px] text-white/70 line-clamp-2 mt-1 font-light">
                    {item.description}
                  </p>
                  <span className="text-[10px] text-gold mt-2 font-medium tracking-wider flex items-center gap-1 group-hover:underline">
                    <span>Inspect Artistry</span>
                    <ExternalLink className="w-3 h-3 flex-shrink-0" />
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-10 sm:mt-12">
            <button
              onClick={() => onNavigate('gallery')}
              className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-[#FAF7F2] hover:bg-burgundy hover:text-white text-burgundy font-semibold text-xs uppercase tracking-[0.18em] border border-burgundy/30 transition-all inline-flex items-center justify-center gap-2 active:scale-95"
            >
              <span>Explore Complete Gallery</span>
              <ArrowRight className="w-4 h-4 text-gold flex-shrink-0" />
            </button>
          </div>

        </div>
      </section>


      {/* ========================================================= */}
      {/* 10. FIND YOUR SALON / 15+ LOCATIONS                       */}
      {/* ========================================================= */}
      <section className="py-16 sm:py-24 bg-[#FAF7F2] border-t border-gold/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <SectionHeading
            badge="Islandwide Network"
            title="Find Your Nearest Salon"
            subtitle="From the diplomatic heart of Colombo 07 to elite 5-star hotel boutiques and central Kandy, a world of pampering awaits."
          />

          {/* Quick City Filter */}
          <div className="flex items-center justify-start sm:justify-center overflow-x-auto no-scrollbar gap-2 pb-3 mb-8 sm:mb-10 px-1">
            {['all', 'Colombo 07', 'Colombo 01', 'Colombo 03', 'Colombo 05', 'Kandy', 'Mount Lavinia'].map((city) => (
              <button
                key={city}
                onClick={() => setActiveLocationFilter(city)}
                className={`px-4 py-1.5 rounded-full text-xs font-medium tracking-wider whitespace-nowrap transition-all ${
                  activeLocationFilter === city
                    ? 'bg-burgundy text-white border border-gold'
                    : 'bg-white text-charcoal/70 border border-gold/20 hover:border-gold'
                }`}
              >
                {city === 'all' ? 'All Locations' : city}
              </button>
            ))}
          </div>

          {/* Location Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {displayedLocations.map((loc) => (
              <div
                key={loc.id}
                className="bg-white rounded-2xl sm:rounded-3xl overflow-hidden border border-gold/25 shadow-luxury flex flex-col justify-between hover:shadow-luxury-hover transition-all duration-300"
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
                        <span className="bg-burgundy text-white text-[9px] uppercase tracking-widest font-semibold px-2.5 py-1 rounded-full border border-gold">
                          Flagship & Academy
                        </span>
                      )}
                    </div>

                    <div className="absolute bottom-3 left-4 right-4 text-white">
                      <span className="text-[9px] uppercase tracking-[0.2em] text-gold-light block">
                        {loc.city}
                      </span>
                      <h3 className="font-serif text-xl sm:text-2xl font-normal leading-tight">
                        {loc.name}
                      </h3>
                    </div>
                  </div>

                  <div className="p-5 sm:p-6 space-y-3 text-xs">
                    <div className="flex items-start gap-2.5 text-charcoal/80">
                      <MapPin className="w-4 h-4 text-burgundy flex-shrink-0 mt-0.5" />
                      <span>{loc.address}</span>
                    </div>

                    <div className="flex items-center gap-2.5 text-charcoal/80">
                      <Phone className="w-4 h-4 text-burgundy flex-shrink-0" />
                      <div className="flex flex-wrap gap-2">
                        {loc.phone.map((p, i) => (
                          <a key={i} href={`tel:${p.replace(/\s+/g, '')}`} className="hover:text-burgundy font-medium underline">
                            {p}
                          </a>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5 text-charcoal/70">
                      <Clock className="w-4 h-4 text-gold flex-shrink-0 mt-0.5" />
                      <span>{loc.hours}</span>
                    </div>
                  </div>
                </div>

                <div className="p-5 sm:p-6 pt-0 flex gap-2 border-t border-gray-100">
                  <a
                    href={loc.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-2.5 rounded-full bg-white hover:bg-gold/10 text-charcoal border border-gold/30 text-xs font-medium text-center transition-colors flex items-center justify-center"
                  >
                    Google Maps
                  </a>
                  <button
                    onClick={() => onOpenBooking(undefined, loc.id)}
                    className="flex-1 py-2.5 rounded-full bg-burgundy hover:bg-burgundy-800 text-white text-xs uppercase tracking-wider font-semibold border border-gold text-center transition-colors active:scale-95"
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
              className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-burgundy text-white font-semibold text-xs uppercase tracking-[0.2em] border border-gold hover:bg-burgundy-800 transition-all inline-flex items-center justify-center gap-2 active:scale-95"
            >
              <span>Explore All 15+ Salon Locations</span>
              <ArrowRight className="w-4 h-4 text-gold flex-shrink-0" />
            </button>
          </div>

        </div>
      </section>


      {/* ========================================================= */}
      {/* 11. LUXURY TESTIMONIALS CAROUSEL                          */}
      {/* ========================================================= */}
      <section className="py-16 sm:py-24 bg-white border-t border-gold/20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          
          <SectionHeading
            badge="Client Accolades"
            title="Voices of Elegance"
            subtitle="Cherished words from the brides, professionals, and discerning patrons who grace our salon chairs."
          />

          <div className="relative bg-[#FAF7F2] p-6 sm:p-12 rounded-2xl sm:rounded-3xl border border-gold/30 shadow-luxury">
            <div className="flex justify-center gap-1 mb-4 sm:mb-6 text-gold">
              {[...Array(testimonialsData[testimonialIndex].rating)].map((_, i) => (
                <Star key={i} className="w-4 h-4 sm:w-5 sm:h-5 fill-gold text-gold" />
              ))}
            </div>

            <blockquote className="font-serif italic text-base sm:text-2xl text-charcoal leading-relaxed mb-6 font-light">
              "{testimonialsData[testimonialIndex].comment}"
            </blockquote>

            <div className="flex items-center justify-center gap-3">
              <img
                src={testimonialsData[testimonialIndex].avatar}
                alt={testimonialsData[testimonialIndex].clientName}
                className="w-10 h-10 sm:w-12 sm:h-12 rounded-full object-cover border-2 border-gold flex-shrink-0"
              />
              <div className="text-left">
                <span className="block font-semibold text-xs sm:text-sm text-charcoal">
                  {testimonialsData[testimonialIndex].clientName}
                </span>
                <span className="block text-[11px] sm:text-xs text-charcoal/60">
                  {testimonialsData[testimonialIndex].service} • {testimonialsData[testimonialIndex].location}
                </span>
              </div>
            </div>

            {/* Dots navigation */}
            <div className="flex justify-center gap-2 mt-6 sm:mt-8">
              {testimonialsData.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setTestimonialIndex(i)}
                  className={`h-2.5 rounded-full transition-all ${
                    testimonialIndex === i ? 'bg-burgundy w-6' : 'bg-gold/30 hover:bg-gold w-2.5'
                  }`}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>

          </div>

        </div>
      </section>


      {/* ========================================================= */}
      {/* 12. INSTAGRAM / SOCIAL SECTION                            */}
      {/* ========================================================= */}
      <section className="py-16 sm:py-20 bg-[#FAF7F2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-8 sm:mb-10">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-burgundy font-semibold mb-2">
              <Instagram className="w-4 h-4 text-gold flex-shrink-0" />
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
                <div className="absolute inset-0 bg-burgundy/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white">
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
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white border border-gold/30 text-charcoal hover:text-burgundy hover:border-burgundy font-medium text-xs uppercase tracking-wider transition-all shadow-sm active:scale-95"
            >
              <Instagram className="w-4 h-4 text-burgundy flex-shrink-0" />
              <span>Follow Us on Instagram</span>
            </a>
          </div>

        </div>
      </section>

    </div>
  );
};
