import React from 'react';
import { SectionHeading } from '../components/SectionHeading';
import { servicesData } from '../data/servicesData';
import { offersData } from '../data/offersData';
import { Sparkles, Check, Calendar, ArrowRight, Heart } from 'lucide-react';

interface DressingPageProps {
  onOpenBooking: (prefillService?: string) => void;
  onNavigate: (page: string) => void;
}

export const DressingPage: React.FC<DressingPageProps> = ({ onOpenBooking, onNavigate }) => {
  const dressingCategory = servicesData.find((c) => c.id === 'makeup') || servicesData[3];
  const bridalOffer = offersData.find((o) => o.id === 'offer-1');

  return (
    <div className="pt-20 sm:pt-24 min-h-screen bg-[#FAF7F2] overflow-x-hidden">
      
      {/* Editorial Header */}
      <section className="relative py-14 sm:py-20 lg:py-24 bg-[#181519] text-white text-center overflow-hidden">
        <div className="absolute inset-0 opacity-25">
          <img
            src="https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=2000&q=80"
            alt="Bridal Dressing and Saree Draping"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6">
          <span className="text-[10px] sm:text-xs uppercase tracking-[0.2em] sm:tracking-[0.25em] text-gold-light font-semibold block mb-2 sm:mb-3">
            Sri Lanka’s Defining Bridal Authority
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl font-normal leading-tight text-white mb-4 sm:mb-6 break-words">
            Your Moment. Perfectly Styled.
          </h1>
          <p className="text-xs sm:text-base md:text-lg text-white/80 font-light max-w-2xl mx-auto leading-relaxed px-2">
            From the time-honored majesty of traditional Kandyan Osariya draping to contemporary evening reception glamour, MAC cosmetics, and private bridal suites.
          </p>
        </div>
      </section>

      {/* Featured Bridal Experience Box */}
      {bridalOffer && (
        <section className="py-12 sm:py-16 bg-white border-b border-gold/20">
          <div className="max-w-6xl mx-auto px-3 sm:px-6 lg:px-8">
            <div className="bg-gradient-to-r from-burgundy-950 via-burgundy to-burgundy-900 text-white rounded-2xl sm:rounded-3xl p-5 sm:p-8 md:p-12 border-2 border-gold/40 shadow-2xl flex flex-col lg:flex-row items-center gap-6 sm:gap-10">
              <div className="w-full lg:w-1/2 h-56 sm:h-72 rounded-xl sm:rounded-2xl overflow-hidden shadow-lg border border-gold/30 flex-shrink-0">
                <img
                  src={bridalOffer.image}
                  alt={bridalOffer.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="w-full lg:w-1/2 space-y-3.5 sm:space-y-4">
                <span className="text-[9px] uppercase tracking-[0.25em] text-gold-light font-semibold bg-white/10 px-3 py-1 rounded-full border border-gold/30 inline-block">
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
                      <Check className="w-3.5 h-3.5 text-gold flex-shrink-0" />
                      <span>{inc}</span>
                    </div>
                  ))}
                </div>
                <div className="pt-2 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4 border-t border-white/15">
                  <div>
                    <span className="text-xl sm:text-2xl font-serif font-bold text-gold-light">{bridalOffer.price}</span>
                    <span className="text-xs text-white/50 line-through ml-2">{bridalOffer.originalPrice}</span>
                  </div>
                  <button
                    onClick={() => onOpenBooking(bridalOffer.title)}
                    className="w-full sm:w-auto px-6 py-3 rounded-full bg-gold text-[#181519] font-semibold text-xs uppercase tracking-widest hover:bg-gold-light transition-all shadow-lg active:scale-95 text-center"
                  >
                    Reserve Bridal Suite
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Services List */}
      <section className="py-12 sm:py-20">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          
          <SectionHeading
            badge="The Artistry"
            title="Bridal, Saree & Glamour Menu"
            subtitle="Designed for weddings, red-carpet galas, fashion runways, and high-profile celebrations."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-8">
            {dressingCategory.items.map((service) => (
              <div
                key={service.id}
                className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-8 border border-gold/25 shadow-luxury flex flex-col justify-between hover:shadow-luxury-hover transition-all duration-300"
              >
                <div>
                  <div className="flex justify-between items-start gap-3 mb-2">
                    <h3 className="font-serif text-xl sm:text-2xl text-charcoal font-medium leading-snug">
                      {service.name}
                    </h3>
                    <span className="font-serif font-bold text-burgundy text-base sm:text-lg flex-shrink-0">
                      {service.price}
                    </span>
                  </div>
                  <p className="text-xs text-charcoal/60 mb-2.5">{service.duration}</p>
                  <p className="text-xs sm:text-sm text-charcoal/70 leading-relaxed mb-4">
                    {service.description}
                  </p>
                  {service.features && (
                    <div className="space-y-1.5 mb-5 sm:mb-6 pt-2 border-t border-gray-100">
                      {service.features.map((f, i) => (
                        <div key={i} className="flex items-center gap-2 text-xs text-charcoal/80">
                          <Check className="w-3.5 h-3.5 text-gold flex-shrink-0" />
                          <span>{f}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <button
                  onClick={() => onOpenBooking(service.name)}
                  className="w-full py-3.5 rounded-full bg-burgundy hover:bg-burgundy-800 text-white font-semibold text-xs uppercase tracking-wider border border-gold transition-all active:scale-95"
                >
                  Book Your Glam Session
                </button>
              </div>
            ))}
          </div>

          {/* Bridal Consultation Callout */}
          <div className="mt-12 sm:mt-16 text-center bg-white p-6 sm:p-10 rounded-2xl sm:rounded-3xl border border-gold/30 shadow-luxury max-w-3xl mx-auto">
            <Heart className="w-7 h-7 sm:w-8 sm:h-8 text-burgundy mx-auto mb-2.5 sm:mb-3" />
            <h3 className="font-serif text-2xl sm:text-3xl text-charcoal mb-2">
              Book a Private Bridal Consultation
            </h3>
            <p className="text-xs sm:text-sm text-charcoal/70 max-w-xl mx-auto mb-5 sm:mb-6 px-2">
              Meet our senior bridal artists in our Colombo 07 or Kandy VIP suites to discuss theme, jewellery matching, headpiece placement, and bridal trials.
            </p>
            <button
              onClick={() => onOpenBooking('Private Bridal Consultation')}
              className="w-full sm:w-auto px-7 sm:px-8 py-3.5 rounded-full bg-burgundy text-white font-semibold text-xs uppercase tracking-widest border border-gold hover:bg-burgundy-800 transition-all shadow-md active:scale-95 text-center"
            >
              Request Bridal Consultation
            </button>
          </div>

        </div>
      </section>

    </div>
  );
};
