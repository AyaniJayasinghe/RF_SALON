import React, { useState } from 'react';
import { SectionHeading } from '../components/SectionHeading';
import { locationsData } from '../data/locationsData';
import { MapPin, Phone, Clock, Search, Navigation, Scissors, Heart } from 'lucide-react';

interface LocationsPageProps {
  onOpenBooking?: (prefillService?: string, prefillSalon?: string) => void;
}

export const LocationsPage: React.FC<LocationsPageProps> = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<'all' | 'salon' | 'total-care'>('all');

  const filteredLocations = locationsData.filter((loc) => {
    const matchesCategory = activeCategory === 'all' || loc.category === activeCategory;
    const query = searchQuery.toLowerCase();
    const matchesQuery = (
      loc.name.toLowerCase().includes(query) ||
      loc.city.toLowerCase().includes(query) ||
      loc.address.toLowerCase().includes(query)
    );
    return matchesCategory && matchesQuery;
  });

  return (
    <div className="pt-20 sm:pt-24 min-h-screen bg-white overflow-x-hidden">

      {/* Header */}
      <section className="py-16 sm:py-20 bg-[#0D0D0D] text-white text-center relative overflow-hidden border-b border-white/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
          <span className="text-xs uppercase tracking-[0.25em] text-white/80 font-semibold block mb-2">
            10 Branches Across Sri Lanka
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl font-normal text-white mb-3 sm:mb-4">
            Find a Salon
          </h1>
          <p className="text-white/80 text-xs sm:text-base max-w-2xl mx-auto font-light leading-relaxed px-2">
            Explore our 10 salon destinations across Colombo, Kohuwala, Kandy, Mount Lavinia, and Battaramulla.
          </p>
        </div>
      </section>

      {/* Category Tabs */}
      <section className="bg-white border-b border-black/10 sticky top-14 sm:top-20 z-20 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-start sm:justify-center overflow-x-auto no-scrollbar gap-2 py-3 px-1">
            <button
              onClick={() => setActiveCategory('all')}
              className={`px-5 sm:px-7 py-2.5 rounded-full text-xs uppercase tracking-wider font-semibold whitespace-nowrap transition-all ${
                activeCategory === 'all'
                  ? 'bg-[#0D0D0D] text-white border border-black shadow-md'
                  : 'bg-neutral-100 text-charcoal/70 hover:bg-neutral-200 hover:text-black border border-neutral-300'
              }`}
            >
              All Branches ({locationsData.length})
            </button>
            <button
              onClick={() => setActiveCategory('salon')}
              className={`px-5 sm:px-7 py-2.5 rounded-full text-xs uppercase tracking-wider font-semibold whitespace-nowrap transition-all flex items-center gap-1.5 ${
                activeCategory === 'salon'
                  ? 'bg-[#0D0D0D] text-white border border-black shadow-md'
                  : 'bg-neutral-100 text-charcoal/70 hover:bg-neutral-200 hover:text-black border border-neutral-300'
              }`}
            >
              <Scissors className="w-3.5 h-3.5 text-current" />
              <span>Salons ({locationsData.filter((l) => l.category === 'salon').length})</span>
            </button>
            <button
              onClick={() => setActiveCategory('total-care')}
              className={`px-5 sm:px-7 py-2.5 rounded-full text-xs uppercase tracking-wider font-semibold whitespace-nowrap transition-all flex items-center gap-1.5 ${
                activeCategory === 'total-care'
                  ? 'bg-[#0D0D0D] text-white border border-black shadow-md'
                  : 'bg-neutral-100 text-charcoal/70 hover:bg-neutral-200 hover:text-black border border-neutral-300'
              }`}
            >
              <Heart className="w-3.5 h-3.5 text-current" />
              <span>Total Care ({locationsData.filter((l) => l.category === 'total-care').length})</span>
            </button>
          </div>
        </div>
      </section>

      {/* Search Bar */}
      <section className="py-4 sm:py-6 bg-neutral-50 border-b border-black/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">

            {/* Search Input */}
            <div className="relative w-full sm:w-96">
              <Search className="w-4 h-4 text-neutral-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search by city, branch name, or street..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-4 py-2.5 rounded-full border border-neutral-300 bg-white text-xs text-charcoal focus:outline-none focus:ring-2 focus:ring-black/20"
              />
            </div>

            <div className="text-xs text-charcoal/70 flex items-center gap-2 sm:gap-4 flex-wrap justify-center">
              <span>Showing <strong>{filteredLocations.length}</strong> Locations</span>
              <span>•</span>
              <span className="text-charcoal font-medium">Hotel & Standalone Branches</span>
            </div>

          </div>
        </div>
      </section>

      {/* Locations Directory Grid */}
      <section className="py-10 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <SectionHeading
            badge="Locations Directory"
            title="Browse All Branches"
            subtitle="Explore our salon destinations across Sri Lanka or get Google Maps directions."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {filteredLocations.map((loc) => (
              <div
                key={loc.id}
                className="rounded-2xl sm:rounded-3xl p-5 sm:p-6 bg-white border border-black/10 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="h-48 rounded-xl overflow-hidden mb-4 relative border border-black/5">
                    <img
                      src={loc.image}
                      alt={loc.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <h3 className="font-serif text-xl text-charcoal font-medium mb-3">
                    {loc.name}
                  </h3>

                  <div className="space-y-2 text-xs text-charcoal/75 mb-4">
                    <div className="flex items-start gap-2">
                      <MapPin className="w-3.5 h-3.5 text-neutral-700 flex-shrink-0 mt-0.5" />
                      <span>{loc.address}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="w-3.5 h-3.5 text-neutral-700 flex-shrink-0" />
                      <a href={`tel:${loc.phone[0].replace(/\s+/g, '')}`} className="hover:text-black font-medium underline">
                        {loc.phone[0]}
                      </a>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-3.5 h-3.5 text-neutral-500 flex-shrink-0" />
                      <span>{loc.hours}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-black/10 flex items-center text-xs">
                  <a
                    href={loc.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2.5 px-4 rounded-full bg-[#4A0404] hover:bg-[#300202] text-white font-semibold text-[11px] uppercase tracking-wider border border-[#4A0404] flex items-center justify-center gap-2 transition-all text-center active:scale-95 shadow-sm"
                  >
                    <Navigation className="w-3.5 h-3.5 text-white flex-shrink-0" />
                    <span>View on Google Maps</span>
                  </a>
                </div>

              </div>
            ))}
          </div>

        </div>
      </section>

    </div>
  );
};
