import React, { useState, useMemo, useEffect } from 'react';
import { servicesData } from '../data/servicesData';
import { Shield, Search, Scissors, Sparkles } from 'lucide-react';
import { CategoryId, ServiceItem } from '../types';

interface ServicesPageProps {
  onOpenBooking: (prefillService?: string) => void;
  initialDepartment?: 'all' | 'hair' | 'beauty';
}

type MainDepartment = 'all' | 'hair' | 'beauty';

export const ServicesPage: React.FC<ServicesPageProps> = ({ 
  onOpenBooking,
  initialDepartment = 'all'
}) => {
  const [mainDepartment, setMainDepartment] = useState<MainDepartment>(initialDepartment);
  const [subCategory, setSubCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Sync if initialDepartment prop changes
  useEffect(() => {
    if (initialDepartment) {
      setMainDepartment(initialDepartment);
      setSubCategory('all');
    }
  }, [initialDepartment]);

  // Hair subcategory options
  const hairSubCategories = [
    { id: 'all', label: 'All Hair' },
    { id: 'cuts-sets', label: 'Ladies Cuts & Styling' },
    { id: 'kids', label: 'Kids Hair' },
    { id: 'gents', label: 'Gents Grooming' },
    { id: 'colour', label: 'Colour & Highlights' },
    { id: 'oway', label: 'OWAY Organic' },
    { id: 'smoothing', label: 'Rebonding & Keratin' },
    { id: 'treatments', label: 'Scalp Therapies & Botox' },
  ];

  // Beauty subcategories
  const beautySubCategories = [
    { id: 'all', label: 'All Beauty' },
    { id: 'skin', label: 'Facials & Skin' },
    { id: 'nails', label: 'The Nail Bar' },
    { id: 'waxing', label: 'Waxing & Threading' },
    { id: 'body', label: 'Spa Massages' },
    { id: 'makeup', label: 'Occasion Dressing' },
  ];

  // Quick jump links for All Services view
  const departmentNavItems = [
    { id: 'hair', name: 'Hair', count: servicesData.find((c) => c.id === 'hair')?.items.length || 50 },
    { id: 'skin', name: 'Skin & Facials', count: servicesData.find((c) => c.id === 'skin')?.items.length || 18 },
    { id: 'nails', name: 'The Nail Bar', count: servicesData.find((c) => c.id === 'nails')?.items.length || 8 },
    { id: 'waxing', name: 'Waxing & Threading', count: servicesData.find((c) => c.id === 'waxing')?.items.length || 8 },
    { id: 'body', name: 'Spa Massages', count: servicesData.find((c) => c.id === 'body')?.items.length || 6 },
    { id: 'makeup', name: 'Occasion Dressing', count: servicesData.find((c) => c.id === 'makeup')?.items.length || 6 },
  ];

  // Filtered categories and their items
  const displayedCategories = useMemo(() => {
    return servicesData
      .filter((cat) => {
        // Department level filtering
        if (mainDepartment === 'hair') {
          return cat.id === 'hair';
        }
        if (mainDepartment === 'beauty') {
          if (cat.id === 'hair') return false;
          if (subCategory !== 'all') {
            return cat.id === subCategory;
          }
          return true;
        }
        return true;
      })
      .map((cat) => {
        let items = cat.items;

        // Subcategory filter for hair
        if (cat.id === 'hair' && subCategory !== 'all') {
          items = items.filter((item) => item.subCategory === subCategory);
        }

        // Live search filter
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          items = items.filter(
            (item) =>
              item.name.toLowerCase().includes(q) ||
              item.description?.toLowerCase().includes(q) ||
              item.features?.some((f) => f.toLowerCase().includes(q))
          );
        }

        return { ...cat, items };
      })
      .filter((cat) => cat.items.length > 0);
  }, [mainDepartment, subCategory, searchQuery]);

  // Total count of currently shown services
  const totalServicesCount = useMemo(() => {
    return displayedCategories.reduce((acc, cat) => acc + cat.items.length, 0);
  }, [displayedCategories]);

  // Jump to department section
  const scrollToDepartment = (catId: string) => {
    if (mainDepartment !== 'all') {
      if (catId === 'hair' && mainDepartment !== 'hair') {
        setMainDepartment('hair');
      } else if (catId !== 'hair' && mainDepartment !== 'beauty') {
        setMainDepartment('beauty');
      }
    }
    setTimeout(() => {
      const target = document.getElementById(`price-group-${catId}`);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 50);
  };

  return (
    <div className="pt-20 sm:pt-24 min-h-screen bg-white text-black overflow-x-hidden">
      
      {/* 1. Page Hero Banner (Haute Minimalist Black & White) */}
      <section className="py-14 sm:py-20 bg-black text-white border-b border-neutral-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl">
            <p className="text-[10px] sm:text-xs uppercase tracking-[0.3em] text-neutral-400 font-semibold mb-3">
              Official Service Menu & Repertoire
            </p>
            <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl font-normal text-white mb-4 tracking-tight leading-tight">
              Hair & Beauty Services
            </h1>
            <p className="text-neutral-400 text-xs sm:text-base font-light leading-relaxed max-w-2xl tracking-wide">
              Explore our complete repertoire across hair design, restorative colour, French Sothys Paris facials, The Nail Bar, and occasion dressing.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-16">

        {/* 2. Primary Customer Department Selector: Hair vs Beauty */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex p-1.5 bg-neutral-100 rounded-full border border-neutral-200 shadow-sm max-w-md w-full">
            <button
              onClick={() => {
                setMainDepartment('all');
                setSubCategory('all');
              }}
              className={`flex-1 py-3 px-3 rounded-full text-xs uppercase tracking-widest font-semibold transition-all ${
                mainDepartment === 'all'
                  ? 'bg-black text-white shadow'
                  : 'text-neutral-600 hover:text-black hover:bg-white/60'
              }`}
            >
              All
            </button>
            <button
              onClick={() => {
                setMainDepartment('hair');
                setSubCategory('all');
              }}
              className={`flex-1 py-3 px-4 rounded-full text-xs uppercase tracking-widest font-semibold transition-all flex items-center justify-center gap-1.5 ${
                mainDepartment === 'hair'
                  ? 'bg-black text-white shadow'
                  : 'text-neutral-600 hover:text-black hover:bg-white/60'
              }`}
            >
              <Scissors className="w-3.5 h-3.5" />
              <span>Hair</span>
              <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded-full ${mainDepartment === 'hair' ? 'bg-neutral-800 text-neutral-300' : 'bg-neutral-200 text-neutral-600'}`}>
                50
              </span>
            </button>
            <button
              onClick={() => {
                setMainDepartment('beauty');
                setSubCategory('all');
              }}
              className={`flex-1 py-3 px-4 rounded-full text-xs uppercase tracking-widest font-semibold transition-all flex items-center justify-center gap-1.5 ${
                mainDepartment === 'beauty'
                  ? 'bg-black text-white shadow'
                  : 'text-neutral-600 hover:text-black hover:bg-white/60'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Beauty</span>
              <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded-full ${mainDepartment === 'beauty' ? 'bg-neutral-800 text-neutral-300' : 'bg-neutral-200 text-neutral-600'}`}>
                46
              </span>
            </button>
          </div>
        </div>

        {/* 3. Subcategory Filter Pills (Dependent on Selected Department) */}
        {mainDepartment === 'hair' && (
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-3 justify-start sm:justify-center mb-8">
            <span className="text-[10px] uppercase tracking-wider text-neutral-400 font-semibold mr-1 flex-shrink-0">
              Hair Category:
            </span>
            {hairSubCategories.map((sub) => (
              <button
                key={sub.id}
                onClick={() => setSubCategory(sub.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs whitespace-nowrap transition-all font-medium ${
                  subCategory === sub.id
                    ? 'bg-black text-white shadow-sm'
                    : 'bg-neutral-100 text-neutral-700 hover:text-black hover:bg-neutral-200 border border-neutral-200'
                }`}
              >
                {sub.label}
              </button>
            ))}
          </div>
        )}

        {mainDepartment === 'beauty' && (
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-3 justify-start sm:justify-center mb-8">
            <span className="text-[10px] uppercase tracking-wider text-neutral-400 font-semibold mr-1 flex-shrink-0">
              Beauty Category:
            </span>
            {beautySubCategories.map((sub) => (
              <button
                key={sub.id}
                onClick={() => setSubCategory(sub.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs whitespace-nowrap transition-all font-medium ${
                  subCategory === sub.id
                    ? 'bg-black text-white shadow-sm'
                    : 'bg-neutral-100 text-neutral-700 hover:text-black hover:bg-neutral-200 border border-neutral-200'
                }`}
              >
                {sub.label}
              </button>
            ))}
          </div>
        )}

        {/* 4. Search Bar & Count Info Row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8">
          <div className="relative w-full sm:w-80">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search services (e.g. cut, sothys, manicure)..."
              className="w-full pl-9 pr-8 py-2 text-xs rounded-full bg-white border border-neutral-300 text-black placeholder-neutral-400 focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition-all shadow-sm"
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

          <p className="text-xs uppercase tracking-widest text-neutral-500 font-mono" aria-live="polite">
            {totalServicesCount} {totalServicesCount === 1 ? 'service' : 'services'} available
          </p>
        </div>

        {/* 5. Jump Navigation: Browse the Complete Repertoire (When 'All' is selected) */}
        {!searchQuery.trim() && mainDepartment === 'all' && (
          <nav className="mb-12 bg-neutral-50 rounded-2xl p-6 sm:p-8 border border-neutral-200" aria-label="Jump to a department">
            <div className="mb-6">
              <p className="text-[10px] uppercase tracking-[0.25em] text-neutral-500 font-semibold mb-1">
                Browse the complete menu
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl text-black font-normal tracking-tight">
                Choose a department or scroll through below.
              </h2>
            </div>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {departmentNavItems.map((item) => (
                <a
                  key={item.id}
                  href={`#price-group-${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToDepartment(item.id);
                  }}
                  className="p-4 rounded-xl border border-neutral-200 bg-white hover:bg-black hover:text-white hover:border-black transition-all group flex flex-col justify-between"
                >
                  <strong className="font-serif text-sm sm:text-base text-black group-hover:text-white transition-colors block leading-snug">
                    {item.name}
                  </strong>
                  <span className="text-[11px] text-neutral-500 group-hover:text-neutral-300 transition-colors mt-3 font-mono">
                    {item.count} services →
                  </span>
                </a>
              ))}
            </div>
          </nav>
        )}

        {/* 6. The Services Tables (Structured like salonnayana.com/prices in Black & White) */}
        {displayedCategories.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl border border-neutral-200 p-8 shadow-sm">
            <p className="font-serif text-xl text-black mb-2">No services match your search</p>
            <p className="text-xs text-neutral-500 mb-5">Try clearing your search term or selecting another category.</p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSubCategory('all');
                setMainDepartment('all');
              }}
              className="px-6 py-2.5 rounded-full bg-black hover:bg-neutral-800 text-white text-xs font-semibold uppercase tracking-widest shadow-sm transition-all"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="space-y-16">
            {displayedCategories.map((category) => (
              <section
                key={category.id}
                id={`price-group-${category.id}`}
                className="scroll-mt-28 space-y-8"
              >
                
                {/* Department Header */}
                <div className="border-b-2 border-black pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.25em] text-neutral-500 font-semibold block mb-1">
                      Salon Department
                    </span>
                    <h2 className="font-serif text-3xl sm:text-4xl text-black font-normal tracking-tight">
                      {category.title}
                    </h2>
                    <p className="font-serif italic text-neutral-500 text-sm mt-1">
                      {category.subtitle}
                    </p>
                  </div>
                  <span className="text-xs font-mono text-neutral-500 uppercase tracking-widest flex-shrink-0">
                    {category.items.length} {category.items.length === 1 ? 'service' : 'services'}
                  </span>
                </div>

                {/* Subgroups & Tables */}
                {category.id === 'hair' && !searchQuery.trim() && subCategory === 'all' ? (
                  /* Hair Subgroups (Ladies Cuts, Kids, Gents, Colour, Oway, Smoothing, Treatments) */
                  <div className="space-y-10">
                    {hairSubCategories
                      .filter((s) => s.id !== 'all')
                      .map((sub) => {
                        const subItems = category.items.filter((item) => item.subCategory === sub.id);
                        if (subItems.length === 0) return null;

                        return (
                          <div key={sub.id} className="space-y-3">
                            <h3 className="font-serif text-lg sm:text-xl font-medium text-black pb-2 border-b border-neutral-200 flex items-center justify-between">
                              <span>{sub.label}</span>
                              <span className="text-xs font-mono text-neutral-500 font-normal">
                                {subItems.length} {subItems.length === 1 ? 'service' : 'services'}
                              </span>
                            </h3>

                            {/* Minimalist Price Table Wrap */}
                            <div className="overflow-hidden border border-neutral-200 rounded-xl bg-white shadow-sm">
                              <table className="w-full text-left border-collapse">
                                <thead>
                                  <tr className="bg-neutral-50 text-[11px] uppercase tracking-wider text-neutral-500 border-b border-neutral-200">
                                    <th scope="col" className="py-3 px-5 sm:px-6 font-semibold">Service</th>
                                    <th scope="col" className="py-3 px-5 sm:px-6 font-semibold text-right">Estimated Duration</th>
                                  </tr>
                                </thead>
                                <tbody className="divide-y divide-neutral-100">
                                  {subItems.map((service) => (
                                    <tr
                                      key={service.id}
                                      className="hover:bg-neutral-50 transition-colors group"
                                    >
                                      <td className="py-3.5 px-5 sm:px-6">
                                        <span className="font-serif text-base sm:text-lg text-black group-hover:text-neutral-600 transition-colors font-normal leading-snug">
                                          {service.name}
                                        </span>
                                      </td>
                                      <td className="py-3.5 px-5 sm:px-6 text-right whitespace-nowrap">
                                        <span className="text-xs text-neutral-500 font-mono">
                                          {service.duration || 'Consultation'}
                                        </span>
                                      </td>
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                            </div>
                          </div>
                        );
                      })}
                  </div>
                ) : (
                  /* Direct Clean Table for specific category or search */
                  <div className="overflow-hidden border border-neutral-200 rounded-xl bg-white shadow-sm">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-neutral-50 text-[11px] uppercase tracking-wider text-neutral-500 border-b border-neutral-200">
                          <th scope="col" className="py-3 px-5 sm:px-6 font-semibold">Service</th>
                          <th scope="col" className="py-3 px-5 sm:px-6 font-semibold text-right">Estimated Duration</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-neutral-100">
                        {category.items.map((service) => (
                          <tr
                            key={service.id}
                            className="hover:bg-neutral-50 transition-colors group"
                          >
                            <td className="py-3.5 px-5 sm:px-6">
                              <span className="font-serif text-base sm:text-lg text-black group-hover:text-neutral-600 transition-colors font-normal leading-snug">
                                {service.name}
                              </span>
                            </td>
                            <td className="py-3.5 px-5 sm:px-6 text-right whitespace-nowrap">
                              <span className="text-xs text-neutral-500 font-mono">
                                {service.duration || 'Consultation'}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

              </section>
            ))}
          </div>
        )}

        {/* 7. Service Notice Box */}
        <div className="bg-neutral-50 border border-neutral-200 rounded-2xl p-6 sm:p-8 mt-16 mb-12">
          <strong className="block text-xs uppercase tracking-widest font-semibold text-black mb-2">
            Service & Appointment Information
          </strong>
          <p className="text-xs text-neutral-600 leading-relaxed font-light">
            All services across our 15+ branches follow strict hospital-grade sterilization protocols. Tools undergo multi-stage ultrasonic and autoclave processing, and we exclusively apply original certified imports from Keune, OWAY Organic, L'Oréal, and French Sothys Paris. Pricing and duration may vary according to hair length, density, technique, product volume, or customized requests. Please discuss specific requirements with your stylist during the initial consultation.
          </p>
        </div>

      </div>

      {/* 8. Bottom Appointment Booking Section */}
      <section className="py-16 sm:py-24 bg-black text-white text-center border-t border-neutral-800">
        <div className="max-w-4xl mx-auto px-4">
          <div className="inline-flex items-center gap-2 text-[10px] sm:text-xs uppercase tracking-[0.25em] text-neutral-400 font-medium mb-3">
            <Shield className="w-3.5 h-3.5 text-neutral-300 flex-shrink-0" />
            <span>Certified Safety & Luxury Formulations</span>
          </div>
          <h3 className="font-serif text-2xl sm:text-4xl text-white font-normal mb-3 sm:mb-4 tracking-tight">
            Reserve Your Appointment
          </h3>
          <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed max-w-2xl mx-auto mb-8 px-2 font-light">
            Book directly with our master stylists and certified therapists across Colombo, Kandy, Negombo, and our island-wide salon network.
          </p>
          <button
            onClick={() => onOpenBooking()}
            className="inline-flex items-center justify-center px-8 py-3.5 rounded-full bg-white text-black font-semibold text-xs uppercase tracking-widest hover:bg-neutral-200 transition-all shadow-md active:scale-95"
          >
            Reserve Your Appointment Now
          </button>
        </div>
      </section>

    </div>
  );
};
