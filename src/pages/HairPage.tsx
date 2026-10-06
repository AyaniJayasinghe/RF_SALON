import React, { useState, useMemo } from 'react';
import { 
  Scissors, 
  Calendar, 
  Search, 
  MapPin, 
  Phone, 
  ChevronDown, 
  ChevronUp, 
  Sparkles, 
  Check, 
  ArrowRight, 
  Layers, 
  ShieldCheck,
  Flame,
  Droplets,
  Heart
} from 'lucide-react';

export interface HairServiceItem {
  id: string;
  name: string;
  details?: string;
  badge?: string;
}

export interface HairServiceCategory {
  id: string;
  category: string;
  description: string;
  defaultOpen?: boolean;
  items: HairServiceItem[];
}

export interface SalonLocation {
  name: string;
  address: string;
  phone: string;
}

export const hairServicesData: HairServiceCategory[] = [
  {
    id: 'ladies-cuts-sets',
    category: 'Ladies Hair Cuts & Sets',
    description: 'Precision architectural cutting, face-framing techniques & blowouts tailored to individual lifestyle',
    defaultOpen: true,
    items: [
      { id: 'lcs-1', name: 'Shampoo, Cut & Blowdry (Senior Stylist)', details: 'In-depth consultation with senior director stylist, therapeutic scalp wash & blowout finish', badge: 'Signature' },
      { id: 'lcs-2', name: 'Shampoo, Cut & Blowdry (Stylist)', details: 'Custom haircut and wash by certified professional stylist' },
      { id: 'lcs-3', name: 'Shampoo & Blowdry Short', details: 'Express cleanse and bouncy short hair styling' },
      { id: 'lcs-4', name: 'Shampoo & Blowdry Medium', details: 'Smoothing or voluminous blowout for shoulder-length hair' },
      { id: 'lcs-5', name: 'Shampoo & Blowdry Long', details: 'Full blowout styling for long tresses' },
      { id: 'lcs-6', name: 'Ironing with Blowdry', details: 'Ultra-sleek thermal ceramic straight finish' },
      { id: 'lcs-7', name: 'Tonging', details: 'Beach waves, classic curls or Hollywood glamour waves' },
      { id: 'lcs-8', name: 'Hair Style', details: 'Special occasion half-up or editorial pinning' },
      { id: 'lcs-9', name: 'Fringe Cut (Bangs)', details: 'Curtain bangs, micro-fringe or face-framing wisps' },
      { id: 'lcs-10', name: 'Braids (Two to Five Braids)', details: 'Clean French, Dutch or designer plaits' },
      { id: 'lcs-11', name: 'Scalp Braids Short', details: 'Precision close-scalp cornrows for short lengths' },
      { id: 'lcs-12', name: 'Scalp Braids Medium', details: 'Detailed scalp braiding for medium hair' },
      { id: 'lcs-13', name: 'Scalp Braids Long', details: 'Intricate full-length protective scalp braids' },
      { id: 'lcs-14', name: 'Wash and Dry', details: 'Invigorating scalp cleansing and quick blowdry' },
    ],
  },
  {
    id: 'kids-hair',
    category: 'Kids Haircare',
    description: 'Gentle, patient, and cheerful hairdressing for young ones in a relaxed setting',
    items: [
      { id: 'k-1', name: 'Kids Haircut (Below 2 yrs)', details: 'Extra gentle first haircut experience with tender care' },
      { id: 'k-2', name: 'Kids Haircut (Below 10 yrs)', details: 'Modern, easy-to-manage haircuts for boys and girls' },
      { id: 'k-3', name: 'Kids Haircut (10 to 15 yrs)', details: 'Trendy, age-appropriate cuts and texturing' },
      { id: 'k-4', name: 'Kids Wash & Dry', details: 'Tear-free shampoo wash and gentle drying' },
      { id: 'k-5', name: 'Kids Hair Style', details: 'Party braids, curls or clean styling for celebrations' },
    ],
  },
  {
    id: 'gents-grooming',
    category: 'Gents Hair & Grooming',
    description: 'Master barbering, tailored fade architecture, hot towel treatments & beard sculpting',
    defaultOpen: true,
    items: [
      { id: 'g-1', name: 'Shampoo & Cut (Senior Stylist)', details: 'Executive consultation, bespoke scissor-and-clipper cut & style', badge: 'Popular' },
      { id: 'g-2', name: 'Shampoo & Cut (Stylist)', details: 'Precision haircut and refreshing scalp wash' },
      { id: 'g-3', name: 'Beard Trim', details: 'Custom beard shaping and clipper length blending' },
      { id: 'g-4', name: 'Beard Trim with Shaving', details: 'Beard contouring paired with crisp razor cheek line' },
      { id: 'g-5', name: 'Full Shave', details: 'Traditional wet shave with pre-shave oil & soothing post balm' },
      { id: 'g-6', name: 'Beard Trim Outline Shape Up', details: 'Quick perimeter cleanup and neckline squaring' },
    ],
  },
  {
    id: 'gents-hair-colour',
    category: 'Gents Hair Colour',
    description: 'Natural grey blending, global color transformations, and modern highlights for men',
    items: [
      { id: 'gc-1', name: "Roots Colour Only (Client's)", details: 'Application of client-provided color formulation' },
      { id: 'gc-2', name: 'Root Colour (By Salon)', details: 'Salon selected conditioning grey-blending root tint' },
      { id: 'gc-3', name: 'Full Head Colour', details: 'Uniform natural color or subtle undertone refresh' },
      { id: 'gc-4', name: 'Prelightening | Bleaching', details: 'Careful melanin lifting with hair fiber protectants' },
      { id: 'gc-5', name: 'Highlight Cap', details: 'Classic cap highlights for subtle dimension' },
      { id: 'gc-6', name: 'Prelightening with Bond Fusion', details: 'Lightening with integrated disulfide bond repair' },
      { id: 'gc-7', name: 'Full Head Colour (So Pure & Jeval)', details: '100% ammonia-free organic botanical formulations', badge: 'Organic' },
      { id: 'gc-8', name: 'Prelightening (So Pure & Jeval)', details: 'Gentle organic lightening system' },
      { id: 'gc-9', name: 'Highlight Cap (So Pure & Jeval)', details: 'Organic subtle dimensional highlights' },
      { id: 'gc-10', name: 'Prelightening with Bond Fusion (So Pure & Jeval)', details: 'Organic lightening fortified with bond reinforcement' },
      { id: 'gc-11', name: 'OWAY Root Colour', details: 'Biodynamic organic Italian ammonia-free root application' },
      { id: 'gc-12', name: 'OWAY Full Head Colour', details: 'Holistic biodynamic full head color infusion' },
    ],
  },
  {
    id: 'ladies-root-colour',
    category: 'Ladies Root Colour',
    description: 'Flawless root touch-ups, seamless transitions, and nourishing scalp-kind formulations',
    items: [
      { id: 'lrc-1', name: "Roots Colour Only (Client's)", details: 'Professional application of client-supplied color' },
      { id: 'lrc-2', name: 'Root Colour (By Salon)', details: 'Custom salon formula for 100% grey coverage and high shine' },
      { id: 'lrc-3', name: 'Root Colour Half', details: 'Targeted hairline and parting touch-up' },
      { id: 'lrc-4', name: 'Root Colour (Less Hair)', details: 'Express touch-up for fine or short parting regrowth' },
      { id: 'lrc-5', name: 'Root Colour So Pure', details: 'Ammonia-free organic essential oil enriched root color', badge: 'Ammonia-Free' },
      { id: 'lrc-6', name: 'Root Colour Jeval', details: 'Botanical quad-complex botanical root coverage' },
    ],
  },
  {
    id: 'ladies-full-head-colour',
    category: 'Ladies Full Head Colour',
    description: 'Multi-dimensional all-over color, rich pigment lock, and radiant shine from roots to ends',
    defaultOpen: true,
    items: [
      { id: 'lfc-1', name: "Full Head Colour (Client's)", details: 'Complete all-over application of client-provided dye' },
      { id: 'lfc-2', name: 'Full Head Colour Short', details: 'Chin-length luminous conditioning color' },
      { id: 'lfc-3', name: 'Full Head Colour Shoulder', details: 'Shoulder-length rich color infusion' },
      { id: 'lfc-4', name: 'Full Head Colour Bust Length', details: 'Comprehensive long hair pigment coating' },
      { id: 'lfc-5', name: 'Full Head Colour Waist Length', details: 'Full coverage for extra long flowing hair' },
      { id: 'lfc-6', name: 'Full Head Colour So Pure & Jeval (Short to Waist Length)', details: 'Organic, paraben-free, botanical infused full head color systems', badge: 'Botanical' },
    ],
  },
  {
    id: 'highlights',
    category: 'Highlights & Balayage',
    description: 'Sun-kissed babylights, high-contrast foils, and seamlessly blended multidimensional tones',
    items: [
      { id: 'hl-1', name: 'Classic Highlights (Short Length)', details: 'Fine foils for dimension on short hair' },
      { id: 'hl-2', name: 'Classic Highlights (Shoulder Length)', details: 'Medium hair multidimensional foil placement' },
      { id: 'hl-3', name: 'Classic Highlights (Bust to Waist Length)', details: 'Extensive full-length foil placement for maximum brilliance' },
      { id: 'hl-4', name: 'Highlights So Pure & Jeval (Short to Waist Length)', details: 'Botanical ammonia-free highlights that preserve hair integrity', badge: 'Organic' },
    ],
  },
  {
    id: 'prelightening-bleaching',
    category: 'Prelightening & Bleaching',
    description: 'Expert lift without compromise, utilizing bond builders to maintain structural integrity',
    items: [
      { id: 'pl-1', name: 'Prelightening | Bleaching (Short to Waist Length)', details: 'Controlled melanin lift for vibrant fashion shades or platinum bases' },
      { id: 'pl-2', name: 'Prelightening (So Pure & Jeval)', details: 'Gentle organic lightening formulation' },
      { id: 'pl-3', name: 'Prelightening with Bond Fusion', details: 'Disulfide bond rebuilding during high-lift lightening', badge: 'Bond Builder' },
      { id: 'pl-4', name: 'Prelightening with Bond Fusion (So Pure & Jeval)', details: 'Double protection organic high-lift lightening' },
    ],
  },
  {
    id: 'toning',
    category: 'Toning & Glossing',
    description: 'Neutralizing brassiness, locking in pastel hues, and adding an ultra-reflective mirror gloss',
    items: [
      { id: 'tn-1', name: 'Toning (Short to Waist Length)', details: 'Custom glaze to balance undertones and seal porous cuticles' },
      { id: 'tn-2', name: 'Toning So Pure & Jeval (Short to Waist Length)', details: 'Ammonia-free organic conditioning toner gloss' },
    ],
  },
  {
    id: 'oway-colour',
    category: 'OWAY Organic Colour',
    description: 'World-renowned biodynamic, fair-trade, 100% ammonia-free Italian luxury hair color',
    items: [
      { id: 'ow-1', name: 'OWAY Root Colour', details: 'Biodynamic essential oil root rejuvenation', badge: 'Biodynamic' },
      { id: 'ow-2', name: 'OWAY Full Head Colour', details: 'All-over holistic organic hair transformation' },
      { id: 'ow-3', name: 'OWAY Highlights', details: 'Gentle organic light-reflective foils' },
      { id: 'ow-4', name: 'OWAY Toning', details: 'Plant-derived shine glaze and tone correction' },
    ],
  },
  {
    id: 'relaxing-bonding',
    category: 'Relaxing & Bonding',
    description: 'Permanent thermal realignment, Japanese rebonding, and frizz-taming chemical systems',
    defaultOpen: true,
    items: [
      { id: 'rb-1', name: 'Relaxing (Regular)', details: 'Softens stubborn curls into smooth manageable waves' },
      { id: 'rb-2', name: 'Relaxing Front Roots', details: 'Targeted front hairline smoothing' },
      { id: 'rb-3', name: 'Relaxing Jeval', details: 'Botanical relaxer enriched with nourishing macadamia oils' },
      { id: 'rb-4', name: 'Bonding (Regular)', details: 'Permanent Japanese rebonding for glass-like straight locks', badge: 'Permanent Straight' },
      { id: 'rb-5', name: 'Bonding Front Roots', details: 'Crown and front root rebonding touch-up' },
      { id: 'rb-6', name: 'Bonding Ear to Ear / Crown', details: 'Targeted perimeter or crown realignment' },
      { id: 'rb-7', name: 'Bonding Jeval', details: 'High-protection Australian botanical rebonding system' },
    ],
  },
  {
    id: 'keratin-nanoplasty',
    category: 'Keratin & Nanoplasty',
    description: 'Formaldehyde-free smoothing, amino acid alignment & intense humidity-shielding therapies',
    defaultOpen: true,
    items: [
      { id: 'kn-1', name: 'Keratin Smoothing Infusion (40ml to 120ml)', details: 'Restores keratin protein into hair shafts, eliminating frizz for up to 5 months', badge: 'Anti-Frizz' },
      { id: 'kn-2', name: 'Keratin Front Roots / Ear to Ear / Crown', details: 'Targeted anti-frizz smoothing for problem zones' },
      { id: 'kn-3', name: 'Nanoplasty Restorative Treatment (40ml to 120ml)', details: 'Organic cellular nanotherapy restructuring hair internally without harsh fumes', badge: 'Next-Gen' },
    ],
  },
  {
    id: 'perming',
    category: 'Perming',
    description: 'Modern texturing, loose beachy body perms, and buoyant dimensional curls',
    items: [
      { id: 'pm-1', name: 'Spiral Perm', details: 'Tight, well-defined bouncy spiral curls with volume' },
      { id: 'pm-2', name: 'Stack Perm', details: 'Layered curls concentrated through the mid-lengths and ends' },
      { id: 'pm-3', name: 'Body Perm', details: 'Soft waves providing natural movement and effortless texture' },
    ],
  },
  {
    id: 'treatments',
    category: 'Treatments & Scalp Therapies',
    description: 'Hot oil scalp stimulation, high frequency ozone, Botox hair infusion & bond reconstruction',
    defaultOpen: true,
    items: [
      { id: 'tr-1', name: 'Oil Massage with Steam (Gents)', details: 'Ayurvedic warm oil scalp ritual with herbal steam therapy' },
      { id: 'tr-2', name: 'Oil Massage (Ladies)', details: 'Deep relaxation, hair root nourishment and tension relief' },
      { id: 'tr-3', name: 'Oil Massage (Kids)', details: 'Gentle soothing coconut or almond oil massage' },
      { id: 'tr-4', name: 'Head Oil Massage with High Frequency', details: 'Combines hot oils with micro-current ozone stimulation for follicles' },
      { id: 'tr-5', name: 'High Frequency (Add On)', details: 'Stimulates micro-circulation to counter hair thinning' },
      { id: 'tr-6', name: 'Conditioning Treatments', details: 'Deep moisture replenishment for color-treated or dry locks' },
      { id: 'tr-7', name: 'So Pure Treatments', details: 'Essential oil aromatherapy hair spa therapy' },
      { id: 'tr-8', name: 'Keune Bond Fusion', details: 'Cross-links broken bonds, cutting breakage by up to 43%', badge: 'Bond Repair' },
      { id: 'tr-9', name: 'Adding Bond Fusion Half Tube', details: 'Add-on protection for color and lightening services' },
      { id: 'tr-10', name: 'Hair Spa', details: 'Multi-step intensive scalp scrub, nutritive mask & warm towel wrap' },
      { id: 'tr-11', name: 'Botox Fringe', details: 'Tames fringe frizz and replenishes lost keratin' },
      { id: 'tr-12', name: 'Botox Hair Treatment', details: 'Non-chemical deep-conditioning elixir that fills damaged fibers with collagen and vitamins', badge: 'Ultra Repair' },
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

interface HairPageProps {
  onOpenBooking?: (prefillService?: string, prefillSalon?: string) => void;
  onNavigate?: (page: string) => void;
}

export const HairPage: React.FC<HairPageProps> = ({ onOpenBooking, onNavigate }) => {
  const [openCategories, setOpenCategories] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    hairServicesData.forEach((cat) => {
      initial[cat.id] = cat.defaultOpen || false;
    });
    return initial;
  });

  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeFilter, setActiveFilter] = useState<string>('all');

  const toggleCategory = (id: string) => {
    setOpenCategories((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const expandAll = () => {
    const updated: Record<string, boolean> = {};
    hairServicesData.forEach((c) => (updated[c.id] = true));
    setOpenCategories(updated);
  };

  const collapseAll = () => {
    const updated: Record<string, boolean> = {};
    hairServicesData.forEach((c) => (updated[c.id] = false));
    setOpenCategories(updated);
  };

  const handleBook = (serviceName: string, salonName?: string) => {
    if (onOpenBooking) {
      onOpenBooking(serviceName, salonName);
    } else {
      window.location.hash = 'booking';
    }
  };

  const filteredCategories = useMemo(() => {
    let list = hairServicesData;

    if (activeFilter !== 'all') {
      list = list.filter((cat) => cat.id === activeFilter);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list
        .map((cat) => {
          const matchedItems = cat.items.filter(
            (item) => item.name.toLowerCase().includes(q) || (item.details && item.details.toLowerCase().includes(q))
          );
          return {
            ...cat,
            items: matchedItems,
          };
        })
        .filter((cat) => cat.items.length > 0);
    }

    return list;
  }, [activeFilter, searchQuery]);

  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans antialiased selection:bg-amber-100 selection:text-amber-900">
      
      {/* Sticky Header with Salon Logo Placeholder */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-xs transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-4">
          
          <div className="flex items-center gap-3">
            {/* Salon Logo Placeholder */}
            <div className="w-10 h-10 rounded-xl bg-gray-950 flex items-center justify-center text-amber-400 font-serif font-bold text-lg tracking-tighter border border-amber-500/30 shadow-xs">
              RF
            </div>
            <div>
              <span className="text-[10px] sm:text-xs font-semibold tracking-[0.25em] uppercase text-amber-600 block leading-none">
                Ramani Fernando
              </span>
              <h1 className="text-base sm:text-xl font-serif font-semibold text-gray-900 tracking-tight leading-tight">
                Haute Hair Services
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-3 sm:gap-4">
            <a
              href="#hair-locations"
              className="hidden lg:inline-flex items-center gap-1.5 text-xs text-gray-600 hover:text-amber-600 font-medium transition-colors"
            >
              <MapPin className="w-3.5 h-3.5 text-amber-600" />
              <span>9 Salons Islandwide</span>
            </a>

            <button
              onClick={() => handleBook('Hair Consultation')}
              className="inline-flex items-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full bg-gray-900 hover:bg-black text-white text-xs uppercase tracking-wider font-semibold transition-all shadow-sm active:scale-95"
            >
              <Calendar className="w-3.5 h-3.5 text-amber-400" />
              <span>Book Appointment</span>
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-12 pb-14 sm:pt-20 sm:pb-20 bg-gradient-to-b from-gray-50 via-white to-white border-b border-gray-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center">
          
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-gray-200 text-gray-700 text-xs font-medium tracking-wider uppercase mb-5 shadow-xs">
            <Scissors className="w-3.5 h-3.5 text-amber-600" />
            <span>Sri Lanka’s Premier Hairdressing Legacy</span>
          </div>

          <h2 className="text-3xl sm:text-5xl md:text-6xl font-serif text-gray-900 font-normal tracking-tight leading-[1.15] mb-5">
            Couture Cuts, Organic Colours & Nanoplasty Therapy
          </h2>

          <p className="text-sm sm:text-base md:text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed mb-8">
            Tailored consultations by accredited master stylists. From precision styling and dimensional balayage to climate-resistant restorative keratin treatments.
          </p>

          {/* Interactive Search Bar */}
          <div className="max-w-xl mx-auto relative mb-6">
            <Search className="w-4 h-4 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search hair services (e.g. Balayage, Keratin, OWAY, Beard Trim)..."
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

          {/* Expand / Collapse Controls & Category Quick Pills */}
          <div className="flex items-center justify-between flex-wrap gap-3 max-w-4xl mx-auto pt-2 pb-1 border-t border-gray-100">
            <div className="flex items-center gap-2 text-xs text-gray-500">
              <span>Quick Controls:</span>
              <button
                onClick={expandAll}
                className="text-amber-700 hover:underline font-semibold"
              >
                Expand All
              </button>
              <span>•</span>
              <button
                onClick={collapseAll}
                className="text-gray-600 hover:underline font-medium"
              >
                Collapse All
              </button>
            </div>

            <div className="text-xs text-gray-400">
              Showing {filteredCategories.length} Categories ({hairServicesData.reduce((acc, c) => acc + c.items.length, 0)} Total Services)
            </div>
          </div>

        </div>
      </section>

      {/* Accordion / Modular Cards Section */}
      <section className="py-12 sm:py-16 bg-gray-50/50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          
          {filteredCategories.map((category) => {
            const isOpen = searchQuery.trim().length > 0 || openCategories[category.id] !== false;

            return (
              <div
                key={category.id}
                className="bg-white rounded-xl border border-gray-200/80 shadow-sm overflow-hidden transition-all duration-200 hover:border-gray-300"
              >
                {/* Accordion Header */}
                <button
                  onClick={() => toggleCategory(category.id)}
                  className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 bg-white hover:bg-gray-50/70 transition-colors focus:outline-none"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-amber-500"></span>
                      <h3 className="text-lg sm:text-xl font-serif font-semibold text-gray-900">
                        {category.category}
                      </h3>
                      <span className="text-xs text-gray-400 font-sans font-normal ml-1">
                        ({category.items.length} options)
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-gray-500 max-w-2xl font-light">
                      {category.description}
                    </p>
                  </div>

                  <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 flex-shrink-0">
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-gray-700" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-gray-700" />
                    )}
                  </div>
                </button>

                {/* Accordion Content: Clean Tailwind Grid of Cards */}
                {isOpen && (
                  <div className="p-5 sm:p-6 pt-2 border-t border-gray-100 bg-gray-50/30">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                      {category.items.map((service) => (
                        <div
                          key={service.id}
                          className="bg-white rounded-xl p-5 border border-gray-200/70 shadow-sm hover:border-amber-300 hover:shadow-md transition-all flex flex-col justify-between"
                        >
                          <div>
                            <div className="flex items-start justify-between gap-2 mb-2">
                              <h4 className="text-sm sm:text-base font-serif font-medium text-gray-900 leading-snug">
                                {service.name}
                              </h4>
                              {service.badge && (
                                <span className="text-[10px] uppercase tracking-wider font-semibold bg-amber-50 text-amber-700 border border-amber-200/80 px-2 py-0.5 rounded-full flex-shrink-0">
                                  {service.badge}
                                </span>
                              )}
                            </div>

                            {service.details && (
                              <p className="text-xs text-gray-500 leading-relaxed mb-4">
                                {service.details}
                              </p>
                            )}
                          </div>

                          <div className="pt-3 border-t border-gray-100 flex items-center justify-between gap-2">
                            <span className="text-[11px] text-gray-400 font-medium">
                              Consultation Included
                            </span>

                            <button
                              onClick={() => handleBook(`${category.category} - ${service.name}`)}
                              className="inline-flex items-center gap-1 text-xs font-semibold text-gray-900 hover:text-amber-600 transition-colors group"
                            >
                              <span>Reserve</span>
                              <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}

          {filteredCategories.length === 0 && (
            <div className="text-center py-16 bg-white rounded-xl border border-gray-200 shadow-sm">
              <Search className="w-8 h-8 text-gray-400 mx-auto mb-3" />
              <h4 className="text-lg font-serif text-gray-800 mb-1">No hair services match your query</h4>
              <p className="text-xs text-gray-500 mb-4">No treatments matched "{searchQuery}".</p>
              <button
                onClick={() => { setSearchQuery(''); setActiveFilter('all'); }}
                className="px-4 py-2 rounded-full bg-gray-900 text-white text-xs font-medium"
              >
                Clear Search
              </button>
            </div>
          )}

        </div>
      </section>

      {/* Senior Stylist Advisory Callout */}
      <section className="py-14 sm:py-20 bg-white border-t border-gray-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="rounded-2xl bg-gradient-to-r from-gray-900 via-gray-900 to-gray-950 text-white p-7 sm:p-10 shadow-lg flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-center md:text-left">
              <span className="text-xs font-semibold uppercase tracking-widest text-amber-400">
                Precision Assessment
              </span>
              <h3 className="text-xl sm:text-2xl font-serif font-normal">
                Complimentary In-Salon Hair Consultation
              </h3>
              <p className="text-xs sm:text-sm text-gray-300 max-w-lg leading-relaxed">
                Whether you’re considering a bold color transformation, Japanese rebonding, or restorative Nanoplasty, our senior stylists assess your hair porosity, texture, and face silhouette.
              </p>
            </div>

            <button
              onClick={() => handleBook('Hair Consultation')}
              className="px-6 py-3 rounded-full bg-amber-500 hover:bg-amber-400 text-gray-950 font-semibold text-xs uppercase tracking-wider transition-all shadow-md active:scale-95 flex-shrink-0"
            >
              Book Consultation
            </button>
          </div>
        </div>
      </section>

      {/* Styled Footer Detailing Locations */}
      <footer id="hair-locations" className="bg-gray-950 text-white pt-16 pb-12 border-t border-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-400 block mb-2">
              Salon Network
            </span>
            <h3 className="text-2xl sm:text-3xl font-serif text-white font-normal mb-3">
              RF Salons Across Sri Lanka
            </h3>
            <p className="text-xs sm:text-sm text-gray-400">
              Book your hair appointment directly at any of our nine premier salons.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {salonLocations.map((loc, idx) => (
              <div 
                key={idx}
                className="bg-gray-900/60 rounded-xl p-5 sm:p-6 border border-gray-800 hover:border-amber-500/40 transition-colors flex flex-col justify-between"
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
                    onClick={() => handleBook('Hair Appointment', loc.name)}
                    className="text-[11px] text-gray-400 hover:text-white uppercase tracking-wider font-semibold transition-colors"
                  >
                    Book Here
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

export default HairPage;
