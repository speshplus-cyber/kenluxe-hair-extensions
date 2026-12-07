// KenLuxe Hair Extensions — Master Product Catalog & Brand Data

window.KENLUXE_BRAND = {
  name: "KenLuxe Hair Extensions",
  shortName: "KenLuxe",
  tagline: "Look Luxe... Feel Confident...",
  announcement: "Welcome to KenLuxe — Free Luxury Shipping Over $250 • Code LUXE10 for 10% Off",
  heroHeadline: "Luxury Hair.",
  heroHighlight: "Limitless",
  heroHeadlineEnd: "Confidence.",
  heroSubtitle: "Step into luxury with premium-quality extensions that bring your beauty to life. From silky textures to gorgeous volume and effortless elegance — it's your luxury, your crown, your beauty.",
  phoneDisplay: "+1 (443) 544-4482",
  phoneHref: "tel:+14435444482",
  whatsappNumber: "14435444482",
  email: "kenluxehair@gmail.com",
  orderEmail: "kenluxehair@gmail.com",
  instagram: "@kenluxe_hair",
  instagramUrl: "https://www.instagram.com/kenluxe_hair/",
  location: "Owings Mills, MD 21117, USA",
  address: "4604 Runnymeade Rd, Owings Mills, MD 21117, USA",
  hours: "Mon – Sat: 9:00 AM – 8:00 PM EST",
  freeShippingThreshold: 250,
  expressFreeThreshold: 440
};

window.KENLUXE_PROMOS = {
  "LUXE10": { percent: 10, label: "10% Beauty Circle Welcome Discount" },
  "LUXEBABE15": { percent: 15, label: "15% VIP Stylist & Club Discount" },
  "KENLUXE20": { percent: 20, label: "20% Atelier Private Access Discount" }
};

window.KENLUXE_COLLECTIONS = [
  {
    id: "straight",
    name: "Straight Hair",
    subtitle: "Sleek, fluid & silky",
    image: "assets/images/col-straight.jpg",
    badge: "Top Pick",
    badgeStyle: "bg-on-surface/85 text-surface",
    filterKey: "straight"
  },
  {
    id: "body-wave",
    name: "Body Wave",
    subtitle: "Timeless soft volume",
    image: "assets/images/col-bodywave.jpg",
    badge: "",
    filterKey: "body-wave"
  },
  {
    id: "deep-wave",
    name: "Deep Wave",
    subtitle: "Sculpted deep ridges",
    image: "assets/images/col-deepwave.jpg",
    badge: "",
    filterKey: "deep-wave"
  },
  {
    id: "curly",
    name: "Curly Hair",
    subtitle: "Juicy spring coils",
    image: "assets/images/col-curly.jpg",
    badge: "",
    filterKey: "curly"
  },
  {
    id: "water-wave",
    name: "Water Wave",
    subtitle: "Effortless vacation glam",
    image: "assets/images/col-waterwave.jpg",
    badge: "",
    filterKey: "water-wave"
  },
  {
    id: "hd-lace",
    name: "Closures & Frontals",
    subtitle: "Seamless skin-like melt",
    image: "assets/images/col-hdlace.jpg",
    badge: "Real HD",
    badgeStyle: "bg-tertiary text-on-tertiary",
    filterKey: "hd-lace"
  },
  {
    id: "wigs",
    name: "Boutique Ready Wigs",
    subtitle: "In-shop glueless & bob units",
    image: "assets/images/shop-boutique-2.jpg",
    badge: "In Studio",
    badgeStyle: "bg-primary text-on-primary",
    filterKey: "wigs"
  },
  {
    id: "crochet",
    name: "Crochet Human Hair",
    subtitle: "Pre-separated • No knots",
    image: "assets/images/crochet-master.jpg",
    badge: "New Drop",
    badgeStyle: "bg-tertiary text-on-tertiary",
    filterKey: "crochet"
  }
];

