import React, { useState } from 'react';
import { 
  Scissors, 
  Sparkles, 
  ArrowRight, 
  Calendar, 
  ShieldCheck, 
  CheckCircle2, 
  HeartHandshake, 
  MapPin, 
  ChevronRight,
  Droplets,
  Layers
} from 'lucide-react';

interface ServicesPageProps {
  onOpenBooking: (prefillService?: string, prefillSalon?: string) => void;
  onNavigate?: (page: string) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({ onOpenBooking, onNavigate }) => {
  const [activeTab, setActiveTab] = useState<'both' | 'hair' | 'beauty'>('both');

  const handleNavigate = (page: string) => {
    if (onNavigate) {
      onNavigate(page);
    } else {
      window.location.hash = page;
    }
  };

  const hairHighlights = [
    { name: 'Ladies & Gents Precision Cuts', desc: 'Bespoke architectural cutting, fringe framing & runway blowouts by senior stylists.' },
    { name: 'Organic OWAY & Couture Colour', desc: 'Ammonia-free biodynamic Italian colours, custom toners & multi-dimensional balayage.' },
    { name: 'Keratin & Nanoplasty Restructuring', desc: 'Formaldehyde-free smoothing therapy designed to eliminate humidity-induced frizz for months.' },
    { name: 'Japanese Rebonding & Relaxing', desc: 'Permanent thermal alignment yielding ultra-smooth, pin-straight glass hair.' },
    { name: 'Scalp Therapies & Hair Botox', desc: 'Ayurvedic hot-oil steam massage, high-frequency ozone therapy & intensive bond repair.' },
  ];

  const beautyHighlights = [
    { name: 'Sothys Paris & Hydra Facials', desc: 'World-renowned French cellular renewal, 24K gold facials & deep hydro-dermabrasion.' },
    { name: 'Gel Manicures & Spa Pedicures', desc: 'Autoclave sterile nail grooming, French tips, paraffin dips & long-lasting gel lacquers.' },
    { name: 'Spa Massage & Body Rituals', desc: 'Full-body aromatherapy pressure relief, indigenous herbal scrubs & private steam suites.' },
    { name: 'Organic Threading & Gentle Waxing', desc: 'Delicate facial threading and sterile hypoallergenic full-body strip waxing.' },
    { name: 'Event Makeup & Saree Draping', desc: 'Photographic bridal and gala styling, Kandyan/Indian drape artistry & eye enhancement.' },
  ];

  return (
    <div className="pt-20 sm:pt-24 min-h-screen bg-[#FAF7F2] text-[#252126] font-sans overflow-x-hidden">
      
      {/* Editorial Header */}
      <section className="py-16 sm:py-24 bg-[#181519] text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-15">
          <img
            src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=2000&q=80"
            alt="Saloon Ramani Fernando Services"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-gold/40 text-gold-light text-[10px] sm:text-xs uppercase tracking-[0.25em] mb-4">
            <Sparkles className="w-3.5 h-3.5 text-gold flex-shrink-0" />
            <span>Saloon Ramani Fernando</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl font-normal text-white mb-4 leading-tight">
            Our Two Signature Service Pillars
          </h1>
          <p className="text-white/80 text-xs sm:text-base md:text-lg max-w-2xl mx-auto font-light leading-relaxed">
            Sri Lanka’s standard of coiffure and beauty wellness. Explore our two comprehensive departments — refined over 40 years of international acclaim.
          </p>

          {/* Quick Pillar Selector */}
          <div className="flex items-center justify-center gap-3 mt-8">
            <button
              onClick={() => setActiveTab('both')}
              className={`px-5 py-2.5 rounded-full text-xs uppercase tracking-wider font-semibold transition-all ${
                activeTab === 'both'
                  ? 'bg-gold text-[#181519] shadow-lg'
                  : 'bg-white/10 text-white hover:bg-white/20'
              }`}
            >
              Both Departments
            </button>
            <button
              onClick={() => setActiveTab('hair')}
              className={`px-5 py-2.5 rounded-full text-xs uppercase tracking-wider font-semibold transition-all ${
                activeTab === 'hair'
                  ? 'bg-gold text-[#181519] shadow-lg'
                  : 'bg-white/10 text-white hover:bg-white/20'
              }`}
            >
              Hair Services
            </button>
            <button
              onClick={() => setActiveTab('beauty')}
              className={`px-5 py-2.5 rounded-full text-xs uppercase tracking-wider font-semibold transition-all ${
                activeTab === 'beauty'
                  ? 'bg-gold text-[#181519] shadow-lg'
                  : 'bg-white/10 text-white hover:bg-white/20'
              }`}
            >
              Beauty & Spa Services
            </button>
          </div>
        </div>
      </section>

      {/* Main Pillars Showcase */}
      <section className="py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 sm:space-y-24">
          
          {/* Pillar 1: Hair Services */}
          {(activeTab === 'both' || activeTab === 'hair') && (
            <div className="bg-white rounded-3xl p-6 sm:p-10 lg:p-12 border border-gold/25 shadow-luxury">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                
                <div className="lg:col-span-5 space-y-5">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-light text-burgundy text-[11px] font-semibold uppercase tracking-wider border border-burgundy/20">
                    <Scissors className="w-3.5 h-3.5 text-gold flex-shrink-0" />
                    <span>Department 01</span>
                  </div>

                  <h2 className="font-serif text-3xl sm:text-4xl text-charcoal font-medium leading-tight">
                    RF Salons — Haute Hair Services
                  </h2>

                  <p className="text-charcoal/75 text-sm sm:text-base leading-relaxed font-light">
                    From precision face-framing cuts and sun-drenched balayage to climate-defying Nanoplasty smoothing and Japanese rebonding. Every appointment includes a dedicated stylist consultation.
                  </p>

                  <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                    <button
                      onClick={() => handleNavigate('hair')}
                      className="px-6 py-3.5 rounded-full bg-burgundy hover:bg-burgundy-800 text-white font-semibold text-xs uppercase tracking-[0.16em] border border-gold shadow-md transition-all flex items-center justify-center gap-2 active:scale-95"
                    >
                      <span>Explore Hair Services Menu</span>
                      <ArrowRight className="w-4 h-4 text-gold flex-shrink-0" />
                    </button>

                    <button
                      onClick={() => onOpenBooking('Hair Consultation')}
                      className="px-6 py-3.5 rounded-full bg-[#FAF7F2] hover:bg-gray-100 text-charcoal font-semibold text-xs uppercase tracking-[0.14em] border border-gold/30 transition-all flex items-center justify-center gap-2 active:scale-95"
                    >
                      <Calendar className="w-3.5 h-3.5 text-gold flex-shrink-0" />
                      <span>Book Hair Service</span>
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-7 bg-[#FAF7F2] rounded-2xl p-6 sm:p-8 border border-gold/20">
                  <div className="flex items-center justify-between pb-4 mb-4 border-b border-gold/15">
                    <span className="text-xs uppercase tracking-widest font-semibold text-burgundy">Hair Care Specialties</span>
                    <span className="text-xs text-charcoal/50">14 Categories Available</span>
                  </div>

                  <div className="space-y-3.5">
                    {hairHighlights.map((item, idx) => (
                      <div key={idx} className="flex items-start gap-3 group">
                        <CheckCircle2 className="w-4 h-4 text-gold flex-shrink-0 mt-0.5" />
                        <div>
                          <h4 className="text-sm font-serif font-medium text-charcoal group-hover:text-burgundy transition-colors">
                            {item.name}
                          </h4>
                          <p className="text-xs text-charcoal/65 leading-relaxed mt-0.5 font-light">
                            {item.desc}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 pt-4 border-t border-gold/15 flex items-center justify-between text-xs text-charcoal/70">
                    <span className="italic font-serif">Includes Senior Stylist consultation</span>
                    <button
                      onClick={() => handleNavigate('hair')}
                      className="text-burgundy font-semibold hover:underline flex items-center gap-1"
                    >
                      <span>View All 14 Hair Categories</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* Pillar 2: Beauty & Spa Services */}
          {(activeTab === 'both' || activeTab === 'beauty') && (
            <div className="bg-white rounded-3xl p-6 sm:p-10 lg:p-12 border border-gold/25 shadow-luxury">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                
                <div className="lg:col-span-5 space-y-5">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-light text-burgundy text-[11px] font-semibold uppercase tracking-wider border border-burgundy/20">
                    <Sparkles className="w-3.5 h-3.5 text-gold flex-shrink-0" />
                    <span>Department 02</span>
                  </div>

                  <h2 className="font-serif text-3xl sm:text-4xl text-charcoal font-medium leading-tight">
                    RF Salons — Beauty & Spa Services
                  </h2>

                  <p className="text-charcoal/75 text-sm sm:text-base leading-relaxed font-light">
                    Holistic rejuvenation, French dermatological Sothys facials, sterile medical-grade manicure & pedicure rituals, relaxation massage, and certified hygienic waxing.
                  </p>

                  <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                    <button
                      onClick={() => handleNavigate('beauty')}
                      className="px-6 py-3.5 rounded-full bg-burgundy hover:bg-burgundy-800 text-white font-semibold text-xs uppercase tracking-[0.16em] border border-gold shadow-md transition-all flex items-center justify-center gap-2 active:scale-95"
                    >
                      <span>Explore Beauty & Spa Menu</span>
                      <ArrowRight className="w-4 h-4 text-gold flex-shrink-0" />
                    </button>

                    <button
                      onClick={() => onOpenBooking('Beauty Consultation')}
                      className="px-6 py-3.5 rounded-full bg-[#FAF7F2] hover:bg-gray-100 text-charcoal font-semibold text-xs uppercase tracking-[0.14em] border border-gold/30 transition-all flex items-center justify-center gap-2 active:scale-95"
                    >
                      <Calendar className="w-3.5 h-3.5 text-gold flex-shrink-0" />
                      <span>Book Beauty Service</span>
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-7 bg-[#FAF7F2] rounded-2xl p-6 sm:p-8 border border-gold/20">
                  <div className="flex items-center justify-between pb-4 mb-4 border-b border-gold/15">
                    <span className="text-xs uppercase tracking-widest font-semibold text-burgundy">Beauty & Wellness Offerings</span>
                    <span className="text-xs text-charcoal/50">14 Categories Available</span>
                  </div>

                  <div className="space-y-3.5">
                    {beautyHighlights.map((item, idx) => (
                      <div key={idx} className="flex items-start gap-3 group">
                        <CheckCircle2 className="w-4 h-4 text-gold flex-shrink-0 mt-0.5" />
                        <div>
                          <h4 className="text-sm font-serif font-medium text-charcoal group-hover:text-burgundy transition-colors">
                            {item.name}
                          </h4>
                          <p className="text-xs text-charcoal/65 leading-relaxed mt-0.5 font-light">
                            {item.desc}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 pt-4 border-t border-gold/15 flex items-center justify-between text-xs text-charcoal/70">
                    <span className="italic font-serif">Certified dermatological protocols</span>
                    <button
                      onClick={() => handleNavigate('beauty')}
                      className="text-burgundy font-semibold hover:underline flex items-center gap-1"
                    >
                      <span>View All 14 Beauty Categories</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

              </div>
            </div>
          )}

        </div>
      </section>

      {/* Saloon Standards & Hygiene Assurance */}
      <section className="py-12 sm:py-16 bg-white border-t border-gold/20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs uppercase tracking-[0.2em] text-burgundy font-semibold block mb-2">
              The Ramani Fernando Standard
            </span>
            <h3 className="text-2xl sm:text-3xl font-serif text-charcoal font-normal">
              Why Discerning Clients Choose Saloon Ramani Fernando
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div className="p-6 rounded-2xl bg-[#FAF7F2] border border-gold/20">
              <ShieldCheck className="w-8 h-8 text-gold mx-auto mb-3" />
              <h4 className="font-serif text-lg text-charcoal mb-2 font-medium">Autoclave Sterilization</h4>
              <p className="text-xs text-charcoal/70 leading-relaxed font-light">
                Hospital-grade hygiene for all manicure, pedicure, and facial instruments to guarantee complete safety.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#FAF7F2] border border-gold/20">
              <Sparkles className="w-8 h-8 text-gold mx-auto mb-3" />
              <h4 className="font-serif text-lg text-charcoal mb-2 font-medium">World-Leading Formulations</h4>
              <p className="text-xs text-charcoal/70 leading-relaxed font-light">
                Direct partnerships with Sothys Paris, Keune Bond Fusion, and OWAY Organic for uncompromising results.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#FAF7F2] border border-gold/20">
              <HeartHandshake className="w-8 h-8 text-gold mx-auto mb-3" />
              <h4 className="font-serif text-lg text-charcoal mb-2 font-medium">Personalized Assessment</h4>
              <p className="text-xs text-charcoal/70 leading-relaxed font-light">
                Complimentary pre-service hair and skin evaluations to customize every cut, tone, and treatment.
              </p>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default ServicesPage;
