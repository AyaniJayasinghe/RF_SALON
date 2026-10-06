import React, { useState, useMemo } from 'react';
import { 
  Sparkles, 
  Calendar, 
  Search, 
  MapPin, 
  Phone, 
  CheckCircle2, 
  ArrowRight, 
  HeartHandshake, 
  ShieldCheck,
  ChevronRight,
  Clock,
  Scissors
} from 'lucide-react';

export interface BeautyServiceItem {
  id: string;
  name: string;
  note?: string;
  popular?: boolean;
}

export interface BeautyServiceCategory {
  id: string;
  category: string;
  tagline: string;
  items: BeautyServiceItem[];
}

export interface SalonLocation {
  name: string;
  address: string;
  phone: string;
}

export const beautyServicesData: BeautyServiceCategory[] = [
  {
    id: 'mani-pedi',
    category: 'Manicure & Pedicure',
    tagline: 'Precision nail grooming, therapeutic cuticle restoration & gel artistry',
    items: [
      { id: 'mp-1', name: 'Manicure without Colour', note: 'Cuticle care, shaping & buffing' },
      { id: 'mp-2', name: 'Manicure with Colour', note: 'Custom shade application & conditioning' },
      { id: 'mp-3', name: 'Gel Manicure', note: 'Long-lasting high-shine gel finish', popular: true },
      { id: 'mp-4', name: 'Gel Manicure French Tip', note: 'Classic chic French tips with gel endurance' },
      { id: 'mp-5', name: 'Pedicure without Colour', note: 'Deep heel smoothing & relaxing foot soak' },
      { id: 'mp-6', name: 'Pedicure with Colour', note: 'Exfoliation, massage & professional lacquer' },
      { id: 'mp-7', name: 'Normal Pedicure', note: 'Essential foot revitalization' },
      { id: 'mp-8', name: 'Spa Pedicure', note: 'Botanical scrub, hydrating mask & foot massage', popular: true },
      { id: 'mp-9', name: 'Gel Pedicure', note: 'Chip-resistant glossy gel pedicure' },
      { id: 'mp-10', name: 'Gel Pedicure French Tip', note: 'Elegant French tip pedicure with gel' },
    ],
  },
  {
    id: 'nail-colour-care',
    category: 'Nail Colour & Care',
    tagline: 'Quick color refreshes, safe extensions removal & gentle grooming',
    items: [
      { id: 'nc-1', name: 'Cut & File Both Hands', note: 'Express shaping & cuticle tidy' },
      { id: 'nc-2', name: 'Cut & File Both Feet', note: 'Express foot nail grooming' },
      { id: 'nc-3', name: 'Colour Change Hands', note: 'Standard lacquer change' },
      { id: 'nc-4', name: 'Colour Change Feet', note: 'Standard foot lacquer change' },
      { id: 'nc-5', name: 'Kids Colour Change Hands', note: 'Gentle, kid-friendly polish' },
      { id: 'nc-6', name: 'Kids Colour Change Feet', note: 'Gentle, kid-friendly polish' },
      { id: 'nc-7', name: 'Gel Colour Change without Manicure', note: 'Quick cure gel polish' },
      { id: 'nc-8', name: 'Gel Colour Change without Pedicure', note: 'Quick cure foot gel polish' },
      { id: 'nc-9', name: 'Gel Colour Change French Tips', note: 'French styling on existing gel base' },
      { id: 'nc-10', name: 'Removal Jelish', note: 'Non-damaging safe soak-off' },
      { id: 'nc-11', name: 'Removal Acrylic (Removing Only)', note: 'Professional gentle acrylic breakdown' },
      { id: 'nc-12', name: 'Removal Gel Polish', note: 'Gentle soak & conditioning treatment' },
    ],
  },
  {
    id: 'hand-foot-addons',
    category: 'Hand & Foot Add Ons',
    tagline: 'Intensive restorative care, paraffin dips & therapeutic massage',
    items: [
      { id: 'hfa-1', name: 'Arms or Legs Scrub', note: 'Micro-exfoliation for velvety softness' },
      { id: 'hfa-2', name: 'Arms or Legs Pack', note: 'Hydrating cooling mask wrap' },
      { id: 'hfa-3', name: 'Foot Massage', note: 'Aromatherapy pressure-point relief' },
      { id: 'hfa-4', name: 'Shoulder Massage', note: 'Tension release for neck & shoulders' },
      { id: 'hfa-5', name: 'Paraffin Wax Full Arms & Legs (Each)', note: 'Deep thermal hydration for dry skin' },
      { id: 'hfa-6', name: 'Paraffin Wax Half Arms & Legs (Each)', note: 'Targeted soothing moisture treatment' },
    ],
  },
  {
    id: 'threading',
    category: 'Threading',
    tagline: 'Ultra-precise organic cotton hair removal and facial framing',
    items: [
      { id: 'th-1', name: 'Threading Eyebrows', note: 'Bespoke architectural brow shaping', popular: true },
      { id: 'th-2', name: 'Threading Middle of the Eyebrows', note: 'Clean unibrow correction' },
      { id: 'th-3', name: 'Threading Eyebrows with Tint', note: 'Custom tinting for fuller brow definition' },
      { id: 'th-4', name: 'Threading Upper Lip', note: 'Silky smooth precision removal' },
      { id: 'th-5', name: 'Threading Chin', note: 'Targeted gentle chin cleanup' },
      { id: 'th-6', name: 'Threading Full Face', note: 'Complete radiant facial exfoliation & hair removal' },
    ],
  },
  {
    id: 'waxing',
    category: 'Waxing',
    tagline: 'Hygienic gentle wax formulations for delicate facial zones',
    items: [
      { id: 'wx-1', name: 'Waxing Full Face', note: 'Smooth and exfoliated complexion' },
      { id: 'wx-2', name: 'Waxing Side Burns', note: 'Clean hairline definition' },
      { id: 'wx-3', name: 'Waxing Underarms', note: 'Sensitive formulation underarm care' },
      { id: 'wx-4', name: 'Waxing Upper Lip', note: 'Gentle quick hair removal' },
      { id: 'wx-5', name: 'Waxing Lower Lip', note: 'Smooth targeted finish' },
      { id: 'wx-6', name: 'Waxing Chin', note: 'Delicate chin grooming' },
      { id: 'wx-7', name: 'Waxing Eyebrows', note: 'Clean brow perimeter waxing' },
      { id: 'wx-8', name: 'Waxing Fingers', note: 'Smooth finger tidying' },
      { id: 'wx-9', name: 'Waxing Ear', note: 'Discreet and gentle ear wax' },
      { id: 'wx-10', name: 'Waxing Nose', note: 'Quick and hygienic nasal hair removal' },
    ],
  },
  {
    id: 'strip-waxing',
    category: 'Strip Waxing',
    tagline: 'Silk-smooth body waxing using sterile, hypoallergenic strip wax',
    items: [
      { id: 'sw-1', name: 'Strip Wax Full Legs', note: 'Hip to ankle velvety softness' },
      { id: 'sw-2', name: 'Strip Wax Half Legs', note: 'Knee-down smooth finish' },
      { id: 'sw-3', name: 'Strip Wax Full Arms', note: 'Entire arm coverage' },
      { id: 'sw-4', name: 'Strip Wax Half Arms', note: 'Forearm tidy' },
      { id: 'sw-5', name: 'Strip Wax Stomach', note: 'Gentle abdominal grooming' },
      { id: 'sw-6', name: 'Strip Wax Full Back', note: 'Complete back smooth finish' },
      { id: 'sw-7', name: 'Strip Wax Full Front', note: 'Torso & chest waxing' },
      { id: 'sw-8', name: 'Strip Wax Back (Buttocks)', note: 'Discreet hygienic waxing' },
      { id: 'sw-9', name: 'Strip Wax Bikini Line', note: 'Neat perimeter tidying' },
      { id: 'sw-10', name: 'Strip Wax Brazilian', note: 'Complete intimate waxing care', popular: true },
      { id: 'sw-11', name: 'Strip Wax Beach Body', note: 'Pre-vacation full body smooth package' },
      { id: 'sw-12', name: 'Strip Wax Full Body', note: 'Head-to-toe thorough strip waxing' },
      { id: 'sw-13', name: 'Strip Wax Full Body + Brazilian', note: 'Comprehensive all-over silk ritual' },
    ],
  },
  {
    id: 'skin-bleaching',
    category: 'Skin Bleaching',
    tagline: 'Dermatologically evaluated brightening and tone-evening formulas',
    items: [
      { id: 'sb-1', name: 'Bleach Full Face', note: 'Even complexion brightening' },
      { id: 'sb-2', name: 'Bleach Full Arms', note: 'Gentle arm tone harmonization' },
      { id: 'sb-3', name: 'Bleach Full Legs', note: 'Radiant full leg glow' },
      { id: 'sb-4', name: 'Bleach Full Back', note: 'Back tone restoration' },
      { id: 'sb-5', name: 'Bleach Stomach', note: 'Smooth tone lightening' },
      { id: 'sb-6', name: 'Bleach Full Front', note: 'Décolleté & chest brightening' },
      { id: 'sb-7', name: 'Bleach Underarm', note: 'Targeted hyperpigmentation balance' },
    ],
  },
  {
    id: 'brows-lashes',
    category: 'Brows & Lashes',
    tagline: 'Semi-permanent styling, micro-strokes & feathery lamination',
    items: [
      { id: 'bl-1', name: 'Eyebrow Lamination', note: 'Fluffy, lifted, brushed-up brow shape lasting weeks', popular: true },
      { id: 'bl-2', name: 'Microblading', note: 'Hyper-realistic feather-touch semi-permanent hair strokes' },
    ],
  },
  {
    id: 'facials-sothys',
    category: 'Facials (Sothys)',
    tagline: 'World-renowned French cosmetic therapies for cellular regeneration',
    items: [
      { id: 'fs-1', name: 'Clean Up', note: 'Pore decongestion & botanical balance' },
      { id: 'fs-2', name: 'Basic Facial', note: 'Essential hydration & gentle massage' },
      { id: 'fs-3', name: 'C Tox Treatment', note: 'Cellular detox & environmental pollutant defense' },
      { id: 'fs-4', name: 'Correcting Line', note: 'Pore tightening & sebum equilibrium' },
      { id: 'fs-5', name: 'Youth Treatment', note: 'Multi-zone intensive firming & anti-wrinkle lift', popular: true },
      { id: 'fs-6', name: 'Eye Treatment', note: 'Targets dark circles, puffiness & crow’s feet' },
      { id: 'fs-7', name: 'Seasonal Treatment', note: 'Botanical seasonal vitamins for skin vibrancy' },
      { id: 'fs-8', name: 'Detox Energising Treatment', note: 'Siberian ginseng revitalizing booster' },
      { id: 'fs-9', name: 'Hydrating Treatment', note: 'Triple-molecular hyaluronic acid plumping' },
      { id: 'fs-10', name: 'Arbutin Brightening Treatment', note: 'Clinically proven luminous pigmentation correction' },
    ],
  },
  {
    id: 'facial-addons',
    category: 'Facial Add Ons',
    tagline: 'Targeted clinical ampoules and high-frequency oxygenation boosts',
    items: [
      { id: 'fa-1', name: 'Ampoules (Sothys)', note: 'Concentrated serum boost tailored to skin' },
      { id: 'fa-2', name: 'Whitening Vit C Ampoule (Sothys)', note: 'Direct anti-oxidant radiance infusion' },
      { id: 'fa-3', name: 'Radiant Ampoule (Sothys)', note: 'Instant pre-event luminous glow' },
      { id: 'fa-4', name: 'Refirming Ampoule (Sothys)', note: 'Elasticity & micro-lifting booster' },
      { id: 'fa-5', name: 'High Frequency Only', note: 'Antibacterial ozone healing for blemishes' },
    ],
  },
  {
    id: 'jovees-mizu',
    category: 'Jovees & Mizu Facials',
    tagline: 'Herbal radiance and mineral-rich botanical skin therapies',
    items: [
      { id: 'jm-1', name: 'Jovees Gold Facial', note: 'Pure 24k gold leaf radiance treatment', popular: true },
      { id: 'jm-2', name: 'Jovees Clean Up', note: 'Herbal exfoliation & pore refreshing' },
      { id: 'jm-3', name: 'Jovees Facial', note: 'Ayurvedic botanical rejuvenation' },
      { id: 'jm-4', name: 'Mizu Clean Up', note: 'Mineral purifying cleansing' },
      { id: 'jm-5', name: 'Mizu Facial', note: 'Hydrating deep thermal botanical balance' },
    ],
  },
  {
    id: 'advanced-skin',
    category: 'Advanced Skin',
    tagline: 'Next-generation medical-grade resurfacing and dermal technologies',
    items: [
      { id: 'as-1', name: 'DX Facial', note: 'High-potency deep detox & cellular reset', popular: true },
      { id: 'as-2', name: 'Hydra Facial', note: 'Hydro-dermabrasion, extraction & antioxidant infusion', popular: true },
      { id: 'as-3', name: 'Peel Treatment', note: 'Targeted AHA/BHA chemical exfoliation' },
      { id: 'as-4', name: 'Derma Plan', note: 'Surgical blade peach fuzz removal & resurfacing' },
      { id: 'as-5', name: 'Derma Plan (with Facial)', note: 'Dermaplaning paired with restorative facial mask' },
    ],
  },
  {
    id: 'spa-massage-rituals',
    category: 'Spa Massage & Body Rituals',
    tagline: 'Deep holistic relaxation, indigenous steam therapy & body polish',
    items: [
      { id: 'sm-1', name: 'Full Body Massage', note: 'Swedish and Balinese pressure point relief' },
      { id: 'sm-2', name: 'Back Massage', note: 'Tension-relieving focus on spine & shoulders' },
      { id: 'sm-3', name: 'Head, Neck & Shoulder', note: 'Desk fatigue release and scalp revival' },
      { id: 'sm-4', name: 'Foot Reflexology', note: 'Eastern reflex zone pressure therapy' },
      { id: 'sm-5', name: 'Steam Only (15 mins)', note: 'Detoxifying herbal infused steam session' },
      { id: 'sm-6', name: 'Body Steam & Scrub', note: 'Exfoliating polish followed by herbal steam' },
      { id: 'sm-7', name: 'Body Steam, Scrub & Pack (Normal)', note: 'Full triple-action rejuvenation' },
      { id: 'sm-8', name: 'Body Steam, Scrub & Pack (Sothys)', note: 'Luxury French body balm and thermal wrap' },
      { id: 'sm-9', name: 'Body Steam, Scrub, Pack & Massage', note: 'All-inclusive transcendent renewal ritual' },
      { id: 'sm-10', name: 'Day in the Spa', note: 'Scrub, massage, pack, facial, mani/pedi, steam, blowdry', popular: true },
    ],
  },
  {
    id: 'makeup-dressings',
    category: 'Make Up & Dressings',
    tagline: 'Red carpet glamour, traditional drapery & couture event styling',
    items: [
      { id: 'md-1', name: 'Make Up', note: 'Professional photographic day or night glamour' },
      { id: 'md-2', name: 'Eye Make Up', note: 'Dramatic cut-crease, smoky eyes & brow sculpt' },
      { id: 'md-3', name: 'Eye Lashes', note: 'Hand-applied dimensional faux lashes' },
      { id: 'md-4', name: 'Saree Drape', note: 'Kandyan or Indian drape styled with poise' },
      { id: 'md-5', name: 'Blow Dry', note: 'Sleek straight or bouncy blowout' },
      { id: 'md-6', name: 'Full Dressing', note: 'Complete makeover including hair, makeup & saree/attire', popular: true },
      { id: 'md-7', name: 'Gents Make Up', note: 'Discreet camera-ready groom complexion tidy' },
      { id: 'md-8', name: 'Gents Hair Set', note: 'Pomade styling & structural hold' },
      { id: 'md-9', name: 'Kids Make Up', note: 'Gentle sparkle makeup for occasions' },
    ],
  },
];

