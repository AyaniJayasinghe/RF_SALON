import React from 'react';
import { galleryData } from '../data/galleryData';
import { GalleryItem } from '../types';
import { Maximize2 } from 'lucide-react';

interface GalleryPageProps {
  onOpenLightbox: (item: GalleryItem) => void;
}

export const GalleryPage: React.FC<GalleryPageProps> = ({ onOpenLightbox }) => {
  return (
    <div className="pt-20 sm:pt-24 min-h-screen bg-white overflow-x-hidden">

      {/* Header */}
      <section className="py-14 sm:py-20 bg-[#0D0D0D] text-white text-center relative overflow-hidden border-b border-white/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
          <span className="text-[10px] sm:text-xs uppercase tracking-[0.2em] sm:tracking-[0.25em] text-white/80 font-semibold block mb-2">
            The Visual Archive
          </span>
          <h1 className="font-heading text-3xl sm:text-5xl md:text-6xl text-white mb-3 sm:mb-4 break-words">
            Editorial Gallery
          </h1>
          <p className="text-white/80 text-xs sm:text-base max-w-2xl mx-auto font-light leading-relaxed px-2">
            A curated collection of beautiful moments, creative expression and timeless artistry. Explore the hairstyles, bridal looks and beauty experiences that reflect the world of Ramani Fernando.
          </p>
        </div>
      </section>

      {/* Pure Editorial Photography Grid (No wording clutter, pure visual focus) */}
      <section className="py-12 sm:py-16 bg-[#FAFAFA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {galleryData.map((item) => (
              <div
                key={item.id}
                onClick={() => onOpenLightbox(item)}
                className="group relative aspect-[3/4] sm:aspect-[4/5] rounded-2xl sm:rounded-3xl overflow-hidden bg-neutral-100 border border-black/10 shadow-sm cursor-pointer transition-all duration-500 hover:-translate-y-1.5 hover:shadow-xl"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                  loading="lazy"
                />
                
                {/* Subtle hover overlay and expand icon */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-colors duration-300" />
                
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 bg-black/60 backdrop-blur-md p-2.5 rounded-full text-white transition-all duration-300 border border-white/20 transform scale-90 group-hover:scale-100">
                  <Maximize2 className="w-4 h-4" />
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

    </div>
  );
};

export default GalleryPage;
