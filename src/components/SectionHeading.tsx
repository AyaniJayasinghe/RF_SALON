import React from 'react';

interface SectionHeadingProps {
  badge?: string;
  title: string;
  subtitle?: string;
  align?: 'center' | 'left';
  light?: boolean;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  badge,
  title,
  subtitle,
  align = 'center',
  light = false,
}) => {
  return (
    <div className={`mb-8 sm:mb-12 md:mb-16 ${align === 'center' ? 'text-center' : 'text-left'}`}>
      {badge && (
        <span className={`inline-block text-[10px] sm:text-xs uppercase tracking-[0.2em] sm:tracking-[0.25em] font-semibold px-3 py-1 rounded-full mb-2.5 sm:mb-3 border ${
          light 
            ? 'text-gold-light border-gold-light/30 bg-gold-light/10' 
            : 'text-burgundy border-burgundy/20 bg-burgundy/5'
        }`}>
          {badge}
        </span>
      )}
      
      <h2 className={`text-2xl sm:text-4xl md:text-5xl font-serif font-normal tracking-tight leading-tight break-words ${
        light ? 'text-white' : 'text-charcoal'
      }`}>
        {title}
      </h2>

      {/* Subtle Champagne Gold Accent Line */}
      <div className={`mt-3 sm:mt-4 mb-3 sm:mb-4 flex items-center ${align === 'center' ? 'justify-center' : 'justify-start'}`}>
        <div className="w-8 sm:w-12 h-[2px] bg-gold" />
        <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rotate-45 bg-gold mx-2" />
        <div className="w-8 sm:w-12 h-[2px] bg-gold" />
      </div>

      {subtitle && (
        <p className={`text-xs sm:text-base md:text-lg max-w-2xl font-light leading-relaxed ${
          align === 'center' ? 'mx-auto' : ''
        } ${light ? 'text-white/80' : 'text-charcoal/70'}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
};
