import React from 'react';
import { SectionHeading } from '../components/SectionHeading';
import { servicesData } from '../data/servicesData';
import { Scissors, Check, Sparkles, Calendar, ArrowRight } from 'lucide-react';

interface HairPageProps {
  onOpenBooking: (prefillService?: string) => void;
  onNavigate: (page: string) => void;
}

export const HairPage: React.FC<HairPageProps> = ({ onOpenBooking, onNavigate }) => {
  const hairCategory = servicesData.find((c) => c.id === 'hair') || servicesData[0];

  return (
    <div className="pt-20 sm:pt-24 min-h-screen bg-[#FAF7F2] overflow-x-hidden">
      
      {/* Editorial Hair Header */}
      <section className="relative py-14 sm:py-20 lg:py-24 bg-[#181519] text-white overflow-hidden">
        <div className="absolute inset-0 opacity-25">
          <img
            src="https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=2000&q=80"
            alt="Hair Salon Background"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 text-center">
          <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 rounded-full bg-white/10 border border-gold/40 text-gold-light text-[10px] sm:text-xs uppercase tracking-[0.2em] sm:tracking-[0.25em] mb-3 sm:mb-4">
            <Scissors className="w-3.5 h-3.5 text-gold flex-shrink-0" />
            <span>Sri Lanka’s Foremost Hairdressing Authority</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl font-normal leading-tight text-white mb-4 sm:mb-6 break-words">
            Haute Coiffure & Restorative Hair Therapy
          </h1>
          <p className="text-xs sm:text-base md:text-lg text-white/80 font-light max-w-2xl mx-auto leading-relaxed px-2">
            From precision architectural cuts and dimensional sun-lit balayage to climate-resistant keratin infusions and Japanese rebonding glass hair.
          </p>
        </div>
      </section>

      {/* Hair Pillars */}
      <section className="py-10 sm:py-16 bg-white border-b border-gold/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            <div className="p-5 sm:p-6 rounded-2xl bg-[#FAF7F2] border border-gold/20 text-center">
              <h3 className="font-serif text-xl sm:text-2xl text-charcoal mb-1.5 sm:mb-2">Precision Face-Framing</h3>
              <p className="text-xs text-charcoal/70 leading-relaxed">
                Consultation tailored to bone structure, hair density, and everyday lifestyle for effortless styling between salon visits.
              </p>
            </div>
            <div className="p-5 sm:p-6 rounded-2xl bg-[#FAF7F2] border border-gold/20 text-center">
              <h3 className="font-serif text-xl sm:text-2xl text-charcoal mb-1.5 sm:mb-2">Humidity-Defying Sleekness</h3>
              <p className="text-xs text-charcoal/70 leading-relaxed">
                Formulations specifically selected and tested to combat the coastal Sri Lankan humidity, keeping hair sleek and manageable.
              </p>
            </div>
            <div className="p-5 sm:p-6 rounded-2xl bg-[#FAF7F2] border border-gold/20 text-center">
              <h3 className="font-serif text-xl sm:text-2xl text-charcoal mb-1.5 sm:mb-2">Couture Colour Harmony</h3>
              <p className="text-xs text-charcoal/70 leading-relaxed">
                Ammonia-free multidimensional colors enriched with lipid oils to illuminate South Asian warm and cool undertones.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Complete Hair Services Menu */}
      <section className="py-12 sm:py-20">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          
          <SectionHeading
            badge="Treatment Menu"
            title="Haute Hair Services"
            subtitle="Every hair appointment includes an in-depth consultation and signature scalp wash."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
            {hairCategory.items.map((service) => (
              <div
                key={service.id}
                className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-7 border border-gold/25 shadow-luxury flex flex-col justify-between hover:shadow-luxury-hover transition-all duration-300"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 sm:gap-4 mb-2">
                    <div>
                      {service.popular && (
                        <span className="inline-block text-[9px] uppercase tracking-wider font-semibold text-burgundy bg-rose-light px-2.5 py-0.5 rounded-full mb-1 border border-burgundy/20">
                          Signature Favorite
                        </span>
                      )}
                      <h3 className="font-serif text-xl sm:text-2xl text-charcoal font-medium leading-snug">
                        {service.name}
                      </h3>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <span className="block text-base sm:text-lg font-serif font-bold text-burgundy">
                        {service.price}
                      </span>
                      <span className="text-[11px] text-charcoal/50">
                        {service.duration}
                      </span>
                    </div>
                  </div>

                  <p className="text-charcoal/75 text-xs sm:text-sm leading-relaxed mb-4 font-light">
                    {service.description}
                  </p>

                  {service.features && (
                    <div className="space-y-1.5 mb-5 sm:mb-6 pt-2 border-t border-gray-100">
                      {service.features.map((feat, i) => (
                        <div key={i} className="flex items-center gap-2 text-xs text-charcoal/80">
                          <Check className="w-3.5 h-3.5 text-gold flex-shrink-0" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <button
                  onClick={() => onOpenBooking(service.name)}
                  className="w-full py-3 rounded-full bg-burgundy hover:bg-burgundy-800 text-white font-semibold text-xs uppercase tracking-wider border border-gold transition-all flex items-center justify-center gap-2 active:scale-95"
                >
                  <Calendar className="w-3.5 h-3.5 text-gold flex-shrink-0" />
                  <span>Reserve Hair Service</span>
                </button>
              </div>
            ))}
          </div>

          {/* Consultation Banner */}
          <div className="mt-12 sm:mt-16 bg-white p-5 sm:p-8 md:p-10 rounded-2xl sm:rounded-3xl border border-gold/30 shadow-luxury flex flex-col md:flex-row items-center justify-between gap-4 sm:gap-6">
            <div className="text-center md:text-left">
              <h3 className="font-serif text-xl sm:text-2xl text-charcoal mb-1">
                Considering a Major Hair Transformation?
              </h3>
              <p className="text-xs sm:text-sm text-charcoal/70">
                Book a complimentary 15-minute strand test and color consultation with our master colorists.
              </p>
            </div>
            <button
              onClick={() => onOpenBooking('Complimentary Hair Colour Consultation')}
              className="w-full md:w-auto px-6 sm:px-7 py-3.5 rounded-full bg-burgundy text-white text-xs uppercase tracking-widest font-semibold border border-gold hover:bg-burgundy-800 transition-all flex-shrink-0 active:scale-95 text-center"
            >
              Book Free Hair Consultation
            </button>
          </div>

        </div>
      </section>

    </div>
  );
};