window.KENLUXE_PRODUCTS = [
  {
    id: "signature-body-wave-bundles",
    name: "Signature Luxe Body Wave Virgin Hair Bundles",
    shortName: "Signature Luxe Body Wave Bundles",
    category: "bundles",
    texture: "body-wave",
    textureLabel: "Body Wave",
    origin: "Virgin Body Wave",
    price: 155,
    defaultLength: '20"',
    lengthRange: '16" - 32"',
    lengths: [
      { size: '16"', desc: "Shoulder Length", price: 155 },
      { size: '18"', desc: "Collarbone", price: 165 },
      { size: '20"', desc: "Mid-Back", price: 180 },
      { size: '22"', desc: "Waist Length", price: 195 },
      { size: '24"', desc: "Hip Length", price: 210 },
      { size: '26"', desc: "Tailbone Length", price: 225 },
      { size: '28"', desc: "Extra Glam", price: 240 },
      { size: '30"', desc: "Editorial Floor", price: 265 }
    ],
    rating: 5.0,
    reviews: 128,
    badge: "Bestseller",
    badgeColor: "bg-on-surface text-surface",
    tag: "10A Raw",
    metaNote: "Cuticle Intact",
    featured: true,
    image: "assets/images/prod-bodywave-hero.jpg",
    gallery: [
      "assets/images/prod-bodywave-hero.jpg",
      "assets/images/pdp-thumb-1.jpg",
      "assets/images/pdp-thumb-2.jpg",
      "assets/images/pdp-thumb-3.jpg",
      "assets/images/pdp-thumb-4.jpg"
    ],
    description: "Our Signature Luxe Body Wave delivers breathtaking density, natural S-pattern wave memory, and unmatched bounce. Sourced directly from single donors with unidirectional cuticles so every strand glides effortlessly.",
    longevity: "Lasts 2+ years with proper care. Safely lifts to #613 Platinum Blonde, holds curls for days, and snaps back to silky body waves after co-washing.",
    specs: {
      weight: "100g ± 5g per bundle",
      weft: "Reinforced Double Machine Weft",
      color: "Natural 1B (Off Black / Deep Espresso)",
      shedding: "Zero tangling, minimal to no shedding"
    },
    texturesAvailable: ["Body Wave", "Silky Straight", "Deep Wave"]
  },
  {
    id: "raw-cambodian-straight",
    name: "Raw Virgin Cambodian Natural Straight Bundles",
    shortName: "Raw Virgin Cambodian Straight",
    category: "bundles",
    texture: "straight",
    textureLabel: "Straight",
    origin: "Raw Cambodian",
    price: 145,
    defaultLength: '20"',
    lengthRange: '16" - 30"',
    lengths: [
      { size: '16"', desc: "Shoulder Length", price: 145 },
      { size: '18"', desc: "Collarbone", price: 160 },
      { size: '20"', desc: "Mid-Back", price: 175 },
      { size: '22"', desc: "Waist Length", price: 190 },
      { size: '24"', desc: "Hip Length", price: 205 },
      { size: '26"', desc: "Tailbone Length", price: 220 },
      { size: '28"', desc: "Extra Glam", price: 235 },
      { size: '30"', desc: "Editorial Length", price: 255 }
    ],
    rating: 5.0,
    reviews: 142,
    badge: "Top Rated",
    badgeColor: "bg-tertiary text-on-tertiary",
    tag: "Raw Donor",
    metaNote: "Cuticle Intact",
    featured: true,
    image: "assets/images/prod-cambodian-straight.jpg",
    gallery: [
      "assets/images/prod-cambodian-straight.jpg",
      "assets/images/straight-color-chart-24.jpg",
      "assets/images/boutique-long-straight-wigs.jpg",
      "assets/images/raw-bundle-warehouse-1.jpg",
      "assets/images/raw-bundle-ruler-26.jpg",
      "assets/images/straight-8shades.jpg",
      "assets/images/bundles-8textures.jpg"
    ],
    description: "Pure, single-donor Raw Cambodian straight bundles celebrated for natural luster, fluid movement, and glass-like sleekness with a single flat-iron pass.",
    longevity: "Lasts 3+ years with routine hydration. Unprocessed raw cuticles preserve strength through color and heat styling up to 450°F.",
    specs: {
      weight: "100g ± 5g per bundle",
      weft: "Ultra-Flat Reinforced Double Weft",
      color: "Natural 1B / Dark Brown",
      shedding: "Zero tangling, true single-donor alignment"
    },
    texturesAvailable: ["Silky Straight", "Natural Straight", "Body Wave"]
  },
  {
    id: "hd-swiss-frontal-13x4",
    name: "High-Definition Swiss Lace Frontal (13x4)",
    shortName: "HD Swiss Lace Frontal (13x4)",
    category: "frontals",
    texture: "body-wave",
    textureLabel: "Body Wave",
    origin: "Virgin Body Wave",
    price: 175,
    defaultLength: '18"',
    lengthRange: '14" - 22"',
    lengths: [
      { size: '14"', desc: "Chic Bob", price: 155 },
      { size: '16"', desc: "Shoulder Length", price: 165 },
      { size: '18"', desc: "Collarbone", price: 175 },
      { size: '20"', desc: "Mid-Back", price: 190 },
      { size: '22"', desc: "Waist Length", price: 205 }
    ],
    rating: 4.9,
    reviews: 62,
    badge: "Real HD",
    badgeColor: "bg-primary text-on-primary",
    tag: "Real HD",
    metaNote: "150% Density",
    featured: true,
    image: "assets/images/prod-frontal-13x4.jpg",
    gallery: [
      "assets/images/prod-frontal-13x4.jpg",
      "assets/images/prod-frontal-13x6.jpg",
      "assets/images/pdp-thumb-3.jpg",
      "assets/images/col-hdlace.jpg"
    ],
    description: "Ear-to-ear 13x4 ultra-thin Swiss HD film lace pre-plucked with delicate natural baby hairs. Disappears seamlessly into every complexion without heavy tinting.",
    longevity: "Hand-knotted single knots for a hyper-realistic scalp illusion that withstands multiple installs.",
    specs: {
      weight: "75g – 90g (150% Density)",
      weft: "True Ultra-Thin Swiss HD Lace (13x4)",
      color: "Natural 1B with Invisible Transparent Film",
      shedding: "Micro hand-tied knots, bleach-ready"
    },
    texturesAvailable: ["Body Wave", "Silky Straight", "Deep Wave", "Water Wave"]
  },
  {
    id: "glueless-deep-wave-wig",
    name: "Glueless Deep Wave 5x5 Closure Wig",
    shortName: "Glueless Deep Wave 5x5 Wig",
    category: "wigs",
    texture: "deep-wave",
    textureLabel: "Deep Wave",
    origin: "Exotic Deep Wave",
    price: 285,
    defaultLength: '22"',
    lengthRange: '20" - 30"',
    lengths: [
      { size: '20"', desc: "Mid-Back • 180%", price: 285 },
      { size: '22"', desc: "Waist Length • 180%", price: 315 },
      { size: '24"', desc: "Hip Length • 200%", price: 345 },
      { size: '26"', desc: "Tailbone • 200%", price: 380 },
      { size: '28"', desc: "Extra Glam • 200%", price: 415 },
      { size: '30"', desc: "Showstopper • 220%", price: 455 }
    ],
    rating: 5.0,
    reviews: 110,
    badge: "Ready to Wear",
    badgeColor: "bg-secondary-container text-on-secondary-container",
    tag: "Glueless",
    metaNote: "Pre-Cut Lace",
    featured: true,
    image: "assets/images/prod-deepwave-wig.jpg",
    gallery: [
      "assets/images/prod-deepwave-wig.jpg",
      "assets/images/prod-deepwave.jpg",
      "assets/images/col-deepwave.jpg",
      "assets/images/pdp-thumb-3.jpg"
    ],
    description: "Throw-on-and-go luxury. Crafted with an adjustable piano elastic band, pre-bleached knots, and pre-cut scalloped 5x5 HD lace so you achieve a salon melt in 30 seconds with zero adhesive.",
    longevity: "Constructed from 3+ full raw virgin bundles on a breathable ventilated cap lasting 2+ years.",
    specs: {
      weight: "240g – 310g (180%–220% Density)",
      weft: "Glueless 5x5 Swiss HD Closure Cap (Medium 22.5\")",
      color: "Natural Black 1B",
      shedding: "Tangle-free sculpted wave definition"
    },
    texturesAvailable: ["Deep Wave", "Water Wave", "Body Wave"]
  },
  {
    id: "body-wave-3bundle-deal",
    name: "Signature Luxe Body Wave 3-Bundle Deal",
    shortName: "Body Wave 3-Bundle Deal",
    category: "bundles",
    texture: "body-wave",
    textureLabel: "Body Wave",
    origin: "Virgin Body Wave",
    price: 360,
    compareAtPrice: 420,
    defaultLength: '18"/20"/22"',
    lengthRange: '18" - 24"',
    lengths: [
      { size: '16"/18"/20"', desc: "Full Everyday Glam", price: 340 },
      { size: '18"/20"/22"', desc: "Signature Combo", price: 360 },
      { size: '20"/22"/24"', desc: "Waist-Length Luxury", price: 395 },
      { size: '22"/24"/26"', desc: "Red Carpet Volume", price: 430 },
      { size: '24"/26"/28"', desc: "Ultra Opulent", price: 470 }
    ],
    rating: 5.0,
    reviews: 98,
    badge: "Best Seller",
    badgeColor: "bg-tertiary text-on-tertiary",
    tag: "Save $60",
    metaNote: "3 Full Bundles",
    featured: false,
    image: "assets/images/bundles-3sets-chart.jpg",
    gallery: [
      "assets/images/bundles-3sets-chart.jpg",
      "assets/images/prod-bodywave-3bundle.jpg",
      "assets/images/bundles-8textures.jpg",
      "assets/images/pdp-thumb-2.jpg"
    ],
    description: "Our most coveted 3-bundle graduated set tied in signature KenLuxe gold satin ribbon. Everything needed for a lush, full-volume sew-in or custom unit.",
    longevity: "300g total pure virgin hair guaranteed to stay voluminous from weft to tip for 2+ years.",
    specs: {
      weight: "300g total (3 × 100g bundles)",
      weft: "Reinforced Double Machine Weft",
      color: "Natural Black 1B",
      shedding: "Zero shedding, thick full ends"
    },
    texturesAvailable: ["Body Wave", "Silky Straight", "Deep Wave"]
  },
  {
    id: "deep-wave-exotic-bundles",
    name: "Deep Wave Exotic Virgin Hair Bundles",
    shortName: "Deep Wave Exotic Virgin Hair",
    category: "bundles",
    texture: "deep-wave",
    textureLabel: "Deep Wave",
    origin: "Exotic Deep Wave",
    price: 150,
    defaultLength: '20"',
    lengthRange: '16" - 28"',
    lengths: [
      { size: '16"', desc: "Shoulder Length", price: 150 },
      { size: '18"', desc: "Collarbone", price: 165 },
      { size: '20"', desc: "Mid-Back", price: 180 },
      { size: '22"', desc: "Waist Length", price: 195 },
      { size: '24"', desc: "Hip Length", price: 210 },
      { size: '26"', desc: "Tailbone Length", price: 225 },
      { size: '28"', desc: "Extra Glam", price: 245 }
    ],
    rating: 4.9,
    reviews: 84,
    badge: "",
    badgeColor: "",
    tag: "Per Bundle",
    metaNote: "Per Bundle",
    featured: false,
    image: "assets/images/prod-deepwave.jpg",
    gallery: [
      "assets/images/prod-deepwave.jpg",
      "assets/images/col-deepwave.jpg",
      "assets/images/standard-texture.jpg"
    ],
    description: "Rich, deeply sculpted ridges that spring to life with a mist of water and leave-in conditioner. Soft, lightweight, and effortlessly glamorous for resort getaways or everyday luxury.",
    longevity: "Maintains high-definition wave elasticity through swimming, humidity, and repeated washes.",
    specs: {
      weight: "100g ± 5g per bundle",
      weft: "Double-Drawn Thick Weft",
      color: "Natural 1B / Deep Espresso",
      shedding: "Zero synthetic fillers, tangle resistant"
    },
    texturesAvailable: ["Deep Wave", "Water Wave", "Kinky Curly"]
  },
  {
    id: "ultra-hd-frontal-13x6",
    name: "Ultra HD Swiss Lace Frontal (13x6)",
    shortName: "Ultra HD Swiss Frontal (13x6)",
    category: "frontals",
    texture: "straight",
    textureLabel: "Straight",
    origin: "Raw Cambodian",
    price: 190,
    defaultLength: '18"',
    lengthRange: '16" - 22"',
    lengths: [
      { size: '16"', desc: "Shoulder Length", price: 180 },
      { size: '18"', desc: "Collarbone", price: 190 },
      { size: '20"', desc: "Mid-Back", price: 205 },
      { size: '22"', desc: "Waist Length", price: 220 }
    ],
    rating: 5.0,
    reviews: 66,
    badge: "Invisible Melt",
    badgeColor: "bg-primary text-on-primary",
    tag: "True HD Film",
    metaNote: "True HD Film",
    featured: false,
    image: "assets/images/prod-frontal-13x6.jpg",
    gallery: [
      "assets/images/prod-frontal-13x6.jpg",
      "assets/images/pdp-thumb-3.jpg",
      "assets/images/col-hdlace.jpg"
    ],
    description: "Six full inches of deep parting versatility from ear to ear. Ultra-delicate micro Swiss film lace crafted for high ponytails, half-up styles, and deep side parts.",
    longevity: "Pre-plucked featherlight hairline with single micro-knots that bleach cleanly in minutes.",
    specs: {
      weight: "90g (150% Natural Density)",
      weft: "13x6 Extra-Deep Swiss HD Film Lace",
      color: "Natural 1B",
      shedding: "Hand-ventilated, zero bulk"
    },
    texturesAvailable: ["Silky Straight", "Body Wave", "Deep Wave"]
  },
  {
    id: "kinky-curly-bundles",
    name: "Kinky Curly Virgin Hair Bundles",
    shortName: "Kinky Curly Virgin Bundles",
    category: "bundles",
    texture: "curly",
    textureLabel: "Curly",
    origin: "Kinky Coily 4C",
    price: 155,
    defaultLength: '18"',
    lengthRange: '14" - 28"',
    lengths: [
      { size: '14"', desc: "Bouncy Shoulder", price: 145 },
      { size: '16"', desc: "Full Mid-Chest", price: 155 },
      { size: '18"', desc: "Voluminous Glam", price: 170 },
      { size: '20"', desc: "Mid-Back Coils", price: 185 },
      { size: '22"', desc: "Waist Volume", price: 200 },
      { size: '24"', desc: "Statement Coils", price: 215 },
      { size: '26"', desc: "Queen Length", price: 235 },
      { size: '28"', desc: "Editorial Volume", price: 255 }
    ],
    rating: 4.9,
    reviews: 53,
    badge: "",
    badgeColor: "",
    tag: "Type 3C-4A",
    metaNote: "Type 3C-4A",
    featured: false,
    image: "assets/images/prod-kinky-curly.jpg",
    gallery: [
      "assets/images/prod-kinky-curly.jpg",
      "assets/images/col-curly.jpg",
      "assets/images/pdp-thumb-4.jpg"
    ],
    description: "Tight, springy 3C–4A corkscrew coils designed to mirror natural textured hair with plush softness, rich shine, and effortless finger-detangling.",
    longevity: "Retains juicy coil spring after co-washing and diffusing; can also be blown out for a dramatic textured look.",
    specs: {
      weight: "100g ± 5g per bundle",
      weft: "Reinforced Double Weft",
      color: "Natural Black 1B",
      shedding: "Minimal shedding with regular moisture"
    },
    texturesAvailable: ["Kinky Curly 3C-4A", "Burmese Curly", "Deep Wave"]
  },
  {
    id: "water-wave-glueless-wig",
    name: "Water Wave Glueless HD Lace Wig",
    shortName: "Water Wave Glueless HD Wig",
    category: "wigs",
    texture: "water-wave",
    textureLabel: "Water Wave",
    origin: "Exotic Deep Wave",
    price: 320,
    defaultLength: '22"',
    lengthRange: '20" - 30"',
    lengths: [
      { size: '20"', desc: "Mid-Back • 200%", price: 320 },
      { size: '22"', desc: "Waist Length • 200%", price: 350 },
      { size: '24"', desc: "Hip Length • 200%", price: 385 },
      { size: '26"', desc: "Tailbone • 200%", price: 420 },
      { size: '28"', desc: "Resort Glam • 220%", price: 455 },
      { size: '30"', desc: "Editorial • 220%", price: 495 }
    ],
    rating: 5.0,
    reviews: 115,
    badge: "Ready to Wear",
    badgeColor: "bg-secondary-container text-on-secondary-container",
    tag: "200% Density",
    metaNote: "200% Density",
    featured: false,
    image: "assets/images/prod-waterwave-wig.jpg",
    gallery: [
      "assets/images/prod-waterwave-wig.jpg",
      "assets/images/col-waterwave.jpg",
      "assets/images/pdp-thumb-3.jpg"
    ],
    description: "100% glue-free security with an interior velvet piano band, pre-cut scalloped Swiss HD hairline, and lush tousled water waves with a radiant wet-look finish.",
    longevity: "Full 200% salon density constructed with single-donor virgin wefts built to last 2+ years.",
    specs: {
      weight: "280g – 340g (200% Luxury Density)",
      weft: "13x4 Glueless HD Swiss Lace Cap",
      color: "Natural 1B",
      shedding: "Pre-plucked & pre-bleached knots"
    },
    texturesAvailable: ["Water Wave", "Deep Wave", "Body Wave"]
  },
  {
    id: "seamless-skin-weft-tapeins",
    name: "Seamless Invisible Skin Weft Tape-Ins",
    shortName: "Invisible Skin Weft Tape-Ins",
    category: "tape-ins",
    texture: "straight",
    textureLabel: "Straight",
    origin: "Raw Cambodian",
    price: 165,
    defaultLength: '20"',
    lengthRange: '18" - 24"',
    lengths: [
      { size: '18"', desc: "Collarbone • 20 Pcs", price: 165 },
      { size: '20"', desc: "Mid-Back • 20 Pcs", price: 185 },
      { size: '22"', desc: "Waist Length • 20 Pcs", price: 205 },
      { size: '24"', desc: "Hip Length • 20 Pcs", price: 225 }
    ],
    rating: 4.8,
    reviews: 41,
    badge: "Salon Pro",
    badgeColor: "bg-on-surface text-surface",
    tag: "20 Pcs / 50g",
    metaNote: "20 Pcs / 50g",
    featured: false,
    image: "assets/images/prod-tapeins.jpg",
    gallery: [
      "assets/images/prod-tapeins.jpg",
      "assets/images/prod-straight-model.jpg",
      "assets/images/pdp-thumb-4.jpg"
    ],
    description: "Ultra-thin, injection-molded polyurethane skin weft tabs designed to replicate hair growing straight from the scalp. Zero bulk, zero damage, medical-grade waterproof hold.",
    longevity: "Reusable up to 4–6 move-up appointments with fresh KenLuxe replacement tabs.",
    specs: {
      weight: "50g per pack (20 individual pieces)",
      weft: "Invisible Injection PU Skin Weft",
      color: "Natural 1B / Espresso Highlight",
      shedding: "Zero-slip medical-grade adhesive"
    },
    texturesAvailable: ["Silky Straight", "Body Wave", "Yaki Straight"]
  },
  {
    id: "hd-lace-closure-5x5",
    name: "5x5 HD Lace Closure (Body Wave)",
    shortName: "5x5 HD Lace Closure",
    category: "hd-lace",
    texture: "body-wave",
    textureLabel: "Body Wave",
    origin: "Virgin Body Wave",
    price: 130,
    defaultLength: '18"',
    lengthRange: '14" - 20"',
    lengths: [
      { size: '14"', desc: "Bob & Short", price: 120 },
      { size: '16"', desc: "Shoulder Length", price: 125 },
      { size: '18"', desc: "Collarbone", price: 130 },
      { size: '20"', desc: "Mid-Back", price: 145 }
    ],
    rating: 5.0,
    reviews: 77,
    badge: "Free Part",
    badgeColor: "bg-tertiary-fixed text-on-tertiary-fixed",
    tag: "Free Parting",
    metaNote: "Free Parting",
    featured: false,
    image: "assets/images/prod-closure-5x5.jpg",
    gallery: [
      "assets/images/prod-closure-5x5.jpg",
      "assets/images/col-hdlace.jpg",
      "assets/images/pdp-thumb-3.jpg"
    ],
    description: "Effortless glueless finishing with 5 full inches of deep middle or side parting space. Ultra-sheer HD Swiss lace melts cleanly without daily adhesive maintenance.",
    longevity: "Single-donor hand-tied virgin strands matched seamlessly to KenLuxe bundle collections.",
    specs: {
      weight: "55g – 65g (150% Density)",
      weft: "5x5 Transparent Swiss HD Lace",
      color: "Natural 1B",
      shedding: "Pre-plucked hairline, zero bulk"
    },
    texturesAvailable: ["Body Wave", "Silky Straight", "Deep Wave", "Water Wave"]
  },
  {
    id: "boutique-sleek-blunt-bob-wig",
    name: "KenLuxe Boutique Sleek Blunt-Cut Bob Wig",
    shortName: "Boutique Sleek Blunt Bob Wig",
    category: "wigs",
    texture: "straight",
    textureLabel: "Straight",
    origin: "Raw Cambodian",
    price: 215,
    defaultLength: '12"',
    lengthRange: '10" - 16"',
    lengths: [
      { size: '10"', desc: "Jawline Chic Bob", price: 195 },
      { size: '12"', desc: "Classic Blunt Bob", price: 215 },
      { size: '14"', desc: "Collarbone Lob", price: 235 },
      { size: '16"', desc: "Long Sleek Lob", price: 255 }
    ],
    rating: 5.0,
    reviews: 64,
    badge: "In-Shop Fav",
    badgeColor: "bg-tertiary text-on-tertiary",
    tag: "400% Density",
    metaNote: "9 Shades • 5x5",
    featured: true,
    image: "assets/images/bob-400-5x5-colors.jpg",
    gallery: [
      "assets/images/bob-400-5x5-colors.jpg",
      "assets/images/shop-boutique-2.jpg",
      "assets/images/shop-boutique-1.jpg",
      "assets/images/shop-boutique-3.jpg"
    ],
    description: "400% Density 5x5 SDD Sleek Blunt-Cut Bob Wig (10\"–16\") available in 9 luxury shades: Natural NC, #33, 99J Burgundy, #4 Chocolate, #350 Ginger, P4/27 Honey Piano, P1B/4 & more. Pre-plucked glueless strap cap ready to wear.",
    longevity: "100% virgin cuticle-aligned bob wig with crisp weighted ends that swing effortlessly.",
    specs: {
      weight: "180g (180% Full Bob Density)",
      weft: "Glueless 5x5 HD Closure / T-Part Option",
      color: "1B, Burgundy 99J, Chestnut, Honey Blonde",
      shedding: "Zero tangling, silk-press finish"
    },
    texturesAvailable: ["Bone Straight", "Soft Yaki Straight", "Feathered Bangs"]
  },
  {
    id: "boutique-headband-bob-wig",
    name: "Throw-On Glueless Headband Bob Unit",
    shortName: "Glueless Headband Bob Unit",
    category: "wigs",
    texture: "straight",
    textureLabel: "Straight",
    origin: "Raw Cambodian",
    price: 165,
    defaultLength: '12"',
    lengthRange: '10" - 16"',
    lengths: [
      { size: '10"', desc: "Chin-Length Chic", price: 155 },
      { size: '12"', desc: "Everyday Classic Bob", price: 165 },
      { size: '14"', desc: "Shoulder Graze", price: 185 },
      { size: '16"', desc: "Sleek Lob", price: 205 }
    ],
    rating: 4.9,
    reviews: 52,
    badge: "5-Sec Install",
    badgeColor: "bg-primary text-on-primary",
    tag: "Zero Lace",
    metaNote: "Includes 2 Bands",
    featured: false,
    image: "assets/images/shop-boutique-1.jpg",
    gallery: [
      "assets/images/shop-boutique-1.jpg",
      "assets/images/shop-boutique-2.jpg",
      "assets/images/shop-boutique-3.jpg"
    ],
    description: "As displayed in our KenLuxe Boutique! No lace, no glue, no fuss—slip on this velvety ice-silk headband bob in 5 seconds for boardroom polish, errands, or travel.",
    longevity: "Made with 100% virgin human hair that washes, curls, and flat-irons like your own hair.",
    specs: {
      weight: "170g (150% Natural Fullness)",
      weft: "Breathable Ice-Silk Velcro Headband Cap",
      color: "Natural 1B / Deep Plum / Espresso",
      shedding: "Protective style friendly, zero tension"
    },
    texturesAvailable: ["Silky Straight", "Body Wave", "Curly Bob"]
  },
  {
    id: "boutique-fringe-pixie-wig",
    name: "Atelier Feathered Fringe & Pixie Cut Wig",
    shortName: "Feathered Fringe & Pixie Wig",
    category: "wigs",
    texture: "straight",
    textureLabel: "Straight",
    origin: "Virgin Body Wave",
    price: 185,
    defaultLength: '10"',
    lengthRange: '8" - 14"',
    lengths: [
      { size: '8"', desc: "Sculpted Pixie Cut", price: 175 },
      { size: '10"', desc: "Layered Fringe Bob", price: 185 },
      { size: '12"', desc: "Wispy Bangs Bob", price: 205 },
      { size: '14"', desc: "Feathered Shoulder", price: 225 }
    ],
    rating: 4.9,
    reviews: 39,
    badge: "Studio Special",
    badgeColor: "bg-secondary-container text-on-secondary-container",
    tag: "Pre-Styled",
    metaNote: "Zero Adhesive",
    featured: false,
    image: "assets/images/shop-boutique-3.jpg",
    gallery: [
      "assets/images/shop-boutique-3.jpg",
      "assets/images/shop-boutique-2.jpg",
      "assets/images/shop-boutique-1.jpg"
    ],
    description: "Hand-styled in our boutique with soft face-framing wispy bangs and feathered layers. Ready straight out of the KenLuxe satin dust bag with zero lace cutting required.",
    longevity: "Premium virgin human hair allows effortless touch-ups with a mini flat iron or round brush.",
    specs: {
      weight: "150g – 180g Lightweight Cap",
      weft: "Full Breathable Machine-Made Fringe Cap",
      color: "1B, Chocolate Brown, Auburn Highlight",
      shedding: "Salon-cut shape holds all day"
    },
    texturesAvailable: ["Silky Straight", "Soft Layered Wave"]
  },
  {
    id: "raw-vietnamese-3bundle-straight",
    name: "Raw Straight 3-Bundle + 5x5 HD Closure Set",
    shortName: "Straight 3-Bundle + Closure Set",
    category: "bundles",
    texture: "straight",
    textureLabel: "Straight",
    origin: "Raw Cambodian",
    price: 465,
    compareAtPrice: 540,
    defaultLength: '20"/22"/24" + 18"',
    lengthRange: '18" - 28"',
    lengths: [
      { size: '16"/18"/20" + 16"', desc: "Complete Everyday Set", price: 425 },
      { size: '20"/22"/24" + 18"', desc: "Signature Complete Set", price: 465 },
      { size: '24"/26"/28" + 20"', desc: "Ultra Luxe Set", price: 545 }
    ],
    rating: 5.0,
    reviews: 89,
    badge: "Complete Set",
    badgeColor: "bg-on-surface text-tertiary-fixed",
    tag: "Save $75",
    metaNote: "Free Express Ship",
    featured: true,
    image: "assets/images/straight-8shades.jpg",
    gallery: [
      "assets/images/straight-8shades.jpg",
      "assets/images/raw-bundle-warehouse-2.jpg",
      "assets/images/raw-bundle-ruler-16.jpg",
      "assets/images/prod-cambodian-straight.jpg"
    ],
    description: "The ultimate seamless install package: 3 double-drawn Raw Straight bundles paired with a matched 5x5 Swiss HD Lace Closure. Automatically qualifies for Free Express Luxury Shipping.",
    longevity: "3+ years of glass-hair sheen, bone-straight finish, and effortless versatility.",
    specs: {
      weight: "360g complete install weight",
      weft: "3 Double Weft Bundles + 5x5 HD Lace Closure",
      color: "Natural 1B",
      shedding: "Zero tangling, salon-tested"
    },
    texturesAvailable: ["Silky Straight", "Body Wave", "Deep Wave"]
  },
  {
    id: "hd-lace-closure-6x6-deep",
    name: "6x6 HD Swiss Lace Closure (Deep Wave)",
    shortName: "6x6 HD Closure (Deep Wave)",
    category: "hd-lace",
    texture: "deep-wave",
    textureLabel: "Deep Wave",
    origin: "Exotic Deep Wave",
    price: 155,
    defaultLength: '18"',
    lengthRange: '14" - 22"',
    lengths: [
      { size: '14"', desc: "Short Wave", price: 140 },
      { size: '16"', desc: "Shoulder Length", price: 148 },
      { size: '18"', desc: "Collarbone", price: 155 },
      { size: '20"', desc: "Mid-Back", price: 170 },
      { size: '22"', desc: "Waist Length", price: 185 }
    ],
    rating: 5.0,
    reviews: 47,
    badge: "Wide Parting",
    badgeColor: "bg-primary text-on-primary",
    tag: "6x6 Deep Part",
    metaNote: "Glueless Ready",
    featured: false,
    image: "assets/images/col-hdlace.jpg",
    gallery: [
      "assets/images/col-hdlace.jpg",
      "assets/images/prod-closure-5x5.jpg",
      "assets/images/prod-deepwave.jpg"
    ],
    description: "Frontal-like parting freedom with closure-level ease. Our generous 6x6 Swiss HD lace covers temple-to-temple with zero glue required and deep sculpted waves.",
    longevity: "Pre-plucked with ultra-fine single knots that melt into every undertone.",
    specs: {
      weight: "65g – 75g (150% Density)",
      weft: "6x6 True Ultra-Thin Swiss HD Lace",
      color: "Natural 1B",
      shedding: "Hand-tied, cuticle-aligned"
    },
    texturesAvailable: ["Deep Wave", "Body Wave", "Silky Straight", "Water Wave"]
  },
  {
    id: "bone-straight-30-32-wig",
    name: "KenLuxe Bone Straight 30\" & 32\" HD Lace Wig (Custom Color Collection)",
    shortName: "Bone Straight 30\" & 32\" HD Wig",
    category: "wigs",
    texture: "straight",
    textureLabel: "Straight",
    origin: "Raw Cambodian",
    price: 650,
    defaultLength: '30"',
    lengthRange: '28" - 32"',
    lengths: [
      { size: '28"', desc: "Extra-Long Bone Straight • 200% Density", price: 590 },
      { size: '30"', desc: "Signature Bone Straight • 200% Density", price: 650 },
      { size: '32"', desc: "Floor-Length Bone Straight • 220% Density", price: 695 }
    ],
    rating: 5.0,
    reviews: 94,
    badge: "Bone Straight",
    badgeColor: "bg-obsidian text-tertiary-fixed",
    tag: "26 Shades • HD Lace",
    metaNote: "30\" = $650",
    featured: true,
    image: "assets/images/boutique-long-straight-wigs.jpg",
    gallery: [
      "assets/images/boutique-long-straight-wigs.jpg",
      "assets/images/straight-color-chart-24.jpg",
      "assets/images/prod-cambodian-straight.jpg",
      "assets/images/straight-8shades.jpg"
    ],
    description: "In-studio signature Bone Straight 30\" & 32\" Swiss HD Lace Wigs crafted from ultra-silky, single-donor straight bundles. Available in Natural 1B Bone Straight, Copper Ombré, Chocolate #4, Burgundy/Red, and any custom shade from our 26-color studio chart.",
    longevity: "Double-drawn ends with glass-hair shine and tangle-free movement for 3+ years.",
    specs: {
      weight: "280g – 340g (200%–220% Full Density)",
      weft: "13x4 / 5x5 Invisible Swiss HD Lace Glueless Cap",
      color: "Natural 1B, Copper Ombré, #4, 99J & 26 Custom Chart Shades",
      shedding: "Bone-straight sleekness, zero tangling"
    },
    texturesAvailable: ["Natural 1B Bone Straight", "Burgundy 99J / Red", "Copper Ombré 1B/350", "Chocolate Brown #4", "Custom Chart Shade"]
  },
  {
    id: "crochet-body-wave-nc",
    name: "Crochet Human Hair BW #NC (Body Wave 16\"–24\")",
    shortName: "Crochet Human Hair — Body Wave (BW)",
    category: "crochet",
    texture: "body-wave",
    textureLabel: "Body Wave",
    origin: "Pre-Separated Crochet Human Hair",
    price: 95,
    defaultLength: '18"',
    lengthRange: '16" - 24"',
    lengths: [
      { size: '16"', desc: "Shoulder Length • Pre-Separated", price: 85 },
      { size: '18"', desc: "Collarbone • Pre-Separated", price: 95 },
      { size: '20"', desc: "Mid-Back • Pre-Separated", price: 110 },
      { size: '22"', desc: "Waist Length • Pre-Separated", price: 125 },
      { size: '24"', desc: "Hip Length • Pre-Separated", price: 140 }
    ],
    rating: 5.0,
    reviews: 68,
    badge: "New Drop",
    badgeColor: "bg-tertiary text-on-tertiary",
    tag: "No Knots",
    metaNote: "Easy Install",
    featured: true,
    image: "assets/images/crochet-bw.jpg",
    gallery: [
      "assets/images/crochet-bw.jpg",
      "assets/images/crochet-master.jpg"
    ],
    description: "100% Virgin Human Hair Body Wave Crochet (BW #NC) with pre-separated, pre-made strands on micro-loops. Delivers effortless volume, zero bulky knots, and zero slippage.",
    longevity: "Reusable 100% human hair strands; washes, curls, and blends seamlessly with leave-out or knotless braids.",
    specs: {
      weight: "100g per bundle pack (Pre-separated)",
      weft: "Pre-looped Micro Ring Crochet Strands",
      color: "Natural Color (#NC)",
      shedding: "Easy install, no knots, no slippage"
    },
    texturesAvailable: ["Body Wave (BW)", "Loose Wave (LW)", "Deep Wave (DW)"]
  },
  {
    id: "crochet-deep-wave-nc",
    name: "Crochet Human Hair DW #NC (Deep Wave 16\"–24\")",
    shortName: "Crochet Human Hair — Deep Wave (DW)",
    category: "crochet",
    texture: "deep-wave",
    textureLabel: "Deep Wave",
    origin: "Pre-Separated Crochet Human Hair",
    price: 95,
    defaultLength: '18"',
    lengthRange: '16" - 24"',
    lengths: [
      { size: '16"', desc: "Shoulder Length • Pre-Separated", price: 85 },
      { size: '18"', desc: "Collarbone • Pre-Separated", price: 95 },
      { size: '20"', desc: "Mid-Back • Pre-Separated", price: 110 },
      { size: '22"', desc: "Waist Length • Pre-Separated", price: 125 },
      { size: '24"', desc: "Hip Length • Pre-Separated", price: 140 }
    ],
    rating: 5.0,
    reviews: 54,
    badge: "New Drop",
    badgeColor: "bg-tertiary text-on-tertiary",
    tag: "No Knots",
    metaNote: "Easy Install",
    featured: false,
    image: "assets/images/crochet-dw.jpg",
    gallery: [
      "assets/images/crochet-dw.jpg",
      "assets/images/crochet-master.jpg"
    ],
    description: "Sculpted Deep Wave (#NC) pre-separated human hair crochet strands. Cuts install time in half with invisible loops, zero tangling, and lush bouncy waves.",
    longevity: "100% real human hair — refresh waves with water and mousse for months of wear.",
    specs: {
      weight: "100g per bundle pack (Pre-separated)",
      weft: "Pre-looped Micro Ring Crochet Strands",
      color: "Natural Color (#NC)",
      shedding: "No knots, no slippage"
    },
    texturesAvailable: ["Deep Wave (DW)", "Water Wave (WW)", "Deep Curl (DC)"]
  },
  {
    id: "crochet-water-wave-nc",
    name: "Crochet Human Hair WW #NC (Water Wave 16\"–24\")",
    shortName: "Crochet Human Hair — Water Wave (WW)",
    category: "crochet",
    texture: "water-wave",
    textureLabel: "Water Wave",
    origin: "Pre-Separated Crochet Human Hair",
    price: 95,
    defaultLength: '18"',
    lengthRange: '16" - 24"',
    lengths: [
      { size: '16"', desc: "Shoulder Length", price: 85 },
      { size: '18"', desc: "Collarbone", price: 95 },
      { size: '20"', desc: "Mid-Back", price: 110 },
      { size: '22"', desc: "Waist Length", price: 125 },
      { size: '24"', desc: "Hip Length", price: 140 }
    ],
    rating: 4.9,
    reviews: 49,
    badge: "Vacation Fav",
    badgeColor: "bg-primary text-on-primary",
    tag: "No Knots",
    metaNote: "Easy Install",
    featured: false,
    image: "assets/images/crochet-ww.jpg",
    gallery: [
      "assets/images/crochet-ww.jpg",
      "assets/images/crochet-master.jpg"
    ],
    description: "Juicy, airy Water Wave (#NC) pre-separated crochet human hair strands built for effortless bohemian braids, quick crochet installs, and vacation glam.",
    longevity: "100% unprocessed human hair strands that stay soft and defined wet or dry.",
    specs: {
      weight: "100g per pack",
      weft: "Pre-separated Crochet Strands",
      color: "Natural Color (#NC)",
      shedding: "No knots, no slippage"
    },
    texturesAvailable: ["Water Wave (WW)", "Natural Wave (NW)", "Deep Curl (DC)"]
  },
  {
    id: "crochet-silky-straight-nc",
    name: "Crochet Human Hair ST #NC (Silky Straight 16\"–24\")",
    shortName: "Crochet Human Hair — Silky Straight (ST)",
    category: "crochet",
    texture: "straight",
    textureLabel: "Straight",
    origin: "Pre-Separated Crochet Human Hair",
    price: 95,
    defaultLength: '18"',
    lengthRange: '16" - 24"',
    lengths: [
      { size: '16"', desc: "Shoulder Length", price: 85 },
      { size: '18"', desc: "Collarbone", price: 95 },
      { size: '20"', desc: "Mid-Back", price: 110 },
      { size: '22"', desc: "Waist Length", price: 125 },
      { size: '24"', desc: "Hip Length", price: 140 }
    ],
    rating: 5.0,
    reviews: 41,
    badge: "Sleek",
    badgeColor: "bg-on-surface text-surface",
    tag: "No Knots",
    metaNote: "Pre-Separated",
    featured: false,
    image: "assets/images/crochet-st.jpg",
    gallery: [
      "assets/images/crochet-st.jpg",
      "assets/images/crochet-master.jpg"
    ],
    description: "Glass-sleek Silky Straight (ST #NC) pre-separated crochet human hair for flat, seamless, undetectable straight styles without leave-out or glue.",
    longevity: "Flat-irons up to 450°F and can be curled or colored cleanly.",
    specs: {
      weight: "100g per pack",
      weft: "Pre-separated Crochet Strands",
      color: "Natural Color (#NC)",
      shedding: "No knots, no slippage"
    },
    texturesAvailable: ["Silky Straight (ST)", "Yaki Straight (YK)", "Kinky Straight (KS)"]
  },
  {
    id: "crochet-yaki-straight-nc",
    name: "Crochet Human Hair YK #NC (Yaki Straight 16\"–24\")",
    shortName: "Crochet Human Hair — Yaki Straight (YK)",
    category: "crochet",
    texture: "straight",
    textureLabel: "Straight",
    origin: "Pre-Separated Crochet Human Hair",
    price: 95,
    defaultLength: '18"',
    lengthRange: '16" - 24"',
    lengths: [
      { size: '16"', desc: "Shoulder Length", price: 85 },
      { size: '18"', desc: "Collarbone", price: 95 },
      { size: '20"', desc: "Mid-Back", price: 110 },
      { size: '22"', desc: "Waist Length", price: 125 },
      { size: '24"', desc: "Hip Length", price: 140 }
    ],
    rating: 5.0,
    reviews: 37,
    badge: "Natural Match",
    badgeColor: "bg-secondary-container text-on-secondary-container",
    tag: "No Knots",
    metaNote: "Silk Press Look",
    featured: false,
    image: "assets/images/crochet-yk.jpg",
    gallery: [
      "assets/images/crochet-yk.jpg",
      "assets/images/crochet-master.jpg"
    ],
    description: "Realistic silk-press Yaki Straight (YK #NC) crochet strands crafted to mirror freshly pressed natural textured hair with zero bulk at the roots.",
    longevity: "Heat-safe 100% human hair that holds movement and body.",
    specs: {
      weight: "100g per pack",
      weft: "Pre-separated Crochet Strands",
      color: "Natural Color (#NC)",
      shedding: "No knots, no slippage"
    },
    texturesAvailable: ["Yaki Straight (YK)", "Kinky Straight (KS)", "Silky Straight (ST)"]
  },
  {
    id: "crochet-kinky-straight-nc",
    name: "Crochet Human Hair KS #NC (Kinky Straight 16\"–24\")",
    shortName: "Crochet Human Hair — Kinky Straight (KS)",
    category: "crochet",
    texture: "straight",
    textureLabel: "Straight",
    origin: "Pre-Separated Crochet Human Hair",
    price: 95,
    defaultLength: '18"',
    lengthRange: '16" - 24"',
    lengths: [
      { size: '16"', desc: "Shoulder Length", price: 85 },
      { size: '18"', desc: "Collarbone", price: 95 },
      { size: '20"', desc: "Mid-Back", price: 110 },
      { size: '22"', desc: "Waist Length", price: 125 },
      { size: '24"', desc: "Hip Length", price: 140 }
    ],
    rating: 4.9,
    reviews: 44,
    badge: "Blowout Texture",
    badgeColor: "bg-tertiary text-on-tertiary",
    tag: "No Knots",
    metaNote: "Pre-Separated",
    featured: false,
    image: "assets/images/crochet-ks.jpg",
    gallery: [
      "assets/images/crochet-ks.jpg",
      "assets/images/crochet-master.jpg"
    ],
    description: "Plush coarse-blowout Kinky Straight (KS #NC) pre-separated crochet human hair for authentic natural density, seamless edges, and effortless fullness.",
    longevity: "100% virgin human hair strands; washes and silk-presses cleanly.",
    specs: {
      weight: "100g per pack",
      weft: "Pre-separated Crochet Strands",
      color: "Natural Color (#NC)",
      shedding: "No knots, no slippage"
    },
    texturesAvailable: ["Kinky Straight (KS)", "Yaki Straight (YK)"]
  },
  {
    id: "crochet-loose-wave-nc",
    name: "Crochet Human Hair LW #NC (Loose Wave 16\"–24\")",
    shortName: "Crochet Human Hair — Loose Wave (LW)",
    category: "crochet",
    texture: "body-wave",
    textureLabel: "Body Wave",
    origin: "Pre-Separated Crochet Human Hair",
    price: 95,
    defaultLength: '18"',
    lengthRange: '16" - 24"',
    lengths: [
      { size: '16"', desc: "Shoulder Length", price: 85 },
      { size: '18"', desc: "Collarbone", price: 95 },
      { size: '20"', desc: "Mid-Back", price: 110 },
      { size: '22"', desc: "Waist Length", price: 125 },
      { size: '24"', desc: "Hip Length", price: 140 }
    ],
    rating: 5.0,
    reviews: 33,
    badge: "Soft Glam",
    badgeColor: "bg-primary text-on-primary",
    tag: "No Knots",
    metaNote: "Pre-Separated",
    featured: false,
    image: "assets/images/crochet-lw.jpg",
    gallery: [
      "assets/images/crochet-lw.jpg",
      "assets/images/crochet-master.jpg"
    ],
    description: "Voluptuous Loose Wave (LW #NC) pre-separated crochet human hair strands with soft spiral ends and effortless glamorous bounce.",
    longevity: "100% virgin human hair that holds barrel curls and natural wave movement.",
    specs: {
      weight: "100g per pack",
      weft: "Pre-separated Crochet Strands",
      color: "Natural Color (#NC)",
      shedding: "No knots, no slippage"
    },
    texturesAvailable: ["Loose Wave (LW)", "Body Wave (BW)"]
  },
  {
    id: "crochet-deep-curl-nc",
    name: "Crochet Human Hair DC #NC (Deep Curl 16\"–24\")",
    shortName: "Crochet Human Hair — Deep Curl (DC)",
    category: "crochet",
    texture: "curly",
    textureLabel: "Curly",
    origin: "Pre-Separated Crochet Human Hair",
    price: 95,
    defaultLength: '18"',
    lengthRange: '16" - 24"',
    lengths: [
      { size: '16"', desc: "Shoulder Length", price: 85 },
      { size: '18"', desc: "Collarbone", price: 95 },
      { size: '20"', desc: "Mid-Back", price: 110 },
      { size: '22"', desc: "Waist Length", price: 125 },
      { size: '24"', desc: "Hip Length", price: 140 }
    ],
    rating: 4.9,
    reviews: 46,
    badge: "Defined Curls",
    badgeColor: "bg-tertiary text-on-tertiary",
    tag: "No Knots",
    metaNote: "Pre-Separated",
    featured: false,
    image: "assets/images/crochet-dc.jpg",
    gallery: [
      "assets/images/crochet-dc.jpg",
      "assets/images/crochet-master.jpg"
    ],
    description: "Tight, springy Deep Curl (DC #NC) pre-separated human hair crochet strands—ideal for goddess braids, boho knotless looks, and full curly installs.",
    longevity: "100% human hair curls that spring back cleanly with water and leave-in conditioner.",
    specs: {
      weight: "100g per pack",
      weft: "Pre-separated Crochet Strands",
      color: "Natural Color (#NC)",
      shedding: "No knots, no slippage"
    },
    texturesAvailable: ["Deep Curl (DC)", "Pixie Curl (PC)", "Water Wave (WW)"]
  },
  {
    id: "crochet-natural-wave-nc",
    name: "Crochet Human Hair NW #NC (Natural Wave 16\"–24\")",
    shortName: "Crochet Human Hair — Natural Wave (NW)",
    category: "crochet",
    texture: "water-wave",
    textureLabel: "Water Wave",
    origin: "Pre-Separated Crochet Human Hair",
    price: 95,
    defaultLength: '18"',
    lengthRange: '16" - 24"',
    lengths: [
      { size: '16"', desc: "Shoulder Length", price: 85 },
      { size: '18"', desc: "Collarbone", price: 95 },
      { size: '20"', desc: "Mid-Back", price: 110 },
      { size: '22"', desc: "Waist Length", price: 125 },
      { size: '24"', desc: "Hip Length", price: 140 }
    ],
    rating: 4.9,
    reviews: 29,
    badge: "Soft Ripple",
    badgeColor: "bg-secondary-container text-on-secondary-container",
    tag: "No Knots",
    metaNote: "Pre-Separated",
    featured: false,
    image: "assets/images/crochet-nw.jpg",
    gallery: [
      "assets/images/crochet-nw.jpg",
      "assets/images/crochet-master.jpg"
    ],
    description: "Effortless beachy Natural Wave (NW #NC) pre-separated crochet human hair strands for lightweight, romantic everyday volume.",
    longevity: "100% human hair strands, soft and tangle-free.",
    specs: {
      weight: "100g per pack",
      weft: "Pre-separated Crochet Strands",
      color: "Natural Color (#NC)",
      shedding: "No knots, no slippage"
    },
    texturesAvailable: ["Natural Wave (NW)", "Water Wave (WW)"]
  },
  {
    id: "crochet-pixie-curl-nc",
    name: "Crochet Human Hair PC #NC (Pixie Curl 16\"–24\")",
    shortName: "Crochet Human Hair — Pixie Curl (PC)",
    category: "crochet",
    texture: "curly",
    textureLabel: "Curly",
    origin: "Pre-Separated Crochet Human Hair",
    price: 95,
    defaultLength: '18"',
    lengthRange: '16" - 24"',
    lengths: [
      { size: '16"', desc: "Shoulder Length", price: 85 },
      { size: '18"', desc: "Collarbone", price: 95 },
      { size: '20"', desc: "Mid-Back", price: 110 },
      { size: '22"', desc: "Waist Length", price: 125 },
      { size: '24"', desc: "Hip Length", price: 140 }
    ],
    rating: 5.0,
    reviews: 38,
    badge: "Boho Favorite",
    badgeColor: "bg-tertiary text-on-tertiary",
    tag: "No Knots",
    metaNote: "Pre-Separated",
    featured: false,
    image: "assets/images/crochet-pc.jpg",
    gallery: [
      "assets/images/crochet-pc.jpg",
      "assets/images/crochet-master.jpg"
    ],
    description: "Rich, luminous Pixie Curl (PC #NC) pre-separated human hair crochet strands—crafted for boho knotless braids, full curly crochet looks, and vibrant definition.",
    longevity: "100% virgin human hair strands built for long-lasting curl retention.",
    specs: {
      weight: "100g per pack",
      weft: "Pre-separated Crochet Strands",
      color: "Natural Color (#NC)",
      shedding: "No knots, no slippage"
    },
    texturesAvailable: ["Pixie Curl (PC)", "Deep Curl (DC)"]
  }
];

