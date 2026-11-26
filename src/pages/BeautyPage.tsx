import React, { useState, useMemo } from 'react';
import { SectionHeading } from '../components/SectionHeading';
import { servicesData } from '../data/servicesData';
import { Sparkles, Check, Calendar, Clock, Search, Filter, ShieldCheck, HeartHandshake } from 'lucide-react';
import { CategoryId, ServiceItem } from '../types';

interface BeautyPageProps {
  onOpenBooking: (prefillService?: string) => void;
  onNavigate: (page: string) => void;
}

export const BeautyPage: React.FC<BeautyPageProps> = ({ onOpenBooking, onNavigate }) => {
  const [activeCategory, setActiveCategory] = useState<CategoryId | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Beauty categories from the official PDF
  const categoryPills: { id: CategoryId | 'all'; label: string }[] = [
    { id: 'all', label: 'All Beauty Services' },
    { id: 'skin', label: 'Facials & Advanced Skin' },
    { id: 'nails', label: 'The Nail Bar' },
    { id: 'waxing', label: 'Waxing & Threading' },
    { id: 'body', label: 'Spa Massages & Body Rituals' },
    { id: 'makeup', label: 'Makeup & Dressings' },
  ];

  // All beauty categories from servicesData (excluding hair)
  const beautyCategories = useMemo(() => {
    return servicesData.filter((cat) => cat.id !== 'hair');
  }, []);

  const displayedCategories = useMemo(() => {
    return beautyCategories
      .filter((cat) => {
        if (activeCategory === 'all') return true;
        return cat.id === activeCategory;
      })
      .map((cat) => {
        let items = cat.items;

        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          items = items.filter(
            (item) =>
              item.name.toLowerCase().includes(q) ||
              item.description.toLowerCase().includes(q) ||
              item.features?.some((f) => f.toLowerCase().includes(q))
          );
        }

        return { ...cat, items };
      })
      .filter((cat) => cat.items.length > 0);
  }, [beautyCategories, activeCategory, searchQuery]);

  return (
    <div className="pt-20 sm:pt-24 min-h-screen bg-white overflow-x-hidden">
      
      {/* Editorial Header */}
      <section className="relative py-14 sm:py-20 lg:py-24 bg-[#0D0D0D] text-white text-center overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=2000&q=80"
            alt="Beauty and Skincare"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-white/90 text-[10px] sm:text-xs uppercase tracking-[0.25em] mb-3 sm:mb-4">
            <Sparkles className="w-3.5 h-3.5 text-white/90 flex-shrink-0" />
            <span>Sothys Paris • Holistic Spa • Precision Nail Bar</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl font-normal leading-tight text-white mb-4 sm:mb-6 break-words">
            Haute Beauty & Spa Services
          </h1>
          <p className="text-xs sm:text-base md:text-lg text-white/80 font-light max-w-2xl mx-auto leading-relaxed px-2">
            French Sothys Paris facials, advanced derma care, luxury manicures & pedicures, hygienic waxing, therapeutic Ceylon spa massages, and event saree draping.
          </p>
        </div>
      </section>

      {/* Beauty Pillars */}
      <section className="py-10 sm:py-14 bg-white border-b border-black/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            <div className="p-5 sm:p-6 rounded-2xl bg-neutral-50 border border-black/10 text-center">
              <h3 className="font-serif text-xl sm:text-2xl text-charcoal mb-1.5 sm:mb-2">Sothys Paris Institut</h3>
              <p className="text-xs text-charcoal/70 leading-relaxed">
                Certified French skincare protocols, Digi-Esthetique acupressure massage, and high-potency cellular brightening ampoules.
              </p>
            </div>
            <div className="p-5 sm:p-6 rounded-2xl bg-neutral-50 border border-black/10 text-center">
              <h3 className="font-serif text-xl sm:text-2xl text-charcoal mb-1.5 sm:mb-2">Hospital-Grade Sanitation</h3>
              <p className="text-xs text-charcoal/70 leading-relaxed">
                Autoclave surgical sterilization for nail instruments, strictly no double-dipping waxing, and single-use hygienic spatulas.
              </p>
            </div>
            <div className="p-5 sm:p-6 rounded-2xl bg-neutral-50 border border-black/10 text-center">
              <h3 className="font-serif text-xl sm:text-2xl text-charcoal mb-1.5 sm:mb-2">Holistic Total Care</h3>
              <p className="text-xs text-charcoal/70 leading-relaxed">
                Hydrothermal steam suites, organic Ceylon herbal scrubs, warm paraffin wax infusions, and bridal saree draping mastery.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Beauty Services Menu */}
      <section className="py-12 sm:py-20 bg-neutral-50/50">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          
          <SectionHeading
            badge="Official Repertoire"
            title="Beauty & Spa Treatment Menu"
            subtitle="Every beauty experience is performed in quiet, hygienic treatment rooms by internationally trained therapists."
          />

          {/* Subcategory Filter & Search Bar */}
          <div className="mb-8 sm:mb-12 space-y-4">
            
            {/* Search Input */}
            <div className="max-w-md mx-auto relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search beauty service (e.g. Sothys, Pedicure, Waxing, Massage)..."
                className="w-full pl-9 pr-8 py-2.5 text-xs rounded-full bg-white border border-neutral-300 text-charcoal placeholder-neutral-400 focus:outline-none focus:border-black focus:ring-1 focus:ring-black/10 transition-all shadow-sm"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-neutral-400 hover:text-black"
                >
                  ✕
                </button>
              )}
            </div>

            {/* Subcategory Pills */}
            <div className="flex items-center justify-start sm:justify-center overflow-x-auto no-scrollbar gap-1.5 py-1 px-1">
              {categoryPills.map((pill) => (
                <button
                  key={pill.id}
                  onClick={() => setActiveCategory(pill.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs whitespace-nowrap transition-all font-medium ${
                    activeCategory === pill.id
                      ? 'bg-[#0D0D0D] text-white shadow-sm border border-black'
                      : 'bg-white text-charcoal/70 hover:bg-neutral-100 hover:text-black border border-neutral-300'
                  }`}
                >
                  {pill.label}
                </button>
              ))}
            </div>

          </div>

          {/* Service Cards Grid - NO PRICES, PURE SERVICES */}
          {displayedCategories.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-2xl border border-black/10 p-8 max-w-xl mx-auto shadow-sm">
              <p className="font-serif text-xl text-charcoal mb-2">No beauty services match your search</p>
              <p className="text-xs text-charcoal/60 mb-4">Try clearing your search term or selecting another category.</p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setActiveCategory('all');
                }}
                className="px-5 py-2 rounded-full bg-[#4A0404] hover:bg-[#300202] text-white text-xs font-semibold uppercase tracking-wider shadow-sm"
              >
                Show All Beauty Services
              </button>
            </div>
          ) : (
            <div className="space-y-12 sm:space-y-16">
              {displayedCategories.map((cat) => (
                <div key={cat.id} className="space-y-6 sm:space-y-8">
                  
                  {/* Category Banner */}
                  <div className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-8 border border-black/10 shadow-sm flex flex-col md:flex-row items-center gap-6">
                    <div className="w-full md:w-1/3 h-40 sm:h-48 rounded-xl sm:rounded-2xl overflow-hidden shadow-sm flex-shrink-0 border border-black/5">
                      <img
                        src={cat.image}
                        alt={cat.title}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    </div>
                    <div className="w-full md:w-2/3">
                      <span className="text-[9px] uppercase tracking-[0.25em] text-neutral-500 font-semibold block mb-1">
                        Beauty Department
                      </span>
                      <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl text-charcoal font-normal mb-1 sm:mb-2">
                        {cat.title}
                      </h2>
                      <p className="font-serif italic text-neutral-600 text-sm sm:text-base mb-2">
                        {cat.subtitle}
                      </p>
                      <p className="text-charcoal/70 text-xs sm:text-sm leading-relaxed">
                        {cat.description}
                      </p>
                    </div>
                  </div>

                  {/* Cards Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
                    {cat.items.map((service: ServiceItem) => (
                      <div
                        key={service.id}
                        className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-7 border border-black/10 shadow-sm flex flex-col justify-between hover:shadow-md transition-all duration-300"
                      >
                        <div>
                          <div className="flex items-start justify-between gap-3 sm:gap-4 mb-2">
                            <div className="flex-1">
                              {service.popular && (
                                <span className="inline-block text-[9px] uppercase tracking-wider font-semibold text-charcoal bg-black/5 px-2.5 py-0.5 rounded-full mb-1.5 border border-black/10">
                                  Signature Service
                                </span>
                              )}
                              <h3 className="font-serif text-xl sm:text-2xl text-charcoal font-medium leading-snug">
                                {service.name}
                              </h3>
                            </div>
                            
                            {/* Duration Badge */}
                            {service.duration && (
                              <div className="flex items-center gap-1 text-[11px] font-medium text-charcoal/70 bg-neutral-100 px-2.5 py-1 rounded-full border border-neutral-200 flex-shrink-0">
                                <Clock className="w-3 h-3 text-neutral-500 flex-shrink-0" />
                                <span>{service.duration}</span>
                              </div>
                            )}
                          </div>

                          <p className="text-charcoal/75 text-xs sm:text-sm leading-relaxed mb-4 font-light">
                            {service.description}
                          </p>

                          {service.features && (
                            <div className="space-y-1.5 mb-5 sm:mb-6 pt-2 border-t border-gray-100">
                              {service.features.map((feat, i) => (
                                <div key={i} className="flex items-center gap-2 text-xs text-charcoal/80">
                                  <Check className="w-3.5 h-3.5 text-neutral-700 flex-shrink-0" />
                                  <span>{feat}</span>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>

                        <button
                          onClick={() => onOpenBooking(service.name)}
                          className="w-full py-3 rounded-full bg-[#4A0404] hover:bg-[#300202] text-white font-semibold text-xs uppercase tracking-wider border border-[#4A0404] transition-all flex items-center justify-center gap-2 active:scale-95 shadow-sm"
                        >
                          <Calendar className="w-3.5 h-3.5 text-white flex-shrink-0" />
                          <span>Reserve Beauty Service</span>
                        </button>
                      </div>
                    ))}
                  </div>

                </div>
              ))}
            </div>
          )}

          {/* Consultation Banner */}
          <div className="mt-12 sm:mt-16 bg-white p-5 sm:p-8 md:p-10 rounded-2xl sm:rounded-3xl border border-black/10 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4 sm:gap-6">
            <div className="text-center md:text-left">
              <h3 className="font-serif text-xl sm:text-2xl text-charcoal mb-1">
                Customized Skin & Spa Consultations
              </h3>
              <p className="text-xs sm:text-sm text-charcoal/70">
                Receive a professional Sothys Paris skin analysis and tailored beauty prescription with our senior estheticians.
              </p>
            </div>
            <button
              onClick={() => onOpenBooking('Complimentary Skin Consultation')}
              className="w-full md:w-auto px-6 sm:px-7 py-3.5 rounded-full bg-[#4A0404] text-white text-xs uppercase tracking-widest font-semibold border border-[#4A0404] hover:bg-[#300202] transition-all flex-shrink-0 active:scale-95 text-center shadow-sm"
            >
              Book Skin Consultation
            </button>
          </div>

        </div>
      </section>

    </div>
  );
};