export const salonLocations: SalonLocation[] = [
  { name: 'Staple Street', address: '35B Staple Street, Colombo 2', phone: '0112 300 631' },
  { name: 'RF Total Care', address: '26 Borella Cross Road, Colombo 00800', phone: '0112 673 434' },
  { name: 'Cinnamon Grand Colombo', address: '77 Galle Road, Colombo 00300', phone: '0112 399 024' },
  { name: 'Elibank Road', address: '32 Elibank Road, Colombo 00500', phone: '0112 582 176' },
  { name: 'Taj Samudra Hotel', address: '25 Galle Face Center Road, Colombo 00700', phone: '0112 336 884' },
  { name: 'Battaramulla', address: '169 Battaramulla - Pannipitiya Road, Battaramilla 10120', phone: '0112 884 435' },
  { name: 'Mount Lavinia', address: 'Dehiwala Mount Lavinia', phone: '0112 718 830' },
  { name: 'Kohuwala', address: '106, Bernads Business Park, Dutugemunu Street, Kohuwala, 10350', phone: '0112 815 373' },
  { name: 'Kandy', address: '494/2, Piachaud Garden, Old Peradeniya Road, Kandy 20000', phone: '0814 933 944' },
];

interface BeautyPageProps {
  onOpenBooking?: (prefillService?: string, prefillSalon?: string) => void;
  onNavigate?: (page: string) => void;
}

