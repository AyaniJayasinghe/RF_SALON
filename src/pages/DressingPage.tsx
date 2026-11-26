import React, { useState } from 'react';
import { SectionHeading } from '../components/SectionHeading';
import { servicesData } from '../data/servicesData';
import { offersData } from '../data/offersData';
import { Sparkles, Check, Calendar, ArrowRight, Heart, Crown, Flower2, Gem, ShieldCheck } from 'lucide-react';

interface DressingPageProps {
  onOpenBooking: (prefillService?: string) => void;
  onNavigate: (page: string) => void;
}

export const DressingPage: React.FC<DressingPageProps> = ({ onOpenBooking, onNavigate }) => {
  const dressingCategory = servicesData.find((c) => c.id === 'makeup') || servicesData[4];
  const bridalOffer = offersData.find((o) => o.id === 'offer-1');
  const [activeBridalTab, setActiveBridalTab] = useState<'western' | 'kandyan' | 'indian' | 'hindu'>('kandyan');

  const bridalTraditions = [
    {
      id: 'kandyan' as const,
      title: 'Traditional Kandyan Bridal',
      subtitle: 'The Majestic Heritage of Sri Lanka',
      description: 'The epitome of Sri Lankan regal elegance. Master draping and symmetry of the Kandyan Osariya, precise pinning of the sacred Nalalpata forehead ornament, placement of the traditional seven Agasti necklaces, and intricate floral hair sculpting.',
      image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=1200&q=80',
      highlights: [
        'Expert Osariya pleating & secure pin positioning',
        'Sacred Nalalpata forehead ornament placement',
        'Traditional 7 necklaces and Agasti positioning',
        'Fresh jasmine and floral hair braiding',
        'Includes full pre-wedding hair & makeup trial'
      ]
    },
    {
      id: 'western' as const,
      title: 'Western Couture Bridal',
      subtitle: 'Timeless Romance & Runway Sophistication',
      description: 'Designed for cathedral and hotel receptions. Delicate veil placement, tiara anchoring, radiant porcelain glass skin with MAC and Dior luxury cosmetics, and soft Hollywood waves or structured chignons.',
      image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80',
      highlights: [
        'Secure couture veil & tiara anchoring',
        'Luminous, camera-ready transfer-proof base',
        'Soft romantic bridal updos or textured waves',
        'Private VIP bridal suite on your wedding morning',
        'Touch-up kit provided for evening reception'
      ]
    },
    {
      id: 'indian' as const,
      title: 'Indian Bridal Grandeur',
      subtitle: 'Rich Pigments, Dupatta Draping & Opulence',
      description: 'Intricate dupatta draping, royal lehenga styling, Matha Patti and Maang Tikka symmetry, paired with warm jewel-toned eyeshadows, sculpted contouring, and long-lasting transfer-proof lip artistry.',
      image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1200&q=80',
      highlights: [
        'Flawless pleating of heavy silk sarees & lehengas',
        'Matha Patti & Maang Tikka secure pinning',
        'High-pigment smokey bronze or gold eye glamour',
        'All-day humidity-resistant setting',
        'Full bridal retinue coordination'
      ]
    },
    {
      id: 'hindu' as const,
      title: 'Traditional Hindu Bridal',
      subtitle: 'Sacred Kanchipuram Silks & Temple Artistry',
      description: 'Celebrated for vivid Kanchipuram silks, sacred South Indian temple jewellery, traditional long braid ornamentation (Jadainagam), and fragrant fresh jasmine flower garlands (Mullai).',
      image: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1200&q=80',
      highlights: [
        'Kanchipuram silk pleating & pallu pinning',
        'Temple gold jewellery & waist belt (Oddiyanam) setting',
        'Traditional floral hair braid ornamentation',
        'Long-wear auspicious vermilion (Sindoor) framing',
        'Early morning Muhurtham scheduling available'
      ]
    }
  ];

  const currentTradition = bridalTraditions.find((t) => t.id === activeBridalTab) || bridalTraditions[0];

  return (
    <div className="pt-20 sm:pt-24 min-h-screen bg-white overflow-x-hidden">
      
      {/* Editorial Header */}
      <section className="relative py-14 sm:py-20 lg:py-24 bg-[#0D0D0D] text-white text-center overflow-hidden">
        <div className="absolute inset-0 opacity-25">
          <img
            src="https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=2000&q=80"
            alt="Bridal Dressing and Saree Draping"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6">
          <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-white/90 text-[10px] sm:text-xs uppercase tracking-[0.2em] sm:tracking-[0.25em] mb-3 sm:mb-4">
            <Crown className="w-3.5 h-3.5 text-white/90 flex-shrink-0" />
            <span>Sri Lanka’s Defining Bridal Authority For Over 30 Years</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl font-normal leading-tight text-white mb-4 sm:mb-6 break-words">
            Bridal Dressing & Saree Artistry
          </h1>
          <p className="text-xs sm:text-base md:text-lg text-white/80 font-light max-w-2xl mx-auto leading-relaxed px-2">
            From time-honored Kandyan Osariya and sacred Hindu silks to Western couture gowns and Indian lehengas, Ramani Fernando ensures your wedding day is timeless.
          </p>
        </div>
      </section>

      {/* 4 Bridal Collections Section matching ramanifernando.com/bridal/ */}
      <section className="py-12 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <SectionHeading
            badge="The Collections"
            title="The Four Bridal Traditions"
            subtitle="Explore our specialized artistry tailored to every cultural celebration."
          />

          {/* Bridal Category Filter Tabs */}
          <div className="flex items-center justify-center overflow-x-auto no-scrollbar gap-2 sm:gap-4 mb-8 sm:mb-12">
            {bridalTraditions.map((trad) => (
              <button
                key={trad.id}
                onClick={() => setActiveBridalTab(trad.id)}
                className={`px-4 sm:px-6 py-2.5 rounded-full text-xs sm:text-sm uppercase tracking-wider font-semibold transition-all whitespace-nowrap ${
                  activeBridalTab === trad.id
                    ? 'bg-[#0D0D0D] text-white border border-black shadow-sm'
                    : 'bg-neutral-100 text-charcoal/70 hover:bg-neutral-200 hover:text-black border border-neutral-300'
                }`}
              >
                {trad.title}
              </button>
            ))}
          </div>

          {/* Active Tradition Spotlight Card */}
          <div className="bg-neutral-50 rounded-2xl sm:rounded-3xl p-6 sm:p-10 border border-black/10 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 h-64 sm:h-96 rounded-xl sm:rounded-2xl overflow-hidden shadow-sm border border-black/5">
              <img
                src={currentTradition.image}
                alt={currentTradition.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="lg:col-span-6 space-y-4">
              <span className="text-xs uppercase tracking-[0.2em] text-charcoal font-semibold">
                {currentTradition.subtitle}
              </span>
              <h2 className="font-serif text-2xl sm:text-4xl text-charcoal font-normal leading-tight">
                {currentTradition.title}
              </h2>
              <p className="text-charcoal/80 text-xs sm:text-base leading-relaxed">
                {currentTradition.description}
              </p>

              <div className="space-y-2 py-2">
                {currentTradition.highlights.map((h, i) => (
                  <div key={i} className="flex items-center gap-2.5 text-xs sm:text-sm text-charcoal/80">
                    <Check className="w-4 h-4 text-charcoal flex-shrink-0" />
                    <span>{h}</span>
                  </div>
                ))}
              </div>

              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() => onOpenBooking(currentTradition.title)}
                  className="px-6 py-3.5 rounded-full bg-[#4A0404] hover:bg-[#300202] text-white font-semibold text-xs uppercase tracking-wider border border-[#4A0404] shadow-md transition-all active:scale-95 text-center"
                >
                  Book Bridal Consultation
                </button>
                <button
                  onClick={() => onNavigate('contact')}
                  className="px-6 py-3.5 rounded-full bg-white hover:bg-neutral-100 text-charcoal border border-neutral-300 font-medium text-xs uppercase tracking-wider transition-colors active:scale-95 text-center"
                >
                  Contact Bridal Concierge
                </button>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Featured Bridal Experience Box */}
      {bridalOffer && (
        <section className="py-12 sm:py-16 bg-neutral-50 border-t border-black/10">
          <div className="max-w-6xl mx-auto px-3 sm:px-6 lg:px-8">
            <div className="bg-[#0D0D0D] text-white rounded-2xl sm:rounded-3xl p-5 sm:p-8 md:p-12 border border-white/20 shadow-2xl flex flex-col lg:flex-row items-center gap-6 sm:gap-10">
              <div className="w-full lg:w-1/2 h-56 sm:h-72 rounded-xl sm:rounded-2xl overflow-hidden shadow-lg border border-white/20 flex-shrink-0">
                <img
                  src={bridalOffer.image}
                  alt={bridalOffer.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="w-full lg:w-1/2 space-y-3.5 sm:space-y-4">
                <span className="text-[9px] uppercase tracking-[0.25em] text-white/90 font-semibold bg-white/10 px-3 py-1 rounded-full border border-white/20 inline-block">
                  {bridalOffer.tag}
                </span>
                <h3 className="font-serif text-2xl sm:text-4xl text-white font-normal leading-snug">
                  {bridalOffer.title}
                </h3>
                <p className="text-white/80 text-xs sm:text-sm leading-relaxed font-light">
                  {bridalOffer.description}
                </p>
                <div className="space-y-1.5 py-1">
                  {bridalOffer.includes.map((inc, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-white/90">
                      <Check className="w-3.5 h-3.5 text-white flex-shrink-0" />
                      <span>{inc}</span>
                    </div>
                  ))}
                </div>
                <div className="pt-2 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4 border-t border-white/15">
                  <div>
                    <span className="text-xl sm:text-2xl font-serif font-bold text-white">{bridalOffer.price}</span>
                    <span className="text-xs text-white/50 line-through ml-2">{bridalOffer.originalPrice}</span>
                  </div>
                  <button
                    onClick={() => onOpenBooking(bridalOffer.title)}
                    className="w-full sm:w-auto px-6 py-3 rounded-full bg-[#4A0404] hover:bg-[#300202] text-white font-semibold text-xs uppercase tracking-widest border border-[#4A0404] transition-all shadow-lg active:scale-95 text-center"
                  >
                    Reserve Bridal Suite
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Complete Bridal & Dressing Services Menu */}
      <section className="py-12 sm:py-20 bg-white border-t border-black/10">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          
          <SectionHeading
            badge="The Artistry Menu"
            title="Bridal & Saree Draping Services"
            subtitle="Designed for brides, retinues, wedding guests, cocktail galas, and Colombo Fashion Week runway."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-8">
            {dressingCategory.items.map((service) => (
              <div
                key={service.id}
                className="bg-neutral-50 rounded-2xl sm:rounded-3xl p-5 sm:p-8 border border-black/10 shadow-sm flex flex-col justify-between hover:shadow-md transition-all duration-300"
              >
                <div>
                  <div className="flex justify-between items-start gap-3 mb-2">
                    <h3 className="font-serif text-xl sm:text-2xl text-charcoal font-medium leading-snug">
                      {service.name}
                    </h3>
                  </div>
                  <p className="text-xs text-charcoal/60 mb-2.5">{service.duration}</p>
                  <p className="text-xs sm:text-sm text-charcoal/70 leading-relaxed mb-4">
                    {service.description}
                  </p>
                  {service.features && (
                    <div className="space-y-1.5 mb-5 sm:mb-6 pt-2 border-t border-black/10">
                      {service.features.map((f, i) => (
                        <div key={i} className="flex items-center gap-2 text-xs text-charcoal/80">
                          <Check className="w-3.5 h-3.5 text-charcoal flex-shrink-0" />
                          <span>{f}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <button
                  onClick={() => onOpenBooking(service.name)}
                  className="w-full py-3 rounded-full bg-[#4A0404] hover:bg-[#300202] text-white font-semibold text-xs uppercase tracking-wider border border-[#4A0404] transition-all active:scale-95 shadow-sm"
                >
                  Book Service
                </button>
              </div>
            ))}
          </div>

        </div>
      </section>

    </div>
  );
};
