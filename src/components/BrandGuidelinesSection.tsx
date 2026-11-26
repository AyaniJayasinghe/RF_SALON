import React, { useState } from 'react';
import { Sparkles, Copy, Check, Palette, Type } from 'lucide-react';

interface ColorSwatch {
  name: string;
  hex: string;
  description: string;
  textColor: string;
  borderColor?: string;
  category: 'primary' | 'secondary';
}

export const BrandGuidelinesSection: React.FC = () => {
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  const copyToClipboard = (hex: string) => {
    navigator.clipboard.writeText(hex);
    setCopiedHex(hex);
    setTimeout(() => setCopiedHex(null), 2000);
  };

  const primaryColors: ColorSwatch[] = [
    {
      name: 'Obsidian Black',
      hex: '#0D0D0D',
      description: 'A rich, almost-black tone that brings depth, sophistication and a strong contemporary presence.',
      textColor: '#FFFFFF',
      category: 'primary',
    },
    {
      name: 'Pure White',
      hex: '#FFFFFF',
      description: 'A clean, timeless neutral that creates clarity, openness and balance within the identity.',
      textColor: '#0D0D0D',
      borderColor: '#CBC7B6',
      category: 'primary',
    },
    {
      name: 'Refined Charcoal',
      hex: '#343333',
      description: 'A refined dark neutral that feels softer than black while maintaining a sophisticated, understated character.',
      textColor: '#FFFFFF',
      category: 'primary',
    },
    {
      name: 'Warm Stone',
      hex: '#CBC7B6',
      description: 'A soft, muted beige with warm undertones that adds warmth, elegance and a sense of understated luxury.',
      textColor: '#0D0D0D',
      category: 'primary',
    },
  ];

  const secondaryColors: ColorSwatch[] = [
    {
      name: 'Heritage Burgundy',
      hex: '#58171F',
      description: 'A rich, sophisticated burgundy that brings depth, confidence and a sense of timeless elegance to the palette.',
      textColor: '#FFFFFF',
      category: 'secondary',
    },
    {
      name: 'Warm Ivory',
      hex: '#F5EFE3',
      description: 'A delicate off-white with warm undertones that creates a feeling of lightness, comfort and understated refinement.',
      textColor: '#0D0D0D',
      borderColor: '#CBC7B6',
      category: 'secondary',
    },
    {
      name: 'Dusty Rose',
      hex: '#C7A8A2',
      description: 'A muted, sophisticated rose with warm neutral undertones, adding softness, femininity and a contemporary sense of refinement.',
      textColor: '#0D0D0D',
      category: 'secondary',
    },
    {
      name: 'Muted Sage',
      hex: '#A6A275',
      description: 'A soft, earthy green with warm olive undertones that brings a natural, sophisticated and quietly elegant quality.',
      textColor: '#0D0D0D',
      category: 'secondary',
    },
    {
      name: 'Soft Blue Grey',
      hex: '#ACB5BD',
      description: 'A cool, muted neutral that introduces softness and balance while giving the identity a fresh, contemporary feel.',
      textColor: '#0D0D0D',
      category: 'secondary',
    },
  ];

  return (
    <div className="space-y-16 sm:space-y-24 py-8">
      
      {/* ======================================================== */}
      {/* 1. TYPOGRAPHY SYSTEM (Gotham, Work Sans, Alex Brush, Playfair) */}
      {/* ======================================================== */}
      <div className="bg-[#E7E2D5] rounded-3xl p-6 sm:p-10 md:p-12 border border-[#CBC7B6] shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-8 pb-4 border-b border-[#CBC7B6]/60">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.25em] text-[#58171F] font-semibold mb-1">
              <Type className="w-3.5 h-3.5 text-[#58171F]" />
              <span>SYSTEM | TYPOGRAPHY</span>
            </div>
            <h3 className="font-serif text-2xl sm:text-4xl text-[#0D0D0D] font-normal">
              Brand Typography Hierarchy
            </h3>
          </div>
          <span className="text-xs text-[#343333]/70 font-work max-w-sm">
            Carefully curated type pairings that balance contemporary geometry, editorial elegance, and human intimacy.
          </span>
        </div>

        {/* Specimen Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Left Column: Official Statements */}
          <div className="lg:col-span-6 space-y-6">
            <div className="bg-white/80 backdrop-blur-sm p-6 sm:p-8 rounded-2xl border border-[#CBC7B6]/50">
              <span className="text-[10px] uppercase tracking-[0.2em] text-[#58171F] font-semibold block mb-2 font-work">
                Primary Brand Statement
              </span>
              <h4 className="font-gotham text-3xl sm:text-4xl md:text-5xl font-bold text-[#0D0D0D] leading-[1.1] mb-6">
                Part of Your Story, Since 1976
              </h4>

              <div className="space-y-5 pt-4 border-t border-[#CBC7B6]/40">
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-[#343333]/60 font-work block mb-1">
                    Work Sans Specimen
                  </span>
                  <p className="font-work text-base sm:text-lg text-[#0D0D0D] leading-relaxed">
                    Created for the woman who carries her{' '}
                    <em className="font-semibold not-italic text-[#58171F]">confidence with grace</em>
                    , her style with intention, and her individuality with ease.
                  </p>
                </div>

                <div>
                  <span className="text-[10px] uppercase tracking-wider text-[#343333]/60 font-work block mb-1">
                    Playfair Display + Alex Brush Specimen
                  </span>
                  <p className="font-serif text-base sm:text-lg text-[#0D0D0D] leading-relaxed">
                    Created for the woman who carries her{' '}
                    <span className="font-script text-2xl sm:text-3xl text-[#58171F] px-1 font-normal">
                      confidence with grace
                    </span>
                    , her style with intention, and her individuality with ease.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: The 4 Official Typefaces */}
          <div className="lg:col-span-6 space-y-4">
            
            {/* Gotham */}
            <div className="p-4 sm:p-5 rounded-2xl bg-white border border-[#CBC7B6]/50 shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <span className="font-gotham text-xl font-bold text-[#0D0D0D]">Gotham</span>
                <span className="text-[10px] uppercase tracking-wider bg-[#0D0D0D] text-white px-2 py-0.5 rounded font-work">
                  Headline & Identity
                </span>
              </div>
              <div className="flex flex-wrap gap-4 text-xs text-[#343333] font-gotham pt-1">
                <span className="font-normal">Regular</span>
                <span className="italic">Italic</span>
                <span className="font-bold">Bold</span>
                <span className="font-black">Black</span>
              </div>
            </div>

            {/* Work Sans */}
            <div className="p-4 sm:p-5 rounded-2xl bg-white border border-[#CBC7B6]/50 shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <span className="font-work text-xl font-semibold text-[#0D0D0D]">Work Sans</span>
                <span className="text-[10px] uppercase tracking-wider bg-[#343333] text-white px-2 py-0.5 rounded font-work">
                  Editorial Body & Interface
                </span>
              </div>
              <div className="flex flex-wrap gap-4 text-xs text-[#343333] font-work pt-1">
                <span className="font-normal">Regular</span>
                <span className="italic">Italic</span>
                <span className="font-semibold">Semi-Bold</span>
                <span className="font-semibold italic">Semi-Bold Italic</span>
              </div>
            </div>

            {/* Alex Brush */}
            <div className="p-4 sm:p-5 rounded-2xl bg-white border border-[#CBC7B6]/50 shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <span className="font-script text-2xl text-[#58171F]">Alex Brush</span>
                <span className="text-[10px] uppercase tracking-wider bg-[#C7A8A2] text-[#0D0D0D] px-2 py-0.5 rounded font-work font-medium">
                  Calligraphic Script Accent
                </span>
              </div>
              <div className="text-sm text-[#343333] font-script pt-1">
                <span className="text-xl">Regular Signature Flourish</span>
              </div>
            </div>

            {/* Playfair Display */}
            <div className="p-4 sm:p-5 rounded-2xl bg-white border border-[#CBC7B6]/50 shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <span className="font-serif text-xl font-normal text-[#0D0D0D]">Playfair Display</span>
                <span className="text-[10px] uppercase tracking-wider bg-[#58171F] text-white px-2 py-0.5 rounded font-work">
                  Editorial Haute Serif
                </span>
              </div>
              <div className="flex flex-wrap gap-4 text-xs text-[#343333] font-serif pt-1">
                <span className="font-normal">Regular</span>
                <span className="italic">Italic</span>
                <span className="font-bold">Bold</span>
                <span className="font-black">Black</span>
              </div>
            </div>

          </div>

        </div>
      </div>

      {/* ======================================================== */}
      {/* 2. PRIMARY COLORS                                        */}
      {/* ======================================================== */}
      <div className="bg-[#E7E2D5] rounded-3xl p-6 sm:p-10 md:p-12 border border-[#CBC7B6] shadow-sm">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 sm:mb-10 pb-4 border-b border-[#CBC7B6]/60">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.25em] text-[#58171F] font-semibold mb-1">
              <Palette className="w-3.5 h-3.5 text-[#58171F]" />
              <span>SYSTEM | COLORS</span>
            </div>
            <h3 className="font-serif text-2xl sm:text-4xl text-[#0D0D0D] font-normal">
              Primary Colors
            </h3>
          </div>
          <p className="font-work text-xs sm:text-sm text-[#343333]/80 max-w-xl leading-relaxed">
            Each color in our palette represents a sense of strength, sophistication, and modern living.
            Together, they tell a story of refined spaces, thoughtful design, and timeless development.
          </p>
        </div>

        {/* 4 Primary Color Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {primaryColors.map((color) => (
            <div
              key={color.name}
              className="rounded-2xl overflow-hidden shadow-md flex flex-col border border-black/10 transition-transform duration-300 hover:scale-[1.02]"
              style={{
                backgroundColor: color.hex,
                borderColor: color.borderColor || 'transparent',
              }}
            >
              {/* Swatch Header: Headline Specimen */}
              <div className="p-6 sm:p-8 flex-1 min-h-[200px] flex flex-col justify-between">
                <div>
                  <h5
                    className="font-serif text-xl sm:text-2xl font-normal leading-tight"
                    style={{ color: color.textColor }}
                  >
                    Part of Your
                    <br />
                    Story,
                    <br />
                    Since 1976
                  </h5>
                </div>

                <div className="pt-6">
                  <button
                    onClick={() => copyToClipboard(color.hex)}
                    className="inline-flex items-center gap-1 text-[11px] font-mono font-medium px-2.5 py-1 rounded-full opacity-80 hover:opacity-100 transition-opacity"
                    style={{
                      backgroundColor: color.textColor === '#FFFFFF' ? 'rgba(255,255,255,0.15)' : 'rgba(0,0,0,0.08)',
                      color: color.textColor,
                    }}
                    title="Click to copy HEX"
                  >
                    <span>{color.hex}</span>
                    {copiedHex === color.hex ? (
                      <Check className="w-3 h-3 text-emerald-400" />
                    ) : (
                      <Copy className="w-3 h-3" />
                    )}
                  </button>
                </div>
              </div>

              {/* Swatch Footer: Name & Official Description */}
              <div
                className="p-5 border-t"
                style={{
                  backgroundColor: color.textColor === '#FFFFFF' ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)',
                  borderColor: color.textColor === '#FFFFFF' ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.08)',
                  color: color.textColor,
                }}
              >
                <span className="font-work font-bold text-xs uppercase tracking-wider block mb-1">
                  {color.name}
                </span>
                <p className="font-work text-[11px] leading-relaxed opacity-80">
                  {color.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ======================================================== */}
      {/* 3. SECONDARY COLORS                                      */}
      {/* ======================================================== */}
      <div className="bg-[#E7E2D5] rounded-3xl p-6 sm:p-10 md:p-12 border border-[#CBC7B6] shadow-sm">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 sm:mb-10 pb-4 border-b border-[#CBC7B6]/60">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.25em] text-[#58171F] font-semibold mb-1">
              <Sparkles className="w-3.5 h-3.5 text-[#58171F]" />
              <span>SYSTEM | COLORS</span>
            </div>
            <h3 className="font-serif text-2xl sm:text-4xl text-[#0D0D0D] font-normal">
              Secondary Colors
            </h3>
          </div>
          <p className="font-work text-xs sm:text-sm text-[#343333]/80 max-w-xl leading-relaxed">
            Secondary colours add depth and versatility to the Ramani Fernando identity. Use them selectively across campaigns, social media, backgrounds, and supporting graphics, while keeping the primary palette dominant.
          </p>
        </div>

        {/* 5 Secondary Color Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-5">
          {secondaryColors.map((color) => (
            <div
              key={color.name}
              className="rounded-2xl overflow-hidden shadow-md flex flex-col border border-black/10 transition-transform duration-300 hover:scale-[1.02]"
              style={{
                backgroundColor: color.hex,
                borderColor: color.borderColor || 'transparent',
              }}
            >
              {/* Swatch Header: Headline Specimen */}
              <div className="p-5 sm:p-6 flex-1 min-h-[190px] flex flex-col justify-between">
                <div>
                  <h5
                    className="font-serif text-lg sm:text-xl font-normal leading-tight"
                    style={{ color: color.textColor }}
                  >
                    Part of Your
                    <br />
                    Story,
                    <br />
                    Since 1976
                  </h5>
                </div>

                <div className="pt-4">
                  <button
                    onClick={() => copyToClipboard(color.hex)}
                    className="inline-flex items-center gap-1 text-[10px] font-mono font-medium px-2 py-0.5 rounded-full opacity-80 hover:opacity-100 transition-opacity"
                    style={{
                      backgroundColor: color.textColor === '#FFFFFF' ? 'rgba(255,255,255,0.18)' : 'rgba(0,0,0,0.08)',
                      color: color.textColor,
                    }}
                    title="Click to copy HEX"
                  >
                    <span>{color.hex}</span>
                    {copiedHex === color.hex ? (
                      <Check className="w-3 h-3 text-emerald-400" />
                    ) : (
                      <Copy className="w-3 h-3" />
                    )}
                  </button>
                </div>
              </div>

              {/* Swatch Footer: Name & Official Description */}
              <div
                className="p-4 border-t"
                style={{
                  backgroundColor: color.textColor === '#FFFFFF' ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.04)',
                  borderColor: color.textColor === '#FFFFFF' ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.08)',
                  color: color.textColor,
                }}
              >
                <span className="font-work font-bold text-xs uppercase tracking-wider block mb-1">
                  {color.name}
                </span>
                <p className="font-work text-[10px] leading-relaxed opacity-80">
                  {color.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