export const BeautyPage: React.FC<BeautyPageProps> = ({ onOpenBooking, onNavigate }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const handleBook = (serviceName: string, salonName?: string) => {
    if (onOpenBooking) {
      onOpenBooking(serviceName, salonName);
    } else {
      window.location.hash = 'booking';
    }
  };

  const filteredCategories = useMemo(() => {
    let list = beautyServicesData;

    if (selectedCategory !== 'all') {
      list = list.filter((cat) => cat.id === selectedCategory);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list
        .map((cat) => {
          const matchedItems = cat.items.filter(
            (item) => item.name.toLowerCase().includes(q) || (item.note && item.note.toLowerCase().includes(q))
          );
          return {
            ...cat,
            items: matchedItems,
          };
        })
        .filter((cat) => cat.items.length > 0);
    }

    return list;
  }, [selectedCategory, searchQuery]);

  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans antialiased selection:bg-amber-100 selection:text-amber-900">
      
      {/* Sticky Top Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-gray-100 transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-4">
          
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-amber-500/10 border border-amber-600/30 flex items-center justify-center text-amber-600">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] sm:text-xs font-medium tracking-[0.2em] uppercase text-amber-600 block leading-none">
                Ramani Fernando
              </span>
              <h1 className="text-base sm:text-xl font-serif font-semibold text-gray-900 tracking-tight leading-tight">
                Beauty & Spa Services
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-4">
            <a
              href="#locations-footer"
              className="hidden md:inline-flex items-center gap-1.5 text-xs text-gray-600 hover:text-amber-600 transition-colors font-medium"
            >
              <MapPin className="w-3.5 h-3.5 text-amber-600" />
              <span>9 Salons Islandwide</span>
            </a>

            <button
              onClick={() => handleBook('Beauty Consultation')}
              className="inline-flex items-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full bg-gray-900 hover:bg-black text-white text-xs uppercase tracking-wider font-semibold transition-all shadow-sm active:scale-95"
            >
              <Calendar className="w-3.5 h-3.5 text-amber-400" />
              <span>Book Appointment</span>
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-12 pb-16 sm:pt-20 sm:pb-24 bg-gradient-to-b from-amber-50/40 via-white to-white border-b border-gray-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center">
          
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-amber-200/80 shadow-xs text-amber-700 text-xs font-medium tracking-wider uppercase mb-5">
            <ShieldCheck className="w-4 h-4 text-amber-600" />
            <span>Certified Skin & Body Practitioners</span>
          </div>

          <h2 className="text-3xl sm:text-5xl md:text-6xl font-serif text-gray-900 font-normal tracking-tight leading-[1.15] mb-6">
            Refined Aesthetics, Sothys Facials & Holistic Wellness
          </h2>

          <p className="text-sm sm:text-base md:text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed mb-8">
            Experience bespoke skin therapies, rejuvenating spa rituals, sterile nail care, and precision makeup artistry across Sri Lanka’s premier salon collection.
          </p>

          {/* Search & Filter Bar */}
          <div className="max-w-xl mx-auto relative mb-8">
            <Search className="w-4 h-4 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search treatments (e.g. Sothys, Hydra Facial, Gel Pedicure)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded-full bg-white border border-gray-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 text-sm outline-none transition shadow-sm text-gray-900 placeholder-gray-400"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-gray-400 hover:text-gray-700 font-medium"
              >
                Clear
              </button>
            )}
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center justify-center flex-wrap gap-2 pt-2">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
                selectedCategory === 'all'
                  ? 'bg-amber-600 text-white shadow-xs'
                  : 'bg-white border border-gray-200 text-gray-600 hover:border-amber-300 hover:text-amber-700'
              }`}
            >
              All Categories ({beautyServicesData.length})
            </button>
            {beautyServicesData.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all whitespace-nowrap ${
                  selectedCategory === cat.id
                    ? 'bg-amber-600 text-white shadow-xs'
                    : 'bg-white border border-gray-200 text-gray-600 hover:border-amber-300 hover:text-amber-700'
                }`}
              >
                {cat.category}
              </button>
            ))}
          </div>

        </div>
      </section>

      {/* Services Menu Section */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="space-y-16">
            {filteredCategories.map((category) => (
              <div key={category.id} className="scroll-mt-28">
                
                {/* Category Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 pb-5 border-b border-gray-200/80 mb-8">
                  <div>
                    <div className="flex items-center gap-2 text-amber-600 text-xs font-semibold uppercase tracking-widest mb-1.5">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Specialized Treatment Area</span>
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-serif text-gray-900 font-medium tracking-tight">
                      {category.category}
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-500 max-w-md md:text-right">
                    {category.tagline}
                  </p>
                </div>

                {/* Service Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {category.items.map((service) => (
                    <div
                      key={service.id}
                      className="group bg-white rounded-xl p-5 sm:p-6 border border-gray-200/80 hover:border-amber-300 hover:shadow-md transition-all duration-300 flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-3 mb-2.5">
                          <h4 className="text-base sm:text-lg font-serif font-medium text-gray-900 group-hover:text-amber-700 transition-colors">
                            {service.name}
                          </h4>
                          {service.popular && (
                            <span className="text-[10px] uppercase tracking-wider font-semibold bg-amber-50 text-amber-700 border border-amber-200/80 px-2 py-0.5 rounded-full flex-shrink-0">
                              Featured
                            </span>
                          )}
                        </div>

                        {service.note && (
                          <p className="text-xs text-gray-500 leading-relaxed mb-5">
                            {service.note}
                          </p>
                        )}
                      </div>

                      <div className="pt-3 border-t border-gray-100 flex items-center justify-between gap-3">
                        <span className="inline-flex items-center gap-1.5 text-[11px] text-gray-500 font-medium">
                          <CheckCircle2 className="w-3.5 h-3.5 text-amber-600" />
                          <span>Customized Protocol</span>
                        </span>

                        <button
                          onClick={() => handleBook(`${category.category} - ${service.name}`)}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-gray-900 hover:text-amber-600 transition-colors group/btn"
                        >
                          <span>Reserve</span>
                          <ArrowRight className="w-3.5 h-3.5 transform group-hover/btn:translate-x-1 transition-transform" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

              </div>
            ))}

            {filteredCategories.length === 0 && (
              <div className="text-center py-16 bg-gray-50 rounded-2xl border border-gray-200">
                <Search className="w-8 h-8 text-gray-400 mx-auto mb-3" />
                <h4 className="text-lg font-serif text-gray-800 mb-1">No services found</h4>
                <p className="text-xs text-gray-500 mb-4">No treatments matched your search term "{searchQuery}".</p>
                <button
                  onClick={() => { setSearchQuery(''); setSelectedCategory('all'); }}
                  className="px-4 py-2 rounded-full bg-gray-900 text-white text-xs font-medium"
                >
                  Reset filters
                </button>
              </div>
            )}
          </div>

        </div>
      </section>

      {/* Consultation & Assurance Banner */}
      <section className="py-14 sm:py-20 bg-gray-50 border-t border-gray-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="bg-white rounded-2xl p-6 sm:p-10 border border-gray-200/80 shadow-xs flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-center md:text-left">
              <span className="text-xs font-semibold uppercase tracking-widest text-amber-600">Personalized Care</span>
              <h3 className="text-xl sm:text-2xl font-serif text-gray-900 font-normal">
                Complimentary In-Salon Skin Consultation
              </h3>
              <p className="text-xs sm:text-sm text-gray-600 max-w-lg leading-relaxed">
                Unsure which facial treatment, clinical peel, or body ritual is ideal for your skin profile? Our senior aestheticians provide one-on-one evaluations prior to every appointment.
              </p>
            </div>
            <button
              onClick={() => handleBook('Skin Consultation')}
              className="px-6 py-3 rounded-full bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold uppercase tracking-wider transition-all shadow-xs flex-shrink-0"
            >
              Book Skin Consultation
            </button>
          </div>
        </div>
      </section>

      {/* Locations Footer */}
      <footer id="locations-footer" className="bg-gray-950 text-white pt-16 pb-12 border-t border-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-400 block mb-2">
              Our Locations
            </span>
            <h3 className="text-2xl sm:text-3xl font-serif text-white font-normal mb-3">
              Visit an RF Salon Near You
            </h3>
            <p className="text-xs sm:text-sm text-gray-400">
              Nine distinctive salons situated across Colombo, the western coast, and Kandy.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {salonLocations.map((loc, idx) => (
              <div 
                key={idx}
                className="bg-gray-900/60 rounded-xl p-5 sm:p-6 border border-gray-800/80 hover:border-amber-500/40 transition-colors flex flex-col justify-between"
              >
                <div>
                  <h4 className="text-base font-serif font-medium text-white mb-2 flex items-center justify-between">
                    <span>{loc.name}</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400"></span>
                  </h4>
                  <p className="text-xs text-gray-400 leading-relaxed mb-4 flex items-start gap-2">
                    <MapPin className="w-3.5 h-3.5 text-amber-500 flex-shrink-0 mt-0.5" />
                    <span>{loc.address}</span>
                  </p>
                </div>

                <div className="pt-3 border-t border-gray-800 flex items-center justify-between">
                  <a
                    href={`tel:${loc.phone.replace(/\s+/g, '')}`}
                    className="inline-flex items-center gap-2 text-xs text-amber-400 hover:text-amber-300 font-medium transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>{loc.phone}</span>
                  </a>
                  <button
                    onClick={() => handleBook('Appointment', loc.name)}
                    className="text-[11px] text-gray-400 hover:text-white uppercase tracking-wider font-semibold transition-colors"
                  >
                    Select Salon
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-14 pt-8 border-t border-gray-900 text-center text-xs text-gray-500">
            <p>© {new Date().getFullYear()} RF Salons — Ramani Fernando Salons. All Rights Reserved.</p>
          </div>

        </div>
      </footer>

    </div>
  );
};

export default BeautyPage;
