import React, { useState } from 'react';
import { SectionHeading } from '../components/SectionHeading';
import { servicesData } from '../data/servicesData';
import { Sparkles, Clock, Check, Calendar, ArrowRight, Shield } from 'lucide-react';
import { CategoryId } from '../types';

interface ServicesPageProps {
  onOpenBooking: (prefillService?: string) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({ onOpenBooking }) => {
  const [activeTab, setActiveTab] = useState<CategoryId | 'all'>('all');

  const displayedCategories = activeTab === 'all'
    ? servicesData
    : servicesData.filter((c) => c.id === activeTab);

  return (
    <div className="pt-20 sm:pt-24 min-h-screen bg-[#FAF7F2] overflow-x-hidden">
      
      {/* Editorial Header */}
      <section className="py-16 sm:py-20 bg-burgundy text-white text-center relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
          <span className="text-xs uppercase tracking-[0.25em] text-gold-light font-semibold block mb-2">
            Haute Coiffure & Bespoke Esthetics
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl font-normal text-white mb-3 sm:mb-4">
            Our Salon Treatment Menu
          </h1>
          <p className="text-white/80 text-xs sm:text-base max-w-2xl mx-auto font-light leading-relaxed px-2">
            From precision haircutting and restorative keratin to clinical hydra facials, bridal dressing, and champagne spa pedicures.
          </p>
        </div>
      </section>

      {/* Category Tabs (Smooth mobile horizontal flick) */}
      <section className="py-4 sm:py-6 bg-white border-b border-gold/20 sticky top-14 sm:top-20 z-20 shadow-sm">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex items-center justify-start sm:justify-center overflow-x-auto no-scrollbar gap-2 py-1 px-1">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-[11px] sm:text-xs uppercase tracking-wider font-semibold whitespace-nowrap transition-all ${
                activeTab === 'all'
                  ? 'bg-burgundy text-white border border-gold shadow-md'
                  : 'bg-[#FAF7F2] text-charcoal/75 hover:bg-rose-light hover:text-burgundy border border-gold/20'
              }`}
            >
              All Categories
            </button>
            {servicesData.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={`px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-[11px] sm:text-xs uppercase tracking-wider font-semibold whitespace-nowrap transition-all ${
                  activeTab === cat.id
                    ? 'bg-burgundy text-white border border-gold shadow-md'
                    : 'bg-[#FAF7F2] text-charcoal/75 hover:bg-rose-light hover:text-burgundy border border-gold/20'
                }`}
              >
                {cat.id === 'skin' ? 'Skin & Aesthetics' : cat.id === 'makeup' ? 'Bridal & Makeup' : cat.id === 'hair' ? 'Haute Hair' : cat.title.split('&')[0]}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Services List Display */}
      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-16">
          {displayedCategories.map((category) => (
            <div key={category.id} className="space-y-6 sm:space-y-8">
              
              {/* Category Header Banner */}
              <div className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-10 border border-gold/25 shadow-luxury flex flex-col md:flex-row items-center gap-6 sm:gap-8">
                <div className="w-full md:w-1/3 h-44 sm:h-52 rounded-xl sm:rounded-2xl overflow-hidden shadow-md flex-shrink-0">
                  <img
                    src={category.image}
                    alt={category.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="w-full md:w-2/3">
                  <span className="text-[9px] uppercase tracking-[0.25em] text-burgundy font-semibold block mb-1">
                    Department Showcase
                  </span>
                  <h2 className="font-serif text-2xl sm:text-4xl text-charcoal font-normal mb-1 sm:mb-2">
                    {category.title}
                  </h2>
                  <p className="font-serif italic text-gold text-base sm:text-lg mb-2 sm:mb-3">
                    {category.subtitle}
                  </p>
                  <p className="text-charcoal/70 text-xs sm:text-sm leading-relaxed">
                    {category.description}
                  </p>
                </div>
              </div>

              {/* Service Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
                {category.items.map((service) => (
                  <div
                    key={service.id}
                    className="bg-white rounded-2xl p-5 sm:p-7 border border-gold/20 shadow-sm hover:shadow-luxury-hover transition-all duration-300 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3 mb-2">
                        <div>
                          {service.popular && (
                            <span className="inline-block text-[9px] uppercase tracking-wider font-semibold text-burgundy bg-rose-light px-2.5 py-0.5 rounded-full mb-1 border border-burgundy/20">
                              Guest Favorite
                            </span>
                          )}
                          <h3 className="font-serif text-xl sm:text-2xl text-charcoal font-medium leading-snug">
                            {service.name}
                          </h3>
                        </div>
                        {service.price && (
                          <div className="text-right flex-shrink-0">
                            <span className="block text-base sm:text-lg font-serif font-bold text-burgundy">
                              {service.price}
                            </span>
                          </div>
                        )}
                      </div>

                      <div className="flex items-center gap-2 text-xs text-charcoal/60 mb-3">
                        <Clock className="w-3.5 h-3.5 text-gold flex-shrink-0" />
                        <span>Estimated Duration: {service.duration || '45 mins'}</span>
                      </div>

                      <p className="text-charcoal/75 text-xs sm:text-sm leading-relaxed mb-4 font-light">
                        {service.description}
                      </p>

                      {service.features && (
                        <div className="space-y-1.5 mb-5 pt-2 border-t border-gray-100">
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
                      className="w-full py-3 rounded-full bg-[#FAF7F2] hover:bg-burgundy hover:text-white text-burgundy font-semibold text-xs uppercase tracking-wider border border-burgundy/20 transition-all flex items-center justify-center gap-2 active:scale-95"
                    >
                      <Calendar className="w-3.5 h-3.5 text-gold flex-shrink-0" />
                      <span>Book This Service</span>
                    </button>

                  </div>
                ))}
              </div>

            </div>
          ))}
        </div>
      </section>

      {/* Hygiene and Quality Assurance */}
      <section className="py-14 sm:py-16 bg-white border-t border-gold/20">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-burgundy font-semibold mb-2">
            <Shield className="w-4 h-4 text-gold flex-shrink-0" />
            <span>Client Wellness Guarantee</span>
          </div>
          <h3 className="font-serif text-2xl sm:text-3xl text-charcoal mb-3 sm:mb-4">
            Certified Safety & Authentic Luxury Products
          </h3>
          <p className="text-xs sm:text-sm text-charcoal/70 leading-relaxed max-w-2xl mx-auto mb-6 px-2">
            All services across our 15+ branches follow strict hospital-grade sterilization protocols. Tools undergo multi-stage ultrasonic and autoclave processing, and we only apply original certified imports from L'Oréal, Kérastase, and MAC Cosmetics.
          </p>
          <button
            onClick={() => onOpenBooking()}
            className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-burgundy text-white font-semibold text-xs uppercase tracking-widest border border-gold hover:bg-burgundy-800 transition-all shadow-md active:scale-95"
          >
            Reserve Your Experience Now
          </button>
        </div>
      </section>

    </div>
  );
};
