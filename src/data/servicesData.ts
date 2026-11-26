import { ServiceCategory } from '../types';

export const servicesData: ServiceCategory[] = [
  {
    id: 'hair',
    title: 'Hair, Cuts & Restorative Treatments',
    subtitle: 'Precision Cuts, Transformative Colour, Relaxing & World-Class Treatments',
    description: 'Backed by training from the world’s leading academies—Vidal Sassoon, Toni & Guy, Keune, L’Oréal, and Wella—our master stylists craft bespoke cuts, vibrant tones, permanent rebonding, and nourishing scalp therapies.',
    image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1200&q=80',
    items: [
      // 1. LADIES HAIR CUTS & SETS
      {
        id: 'hair-ladies-cut-senior',
        name: 'Shampoo, Cut & Blowdry (Senior Stylist)',
        category: 'hair',
        subCategory: 'cuts-sets',
        description: 'Personalized consultation with a Senior Stylist, invigorating scalp wash, precision haircut customized to your face profile, and signature blowdry finish.',
        duration: '60 mins',
        popular: true,
        features: [
          'Senior Stylist consultation & precision cut',
          'Deep cleansing scalp wash & conditioning',
          'Custom face framing & texturizing',
          'Signature blowdry finish'
        ]
      },
      {
        id: 'hair-ladies-cut-stylist',
        name: 'Shampoo, Cut & Blowdry (Stylist)',
        category: 'hair',
        subCategory: 'cuts-sets',
        description: 'Style consultation, cleansing hair and scalp wash, professional haircut by a qualified Stylist, and styled blowdry finish.',
        duration: '60 mins',
        features: [
          'Stylist consultation & cut',
          'Scalp wash & rinse',
          'Professional styled blowdry'
        ]
      },
      {
        id: 'hair-ladies-blowdry',
        name: 'Shampoo & Blowdry (Short / Medium / Long)',
        category: 'hair',
        subCategory: 'cuts-sets',
        description: 'Invigorating scalp cleansing followed by a voluminous, bouncy, or sleek blowdry tailored to your hair length.',
        duration: '35 - 50 mins',
        popular: true,
        features: [
          'Shampoo & Blowdry Short',
          'Shampoo & Blowdry Medium',
          'Shampoo & Blowdry Long',
          'Heat protectant serum & long-lasting volume'
        ]
      },
      {
        id: 'hair-ironing-blowdry',
        name: 'Ironing with Blowdry',
        category: 'hair',
        subCategory: 'cuts-sets',
        description: 'Professional wash and blowdry followed by ceramic flat-iron smoothing for ultra-sleek, mirror-shine, pin-straight hair.',
        duration: '45 - 60 mins',
        features: [
          'Ceramic flat-iron thermal smoothing',
          'Anti-frizz humidity shield',
          'Mirror-glass sleek finish'
        ]
      },
      {
        id: 'hair-tonging',
        name: 'Tonging & Curls',
        category: 'hair',
        subCategory: 'cuts-sets',
        description: 'Artisanal curling wand styling creating effortless beach waves, bouncy curls, or glamorous Hollywood waves.',
        duration: '45 - 60 mins',
        features: [
          'Hollywood waves or textured curls',
          'Thermal styling defense',
          'Long-lasting hold setting'
        ]
      },
      {
        id: 'hair-hairstyle',
        name: 'Hair Style (Updos & Occasion Styling)',
        category: 'hair',
        subCategory: 'cuts-sets',
        description: 'Bespoke event styling including elegant chignons, textured updos, half-up styles, and red-carpet hairstyles for parties and galas.',
        duration: '60 mins',
        popular: true,
        features: [
          'Couture formal updos & half-up styles',
          'Secure pinning & veil/accessory placement',
          'All-day hold for special events'
        ]
      },
      {
        id: 'hair-fringe-cut',
        name: 'Fringe Cut (Bangs)',
        category: 'hair',
        subCategory: 'cuts-sets',
        description: 'Micro-precision scissor reshaping of curtain bangs, wispy fringe, or blunt bangs to accentuate eye and cheekbone contours.',
        duration: '15 mins',
        features: [
          'Precision fringe / curtain bangs trim',
          'Face-framing silhouette refinement',
          'Quick touch-up service'
        ]
      },
      {
        id: 'hair-braids',
        name: 'Braids (Two to Five Braids)',
        category: 'hair',
        subCategory: 'cuts-sets',
        description: 'Artisanal French, Dutch, fishtail, and accent braiding with clean sectioning and secure all-day hold.',
        duration: '30 - 45 mins',
        features: [
          'Two to five custom braids',
          'French, Dutch or creative patterns',
          'Neat parting & long-lasting finish'
        ]
      },
      {
        id: 'hair-scalp-braids',
        name: 'Scalp Braids (Short / Medium / Long)',
        category: 'hair',
        subCategory: 'cuts-sets',
        description: 'Intricate scalp-hugging protective braids crafted with immaculate precision across all hair lengths.',
        duration: '60 - 90 mins',
        features: [
          'Scalp Braids Short',
          'Scalp Braids Medium',
          'Scalp Braids Long',
          'Clean geometric sectioning & scalp care'
        ]
      },
      {
        id: 'hair-wash-dry',
        name: 'Wash and Dry',
        category: 'hair',
        subCategory: 'cuts-sets',
        description: 'Refreshing salon scalp wash followed by a quick rough dry, ideal for clients on the move.',
        duration: '20 mins',
        features: [
          'Invigorating salon shampoo cleanse',
          'Towel dry & rough blowdry'
        ]
      },

      // 2. KIDS HAIR CARE
      {
        id: 'hair-kids-cut-under2',
        name: 'Kids Haircut (Below 2 yrs)',
        category: 'hair',
        subCategory: 'kids',
        description: 'Gentle, patient first haircut for infants and toddlers in a calm, caring salon atmosphere.',
        duration: '20 mins',
        features: [
          'Specialized infant & toddler care',
          'Patient, gentle scissor technique',
          'First haircut keepsake experience'
        ]
      },
      {
        id: 'hair-kids-cut-under10',
        name: 'Kids Haircut (Below 10 yrs)',
        category: 'hair',
        subCategory: 'kids',
        description: 'Neat, manageable, and stylish haircuts for young boys and girls tailored for school and casual wear.',
        duration: '30 mins',
        popular: true,
        features: [
          'Ages below 10 years',
          'Boys scissor/clipper cuts & girls bob/trims',
          'Gentle kid-friendly stylists'
        ]
      },
      {
        id: 'hair-kids-cut-10-15',
        name: 'Kids Haircut (10 to 15 yrs)',
        category: 'hair',
        subCategory: 'kids',
        description: 'Modern trend haircuts, fades, layered cuts, and styling for pre-teens and young teens.',
        duration: '35 mins',
        features: [
          'Ages 10 to 15 years',
          'Contemporary fades, tapers & layered shapes',
          'Light styling finish'
        ]
      },
      {
        id: 'hair-kids-wash-dry',
        name: 'Kids Wash & Dry',
        category: 'hair',
        subCategory: 'kids',
        description: 'Gentle tear-free scalp wash followed by a soft towel and blow dry for kids.',
        duration: '20 mins',
        features: [
          'Tear-free gentle kid shampoo',
          'Soothing scalp cleanse & soft dry'
        ]
      },
      {
        id: 'hair-kids-style',
        name: 'Kids Hair Style',
        category: 'hair',
        subCategory: 'kids',
        description: 'Charming party curls, braids, half-up styles, or smart grooming for birthdays, weddings, and special events.',
        duration: '30 mins',
        features: [
          'Special event & party styling for children',
          'Gentle curling, braiding or pomade setting',
          'Ribbon & clip accessories placement'
        ]
      },

      // 3. GENTS HAIR & GROOMING
      {
        id: 'hair-gents-cut-senior',
        name: 'Gents Shampoo & Cut (Senior Stylist)',
        category: 'hair',
        subCategory: 'gents',
        description: 'Executive men’s haircut by a Senior Stylist, including scalp wash, invigorating massage, neck taper, and styling.',
        duration: '45 mins',
        popular: true,
        features: [
          'Senior Stylist master precision',
          'Scalp wash & stimulating head massage',
          'Clean neckline razor taper & styled finish'
        ]
      },
      {
        id: 'hair-gents-cut-stylist',
        name: 'Gents Shampoo & Cut (Stylist)',
        category: 'hair',
        subCategory: 'gents',
        description: 'Tailored men’s scissor and clipper cut by a Stylist, with refreshing scalp cleanse and styled finish.',
        duration: '35 mins',
        features: [
          'Stylist scissor and clipper technique',
          'Cleansing scalp wash',
          'Texturizing & matte/pomade styling'
        ]
      },
      {
        id: 'hair-beard-sculpt',
        name: 'Beard Sculpt & Shape Up',
        category: 'hair',
        subCategory: 'gents',
        description: 'Architectural beard shaping tailored to complement your jawline, followed by razor line definition and nourishing beard oil.',
        duration: '25 mins',
        popular: true,
        features: [
          'Bespoke beard sculpting to facial structure',
          'Beard Trim Outline Shape Up',
          'Sharp cheek & neck razor definition',
          'Nourishing conditioning beard oil'
        ]
      },
      {
        id: 'hair-beard-trim',
        name: 'Beard Trim & Beard Trim with Shaving',
        category: 'hair',
        subCategory: 'gents',
        description: 'Neat clipper beard length trimming or complete beard trim combined with traditional hot towel shaving.',
        duration: '30 mins',
        features: [
          'Beard Trim clipper reduction',
          'Beard Trim with Shaving option',
          'Warm towel compress & aftershave balm'
        ]
      },
      {
        id: 'hair-full-shave',
        name: 'Full Shave',
        category: 'hair',
        subCategory: 'gents',
        description: 'Classic barber wet shave with hot lather, warm towel compress, precision straight razor glide, and soothing balm.',
        duration: '30 mins',
        features: [
          'Traditional hot lather wet shave',
          'Pore-opening warm towel compresses',
          'Ultra-close shave & cooling post-shave balm'
        ]
      },
      {
        id: 'hair-gents-colour',
        name: 'Gents Hair Colour (Classic & So Pure / Jeval)',
        category: 'hair',
        subCategory: 'gents',
        description: 'Subtle grey blending or full head colour using premium gentle formulations that look completely natural.',
        duration: '45 - 60 mins',
        features: [
          'Roots Colour Only (Client’s Colour)',
          'Root Colour (By Salon)',
          'Full Head Colour (Classic)',
          'Full Head Colour (So Pure Organic & Jeval)'
        ]
      },
      {
        id: 'hair-gents-lightening',
        name: 'Gents Prelightening, Bleaching & Highlight Cap',
        category: 'hair',
        subCategory: 'gents',
        description: 'High-lift blonde bleaching, tip lightening, highlight cap technique, and Bond Fusion treatment for gentlemen.',
        duration: '60 - 90 mins',
        features: [
          'Prelightening | Bleaching (Classic & So Pure / Jeval)',
          'Highlight Cap precision technique',
          'Prelightening with Bond Fusion (3ml/30ml)'
        ]
      },
      {
        id: 'hair-gents-oway',
        name: 'Gents OWAY Organic Hair Colour',
        category: 'hair',
        subCategory: 'gents',
        description: '100% ammonia-free biodynamic organic hair colour for gentlemen who prefer chemical-free, natural scalp health.',
        duration: '45 - 60 mins',
        features: [
          'OWAY Root Colour',
          'OWAY Full Head Colour',
          'Italian organic botanicals & phytokeratin'
        ]
      },

      // 4. HAIR COLOUR, HIGHLIGHTS & TONING
      {
        id: 'hair-ladies-root-colour',
        name: 'Ladies Root Colour (Classic)',
        category: 'hair',
        subCategory: 'colour',
        description: 'Seamless grey coverage and root retouches using Keune and L’Oréal master colour formulations.',
        duration: '60 mins',
        popular: true,
        features: [
          'Roots Colour Only (Client’s Colour)',
          'Root Colour (By Salon)',
          'Root Colour Half & Root Colour (Less Hair)',
          '100% grey coverage with high-shine gloss'
        ]
      },
      {
        id: 'hair-ladies-root-colour-sopure',
        name: 'Ladies Root Colour (So Pure & Jeval)',
        category: 'hair',
        subCategory: 'colour',
        description: 'Mild, ammonia-free botanical root tints enriched with certified organic argan oil and essential plant extracts.',
        duration: '60 mins',
        features: [
          'Root Colour So Pure (Organic phytokeratin)',
          'Root Colour Jeval (Botanical ammonia-free)',
          'Extremely gentle on sensitive scalps'
        ]
      },
      {
        id: 'hair-ladies-full-colour',
        name: 'Ladies Full Head Colour (Classic)',
        category: 'hair',
        subCategory: 'colour',
        description: 'Rich, multi-dimensional full head colour tailored to your skin tone and features across all hair lengths.',
        duration: '90 - 120 mins',
        popular: true,
        features: [
          'Full Head Colour (Client’s Colour)',
          'Full Head Colour Short',
          'Full Head Colour Shoulder',
          'Full Head Colour Bust Length & Waist Length',
          'Colour lock gloss seal'
        ]
      },
      {
        id: 'hair-ladies-full-colour-sopure',
        name: 'Ladies Full Head Colour (So Pure & Jeval)',
        category: 'hair',
        subCategory: 'colour',
        description: 'Organic and botanical ammonia-free full head coloration providing deep luminous tones without scalp irritation.',
        duration: '90 - 120 mins',
        features: [
          'Full Head Colour Short (So Pure & Jeval)',
          'Full Head Colour Shoulder (So Pure & Jeval)',
          'Full Head Colour Bust Length (So Pure & Jeval)',
          'Full Head Colour Waist Length (So Pure & Jeval)'
        ]
      },
      {
        id: 'hair-highlights-classic',
        name: 'Hair Highlights (Classic)',
        category: 'hair',
        subCategory: 'colour',
        description: 'Dimensional foil highlights and hand-placed accents creating radiant depth and sun-kissed reflection across all lengths.',
        duration: '120 - 180 mins',
        popular: true,
        features: [
          'Highlights Short & Highlights Bob',
          'Highlights Shoulder',
          'Highlights Bust Length',
          'Highlights Waist Length',
          'Custom placement for face framing & dimension'
        ]
      },
      {
        id: 'hair-highlights-sopure',
        name: 'Hair Highlights (So Pure & Jeval)',
        category: 'hair',
        subCategory: 'colour',
        description: 'Gentle plant-enriched lightening creating soft, luminous ribbons of blonde and caramel dimension.',
        duration: '120 - 180 mins',
        features: [
          'Highlights Short & Bob (So Pure & Jeval)',
          'Highlights Shoulder (So Pure & Jeval)',
          'Highlights Bust Length (So Pure & Jeval)',
          'Highlights Waist Length (So Pure & Jeval)'
        ]
      },
      {
        id: 'hair-prelightening-classic',
        name: 'Prelightening | Bleaching (Classic)',
        category: 'hair',
        subCategory: 'colour',
        description: 'Professional high-lift blonde lifting and prelightening prepared with protective conditioners across all hair lengths.',
        duration: '90 - 150 mins',
        features: [
          'Prelightening Short & Bob',
          'Prelightening Shoulder',
          'Prelightening Bust Length',
          'Prelightening Waist Length'
        ]
      },
      {
        id: 'hair-prelightening-sopure',
        name: 'Prelightening | Bleaching (So Pure & Jeval)',
        category: 'hair',
        subCategory: 'colour',
        description: 'Ammonia-free plant-based gentle bleaching preserving internal fiber hydration during maximum lift.',
        duration: '90 - 150 mins',
        features: [
          'Prelightening Short & Bob (So Pure & Jeval)',
          'Prelightening Shoulder (So Pure & Jeval)',
          'Prelightening Bust Length (So Pure & Jeval)',
          'Prelightening Waist Length (So Pure & Jeval)'
        ]
      },
      {
        id: 'hair-prelightening-bond',
        name: 'Prelightening with Bond Fusion',
        category: 'hair',
        subCategory: 'colour',
        description: 'Advanced lightening infused with Keune Bond Fusion to repair and fortify broken disulfide bonds while lifting.',
        duration: '90 - 150 mins',
        popular: true,
        features: [
          'Prelightening with Bond Fusion (3ml/30ml)',
          'Available with Classic and So Pure & Jeval ranges',
          'Prevents breakage and protects elasticity'
        ]
      },
      {
        id: 'hair-toning',
        name: 'Hair Toning (Classic & So Pure / Jeval)',
        category: 'hair',
        subCategory: 'colour',
        description: 'Neutralizing gloss glaze removing unwanted yellow, brassy, or copper tones, leaving hair luminous and conditioned.',
        duration: '30 - 45 mins',
        features: [
          'Toning Short, Bob & Shoulder',
          'Toning Bust Length & Waist Length',
          'So Pure & Jeval botanical toning options',
          'High-gloss translucent glaze finish'
        ]
      },

      // 5. OWAY ORGANIC HAIR COLOUR
      {
        id: 'hair-oway-root-full',
        name: 'OWAY Organic Root & Full Head Colour',
        category: 'hair',
        subCategory: 'oway',
        description: 'Certified organic, Italian biodynamic fair-trade hair colour formulated with essential oils and zero ammonia.',
        duration: '60 - 120 mins',
        popular: true,
        features: [
          'OWAY Root Colour',
          'OWAY Full Head Colour Short & Bob',
          'OWAY Full Head Colour Shoulder',
          'OWAY Full Head Colour Bust Length & Waist Length',
          '100% ammonia-free & zero synthetic fragrance'
        ]
      },
      {
        id: 'hair-oway-highlights-toning',
        name: 'OWAY Organic Highlights & Toning',
        category: 'hair',
        subCategory: 'oway',
        description: 'Gentle biodynamic highlights and toner glazes formulated with organic extracts to nourish the hair cuticle.',
        duration: '90 - 150 mins',
        features: [
          'OWAY Highlights (Short, Bob, Shoulder, Bust, Waist)',
          'OWAY Toning (Short, Bob, Shoulder, Bust, Waist)',
          'Infused with organic biodynamic phytokeratin'
        ]
      },

      // 6. RELAXING, BONDING, KERATIN & NANOPLASTY
      {
        id: 'hair-relaxing',
        name: 'Hair Relaxing (Classic & Jeval)',
        category: 'hair',
        subCategory: 'smoothing',
        description: 'Softens, smooths, and loosens tight curls or coarse wavy hair textures for manageable and frizz-free tresses.',
        duration: '120 - 180 mins',
        features: [
          'Relaxing Short & Shoulder',
          'Relaxing Bust Length',
          'Relaxing Waist & Longer',
          'Relaxing Front Roots targeted touch-up',
          'Jeval botanical relaxing formulation available'
        ]
      },
      {
        id: 'hair-bonding-classic',
        name: 'Permanent Hair Bonding / Rebonding (Classic)',
        category: 'hair',
        subCategory: 'smoothing',
        description: 'Signature Japanese thermal bonding delivering permanent pin-straight, ultra-glossy glass hair with long-lasting silkiness.',
        duration: '180 - 240 mins',
        popular: true,
        features: [
          'Bonding Short & Shoulder',
          'Bonding Bust Length',
          'Bonding Waist & Longer',
          'Targeted touch-ups: Front Roots, Ear to Ear, Crown',
          'Permanent sleek pin-straight transformation'
        ]
      },
      {
        id: 'hair-bonding-jeval',
        name: 'Permanent Hair Bonding / Rebonding (Jeval)',
        category: 'hair',
        subCategory: 'smoothing',
        description: 'Botanical-based permanent rebonding utilizing conditioning plant agents to protect hair softness while straightening.',
        duration: '180 - 240 mins',
        features: [
          'Bonding Short (Jeval)',
          'Bonding Shoulder (Jeval)',
          'Bonding Bust Length (Jeval)',
          'Bonding Waist & Longer (Jeval)'
        ]
      },
      {
        id: 'hair-keratin',
        name: 'Keratin Smoothing Treatment',
        category: 'hair',
        subCategory: 'smoothing',
        description: 'Intense keratin protein infusion sealing porous cuticles, banishing frizz, and repelling tropical humidity for up to 5 months.',
        duration: '120 - 180 mins',
        popular: true,
        features: [
          'Keratin Short (40ml) & Shoulder (60ml)',
          'Keratin Bust Length (80ml)',
          'Keratin Waist & Longer (120ml)',
          'Targeted options: Front Roots, Ear to Ear, Crown',
          'Eliminates frizz & cuts styling time in half'
        ]
      },
      {
        id: 'hair-nanoplasty',
        name: 'Nanoplasty Smoothing Treatment',
        category: 'hair',
        subCategory: 'smoothing',
        description: 'State-of-the-art organic amino acid treatment reconstructing hair internally for straight, glossy, and healthy hair.',
        duration: '150 - 210 mins',
        popular: true,
        features: [
          'Nanoplasty Short (40ml) & Shoulder (60ml)',
          'Nanoplasty Bust Length (80ml)',
          'Nanoplasty Waist & Longer (120ml)',
          'Formaldehyde-free organic amino acid formula',
          'Deep capillary realignment & mirror shine'
        ]
      },
      {
        id: 'hair-perming',
        name: 'Hair Perming (Spiral, Stack & Body Perm)',
        category: 'hair',
        subCategory: 'smoothing',
        description: 'Contemporary permanent wave texturizing creating defined spiral curls, structural volume, or soft beachy body waves.',
        duration: '90 - 150 mins',
        features: [
          'Spiral Perm for defined bouncy spring curls',
          'Stack Perm for layered architectural volume',
          'Body Perm for natural waves & root lift'
        ]
      },

      // 7. RESTORATIVE SCALP THERAPIES, BOND FUSION, HAIR SPA & BOTOX
      {
        id: 'hair-oil-massage',
        name: 'Therapeutic Head Oil Massage',
        category: 'hair',
        subCategory: 'treatments',
        description: 'Ancient scalp acupressure massage with warm therapeutic botanical oils to relieve stress and stimulate blood flow to hair roots.',
        duration: '30 - 45 mins',
        popular: true,
        features: [
          'Oil Massage with Steam (Gents)',
          'Oil Massage (Ladies)',
          'Oil Massage (Kids)',
          'Deep scalp tension relief & root nourishment'
        ]
      },
      {
        id: 'hair-oil-massage-hf',
        name: 'Head Oil Massage with High Frequency',
        category: 'hair',
        subCategory: 'treatments',
        description: 'Scalp massage combined with high-frequency ozone therapy to sanitize scalp microflora and stimulate dormant hair follicles.',
        duration: '45 - 60 mins',
        features: [
          'High-frequency electrotherapy scalp stimulation',
          'High Frequency (Add On) service available',
          'Improves cellular oxygenation & root vitality'
        ]
      },
      {
        id: 'hair-conditioning',
        name: 'Conditioning Treatments (Classic)',
        category: 'hair',
        subCategory: 'treatments',
        description: 'Deep moisture conditioning mask replenishing lipid hydration, silkiness, and manageability across all lengths.',
        duration: '45 mins',
        features: [
          'Conditioning Treatment Bob',
          'Conditioning Treatment Shoulder',
          'Conditioning Treatment Bust Length',
          'Conditioning Treatment Waist & Longer'
        ]
      },
      {
        id: 'hair-sopure-scalp',
        name: 'So Pure Scalp Therapies (Anti Hair Fall & Exfoliating)',
        category: 'hair',
        subCategory: 'treatments',
        description: '100% plant-derived essential oil scalp treatments targeting thinning hair, hair fall, and stubborn dandruff flaking.',
        duration: '45 - 60 mins',
        popular: true,
        features: [
          'Anti Hair Fall Energizing Treatment (Scalp)',
          'Exfoliating Treatment (Dandruff)',
          'Exfoliating Treatment (Scalp Detox)',
          'Organic certified essential oils & argan therapy'
        ]
      },
      {
        id: 'hair-bond-fusion',
        name: 'Keune Bond Fusion Treatment',
        category: 'hair',
        subCategory: 'treatments',
        description: 'Restores and strengthens broken disulfide bonds within hair fibres, doubling hair strength and repairing chemical or heat damage.',
        duration: '45 - 60 mins',
        popular: true,
        features: [
          'Keune Bond Fusion Short & Bob',
          'Keune Bond Fusion Shoulder & Bust Length',
          'Keune Bond Fusion Waist & Longer',
          'Adding Bond Fusion Half Tube (3ml) additive'
        ]
      },
      {
        id: 'hair-hair-spa',
        name: 'Hair Spa Ritual',
        category: 'hair',
        subCategory: 'treatments',
        description: 'Deep conditioning cream bath with micro-mist steam infusion and relaxing scalp massage for soft, revived hair.',
        duration: '45 - 60 mins',
        features: [
          'Hair Spa Short & Bob',
          'Hair Spa Shoulder',
          'Hair Spa Bust Length & Waist & Longer',
          'Micro-mist steam infusion & calming scalp massage'
        ]
      },
      {
        id: 'hair-botox',
        name: 'Hair Botox Treatment',
        category: 'hair',
        subCategory: 'treatments',
        description: 'Intense anti-aging deep-conditioning treatment filling broken fiber fissures with collagen, botanicals, and proteins for glass-like shine.',
        duration: '60 - 90 mins',
        popular: true,
        features: [
          'Botox Hair Treatment (Full Head)',
          'Botox Fringe targeted smoothing',
          'Plumps thin distressed hair fibers',
          'Reverses heat & chemical porosity'
        ]
      }
    ]
  },
  {
    id: 'skin',
    title: 'Skin Aesthetics & Facials',
    subtitle: 'Sothys Paris, Jovees Herbal, Advanced Derma Care & Brow Artistry',
    description: 'Partnered with French skincare institute Sothys Paris, Jovees Herbal, and clinical derma technology to reveal translucent, hydrated, and youthful radiance.',
    image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1200&q=80',
    items: [
      {
        id: 'skin-sothys-cleanup',
        name: 'Sothys Clean Up',
        category: 'skin',
        description: 'Deep pore cleansing, enzymatic exfoliation, gentle steam extraction, and calming botanical mask.',
        duration: '45 mins',
        features: [
          'Sothys Paris formulations',
          'Pore purification & gentle extraction',
          'Finishing skin hydration'
        ]
      },
      {
        id: 'skin-sothys-basic',
        name: 'Sothys Basic Facial',
        category: 'skin',
        description: 'Complete dermatological facial with European lymph drainage facial massage and customized nutrient mask.',
        duration: '60 mins',
        popular: true,
        features: [
          'Sothys Paris skincare',
          'Relaxing acupressure facial massage',
          'Customized soothing mask'
        ]
      },
      {
        id: 'skin-sothys-ctox',
        name: 'Sothys C Tox Treatment',
        category: 'skin',
        description: 'Intense anti-pollution and oxygenating facial flushing environmental toxins and restoring radiant vitality.',
        duration: '75 mins',
        features: [
          'Anti-pollution peptide complex',
          'Cellular oxygen booster',
          'Illuminating glow finish'
        ]
      },
      {
        id: 'skin-sothys-correcting',
        name: 'Sothys Correcting Line (Pimple & Acne Care)',
        category: 'skin',
        description: 'Specialized clinical treatment purifying congested pores, regulating excess sebum, and treating active blemishes.',
        duration: '75 mins',
        features: [
          'Salicylic acid & tea tree extracts',
          'Pore decongestion',
          'Anti-inflammatory calamine finish'
        ]
      },
      {
        id: 'skin-sothys-youth',
        name: 'Sothys Youth Treatment (Lifting & Contouring)',
        category: 'skin',
        description: 'Multi-zone sculpting anti-aging protocol firming cheek contours, smoothing wrinkles, and tightening facial silhouette.',
        duration: '90 mins',
        popular: true,
        features: [
          'Patented saffron & sophora tri-complex',
          'Toning manual acupressure',
          'Firms jawline and cheek contours'
        ]
      },
      {
        id: 'skin-sothys-eye',
        name: 'Sothys Eye Treatment',
        category: 'skin',
        description: 'Targeted cooling and lymphatic treatment reducing dark circles, under-eye puffiness, and fine crow’s feet wrinkles.',
        duration: '45 mins',
        features: [
          'Dedicated peri-orbital eye contour care',
          'Decongesting porcelain spoon massage',
          'Smoothing firming eye patch'
        ]
      },
      {
        id: 'skin-sothys-seasonal',
        name: 'Sothys Seasonal Treatment',
        category: 'skin',
        description: 'Cocktail of seasonal fruit vitamins and antioxidants replenishing essential trace minerals and restoring radiance.',
        duration: '75 mins',
        features: [
          'Seasonal botanical antioxidant extracts',
          'Revives tired dull skin',
          'Immediate luminous glow'
        ]
      },
      {
        id: 'skin-sothys-detox',
        name: 'Sothys Detox Energising Treatment',
        category: 'skin',
        description: 'Intense Siberian ginseng energizing ritual recharging exhausted cells to protect against aging and fatigue.',
        duration: '75 mins',
        features: [
          'Organic Siberian ginseng extract',
          'Deep cellular energizer',
          'Recharges fatigued complexion'
        ]
      },
      {
        id: 'skin-sothys-hydrating',
        name: 'Sothys Hydrating Treatment',
        category: 'skin',
        description: 'Multi-layer hyaluronic acid infusion quenching dehydrated skin and restoring epidermal moisture barrier elasticity.',
        duration: '75 mins',
        popular: true,
        features: [
          'Boletus 1055 mushroom extract & triple hyaluronic acid',
          'Deep moisture reservoir replenishment',
          'Plump, dewy finish'
        ]
      },
      {
        id: 'skin-sothys-arbutin',
        name: 'Sothys Arbutin Brightening Treatment',
        category: 'skin',
        description: 'Advanced pigmentation-correcting facial diminishing sun spots, post-acne marks, and uneven skin tone.',
        duration: '75 mins',
        features: [
          'Pure arbutin lightening complex',
          'Fades hyperpigmentation & sun damage',
          'Uniform crystal radiance'
        ]
      },
      {
        id: 'skin-facial-addons',
        name: 'Facial Add-Ons & Ampoules (Sothys)',
        category: 'skin',
        description: 'Targeted clinical booster ampoules and electrotherapy add-ons to enhance your facial treatment results.',
        duration: '15 mins',
        features: [
          'Ampoules (Add to Facial) (Sothys)',
          'Whitening Vit C Ampoule (Add to Facial) (Sothys)',
          'Radiant Ampoule (Add to Facial) (Sothys)',
          'Refirming Ampoule (Add to Facial) (Sothys)',
          'High Frequency Only'
        ]
      },
      {
        id: 'skin-jovees-mizu',
        name: 'Jovees & Mizu Facials',
        category: 'skin',
        description: 'Herbal botanical treatments and hydration clean-ups for gentle, natural radiance.',
        duration: '60 mins',
        features: [
          'Jovees Gold Facial (24K Gold)',
          'Jovees Clean Up & Jovees Facial',
          'Mizu Clean Up & Mizu Facial',
          'Natural herbal and botanical extracts'
        ]
      },
      {
        id: 'skin-advanced',
        name: 'Advanced Skin Treatments (DX, Hydra Facial, Peels & Dermaplaning)',
        category: 'skin',
        description: 'Clinical dermal treatments combining mechanical exfoliation, deep hydra infusion, and chemical peels.',
        duration: '45 - 75 mins',
        popular: true,
        features: [
          'DX Facial',
          'Hydra Facial deep pore infusion',
          'Peel Treatment skin resurfacing',
          'Derma Plan',
          'Derma Plan (with Facial)'
        ]
      },
      {
        id: 'skin-brows-lashes',
        name: 'Brows & Lashes (Lamination & Microblading)',
        category: 'skin',
        description: 'Semi-permanent brow styling and micro-pigmentation creating full, symmetrical, and beautifully defined arches.',
        duration: '60 - 120 mins',
        popular: true,
        features: [
          'Eyebrow Lamination for fluffy, structured arches',
          'Microblading semi-permanent hair stroke artistry',
          'Long-lasting natural definition'
        ]
      }
    ]
  },
  {
    id: 'nails',
    title: 'The Nail Bar',
    subtitle: 'Manicures, Pedicures, Gelish & Hand/Foot Spa Rituals',
    description: 'Immerse your hands and feet in our dedicated Nail Bar lounges with autoclave surgical sterilization, paraffin wax, and French gel finishes.',
    image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=1200&q=80',
    items: [
      {
        id: 'nails-manicure',
        name: 'Manicure Collection',
        category: 'nails',
        description: 'Aromatherapy hand bath, precise nail shaping, cuticle nourishment, and flawless polish finish.',
        duration: '45 - 60 mins',
        popular: true,
        features: [
          'Manicure without Colour',
          'Manicure with Colour',
          'Gel Manicure (Chip-free LED cure)',
          'Gel Manicure French Tip'
        ]
      },
      {
        id: 'nails-pedicure',
        name: 'Pedicure Collection',
        category: 'nails',
        description: 'Relaxing whirlpool foot soak, callus buffing, dead skin exfoliation, and relaxing foot and calf massage.',
        duration: '60 - 75 mins',
        popular: true,
        features: [
          'Pedicure without Colour',
          'Pedicure with Colour',
          'Normal Pedicure',
          'Spa Pedicure (Deep scrub & masque)',
          'Gel Pedicure & Gel Pedicure French Tip'
        ]
      },
      {
        id: 'nails-colour-care',
        name: 'Nail Colour & Care Services',
        category: 'nails',
        description: 'Express nail file and polish changes, kids nail care, and gentle product removals.',
        duration: '20 - 45 mins',
        features: [
          'Cut & File Both Hands / Both Feet',
          'Colour Change Hands / Feet',
          'Kids Colour Change Hands / Feet',
          'Gel Colour Change without Manicure / Pedicure',
          'Gel Colour Change French Tips',
          'Removal Jelish, Removal Acrylic & Removal Gel Polish'
        ]
      },
      {
        id: 'nails-addons',
        name: 'Hand & Foot Spa Add-Ons',
        category: 'nails',
        description: 'Luxurious therapeutic add-ons to pamper tired limbs and deeply hydrate dry skin.',
        duration: '20 - 40 mins',
        popular: true,
        features: [
          'Arms or Legs Scrub',
          'Arms or Legs Pack',
          'Targeted Foot Massage & Shoulder Massage',
          'Paraffin Wax Full Arms & Legs (Each)',
          'Paraffin Wax Half Arms & Legs (Each)'
        ]
      }
    ]
  },
  {
    id: 'waxing',
    title: 'Waxing, Threading & Skin Bleaching',
    subtitle: 'Hygienic Full Body Waxing, Precision Threading & Gentle Bleaching',
    description: 'Strict salon hygiene protocols with strictly no double-dipping, single-use spatulas, soothing pre-wax oils, and delicate chamomile strip waxes.',
    image: 'https://images.unsplash.com/photo-1512290900672-1f0233329f78?auto=format&fit=crop&w=1200&q=80',
    items: [
      {
        id: 'waxing-threading',
        name: 'Precision Facial Threading',
        category: 'waxing',
        description: 'Traditional antibacterial cotton thread technique shaping sharp, balanced arches and removing facial fuzz.',
        duration: '15 - 35 mins',
        popular: true,
        features: [
          'Threading Eyebrows & Middle of the Eyebrows',
          'Threading Eyebrows with Tint',
          'Threading Upper Lip & Chin',
          'Threading Full Face'
        ]
      },
      {
        id: 'waxing-facial-areas',
        name: 'Facial & Targeted Waxing',
        category: 'waxing',
        description: 'Gentle low-temperature wax removing fine hair across facial and delicate zones.',
        duration: '15 - 30 mins',
        features: [
          'Waxing Full Face & Side Burns',
          'Waxing Underarms',
          'Waxing Upper Lip, Lower Lip & Chin',
          'Waxing Eyebrows & Fingers',
          'Waxing Ear & Nose'
        ]
      },
      {
        id: 'waxing-strip-body',
        name: 'Strip Waxing (Body & Intimate)',
        category: 'waxing',
        description: 'Silky smooth full body and targeted waxing leaving limbs radiant for up to 4 weeks.',
        duration: '30 - 90 mins',
        popular: true,
        features: [
          'Strip Wax Full Legs & Half Legs',
          'Strip Wax Full Arms & Half Arms',
          'Strip Wax Stomach, Full Back, Full Front & Back (Buttocks)',
          'Strip Wax Bikini Line & Strip Wax Brazilian',
          'Strip Wax Beach Body (Legs, Arms, Underarms, Bikini Line)',
          'Strip Wax Full Body & Full Body + Brazilian'
        ]
      },
      {
        id: 'waxing-bleaching',
        name: 'Skin Bleaching (Face & Body)',
        category: 'waxing',
        description: 'Gentle herbal bleaching lightening fine dark facial and body hair for a uniform, luminous complexion.',
        duration: '20 - 45 mins',
        features: [
          'Bleach Full Face',
          'Bleach Full Arms & Full Legs',
          'Bleach Full Back & Full Front',
          'Bleach Stomach & Bleach Underarm'
        ]
      }
    ]
  },
  {
    id: 'body',
    title: 'Spa Massages & Body Rituals',
    subtitle: 'Therapeutic Full Body Massages, Steam, Scrubs & Royal Day Spa',
    description: 'Unwind with Swedish, Balinese, and acupressure strokes, hydrothermal steam suites, organic Ceylon scrubs, and day spa retreats.',
    image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=1200&q=80',
    items: [
      {
        id: 'body-massages',
        name: 'Therapeutic Spa Massages',
        category: 'body',
        description: 'Expert strokes using warm aromatic botanical oils to melt deep muscle knots and soothe mental stress.',
        duration: '45 - 90 mins',
        popular: true,
        features: [
          'Full Body Massage',
          'Back Massage (Targeted spinal & shoulder tension)',
          'Head, Neck & Shoulder Massage',
          'Foot Reflexology (Acupressure meridian massage)'
        ]
      },
      {
        id: 'body-rituals-steam',
        name: 'Body Rituals & Steam Experiences',
        category: 'body',
        description: 'Private hydrothermal steam sessions, organic exfoliation scrubs, botanical body packs, and complete wellness rituals.',
        duration: '15 - 120 mins',
        popular: true,
        features: [
          'Steam Only (15 mins)',
          'Body Steam & Scrub',
          'Body Steam, Scrub & Pack (Normal)',
          'Body Steam, Scrub & Pack (Sothys Paris)',
          'Body Steam, Scrub, Pack & Massage'
        ]
      },
      {
        id: 'body-day-in-spa',
        name: 'Signature "Day in the Spa" Experience',
        category: 'body',
        description: 'The ultimate royal beauty retreat combining body rituals, facial care, nail grooming, and complimentary blowdry.',
        duration: '240 mins',
        popular: true,
        features: [
          'Body Scrub & Full Body Massage',
          'Body Pack & Herbal Steam Room',
          'Sothys Paris Facial included',
          'Manicure & Pedicure included',
          'Complimentary styled blowdry finish'
        ]
      }
    ]
  },
  {
    id: 'makeup',
    title: 'Makeup, Saree Draping & Dressings',
    subtitle: 'Event Makeup, Saree Pleating, Hair Sets & Family Dressing',
    description: 'Expert event and occasion makeup, immaculate Kandyan and Indian saree draping, lash extensions, and family event grooming.',
    image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=1200&q=80',
    items: [
      {
        id: 'makeup-event',
        name: 'Event Makeup & Dressing',
        category: 'makeup',
        description: 'Professional makeup for galas, evening functions, parties, and weddings tailored to your features and lighting.',
        duration: '45 - 90 mins',
        popular: true,
        features: [
          'Make Up application',
          'Eye Make Up & Eye Lashes application',
          'Full Dressing service',
          'Long-wear camera-ready finish'
        ]
      },
      {
        id: 'makeup-saree-hair',
        name: 'Saree Draping & Blow Dry',
        category: 'makeup',
        description: 'Crisp, symmetrical pleating and secure pin placement for Kandyan Osariya, Indian silk sarees, and styled blow dry.',
        duration: '30 - 45 mins',
        popular: true,
        features: [
          'Saree Drape (Kandyan Osariya & Indian pleating)',
          'Blow Dry styled finish',
          'Secure all-day pin placement'
        ]
      },
      {
        id: 'makeup-gents-kids',
        name: 'Gents & Kids Grooming',
        category: 'makeup',
        description: 'Camera-ready light makeup and styling for groomsmen, fathers, and children for family wedding celebrations.',
        duration: '20 - 30 mins',
        features: [
          'Gents Make Up (Matte shine-free complexion)',
          'Gents Hair Set',
          'Kids Make Up for celebrations'
        ]
      }
    ]
  }
];
