import { ServiceCategory } from '../types';

export const servicesData: ServiceCategory[] = [
  {
    id: 'hair',
    title: 'Haute Coiffure & Hair Therapy',
    subtitle: 'Precision Cuts, Transformative Colour & Restorative Rituals',
    description: 'Guided by international hairdressing academies and four decades of salon leadership, our master stylists create bespoke cuts, vibrant tones, and nourishing treatments tailored to your hair texture and face silhouette.',
    image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1200&q=80',
    items: [
      {
        id: 'hair-1',
        name: 'Signature Cut, Shampoo & Blow Dry',
        category: 'hair',
        description: 'Consultation with senior stylist, relaxing scalp wash, customized precision cut, and professional voluminous blowout styling.',
        duration: '60 mins',
        price: 'From LKR 6,500',
        popular: true,
        features: ['Consultation & face framing', 'Luxury shampoo & conditioning', 'Bespoke blow dry finish']
      },
      {
        id: 'hair-2',
        name: 'Keratin Smoothing Infusion',
        category: 'hair',
        description: 'Intense anti-frizz formaldeyhde-free keratin restructuring treatment delivering sleek, silky, luminous hair for up to 4-5 months.',
        duration: '150 mins',
        price: 'From LKR 24,000',
        popular: true,
        features: ['Deep cuticle sealing', 'Reduces blow-dry time by 50%', 'Humidity resistant for Sri Lankan climate']
      },
      {
        id: 'hair-3',
        name: 'Japanese Hair Rebonding',
        category: 'hair',
        description: 'Permanent thermal straightening system that transforms coarse, curly, or unruly curls into pin-straight, ultra-glossy glass hair.',
        duration: '180 mins',
        price: 'From LKR 26,000',
        features: ['Permanent sleek result', 'Neutralizing conditioning mask', 'Includes post-care guidance']
      },
      {
        id: 'hair-4',
        name: 'Couture Balayage & Highlights',
        category: 'hair',
        description: 'Hand-painted dimensional multidimensional balayage, foilyage or fine babylights tailored to your natural undertone and hair movement.',
        duration: '180 mins',
        price: 'From LKR 18,500',
        popular: true,
        features: ['Customized toner gloss', 'Bond-building protection', 'Seamless root blending']
      },
      {
        id: 'hair-5',
        name: 'Full Head Global Colour & Gloss',
        category: 'hair',
        description: 'Rich, uniform ammonia-free conditioning colour infused with nourishing botanical oils for intense radiance and 100% grey coverage.',
        duration: '90 mins',
        price: 'From LKR 12,500',
        features: ['Rich multi-tonal shine', 'Colour lock treatment', 'Gentle scalp formulation']
      },
      {
        id: 'hair-6',
        name: 'Root Regrowth Retouch',
        category: 'hair',
        description: 'Targeted root touch-up seamlessly blending new regrowth with your existing salon shade.',
        duration: '60 mins',
        price: 'From LKR 7,500',
        features: ['Precise application', 'Scalp barrier protection', 'Express rinse & blow dry']
      },
      {
        id: 'hair-7',
        name: 'Luxe Hair Extensions Application',
        category: 'hair',
        description: '100% premium Remy human hair extensions expertly fitted for instant length, thickness, and red-carpet volume.',
        duration: '120 mins',
        price: 'Upon Consultation',
        features: ['Tape-in or Micro-ring methods', 'Seamless color matching', 'Cut & blended finish']
      },
      {
        id: 'hair-8',
        name: 'Deep Caviar Scalp & Hair Spa Ritual',
        category: 'hair',
        description: 'Decadent multi-step restorative ritual reviving damaged, brittle, or chemically treated strands with pure amino acids.',
        duration: '75 mins',
        price: 'From LKR 8,500',
        features: ['Micro-mist steam therapy', 'Aromatherapeutic head massage', 'Leaves hair silky soft']
      },
      {
        id: 'hair-9',
        name: 'Glamour Blowout, Ironing & Tonging',
        category: 'hair',
        description: 'Glamorous Hollywood waves, bouncy beach curls, or high-gloss straight ironing for evening events and celebrations.',
        duration: '45 mins',
        price: 'From LKR 4,800',
        features: ['Heat defense protection', 'Long-lasting hold', 'High-shine serum']
      },
      {
        id: 'hair-10',
        name: 'Intricate Braiding & High Ponytails',
        category: 'hair',
        description: 'Artisanal fishtail, French, Dutch braids, or sleek editorial ponytail styles for casual chic or runway events.',
        duration: '45 mins',
        price: 'From LKR 4,500',
        features: ['Custom hair accessories available', 'Secure all-day hold']
      }
    ]
  },
  {
    id: 'skin',
    title: 'Skin Aesthetics & Facials',
    subtitle: 'Dermatologically Inspired Radiance & Anti-Ageing Therapies',
    description: 'Immerse your skin in clinical purity and botanical luxury. From deep pore purifying to oxygen infusing and hydro-brightening facials, each treatment restores youthful suppleness.',
    image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1200&q=80',
    items: [
      {
        id: 'skin-1',
        name: 'Hydra-Infusion Glow Facial',
        category: 'skin',
        description: 'Deep vortex cleansing, gentle chemical exfoliation, vacuum extraction, and multi-peptide hydration for instant plumping and luminous glass skin.',
        duration: '75 mins',
        price: 'LKR 14,500',
        popular: true,
        features: ['Vortex pore purification', 'Antioxidant serum infusion', 'LED light rejuvenation']
      },
      {
        id: 'skin-2',
        name: '24K Gold Cellular Rejuvenation Facial',
        category: 'skin',
        description: 'Royal indulgence infusing pure 24-carat gold leaf and collagen stimulating serums to stimulate micro-circulation and firm skin contours.',
        duration: '90 mins',
        price: 'LKR 18,500',
        popular: true,
        features: ['Pure 24K gold foil sheets', 'Lymphatic face & neck sculpting', 'Immediate luminous glow']
      },
      {
        id: 'skin-3',
        name: 'Pure Balance Deep Cleansing & Clarifying',
        category: 'skin',
        description: 'Targeted clarifying treatment for congested, oily, and breakout-prone skin. Eliminates blackheads, balances sebum, and minimizes pores.',
        duration: '60 mins',
        price: 'LKR 9,500',
        features: ['Ozone steam & painless extraction', 'High-frequency antibacterial therapy', 'Soothing tea-tree alginate mask']
      },
      {
        id: 'skin-4',
        name: 'Illuminating Vitamin C Brightening Therapy',
        category: 'skin',
        description: 'Potent ascorbic acid brightening concentrate addressing sun spots, tropical hyperpigmentation, and uneven tone.',
        duration: '75 mins',
        price: 'LKR 12,800',
        features: ['Triple enzyme exfoliation', 'Targeted dark spot therapy', 'Instantly radiant complexion']
      },
      {
        id: 'skin-5',
        name: 'Anti-Ageing Collagen Peptide Lifting Facial',
        category: 'skin',
        description: 'Non-invasive contouring treatment stimulating cellular turnover and elasticity with rich bioactive peptides and acupressure massage.',
        duration: '90 mins',
        price: 'LKR 16,000',
        features: ['Firming neck & decollete care', 'Bio-cellulose collagen mask', 'Reduces fine lines & fatigue']
      },
      {
        id: 'skin-6',
        name: 'Luxe Eyelash Extensions & Tint',
        category: 'skin',
        description: 'Feather-light individual lash extensions tailored in classic, hybrid, or Russian volume styles for captivating eyes.',
        duration: '90 mins',
        price: 'From LKR 11,000',
        features: ['Weightless Korean faux-mink fibers', 'Custom curl & length mapping', 'Hypoallergenic adhesive']
      }
    ]
  },
  {
    id: 'nails',
    title: 'The Luxury Nail Bar',
    subtitle: 'Flawless Manicures, Haute Nail Art & Spa Pedicures',
    description: 'Step into an oasis of serene pampering. Our nail technicians utilize sterile medical-grade autoclave sterilization, luxury organic scrubs, and premium long-wear lacquers.',
    image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=1200&q=80',
    items: [
      {
        id: 'nail-1',
        name: 'Royal Champagne Spa Pedicure',
        category: 'nails',
        description: 'Aromatherapy whirlpool soak with Himalayan salts, organic sugar cane exfoliation, callus smoothing, warm paraffin mask, foot reflexology massage, and polish.',
        duration: '75 mins',
        price: 'LKR 8,500',
        popular: true,
        features: ['Warm botanical mask', 'Extended 20-min pressure point massage', 'Cuticle nourishment']
      },
      {
        id: 'nail-2',
        name: 'Gelish Long-Wear Gel Manicure',
        category: 'nails',
        description: 'Flawless European cuticle dry-manicure, precise shaping, base conditioning, and high-shine LED gel lacquer lasting chip-free for up to 3 weeks.',
        duration: '60 mins',
        price: 'LKR 6,200',
        popular: true,
        features: ['Over 150 designer shades', 'Instant dry LED cure', 'Mirror-finish shine']
      },
      {
        id: 'nail-3',
        name: 'Custom Sculpted Acrylic / Hard Gel Extensions',
        category: 'nails',
        description: 'Sculpted length and strength crafted with premium lightweight acrylic or crystal hard gel, tailored to almond, coffin, stiletto, or square silhouettes.',
        duration: '105 mins',
        price: 'From LKR 12,000',
        features: ['Seamless natural cuticle blending', 'Ultra-durable apex structure', 'Includes one single-color gel polish']
      },
      {
        id: 'nail-4',
        name: 'Haute Editorial Nail Art & Chrome Glaze',
        category: 'nails',
        description: 'Hand-painted floral motifs, glazed donut chrome, French ombré, negative space geometric art, or Swarovski crystal embellishments.',
        duration: '30 mins',
        price: 'From LKR 2,500',
        features: ['Micro-brush hand painted', 'Trendsetting runway designs', 'Long-lasting seal']
      },
      {
        id: 'nail-5',
        name: 'Classic French Manicure & Pedicure Duo',
        category: 'nails',
        description: 'Timeless sheer pink base with pristine crisp white smile lines, nail cuticle bath, gentle scrub, and relaxing hand and calf massage.',
        duration: '90 mins',
        price: 'LKR 11,500',
        features: ['Crisp hand-painted French tips', 'Deep hydration lotion', 'Perfect for brides and everyday elegance']
      },
      {
        id: 'nail-6',
        name: 'Foot Reflexology & Acupressure Ritual',
        category: 'nails',
        description: 'Holistic eastern reflexology stimulating meridian points on the feet and lower calves to release stress, relieve fatigue, and improve circulation.',
        duration: '45 mins',
        price: 'LKR 5,500',
        features: ['Warm herbal compress', 'Cooling peppermint oil balm', 'Deeply restorative']
      }
    ]
  },
  {
    id: 'makeup',
    title: 'Bridal Artistry & Event Glamour',
    subtitle: 'Signature Saree Draping, Red-Carpet Glam & Bespoke Bridal Suites',
    description: 'Renowned as Sri Lanka’s ultimate bridal authority for over 30 years. From traditional Kandyan Osariya and Western bridal veils to contemporary evening reception glam, we ensure you radiate confidence.',
    image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=1200&q=80',
    items: [
      {
        id: 'makeup-1',
        name: 'The Signature Bridal Glamour Experience',
        category: 'makeup',
        description: 'Comprehensive bridal dressing package including pre-wedding trial, HD luxury makeup, elaborate bridal hair sculpting, veil and jewel pinning, and final touch-ups.',
        duration: '180 mins',
        price: 'From LKR 55,000',
        popular: true,
        features: ['Includes bridal trial session', 'Luxury cosmetics (MAC, Charlotte Tilbury, Dior)', 'VIP bridal private suite access']
      },
      {
        id: 'makeup-2',
        name: 'Traditional Kandyan & Indian Saree Draping',
        category: 'makeup',
        description: 'Flawless pleating and artisanal draping of Kandyan Osariya, Gujarati, Bengali, or Modern Mermaid sarees with immaculate symmetry and secure pin placement.',
        duration: '45 mins',
        price: 'LKR 5,000',
        popular: true,
        features: ['Ironing & steam preparation', 'Perfect pleat structuring', 'Jewellery placement & support']
      },
      {
        id: 'makeup-3',
        name: 'Red Carpet & Cocktail Event Makeup',
        category: 'makeup',
        description: 'Flawless airbrushed base, smokey or bronze eyes, sculpted cheekbones, individual flutter lashes, and transfer-proof lip artistry.',
        duration: '75 mins',
        price: 'LKR 14,000',
        popular: true,
        features: ['Skin prep & primer glaze', 'Mink/silk faux lashes included', 'All-night smudge-proof hold']
      },
      {
        id: 'makeup-4',
        name: 'Full Dressing (Hair, Makeup & Saree/Outfit)',
        category: 'makeup',
        description: 'Complete beauty makeover for wedding guests, mothers of the bride/groom, bridesmaids, and gala attendees.',
        duration: '120 mins',
        price: 'LKR 21,500',
        features: ['Coordinated hair & makeup theme', 'Complete outfit/saree dressing', 'Complimentary refreshment']
      },
      {
        id: 'makeup-5',
        name: 'Editorial & Fashion Photography Glam',
        category: 'makeup',
        description: 'High-definition camera-ready styling calibrated for 4K video, studio flash, and magazine cover shoots.',
        duration: '90 mins',
        price: 'LKR 18,000',
        features: ['Matte & dewy hybrid finish', 'Colour theory harmony', 'Designed for studio and outdoor lighting']
      }
    ]
  },
  {
    id: 'body',
    title: 'Body Wellness & Holistic Spa',
    subtitle: 'Nourishing Scrubs, Therapeutic Massages & Thermal Steam',
    description: 'Surrender to the soothing scents of Ceylon lemongrass, virgin coconut, and sandalwood. Our certified spa therapists combine ancient holistic wellness with modern body rejuvenation.',
    image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=1200&q=80',
    items: [
      {
        id: 'body-1',
        name: 'Aromatherapy Full Body Relaxation Massage',
        category: 'body',
        description: 'Gentle yet deeply therapeutic Swedish and Balinese strokes using warm organic Ceylon essential oils to melt away tension and calm the nervous system.',
        duration: '75 mins',
        price: 'LKR 11,500',
        popular: true,
        features: ['Custom essential oil blend selection', 'Warm towel compress finish', 'Relieves physical and mental stress']
      },
      {
        id: 'body-2',
        name: 'Ceylon Coffee & Cinnamon Rejuvenating Scrub',
        category: 'body',
        description: 'Vigorous full-body exfoliation stimulating blood circulation, flushing water retention, and leaving skin silky smooth and radiant.',
        duration: '60 mins',
        price: 'LKR 9,500',
        features: ['Organic ground Ceylon Arabica coffee', 'Warm botanical shower rinse', 'Rich shea butter body glaze']
      },
      {
        id: 'body-3',
        name: 'Herbal Detox Body Wrap & Steam Therapy',
        category: 'body',
        description: 'Therapeutic marine clay and indigenous Ayurvedic herbs wrapped around the body, followed by a detoxifying private steam session.',
        duration: '90 mins',
        price: 'LKR 15,000',
        features: ['Draws out deep toxins', 'Intense cellular moisture boost', 'Leaves body refreshed and energized']
      },
      {
        id: 'body-4',
        name: 'Deep Tissue Muscle Relief Back Treatment',
        category: 'body',
        description: 'Focused pressure targeting knotting, chronic tension, and stiffness across the upper back, shoulders, neck, and lower spine.',
        duration: '45 mins',
        price: 'LKR 6,800',
        features: ['Hot stone thermal therapy', 'Therapeutic herbal balms', 'Instant posture relief']
      }
    ]
  },
  {
    id: 'waxing',
    title: 'Waxing & Precision Threading',
    subtitle: 'Gentle, Hygienic Hair Removal by Certified Estheticians',
    description: 'We prioritize the utmost hygiene and skin comfort. Utilizing disposable spatulas, premium zinc oxide and chocolate waxes, and organic anti-bacterial threading threads.',
    image: 'https://images.unsplash.com/photo-1512290900672-1f0233329f78?auto=format&fit=crop&w=1200&q=80',
    items: [
      {
        id: 'wax-1',
        name: 'Artisanal Eyebrow Threading & Shaping',
        category: 'waxing',
        description: 'Ancient precision technique shaping clean, sharp arch contours complementing your facial structure with minimal irritation.',
        duration: '15 mins',
        price: 'LKR 900',
        popular: true,
        features: ['Consultation on eyebrow shape', 'Organic cotton thread', 'Soothing aloe vera gel finish']
      },
      {
        id: 'wax-2',
        name: 'Full Face Threading Ritual',
        category: 'waxing',
        description: 'Comprehensive threading removing fine peach fuzz from forehead, upper lip, chin, cheeks, and neck for baby-smooth makeup application.',
        duration: '35 mins',
        price: 'LKR 2,400',
        features: ['Removes dead surface cells', 'Allows skincare to absorb 3x deeper', 'Cooling rosewater compress']
      },
      {
        id: 'wax-3',
        name: 'Full Body Luxury Chocolate Waxing',
        category: 'waxing',
        description: 'Full legs, full arms, underarms, back, and stomach waxing using skin-calming chocolate strip and hard waxes.',
        duration: '90 mins',
        price: 'LKR 16,500',
        popular: true,
        features: ['No double-dipping hygiene policy', 'Formulated for delicate sensitive skin', 'Post-wax soothing oil massage']
      },
      {
        id: 'wax-4',
        name: 'Full Legs & Arms Satin Waxing',
        category: 'waxing',
        description: 'Silky smooth arms and legs hair removal leaving limbs luminous and soft for up to 4 weeks.',
        duration: '60 mins',
        price: 'LKR 8,500',
        features: ['Quick, gentle application', 'Ingrown prevention serum', 'Long-lasting silky feel']
      },
      {
        id: 'wax-5',
        name: 'Underarms & Bikini Line Waxing',
        category: 'waxing',
        description: 'Hygienic hot film wax formulated specifically for intimate and sensitive zones with maximum comfort.',
        duration: '30 mins',
        price: 'LKR 4,200',
        features: ['Peel-off elastic hard wax', 'Minimal redness or irritation', 'Strict clinical sanitation']
      }
    ]
  }
];
