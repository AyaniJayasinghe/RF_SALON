import React, { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { GalleryItem } from '../types';

interface LightboxProps {
  item: GalleryItem | null;
  items: GalleryItem[];
  onClose: () => void;
  onNavigate: (newItem: GalleryItem) => void;
}

export const Lightbox: React.FC<LightboxProps> = ({
  item,
  items,
  onClose,
  onNavigate,
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!item) return;
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [item]);

  if (!item) return null;

  const currentIndex = items.findIndex((i) => i.id === item.id);

  const handlePrev = () => {
    const prevIndex = (currentIndex - 1 + items.length) % items.length;
    onNavigate(items[prevIndex]);
  };

  const handleNext = () => {
    const nextIndex = (currentIndex + 1) % items.length;
    onNavigate(items[nextIndex]);
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#181519]/95 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 md:p-10 animate-fade-in">
      
      {/* Close Button */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 sm:top-6 sm:right-6 z-50 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 p-2 sm:p-2.5 rounded-full transition-all active:scale-95"
        aria-label="Close Lightbox"
      >
        <X className="w-5 h-5 sm:w-6 sm:h-6 text-gold" />
      </button>

      {/* Prev Button */}
      <button
        onClick={handlePrev}
        className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 z-50 text-white/80 hover:text-gold bg-black/50 hover:bg-black/80 p-2 sm:p-3 rounded-full border border-white/20 transition-all active:scale-95"
        aria-label="Previous Image"
      >
        <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
      </button>

      {/* Next Button */}
      <button
        onClick={handleNext}
        className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 z-50 text-white/80 hover:text-gold bg-black/50 hover:bg-black/80 p-2 sm:p-3 rounded-full border border-white/20 transition-all active:scale-95"
        aria-label="Next Image"
      >
        <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
      </button>

      {/* Main Image Box */}
      <div className="max-w-4xl max-h-[90vh] flex flex-col items-center bg-[#252126] border border-gold/30 rounded-2xl overflow-hidden shadow-2xl w-full">
        <div className="relative overflow-hidden w-full max-h-[55vh] sm:max-h-[65vh] flex items-center justify-center bg-black/70">
          <img
            src={item.image}
            alt={item.title}
            className="max-h-[55vh] sm:max-h-[65vh] w-auto object-contain transition-transform duration-500 hover:scale-105"
          />
        </div>

        <div className="p-4 sm:p-6 text-center w-full bg-[#1F1B20] border-t border-gold/20 overflow-y-auto">
          <div className="flex items-center justify-center gap-2 mb-1.5">
            <span className="text-[9px] uppercase tracking-[0.25em] text-gold-light bg-gold/10 px-2.5 py-0.5 rounded-full border border-gold/20 font-semibold">
              {item.category.toUpperCase()}
            </span>
          </div>

          <h3 className="font-serif text-lg sm:text-2xl text-white font-normal mb-1">
            {item.title}
          </h3>

          <p className="text-white/70 text-xs sm:text-sm max-w-xl mx-auto mb-2 font-light">
            {item.description}
          </p>

          {item.tags && (
            <div className="flex flex-wrap justify-center gap-1.5">
              {item.tags.map((tag) => (
                <span key={tag} className="text-[9px] sm:text-[10px] text-white/50 tracking-wider flex items-center gap-1">
                  <Sparkles className="w-2 h-2 text-gold" />
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

    </div>
  );
};