window.KENLUXE_REVIEWS = [
  {
    name: "Monique D.",
    location: "Atlanta, GA",
    product: '28" Raw Cambodian Straight',
    rating: 5,
    avatar: "assets/images/review-1.jpg",
    quote: "I have washed and reinstalled these Cambodian straight bundles 3 times now. Zero tangling, bone straight with just one pass of the iron!",
    date: "Verified Buyer"
  },
  {
    name: "Brianna S.",
    location: "Houston, TX",
    product: "13x4 Swiss HD Frontal",
    rating: 5,
    avatar: "assets/images/review-2.jpg",
    quote: "The HD lace frontal literally vanished on my scalp. My stylist asked where I got it. KenLuxe is my permanent hair home from now on.",
    date: "Verified Buyer"
  },
  {
    name: "Talia K.",
    location: "Miami, FL",
    product: '26" Deep Wave Bundles',
    rating: 5,
    avatar: "assets/images/review-3.jpg",
    quote: "The deep wave pattern stays intact even after swimming and workouts. Softest hair I have touched in years with zero chemical smell.",
    date: "Verified Buyer"
  },
  {
    name: "Tiana K.",
    location: "Baltimore, MD",
    product: '22", 24", 26" Body Wave',
    rating: 5,
    avatar: "assets/images/diary-1.jpg",
    quote: "Hands down the best raw virgin hair I've touched in years. Barely any shedding after bleaching the knots, and the waves snap right back when wet. Soft like butter!",
    date: "Purchased 2 weeks ago"
  }
];

