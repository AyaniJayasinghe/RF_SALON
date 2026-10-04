import React from 'react';
import { SectionHeading } from '../components/SectionHeading';
import { Award, GraduationCap, Sparkles, Check, Heart, ShieldCheck, ArrowRight } from 'lucide-react';

interface AboutPageProps {
  onNavigate: (page: string) => void;
  onOpenBooking: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate, onOpenBooking }) => {
  return (
    <div className="pt-20 sm:pt-24 min-h-screen bg-[#FAF7F2] overflow-x-hidden">
      
      {/* Editorial Banner */}
      <section className="relative py-14 sm:py-20 bg-burgundy text-white overflow-hidden">
        <div className="absolute inset-0 opacity-15">
          <img
            src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=2000&q=80"
            alt="About Background"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 text-center">
          <span className="text-[10px] sm:text-xs uppercase tracking-[0.2em] sm:tracking-[0.25em] text-gold-light font-semibold block mb-2 sm:mb-3">
            Since 1976 • Over Four Decades of Grace
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl font-normal leading-tight text-white mb-4 sm:mb-6 break-words">
            The Story Behind Sri Lanka’s Defining Hair & Beauty Icon
          </h1>
          <p className="text-xs sm:text-base md:text-lg text-white/80 font-light max-w-2xl mx-auto leading-relaxed px-2">
            From an intimate studio in Colombo to an internationally accredited network of 15+ salons and an academy, discover how Ramani Fernando redefined modern elegance in Sri Lanka.
          </p>
        </div>
      </section>

      {/* Founder Legacy & Story */}
      <section className="py-14 sm:py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center">
            
            <div className="lg:col-span-6 relative">
              <div className="rounded-2xl sm:rounded-3xl overflow-hidden border-2 border-gold/30 shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1200&q=80"
                  alt="Ramani Fernando Founder Legacy"
                  className="w-full h-72 sm:h-96 md:h-[500px] object-cover"
                />
              </div>
              <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-6 sm:left-6 bg-[#FAF7F2] p-4 sm:p-6 rounded-xl sm:rounded-2xl border border-gold/40 shadow-xl sm:max-w-xs">
                <span className="text-[10px] sm:text-xs uppercase tracking-widest text-burgundy font-semibold block mb-1">
                  Pioneering Vision
                </span>
                <p className="font-serif text-base sm:text-lg leading-tight text-charcoal">
                  "Every woman possesses an innate beauty. Our mission is to illuminate it with precision and care."
                </p>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <SectionHeading
                badge="The Founder's Journey"
                title="A Vision Born of Passion & International Mastery"
                align="left"
              />

              <p className="text-charcoal/80 text-sm sm:text-base leading-relaxed">
                Ramani Fernando began her journey with advanced qualifications in the United Kingdom at the world's most prestigious hairdressing academies. Returning to Sri Lanka with high-fashion expertise, she established her first boutique salon, immediately setting a new benchmark for salon artistry on the island.
              </p>

              <p className="text-charcoal/80 text-sm sm:text-base leading-relaxed">
                Over the decades, Ramani Fernando Salons has grown to become Sri Lanka’s premier salon group, trusted by generations of high-profile personalities, international celebrities, diplomatic families, and countless brides who consider Ramani’s touch an irreplaceable part of their wedding day.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-2xl bg-[#FAF7F2] border border-gold/20">
                  <div className="flex items-center gap-2 text-burgundy font-semibold text-sm mb-1">
                    <Award className="w-4 h-4 text-gold" />
                    <span>Runway & Fashion Week</span>
                  </div>
                  <p className="text-xs text-charcoal/70">
                    Lead styling team for Colombo Fashion Week and international beauty pageants.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-[#FAF7F2] border border-gold/20">
                  <div className="flex items-center gap-2 text-burgundy font-semibold text-sm mb-1">
                    <GraduationCap className="w-4 h-4 text-gold" />
                    <span>The Sunsilk Academy</span>
                  </div>
                  <p className="text-xs text-charcoal/70">
                    City & Guilds accredited hairdressing education nurturing the next generation of stylists.
                  </p>
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* The Academy Section */}
      <section className="py-14 sm:py-20 lg:py-24 bg-[#FAF7F2] border-t border-gold/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            <div className="lg:col-span-6 space-y-4 sm:space-y-6">
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-burgundy font-semibold">
                <GraduationCap className="w-4 h-4 text-gold flex-shrink-0" />
                <span>Empowering Sri Lankan Talent</span>
              </div>

              <h2 className="font-serif text-2xl sm:text-4xl md:text-5xl text-charcoal font-normal leading-tight break-words">
                Ramani Fernando Sunsilk Hair & Beauty Academy
              </h2>

              <p className="text-charcoal/80 text-xs sm:text-base leading-relaxed">
                Believing that true industry leadership requires education, Ramani partnered with Sunsilk to establish the premier hairdressing academy in Sri Lanka. Operating with branches in Colombo and Kandy, the academy provides City & Guilds international diplomas and empowers thousands of young Sri Lankan men and women with sustainable careers in high-end beauty.
              </p>

              <div className="space-y-2.5 sm:space-y-3 pt-1 sm:pt-2">
                {[
                  'City & Guilds (UK) International Qualifications in Hair & Cosmetology',
                  'Hands-on internship training across 15+ luxury salon branches',
                  'Masterclasses by visiting international stylists from London, Paris & Singapore',
                  'Graduates employed across high-end salons worldwide and 5-star hotel spas'
                ].map((pt, i) => (
                  <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-charcoal/80">
                    <Check className="w-4 h-4 text-gold flex-shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </div>
                ))}
              </div>

              <div className="pt-2 sm:pt-4">
                <a
                  href="mailto:academy@ramanifernando.com"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-burgundy text-white font-semibold text-xs uppercase tracking-wider border border-gold hover:bg-burgundy-800 transition-all active:scale-95 text-center"
                >
                  <span>Inquire About Academy Courses</span>
                  <ArrowRight className="w-4 h-4 text-gold flex-shrink-0" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-2xl sm:rounded-3xl overflow-hidden border border-gold/30 shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=1200&q=80"
                  alt="Ramani Fernando Academy Students"
                  className="w-full h-64 sm:h-80 md:h-[460px] object-cover"
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Our 4 Core Pillars */}
      <section className="py-14 sm:py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <SectionHeading
            badge="The Ramani Difference"
            title="The Four Pillars of Our Excellence"
            subtitle="Every interaction at Ramani Fernando is crafted upon foundational values of luxury, trust, and precision."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            
            <div className="p-5 sm:p-7 rounded-2xl sm:rounded-3xl bg-[#FAF7F2] border border-gold/25 text-center">
              <div className="w-12 h-12 rounded-full bg-burgundy/10 text-burgundy flex items-center justify-center mx-auto mb-3 sm:mb-4 border border-gold/30">
                <ShieldCheck className="w-6 h-6 text-gold" />
              </div>
              <h3 className="font-serif text-xl sm:text-2xl text-charcoal mb-1.5 sm:mb-2">Uncompromised Hygiene</h3>
              <p className="text-xs text-charcoal/70 leading-relaxed">
                Hospital-grade autoclave tool sterilization, single-use disposables, and pristine salon sanitation protocols.
              </p>
            </div>

            <div className="p-5 sm:p-7 rounded-2xl sm:rounded-3xl bg-[#FAF7F2] border border-gold/25 text-center">
              <div className="w-12 h-12 rounded-full bg-burgundy/10 text-burgundy flex items-center justify-center mx-auto mb-3 sm:mb-4 border border-gold/30">
                <Sparkles className="w-6 h-6 text-gold" />
              </div>
              <h3 className="font-serif text-xl sm:text-2xl text-charcoal mb-1.5 sm:mb-2">Prestige Cosmetics</h3>
              <p className="text-xs text-charcoal/70 leading-relaxed">
                We only formulate with authentic international luxury brands: L'Oréal Professionnel, Kérastase, MAC, and Charlotte Tilbury.
              </p>
            </div>

            <div className="p-5 sm:p-7 rounded-2xl sm:rounded-3xl bg-[#FAF7F2] border border-gold/25 text-center">
              <div className="w-12 h-12 rounded-full bg-burgundy/10 text-burgundy flex items-center justify-center mx-auto mb-3 sm:mb-4 border border-gold/30">
                <Heart className="w-6 h-6 text-gold" />
              </div>
              <h3 className="font-serif text-xl sm:text-2xl text-charcoal mb-1.5 sm:mb-2">Bespoke Consultation</h3>
              <p className="text-xs text-charcoal/70 leading-relaxed">
                No rushed appointments. Every service begins with an individualized consultation analyzing hair texture, face shape, and lifestyle.
              </p>
            </div>

            <div className="p-5 sm:p-7 rounded-2xl sm:rounded-3xl bg-[#FAF7F2] border border-gold/25 text-center">
              <div className="w-12 h-12 rounded-full bg-burgundy/10 text-burgundy flex items-center justify-center mx-auto mb-3 sm:mb-4 border border-gold/30">
                <Award className="w-6 h-6 text-gold" />
              </div>
              <h3 className="font-serif text-xl sm:text-2xl text-charcoal mb-1.5 sm:mb-2">Sri Lankan Hospitality</h3>
              <p className="text-xs text-charcoal/70 leading-relaxed">
                Warm Ceylon tea, attentive concierges, serene private suites, and genuine graciousness rooted in Sri Lankan heritage.
              </p>
            </div>

          </div>

          {/* CTA Box */}
          <div className="mt-12 sm:mt-16 p-6 sm:p-10 rounded-2xl sm:rounded-3xl bg-burgundy text-white text-center border border-gold/30 shadow-2xl max-w-4xl mx-auto">
            <h3 className="font-serif text-2xl sm:text-3xl font-normal mb-2 sm:mb-3">
              Experience the Art of Refined Beauty
            </h3>
            <p className="text-xs sm:text-sm text-white/80 max-w-xl mx-auto mb-5 sm:mb-6 px-2">
              Step into any of our 15+ boutique locations and let our seasoned professionals pamper you.
            </p>
            <button
              onClick={onOpenBooking}
              className="w-full sm:w-auto px-7 sm:px-8 py-3.5 rounded-full bg-gold text-[#181519] font-semibold text-xs uppercase tracking-[0.18em] sm:tracking-[0.2em] hover:bg-gold-light transition-all shadow-lg active:scale-95"
            >
              Book Your Appointment
            </button>
          </div>

        </div>
      </section>

    </div>
  );
};
