import React, { useState } from 'react';
import { SectionHeading } from '../components/SectionHeading';
import { galleryData } from '../data/galleryData';
import { GalleryItem } from '../types';
import { ExternalLink, Sparkles } from 'lucide-react';

interface GalleryPageProps {
  onOpenLightbox: (item: GalleryItem) => void;
}

export const GalleryPage: React.FC<GalleryPageProps> = ({ onOpenLightbox }) => {
  const [activeFilter, setActiveFilter] = useState<'all' | 'hair' | 'makeup' | 'nails' | 'beauty' | 'salon' | 'events'>('all');

  const filteredItems = activeFilter === 'all'
    ? galleryData
    : galleryData.filter((i) => i.category === activeFilter);

  const filterTabs = [
    { id: 'all', label: 'All Portfolios' },
    { id: 'hair', label: 'Haute Hair & Cuts' },
    { id: 'makeup', label: 'Bridal & Makeup' },
    { id: 'nails', label: 'The Nail Lounge' },
    { id: 'beauty', label: 'Skin Aesthetics' },
    { id: 'salon', label: 'Luxury Salons' },
    { id: 'events', label: 'Fashion Runways' },
  ];

  return (
    <div className="pt-20 sm:pt-24 min-h-screen bg-[#FAF7F2] overflow-x-hidden">
      
      {/* Header */}
      <section className="py-14 sm:py-20 bg-burgundy text-white text-center relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
          <span className="text-[10px] sm:text-xs uppercase tracking-[0.2em] sm:tracking-[0.25em] text-gold-light font-semibold block mb-2">
            The Visual Archive
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl font-normal text-white mb-3 sm:mb-4 break-words">
            Haute Editorial Gallery
          </h1>
          <p className="text-white/80 text-xs sm:text-base max-w-2xl mx-auto font-light leading-relaxed px-2">
            Witness the elegance, precision cuts, and bridal transformations captured across our flagship salons and high-fashion runways.
          </p>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="py-3 sm:py-5 bg-white border-b border-gold/20 sticky top-14 sm:top-20 z-20 shadow-sm">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex items-center justify-start sm:justify-center overflow-x-auto gap-2 py-1 no-scrollbar">
            {filterTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveFilter(tab.id as any)}
                className={`px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-[11px] sm:text-xs uppercase tracking-wider font-semibold whitespace-nowrap transition-all ${
                  activeFilter === tab.id
                    ? 'bg-burgundy text-white border border-gold shadow-md'
                    : 'bg-[#FAF7F2] text-charcoal/75 hover:bg-rose-light hover:text-burgundy border border-gold/20'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Masonry / Editorial Grid */}
      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                onClick={() => onOpenLightbox(item)}
                className="group bg-white rounded-2xl sm:rounded-3xl overflow-hidden border border-gold/25 shadow-luxury cursor-pointer transition-all duration-500 hover:-translate-y-1.5 hover:shadow-luxury-hover flex flex-col justify-between"
              >
                <div className="relative h-64 sm:h-80 overflow-hidden bg-black/10">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-70 group-hover:opacity-90 transition-opacity" />

                  <div className="absolute top-4 right-4 bg-black/40 backdrop-blur-md p-2 rounded-full text-white/80 group-hover:text-gold border border-white/20">
                    <ExternalLink className="w-4 h-4" />
                  </div>

                  <div className="absolute bottom-4 left-5 right-5 text-white">
                    <span className="text-[9px] uppercase tracking-[0.25em] text-gold-light font-semibold block mb-1">
                      {item.category.toUpperCase()}
                    </span>
                    <h3 className="font-serif text-xl font-normal leading-snug">
                      {item.title}
                    </h3>
                  </div>
                </div>

                <div className="p-5 bg-white">
                  <p className="text-xs text-charcoal/70 line-clamp-2 leading-relaxed mb-3">
                    {item.description}
                  </p>
                  {item.tags && (
                    <div className="flex flex-wrap gap-1.5 pt-1 border-t border-gray-100">
                      {item.tags.map((tag) => (
                        <span key={tag} className="text-[10px] text-charcoal/60 bg-[#FAF7F2] px-2 py-0.5 rounded-full border border-gold/15">
                          #{tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

    </div>
  );
};
