import React from 'react';
import { Phone, MessageCircle, Calendar } from 'lucide-react';

interface MobileBookingBarProps {
  onOpenBooking: () => void;
}

export const MobileBookingBar: React.FC<MobileBookingBarProps> = ({ onOpenBooking }) => {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-30 bg-[#FAF7F2]/95 backdrop-blur-md border-t border-gold/30 px-3 pt-2 pb-[calc(env(safe-area-inset-bottom,0px)+0.6rem)] shadow-[0_-8px_30px_rgba(0,0,0,0.12)] lg:hidden">
      <div className="grid grid-cols-3 gap-2 max-w-md mx-auto">
        
        {/* Call Button */}
        <a
          href="tel:+94112682981"
          className="flex flex-col items-center justify-center py-2 px-2 rounded-xl bg-white border border-gold/25 text-charcoal hover:bg-gold/10 active:scale-95 transition-all text-center"
          aria-label="Call Flagship Salon"
        >
          <Phone className="w-4 h-4 text-burgundy mb-1 flex-shrink-0" />
          <span className="text-[10px] font-semibold uppercase tracking-wider">Call Now</span>
        </a>

        {/* WhatsApp Button */}
        <a
          href="https://wa.me/94777123456?text=Hello%20Ramani%20Fernando%20Salons,%20I%20would%20like%20to%20book%20an%20appointment"
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center py-2 px-2 rounded-xl bg-emerald-600 text-white shadow-sm hover:bg-emerald-700 active:scale-95 transition-all text-center"
          aria-label="WhatsApp Us"
        >
          <MessageCircle className="w-4 h-4 text-white mb-1 flex-shrink-0" />
          <span className="text-[10px] font-semibold uppercase tracking-wider">WhatsApp</span>
        </a>

        {/* Book Button */}
        <button
          onClick={onOpenBooking}
          className="flex flex-col items-center justify-center py-2 px-2 rounded-xl bg-burgundy text-white border border-gold shadow-sm hover:bg-burgundy-800 active:scale-95 transition-all text-center"
          aria-label="Book Appointment"
        >
          <Calendar className="w-4 h-4 text-gold mb-1 flex-shrink-0" />
          <span className="text-[10px] font-semibold uppercase tracking-wider text-gold-light">Book</span>
        </button>

      </div>
    </div>
  );
};