// Keep immutable defaults for Admin Reset
window.KENLUXE_DEFAULTS = {
  brand: JSON.parse(JSON.stringify(window.KENLUXE_BRAND)),
  promos: JSON.parse(JSON.stringify(window.KENLUXE_PROMOS)),
  products: JSON.parse(JSON.stringify(window.KENLUXE_PRODUCTS))
};

// Seed realistic historical orders for Sales & Growth Dashboard (only if none exist)
window.KENLUXE_SEED_ORDERS = [
  {
    orderNumber: "KL-904821",
    date: "Nov 26, 2026",
    isoDate: "2026-11-26",
    customer: "Monique Davis",
    email: "monique.d@example.com",
    phone: "+1 (404) 555-0192",
    items: [
      { name: "Raw Straight 3-Bundle + 5x5 HD Closure Set", length: '20"/22"/24" + 18"', qty: 1, price: 465, category: "bundles" }
    ],
    itemCount: 1,
    total: 465.00,
    paymentMethod: "Apple Pay Express",
    status: "Preparing"
  },
  {
    orderNumber: "KL-904798",
    date: "Nov 25, 2026",
    isoDate: "2026-11-25",
    customer: "Brianna Sanders",
    email: "brianna.s@example.com",
    phone: "+1 (713) 555-0148",
    items: [
      { name: "Water Wave Glueless HD Lace Wig", length: '24"', qty: 1, price: 385, category: "wigs" },
      { name: "5x5 HD Lace Closure (Body Wave)", length: '18"', qty: 1, price: 130, category: "hd-lace" }
    ],
    itemCount: 2,
    total: 515.00,
    paymentMethod: "Klarna (4 Interest-Free)",
    status: "Shipped"
  },
  {
    orderNumber: "KL-904752",
    date: "Nov 24, 2026",
    isoDate: "2026-11-24",
    customer: "Talia King",
    email: "talia.k@example.com",
    phone: "+1 (305) 555-0163",
    items: [
      { name: "Signature Luxe Body Wave 3-Bundle Deal", length: '18"/20"/22"', qty: 1, price: 360, category: "bundles" }
    ],
    itemCount: 1,
    total: 360.00,
    paymentMethod: "Credit / Debit Card",
    status: "Delivered"
  },
  {
    orderNumber: "KL-904710",
    date: "Nov 23, 2026",
    isoDate: "2026-11-23",
    customer: "Simone Brooks",
    email: "simone.b@example.com",
    phone: "+1 (443) 555-0188",
    items: [
      { name: "KenLuxe Boutique Sleek Blunt-Cut Bob Wig", length: '12"', qty: 1, price: 215, category: "wigs" },
      { name: "Throw-On Glueless Headband Bob Unit", length: '12"', qty: 1, price: 165, category: "wigs" }
    ],
    itemCount: 2,
    total: 380.00,
    paymentMethod: "Shop Pay Express",
    status: "Delivered"
  },
  {
    orderNumber: "KL-904684",
    date: "Nov 22, 2026",
    isoDate: "2026-11-22",
    customer: "Ashley Carter",
    email: "ashley.c@example.com",
    phone: "+1 (202) 555-0117",
    items: [
      { name: "Ultra HD Swiss Lace Frontal (13x6)", length: '20"', qty: 1, price: 205, category: "frontals" },
      { name: "Deep Wave Exotic Virgin Hair Bundles", length: '22"', qty: 2, price: 195, category: "bundles" }
    ],
    itemCount: 3,
    total: 595.00,
    paymentMethod: "Credit / Debit Card",
    status: "Delivered"
  },
  {
    orderNumber: "KL-904619",
    date: "Nov 21, 2026",
    isoDate: "2026-11-21",
    customer: "Destiny Moore",
    email: "destiny.m@example.com",
    phone: "+1 (443) 555-0124",
    items: [
      { name: "Glueless Deep Wave 5x5 Closure Wig", length: '22"', qty: 1, price: 315, category: "wigs" }
    ],
    itemCount: 1,
    total: 315.00,
    paymentMethod: "Afterpay (4 Interest-Free)",
    status: "Delivered"
  },
  {
    orderNumber: "KL-904580",
    date: "Nov 20, 2026",
    isoDate: "2026-11-20",
    customer: "Lauren Pierre",
    email: "lauren.p@example.com",
    phone: "+1 (301) 555-0175",
    items: [
      { name: "Seamless Invisible Skin Weft Tape-Ins", length: '20"', qty: 2, price: 185, category: "tape-ins" }
    ],
    itemCount: 2,
    total: 370.00,
    paymentMethod: "Credit / Debit Card",
    status: "Delivered"
  }
];

