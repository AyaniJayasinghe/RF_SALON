import React, { useState } from 'react';
import { offersData } from '../data/offersData';
import { Calendar, Check, Clock } from 'lucide-react';

interface OffersPageProps {
  onOpenBooking: (prefillService?: string) => void;
}

export const OffersPage: React.FC<OffersPageProps> = ({ onOpenBooking }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', ...Array.from(new Set(offersData.map((o) => o.category)))];

  const filteredOffers = selectedCategory === 'All'
    ? offersData
    : offersData.filter((o) => o.category === selectedCategory);

  const isSingleOffer = filteredOffers.length === 1;

  return (
    <div className="pt-20 sm:pt-24 min-h-screen bg-white overflow-x-hidden">

      {/* Header */}
      <section className="py-16 sm:py-20 bg-[#0D0D0D] text-white text-center relative overflow-hidden border-b border-white/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
          <span className="text-xs uppercase tracking-[0.25em] text-white/80 font-semibold block mb-2">

          </span>
          <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl font-normal text-white mb-3 sm:mb-4">
            Exclusive Salon Offers
          </h1>
          <p className="text-white/80 text-xs sm:text-base max-w-2xl mx-auto font-light leading-relaxed px-2">

          </p>
        </div>
      </section>

      {/* Filter Tabs (Shown only when multiple offers exist) */}
      {offersData.length > 1 && (
        <section className="py-4 sm:py-6 bg-white border-b border-black/10 sticky top-14 sm:top-20 z-20 shadow-sm">
          <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
            <div className="flex items-center justify-start sm:justify-center overflow-x-auto no-scrollbar gap-2 py-1 px-1">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-[11px] sm:text-xs uppercase tracking-wider font-semibold whitespace-nowrap transition-all ${selectedCategory === cat
                      ? 'bg-[#0D0D0D] text-white border border-black shadow-md'
                      : 'bg-neutral-100 text-charcoal/75 hover:bg-neutral-200 hover:text-black border border-neutral-300'
                    }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Offers Display */}
      <section className="py-12 sm:py-20 bg-neutral-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className={
              isSingleOffer
                ? 'max-w-4xl mx-auto'
                : 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8'
            }
          >
            {filteredOffers.map((offer) => (
              <div
                key={offer.id}
                className={`bg-white rounded-2xl sm:rounded-3xl overflow-hidden border border-black/10 shadow-sm hover:shadow-md transition-all duration-300 group ${isSingleOffer
                    ? 'grid grid-cols-1 md:grid-cols-12'
                    : 'flex flex-col justify-between'
                  }`}
              >
                <div className={isSingleOffer ? 'md:col-span-5 relative h-64 md:h-auto min-h-[260px] overflow-hidden' : ''}>
                  <div className={isSingleOffer ? 'relative w-full h-full overflow-hidden' : 'relative h-52 sm:h-60 overflow-hidden'}>
                    <img
                      src={offer.image}
                      alt={offer.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />

                    <div className="absolute top-3 left-3 sm:top-4 sm:left-4">
                      <span className="bg-black text-white text-[9px] uppercase tracking-widest font-semibold px-2.5 py-1 rounded-full border border-white/20">
                        {offer.tag}
                      </span>
                    </div>

                    <div className="absolute bottom-3 left-4 right-4 sm:bottom-5 sm:left-5 sm:right-5 text-white">
                      <span className="text-[9px] uppercase tracking-widest text-white/80 block mb-1">
                        {offer.category}
                      </span>
                      <h2 className="font-serif text-xl sm:text-2xl font-normal leading-tight">
                        {offer.title}
                      </h2>
                    </div>
                  </div>
                </div>

                <div className={isSingleOffer ? 'md:col-span-7 flex flex-col justify-between' : 'flex flex-col flex-1 justify-between'}>
                  <div className="p-5 sm:p-8 space-y-4">
                    <p className="text-xs sm:text-sm text-charcoal/75 leading-relaxed font-light">
                      {offer.description}
                    </p>

                    <div className="space-y-2 pt-3 border-t border-gray-100">
                      <span className="text-[10px] uppercase tracking-wider font-semibold text-charcoal/60 block">
                        Offer Privileges:
                      </span>
                      {offer.includes.map((inc, i) => (
                        <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-charcoal/85">
                          <Check className="w-4 h-4 text-[#4A0404] flex-shrink-0 mt-0.5" />
                          <span>{inc}</span>
                        </div>
                      ))}
                    </div>

                    <div className="flex items-center gap-2 text-xs text-charcoal/75 bg-neutral-100 p-3 rounded-xl border border-neutral-200">
                      <Clock className="w-4 h-4 text-neutral-600 flex-shrink-0" />
                      <span>{offer.validity}</span>
                    </div>
                  </div>

                  <div className="p-5 sm:p-8 pt-4 border-t border-gray-100 flex items-center justify-between gap-3">
                    <div>
                      {offer.price && (
                        <span className="block text-xl sm:text-2xl font-serif font-bold text-charcoal">
                          {offer.price}
                        </span>
                      )}
                      {offer.originalPrice && (
                        <span className="text-[11px] text-charcoal/40 line-through">
                          Value: {offer.originalPrice}
                        </span>
                      )}
                    </div>

                    <button
                      onClick={() => onOpenBooking(offer.title)}
                      className="px-5 sm:px-6 py-2.5 sm:py-3 rounded-full bg-[#4A0404] hover:bg-[#300202] text-white font-semibold text-xs uppercase tracking-wider border border-[#4A0404] shadow-md transition-all flex items-center gap-1.5 active:scale-95 flex-shrink-0"
                    >
                      <Calendar className="w-3.5 h-3.5 text-white flex-shrink-0" />
                      <span>Book Now</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
};
