import React from 'react';
import { SectionHeading } from '../components/SectionHeading';
import { servicesData } from '../data/servicesData';
import { Sparkles, Check, Calendar, ArrowRight, ShieldCheck } from 'lucide-react';

interface BeautyPageProps {
  onOpenBooking: (prefillService?: string) => void;
  onNavigate: (page: string) => void;
}

export const BeautyPage: React.FC<BeautyPageProps> = ({ onOpenBooking, onNavigate }) => {
  const skinCategory = servicesData.find((c) => c.id === 'skin') || servicesData[1];
  const bodyCategory = servicesData.find((c) => c.id === 'body') || servicesData[4];
  const waxingCategory = servicesData.find((c) => c.id === 'waxing') || servicesData[5];

  return (
    <div className="pt-20 sm:pt-24 min-h-screen bg-[#FAF7F2] overflow-x-hidden">
      
      {/* Header */}
      <section className="relative py-14 sm:py-20 lg:py-24 bg-[#1F1B20] text-white text-center overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=2000&q=80"
            alt="Beauty and Skincare"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6">
          <span className="text-[10px] sm:text-xs uppercase tracking-[0.2em] sm:tracking-[0.25em] text-gold-light font-semibold block mb-2 sm:mb-3">
            Dermatological Purity & Holistic Indulgence
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl font-normal leading-tight text-white mb-4 sm:mb-6 break-words">
            Skin Aesthetics, Facials & Body Rituals
          </h1>
          <p className="text-xs sm:text-base md:text-lg text-white/80 font-light max-w-2xl mx-auto leading-relaxed px-2">
            Medical-grade cellular renewal, 24K pure gold lifting facials, indigenous Ceylon herbal scrubs, and certified hygienic waxing.
          </p>
        </div>
      </section>

      {/* Skincare Section */}
      <section className="py-12 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          
          <SectionHeading
            badge="Dermatological Radiance"
            title="Facials & Specialized Skin Treatments"
            subtitle="Clinical precision combined with peaceful sensory rituals to reveal translucent, hydrated glass skin."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {skinCategory.items.map((service) => (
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
                  Reserve Facial
                </button>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Body Wellness & Spa */}
      <section className="py-12 sm:py-20 bg-[#FAF7F2] border-t border-gold/20">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          
          <SectionHeading
            badge="Sensory Rejuvenation"
            title="Holistic Ceylon Body Spa"
            subtitle="Organic spices, rich botanical butters, and therapeutic massage techniques to unwind body and mind."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-8">
            {bodyCategory.items.map((service) => (
              <div
                key={service.id}
                className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-8 border border-gold/25 shadow-luxury flex flex-col justify-between"
              >
                <div>
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-serif text-2xl text-charcoal font-medium">
                      {service.name}
                    </h3>
                    <span className="font-serif font-bold text-burgundy text-lg">
                      {service.price}
                    </span>
                  </div>
                  <p className="text-xs text-charcoal/60 mb-3">{service.duration}</p>
                  <p className="text-xs sm:text-sm text-charcoal/70 leading-relaxed mb-4">
                    {service.description}
                  </p>
                  {service.features && (
                    <div className="space-y-1.5 mb-6 pt-2 border-t border-gray-100">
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
                  Book Body Therapy
                </button>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Waxing & Precision Threading */}
      <section className="py-12 sm:py-20 bg-white border-t border-gold/20">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          
          <SectionHeading
            badge="Gentle Hair Removal"
            title="Waxing & Precision Threading"
            subtitle="Hygienic single-use spatulas, soothing zinc oxide chocolate wax, and organic cotton threads."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
            {waxingCategory.items.map((service) => (
              <div
                key={service.id}
                className="bg-[#FAF7F2] rounded-2xl sm:rounded-3xl p-5 sm:p-6 border border-gold/20 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex justify-between items-start gap-2 mb-2">
                    <h3 className="font-serif text-lg sm:text-xl text-charcoal font-medium leading-snug">
                      {service.name}
                    </h3>
                    <span className="font-serif font-bold text-burgundy text-sm sm:text-base flex-shrink-0">
                      {service.price}
                    </span>
                  </div>
                  <p className="text-xs text-charcoal/60 mb-2">{service.duration}</p>
                  <p className="text-xs text-charcoal/70 leading-relaxed mb-4 font-light">
                    {service.description}
                  </p>
                </div>

                <button
                  onClick={() => onOpenBooking(service.name)}
                  className="w-full py-2.5 rounded-full bg-white hover:bg-burgundy hover:text-white text-burgundy font-semibold text-xs uppercase tracking-wider border border-gold/30 transition-all active:scale-95"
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
