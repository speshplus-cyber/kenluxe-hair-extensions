// Server-side authoritative pricing & promo catalog synced with js/data.js
const BRAND = {
  freeShippingThreshold: 250,
  expressFreeThreshold: 440,
  standardShippingFee: 12,
  expressShippingFee: 28
};

const PROMOS = {
  LUXE10: { percent: 10, label: "10% Beauty Circle Welcome Discount" },
  LUXEBABE15: { percent: 15, label: "15% VIP Stylist & Club Discount" },
  KENLUXE20: { percent: 20, label: "20% Atelier Private Access Discount" }
};

const BOOKING_DEPOSITS = {
  "Crochet Human Hair Install": 40,
  "Glueless Wig Fitting & Lace Melt": 30,
  "Luxury Raw Bundle Sew-In": 50,
  "1-on-1 Texture Match & Pickup": 0,
  "1-on-1 Hair Match & Studio Pickup": 0
};

const PRODUCTS = {
  "signature-body-wave-bundles": {
    name: "Signature Luxe Body Wave Virgin Hair Bundles",
    basePrice: 155,
    lengths: { '16"': 155, '18"': 165, '20"': 180, '22"': 195, '24"': 210, '26"': 225, '28"': 240, '30"': 265 }
  },
  "raw-cambodian-straight": {
    name: "Raw Virgin Cambodian Natural Straight Bundles",
    basePrice: 145,
    lengths: { '16"': 145, '18"': 160, '20"': 175, '22"': 190, '24"': 205, '26"': 220, '28"': 235, '30"': 255 }
  },
  "hd-swiss-frontal-13x4": {
    name: "High-Definition Swiss Lace Frontal (13x4)",
    basePrice: 175,
    lengths: { '14"': 155, '16"': 165, '18"': 175, '20"': 190, '22"': 205 }
  },
  "glueless-deep-wave-wig": {
    name: "Glueless Deep Wave 5x5 Closure Wig",
    basePrice: 285,
    lengths: { '20"': 285, '22"': 315, '24"': 345, '26"': 380, '28"': 415, '30"': 455 }
  },
  "body-wave-3bundle-deal": {
    name: "Signature Luxe Body Wave 3-Bundle Deal",
    basePrice: 360,
    lengths: {
      '16"/18"/20"': 340,
      '18"/20"/22"': 360,
      '20"/22"/24"': 395,
      '22"/24"/26"': 430,
      '24"/26"/28"': 470
    }
  },
  "deep-wave-exotic-bundles": {
    name: "Deep Wave Exotic Virgin Hair Bundles",
    basePrice: 150,
    lengths: { '16"': 150, '18"': 165, '20"': 180, '22"': 195, '24"': 210, '26"': 225, '28"': 245 }
  },
  "ultra-hd-frontal-13x6": {
    name: "Ultra HD Swiss Lace Frontal (13x6)",
    basePrice: 190,
    lengths: { '16"': 180, '18"': 190, '20"': 205, '22"': 220 }
  },
  "kinky-curly-bundles": {
    name: "Kinky Curly Virgin Hair Bundles",
    basePrice: 155,
    lengths: { '14"': 145, '16"': 155, '18"': 170, '20"': 185, '22"': 200, '24"': 215, '26"': 235, '28"': 255 }
  },
  "water-wave-glueless-wig": {
    name: "Water Wave Glueless HD Lace Wig",
    basePrice: 320,
    lengths: { '20"': 320, '22"': 350, '24"': 385, '26"': 420, '28"': 455, '30"': 495 }
  },
  "seamless-skin-weft-tapeins": {
    name: "Seamless Invisible Skin Weft Tape-Ins",
    basePrice: 165,
    lengths: { '18"': 165, '20"': 185, '22"': 205, '24"': 225 }
  },
  "hd-lace-closure-5x5": {
    name: "5x5 HD Lace Closure (Body Wave)",
    basePrice: 130,
    lengths: { '14"': 120, '16"': 125, '18"': 130, '20"': 145 }
  },
  "boutique-sleek-blunt-bob-wig": {
    name: "KenLuxe Boutique Sleek Blunt-Cut Bob Wig",
    basePrice: 215,
    lengths: { '10"': 195, '12"': 215, '14"': 235, '16"': 255 }
  },
  "boutique-headband-bob-wig": {
    name: "Throw-On Glueless Headband Bob Unit",
    basePrice: 165,
    lengths: { '10"': 155, '12"': 165, '14"': 185, '16"': 205 }
  },
  "boutique-fringe-pixie-wig": {
    name: "Atelier Feathered Fringe & Pixie Cut Wig",
    basePrice: 185,
    lengths: { '8"': 175, '10"': 185, '12"': 205, '14"': 225 }
  },
  "raw-vietnamese-3bundle-straight": {
    name: "Raw Straight 3-Bundle + 5x5 HD Closure Set",
    basePrice: 465,
    lengths: {
      '16"/18"/20" + 16"': 425,
      '20"/22"/24" + 18"': 465,
      '24"/26"/28" + 20"': 545
    }
  },
  "hd-lace-closure-6x6-deep": {
    name: "6x6 HD Swiss Lace Closure (Deep Wave)",
    basePrice: 155,
    lengths: { '14"': 140, '16"': 148, '18"': 155, '20"': 170, '22"': 185 }
  },
  "bone-straight-30-32-wig": {
    name: 'KenLuxe Bone Straight 30" & 32" HD Lace Wig',
    basePrice: 650,
    lengths: { '28"': 590, '30"': 650, '32"': 695 }
  },
  "crochet-body-wave-nc": {
    name: 'Crochet Human Hair BW #NC (Body Wave 16"-24")',
    basePrice: 95,
    lengths: { '16"': 85, '18"': 95, '20"': 110, '22"': 125, '24"': 140 }
  },
  "crochet-deep-wave-nc": {
    name: 'Crochet Human Hair DW #NC (Deep Wave 16"-24")',
    basePrice: 95,
    lengths: { '16"': 85, '18"': 95, '20"': 110, '22"': 125, '24"': 140 }
  },
  "crochet-water-wave-nc": {
    name: 'Crochet Human Hair WW #NC (Water Wave 16"-24")',
    basePrice: 95,
    lengths: { '16"': 85, '18"': 95, '20"': 110, '22"': 125, '24"': 140 }
  },
  "crochet-silky-straight-nc": {
    name: 'Crochet Human Hair ST #NC (Silky Straight 16"-24")',
    basePrice: 95,
    lengths: { '16"': 85, '18"': 95, '20"': 110, '22"': 125, '24"': 140 }
  },
  "crochet-yaki-straight-nc": {
    name: 'Crochet Human Hair YK #NC (Yaki Straight 16"-24")',
    basePrice: 95,
    lengths: { '16"': 85, '18"': 95, '20"': 110, '22"': 125, '24"': 140 }
  },
  "crochet-kinky-straight-nc": {
    name: 'Crochet Human Hair KS #NC (Kinky Straight 16"-24")',
    basePrice: 95,
    lengths: { '16"': 85, '18"': 95, '20"': 110, '22"': 125, '24"': 140 }
  },
  "crochet-loose-wave-nc": {
    name: 'Crochet Human Hair LW #NC (Loose Wave 16"-24")',
    basePrice: 95,
    lengths: { '16"': 85, '18"': 95, '20"': 110, '22"': 125, '24"': 140 }
  },
  "crochet-deep-curl-nc": {
    name: 'Crochet Human Hair DC #NC (Deep Curl 16"-24")',
    basePrice: 95,
    lengths: { '16"': 85, '18"': 95, '20"': 110, '22"': 125, '24"': 140 }
  },
  "crochet-natural-wave-nc": {
    name: 'Crochet Human Hair NW #NC (Natural Wave 16"-24")',
    basePrice: 95,
    lengths: { '16"': 85, '18"': 95, '20"': 110, '22"': 125, '24"': 140 }
  },
  "crochet-pixie-curl-nc": {
    name: 'Crochet Human Hair PC #NC (Pixie Curl 16"-24")',
    basePrice: 95,
    lengths: { '16"': 85, '18"': 95, '20"': 110, '22"': 125, '24"': 140 }
  }
};

module.exports = { BRAND, PROMOS, BOOKING_DEPOSITS, PRODUCTS };
