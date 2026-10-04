import React from 'react';
import { SectionHeading } from '../components/SectionHeading';
import { servicesData } from '../data/servicesData';
import { Sparkles, Check, Calendar, ArrowRight, ShieldCheck } from 'lucide-react';

interface NailsPageProps {
  onOpenBooking: (prefillService?: string) => void;
  onNavigate: (page: string) => void;
}

export const NailsPage: React.FC<NailsPageProps> = ({ onOpenBooking, onNavigate }) => {
  const nailCategory = servicesData.find((c) => c.id === 'nails') || servicesData[2];

  return (
    <div className="pt-20 sm:pt-24 min-h-screen bg-[#FAF7F2] overflow-x-hidden">
      
      {/* Header */}
      <section className="relative py-14 sm:py-20 lg:py-24 bg-[#181519] text-white text-center overflow-hidden">
        <div className="absolute inset-0 opacity-25">
          <img
            src="https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=2000&q=80"
            alt="The Nail Bar"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6">
          <span className="text-[10px] sm:text-xs uppercase tracking-[0.2em] sm:tracking-[0.25em] text-gold-light font-semibold block mb-2 sm:mb-3">
            Haute Manicures & Indulgent Foot Rituals
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl font-normal leading-tight text-white mb-4 sm:mb-6 break-words">
            The Luxury Nail Bar
          </h1>
          <p className="text-xs sm:text-base md:text-lg text-white/80 font-light max-w-2xl mx-auto leading-relaxed px-2">
            Medical autoclave hygiene, over 150 designer shades, Himalayan salt whirlpool pedicures, and bespoke runway nail art.
          </p>
        </div>
      </section>

      {/* Perfectly Polished Services */}
      <section className="py-12 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          
          <SectionHeading
            badge="The Repertoire"
            title="Perfectly Polished"
            subtitle="Explore our array of restorative hand, foot, and nail enhancement rituals."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {nailCategory.items.map((service) => (
              <div
                key={service.id}
                className="bg-[#FAF7F2] rounded-2xl sm:rounded-3xl p-5 sm:p-7 border border-gold/25 shadow-sm hover:shadow-luxury-hover transition-all duration-300 flex flex-col justify-between"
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
                    <div className="space-y-1.5 mb-5 sm:mb-6 pt-2 border-t border-gold/15">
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
                  className="w-full py-3 rounded-full bg-burgundy hover:bg-burgundy-800 text-white font-semibold text-xs uppercase tracking-wider border border-gold transition-all active:scale-95"
                >
                  Reserve Nail Service
                </button>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Nail Photography Gallery Showcase */}
      <section className="py-12 sm:py-20 bg-[#FAF7F2] border-t border-gold/20">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          
          <SectionHeading
            badge="Editorial Trends"
            title="Nail Bar Visual Gallery"
            subtitle="Glazed chrome, delicate French ombré, and hand-crafted Swarovski embellishments."
          />

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
            {[
              { title: 'Glazed French Chrome', img: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=600&q=80' },
              { title: 'Hand-Painted Botanicals', img: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=600&q=80' },
              { title: 'Timeless French Tips', img: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=600&q=80' },
              { title: 'Royal Whirlpool Pedicure', img: 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&w=600&q=80' },
            ].map((nail, idx) => (
              <div key={idx} className="group relative h-48 sm:h-64 rounded-xl sm:rounded-2xl overflow-hidden shadow-md border border-gold/20">
                <img
                  src={nail.img}
                  alt={nail.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-90 flex items-end p-3 sm:p-4 text-white">
                  <span className="font-serif text-sm sm:text-lg leading-snug">{nail.title}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-10 sm:mt-12">
            <button
              onClick={() => onOpenBooking('Royal Champagne Spa Pedicure')}
              className="w-full sm:w-auto px-7 sm:px-8 py-3.5 rounded-full bg-burgundy text-white font-semibold text-xs uppercase tracking-widest border border-gold hover:bg-burgundy-800 transition-all shadow-md active:scale-95 text-center"
            >
              Book Your Nail Session
            </button>
          </div>

        </div>
      </section>

    </div>
  );
};
