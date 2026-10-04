import React, { useState } from 'react';
import { SectionHeading } from '../components/SectionHeading';
import { locationsData } from '../data/locationsData';
import { SalonLocation } from '../types';
import { MapPin, Phone, Clock, Mail, ExternalLink, Calendar, Search, Sparkles, Navigation } from 'lucide-react';

interface LocationsPageProps {
  onOpenBooking: (prefillService?: string, prefillSalon?: string) => void;
}

export const LocationsPage: React.FC<LocationsPageProps> = ({ onOpenBooking }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBranch, setSelectedBranch] = useState<SalonLocation>(locationsData[0]);

  const filteredLocations = locationsData.filter((loc) => {
    const query = searchQuery.toLowerCase();
    return (
      loc.name.toLowerCase().includes(query) ||
      loc.city.toLowerCase().includes(query) ||
      loc.address.toLowerCase().includes(query)
    );
  });

  return (
    <div className="pt-20 sm:pt-24 min-h-screen bg-[#FAF7F2] overflow-x-hidden">
      
      {/* Header */}
      <section className="py-16 sm:py-20 bg-burgundy text-white text-center relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
          <span className="text-xs uppercase tracking-[0.25em] text-gold-light font-semibold block mb-2">
            15+ Boutiques & 5-Star Hotel Locations
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl font-normal text-white mb-3 sm:mb-4">
            Find Your Nearest Salon
          </h1>
          <p className="text-white/80 text-xs sm:text-base max-w-2xl mx-auto font-light leading-relaxed px-2">
            Conveniently situated across Colombo’s premier districts, luxury 5-star hotels, Kandy, Mount Lavinia, and coastal Negombo.
          </p>
        </div>
      </section>

      {/* Search & Branch Count Bar */}
      <section className="py-6 sm:py-8 bg-white border-b border-gold/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            
            {/* Search Input */}
            <div className="relative w-full sm:w-96">
              <Search className="w-4 h-4 text-gold absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search by city, hotel, or street..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-4 py-2.5 rounded-full border border-gold/30 bg-[#FAF7F2] text-xs text-charcoal focus:outline-none focus:ring-2 focus:ring-burgundy/30"
              />
            </div>

            <div className="text-xs text-charcoal/70 flex items-center gap-2 sm:gap-4 flex-wrap justify-center">
              <span>Showing <strong>{filteredLocations.length}</strong> Locations in Sri Lanka</span>
              <span>•</span>
              <span className="text-burgundy font-medium">Hotel & Flagship Salons Open</span>
            </div>

          </div>
        </div>
      </section>

      {/* Interactive Branch Inspector Map/Card Bar */}
      <section className="py-10 sm:py-12 bg-[#FAF7F2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Selected Branch Highlight */}
          <div className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-10 border-2 border-gold/40 shadow-luxury mb-10 sm:mb-12 flex flex-col lg:flex-row items-center gap-6 sm:gap-8">
            <div className="w-full lg:w-1/2 h-52 sm:h-80 rounded-xl sm:rounded-2xl overflow-hidden shadow-md flex-shrink-0">
              <img
                src={selectedBranch.image}
                alt={selectedBranch.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="w-full lg:w-1/2 space-y-3 sm:space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-[9px] uppercase tracking-[0.25em] text-burgundy font-semibold bg-rose-light px-3 py-1 rounded-full border border-burgundy/20">
                  {selectedBranch.city}
                </span>
                {selectedBranch.isFlagship && (
                  <span className="text-[10px] uppercase tracking-wider text-gold-dark font-semibold">
                    ★ Flagship & Academy
                  </span>
                )}
              </div>

              <h2 className="font-serif text-2xl sm:text-4xl text-charcoal font-normal leading-tight">
                {selectedBranch.name}
              </h2>

              <div className="space-y-2 text-xs sm:text-sm text-charcoal/80">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-burgundy flex-shrink-0 mt-0.5" />
                  <span>{selectedBranch.address}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-burgundy flex-shrink-0" />
                  <div className="flex flex-wrap gap-2">
                    {selectedBranch.phone.map((p, i) => (
                      <a key={i} href={`tel:${p.replace(/\s+/g, '')}`} className="hover:text-burgundy font-medium underline">
                        {p}
                      </a>
                    ))}
                  </div>
                </div>
                <div className="flex items-center gap-2.5">
                  <Clock className="w-4 h-4 text-gold flex-shrink-0" />
                  <span>{selectedBranch.hours}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-charcoal/50 flex-shrink-0" />
                  <a href={`mailto:${selectedBranch.email}`} className="hover:underline text-charcoal/70 truncate">
                    {selectedBranch.email}
                  </a>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-1">
                {selectedBranch.features.map((f, i) => (
                  <span key={i} className="text-[9px] sm:text-[10px] bg-[#FAF7F2] text-charcoal/80 px-2.5 py-1 rounded-full border border-gold/25 font-medium">
                    {f}
                  </span>
                ))}
              </div>

              <div className="pt-3 flex flex-col sm:flex-row gap-2.5 sm:gap-3">
                <button
                  onClick={() => onOpenBooking(undefined, selectedBranch.id)}
                  className="flex-1 py-3.5 rounded-full bg-burgundy hover:bg-burgundy-800 text-white font-semibold text-xs uppercase tracking-widest border border-gold shadow-md transition-all flex items-center justify-center gap-2 active:scale-95"
                >
                  <Calendar className="w-4 h-4 text-gold flex-shrink-0" />
                  <span>Reserve at {selectedBranch.city}</span>
                </button>
                <a
                  href={selectedBranch.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3 px-5 rounded-full bg-white hover:bg-gold/15 text-charcoal border border-gold/30 font-medium text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-colors text-center active:scale-95"
                >
                  <Navigation className="w-4 h-4 text-gold flex-shrink-0" />
                  <span>Directions</span>
                </a>
              </div>
            </div>
          </div>

          {/* All Salon Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredLocations.map((loc) => (
              <div
                key={loc.id}
                onClick={() => setSelectedBranch(loc)}
                className={`bg-white rounded-2xl sm:rounded-3xl overflow-hidden border cursor-pointer transition-all duration-300 flex flex-col justify-between ${
                  selectedBranch.id === loc.id
                    ? 'border-gold shadow-luxury-hover ring-2 ring-gold/40'
                    : 'border-gold/25 shadow-luxury hover:shadow-luxury-hover'
                }`}
              >
                <div>
                  <div className="relative h-44 sm:h-48 overflow-hidden">
                    <img
                      src={loc.image}
                      alt={loc.name}
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    
                    <div className="absolute bottom-3 left-4 right-4 text-white">
                      <span className="text-[9px] uppercase tracking-widest text-gold-light block">
                        {loc.city}
                      </span>
                      <h3 className="font-serif text-xl sm:text-2xl font-normal leading-tight">
                        {loc.name}
                      </h3>
                    </div>
                  </div>

                  <div className="p-5 sm:p-6 space-y-2.5 text-xs">
                    <div className="flex items-start gap-2 text-charcoal/80">
                      <MapPin className="w-4 h-4 text-burgundy flex-shrink-0 mt-0.5" />
                      <span>{loc.address}</span>
                    </div>
                    <div className="flex items-center gap-2 text-charcoal/80">
                      <Phone className="w-4 h-4 text-burgundy flex-shrink-0" />
                      <div className="flex flex-wrap gap-2">
                        {loc.phone.map((p, i) => (
                          <a key={i} href={`tel:${p.replace(/\s+/g, '')}`} className="hover:text-burgundy font-medium underline">
                            {p}
                          </a>
                        ))}
                      </div>
                    </div>
                    <div className="flex items-start gap-2 text-charcoal/70">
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
                    onClick={(e) => e.stopPropagation()}
                    className="flex-1 py-2.5 rounded-full bg-white hover:bg-gold/10 text-charcoal border border-gold/30 text-xs font-medium text-center transition-colors flex items-center justify-center active:scale-95"
                  >
                    Google Maps
                  </a>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onOpenBooking(undefined, loc.id);
                    }}
                    className="flex-1 py-2.5 rounded-full bg-burgundy hover:bg-burgundy-800 text-white text-xs uppercase tracking-wider font-semibold border border-gold text-center transition-colors active:scale-95"
                  >
                    Book Branch
                  </button>
                </div>

              </div>
            ))}
          </div>

        </div>
      </section>

    </div>
  );
};