// Hydrate live Admin overrides from localStorage so changes apply across all storefront pages immediately
(function hydrateLiveAdminOverrides() {
  try {
    const savedBrand = localStorage.getItem("kenluxe_admin_brand_v1");
    if (savedBrand) {
      const parsedBrand = JSON.parse(savedBrand);
      // Upgrade old placeholder phone / address / email if saved from an earlier build
      if (parsedBrand.phoneDisplay && parsedBrand.phoneDisplay.includes("985-1800")) {
        parsedBrand.phoneDisplay = "+1 (443) 544-4482";
        parsedBrand.whatsappNumber = "14435444482";
      }
      if (!parsedBrand.email || parsedBrand.email === "info@kenluxehair.com") {
        parsedBrand.email = "kenluxehair@gmail.com";
      }
      if (!parsedBrand.instagram || parsedBrand.instagram === "@KenLuxeHair") {
        parsedBrand.instagram = "@kenluxe_hair";
      }
      if (!parsedBrand.instagramUrl || parsedBrand.instagramUrl.includes("KenLuxeHair")) {
        parsedBrand.instagramUrl = "https://www.instagram.com/kenluxe_hair/";
      }
      if (!parsedBrand.location || parsedBrand.location.includes("Baltimore")) {
        parsedBrand.location = "Owings Mills, MD 21117, USA";
      }
      if (!parsedBrand.address || parsedBrand.address.includes("742 Evergreen") || parsedBrand.address.includes("21201")) {
        parsedBrand.address = "4604 Runnymeade Rd, Owings Mills, MD 21117, USA";
      }
      Object.assign(window.KENLUXE_BRAND, parsedBrand);
      if (window.KENLUXE_BRAND.phoneDisplay) {
        const digits = window.KENLUXE_BRAND.phoneDisplay.replace(/\D/g, "");
        window.KENLUXE_BRAND.phoneHref = `tel:+${digits}`;
        window.KENLUXE_BRAND.whatsappNumber = digits.length === 10 ? `1${digits}` : digits;
      }
    }
    const savedPromos = localStorage.getItem("kenluxe_admin_promos_v1");
    if (savedPromos) {
      window.KENLUXE_PROMOS = JSON.parse(savedPromos);
    }
    const savedProducts = localStorage.getItem("kenluxe_admin_products_v1");
    if (savedProducts) {
      const parsed = JSON.parse(savedProducts);
      if (Array.isArray(parsed)) {
        // Ensure any newly released default catalog items (e.g. Crochet Human Hair) are also merged in
        const existingIds = new Set(parsed.map((p) => p.id));
        const newDefaults = window.KENLUXE_PRODUCTS.filter((p) => !existingIds.has(p.id));
        window.KENLUXE_PRODUCTS = [...parsed, ...newDefaults];
      }
    }
    // Seed orders once if empty
    if (!localStorage.getItem("kenluxe_orders_seeded_v1")) {
      const existing = JSON.parse(localStorage.getItem("kenluxe_orders_v1") || "[]");
      localStorage.setItem("kenluxe_orders_v1", JSON.stringify([...existing, ...window.KENLUXE_SEED_ORDERS]));
      localStorage.setItem("kenluxe_orders_seeded_v1", "1");
    }
  } catch (e) {
    console.warn("KenLuxe live store hydration fallback:", e);
  }
})();
