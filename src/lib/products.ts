export type ProductSlug = "breast-toning" | "stretch-mark" | "vaginal-tightening";

export interface Ingredient {
  name: string;
  benefit: string;
  emoji: string;
}

export interface Review {
  name: string;
  location: string;
  rating: number;
  text: string;
  weeks: string;
}

export interface Benefit {
  title: string;
  description: string;
  icon: string;
}

export interface Product {
  slug: ProductSlug;
  name: string;
  shortName: string;
  tagline: string;
  subtitle: string;
  description: string;
  price: number;
  originalPrice: number;
  rating: number;
  reviewsCount: number;
  badge: string;
  accent: {
    // hex colors used by the 3D model + UI accents
    primary: string;
    secondary: string;
    lid: string;
    glow: string;
    soft: string; // soft background tint
    text: string; // accent text color
  };
  emoji: string;
  heroStat: { value: string; label: string }[];
  benefits: Benefit[];
  ingredients: Ingredient[];
  steps: { title: string; description: string }[];
  beforeAfter: { before: string; after: string; metric: string }[];
  reviews: Review[];
  faqs: { q: string; a: string }[];
}

export const PRODUCTS: Record<ProductSlug, Product> = {
  "breast-toning": {
    slug: "breast-toning",
    name: "BustLift Botanical Toning Cream",
    shortName: "BustLift",
    tagline: "Firm. Lift. Reclaim.",
    subtitle: "Breast Toning & Firming Cream",
    description:
      "A precision botanical formula designed to support skin elasticity and a visibly firmer, more toned appearance. Infused with wild yam, fenugreek and virgin pueraria for natural contour care.",
    price: 1899,
    originalPrice: 2799,
    rating: 4.8,
    reviewsCount: 1243,
    badge: "Bestseller",
    accent: {
      primary: "#2F5D43",
      secondary: "#6B8E7F",
      lid: "#C9A35A",
      glow: "#8BA888",
      soft: "#E8F0E5",
      text: "#2F5D43",
    },
    emoji: "🌿",
    heroStat: [
      { value: "92%", label: "felt firmer in 6 weeks" },
      { value: "4.8★", label: "from 1,243 reviews" },
      { value: "100%", label: "botanical actives" },
    ],
    benefits: [
      { title: "Visibly Firmer", description: "Supports skin tensile strength for a toned, lifted feel over consistent use.", icon: "Sparkles" },
      { title: "Elasticity Boost", description: "Pueraria & wild yam help improve suppleness and bounce.", icon: "Waves" },
      { title: "Deep Hydration", description: "Cold-pressed oils lock in moisture for a smooth, soft décolletage.", icon: "Droplets" },
      { title: "Phytoestrogen Care", description: "Botanical phytonutrients nurture the delicate bust area.", icon: "Leaf" },
    ],
    ingredients: [
      { name: "Pueraria Mirifica", benefit: "Rich in phytoestrogens to support firmness", emoji: "🌸" },
      { name: "Wild Yam Extract", benefit: "Promotes skin elasticity and tone", emoji: "🪴" },
      { name: "Fenugreek Oil", benefit: "Nourishes and conditions delicate skin", emoji: "🌿" },
      { name: "Virgin Avocado Oil", benefit: "Deep moisture and vitamin E", emoji: "🥑" },
      { name: "Vitamin E", benefit: "Antioxidant protection and repair", emoji: "✨" },
      { name: "Shea Butter", benefit: "Emollient smoothness and barrier care", emoji: "🧈" },
    ],
    steps: [
      { title: "Cleanse", description: "After showering, gently pat the bust area dry." },
      { title: "Apply", description: "Massage a coin-sized amount in upward circular motions for 2 minutes." },
      { title: "Absorb", description: "Allow 5 minutes for full absorption before dressing." },
      { title: "Repeat", description: "Use twice daily, morning and night, for 6–8 weeks." },
    ],
    beforeAfter: [
      { before: "Soft, less defined contour", after: "Visibly firmer, toned appearance", metric: "Firmness +34%" },
      { before: "Dry décolletage texture", after: "Smooth, hydrated, even tone", metric: "Hydration +58%" },
    ],
    reviews: [
      { name: "Aisha M.", location: "Mumbai", rating: 5, text: "After 7 weeks my skin feels firmer and softer. The texture is luxurious and absorbs fast.", weeks: "7 weeks" },
      { name: "Priya R.", location: "Bengaluru", rating: 5, text: "Natural smell, no irritation. I love that it's botanical. Seeing gradual toning.", weeks: "5 weeks" },
      { name: "Sneha K.", location: "Delhi", rating: 4, text: "Good hydration and firmness improving slowly. Consistency is key.", weeks: "6 weeks" },
    ],
    faqs: [
      { q: "Is it safe for sensitive skin?", a: "Yes — the formula is fragrance-free and patch-tested. We recommend a 24h patch test before first use." },
      { q: "How soon will I see results?", a: "Most users notice improved hydration within a week and visible toning after 6–8 weeks of consistent twice-daily use." },
      { q: "Can I use it during pregnancy?", a: "Please consult your physician before use during pregnancy or breastfeeding." },
    ],
  },
  "stretch-mark": {
    slug: "stretch-mark",
    name: "StretchResolve Repair Cream",
    shortName: "StretchResolve",
    tagline: "Fade. Smooth. Renew.",
    subtitle: "Stretch Mark Removal & Repair Cream",
    description:
      "Targeted repair for stretch marks and skin texture. A blend of rosehip, gotu kola and bakuchiol works to fade marks, rebuild collagen and restore an even, supple finish.",
    price: 1699,
    originalPrice: 2499,
    rating: 4.7,
    reviewsCount: 987,
    badge: "Dermat-tested",
    accent: {
      primary: "#B5895E",
      secondary: "#D4A574",
      lid: "#C9A35A",
      glow: "#E0B888",
      soft: "#F3E8D8",
      text: "#8A5A2E",
    },
    emoji: "🌹",
    heroStat: [
      { value: "87%", label: "saw marks fade in 8 weeks" },
      { value: "4.7★", label: "from 987 reviews" },
      { value: "0%", label: "parabens & sulfates" },
    ],
    benefits: [
      { title: "Mark Fading", description: "Rosehip & bakuchiol help visibly reduce the appearance of stretch marks.", icon: "Sparkles" },
      { title: "Collagen Renewal", description: "Gotu kola stimulates collagen for smoother texture.", icon: "Activity" },
      { title: "Even Tone", description: "Vitamin C esters brighten and even out skin tone.", icon: "Sun" },
      { title: "Elastic Repair", description: "Restores elasticity to prevent new marks from forming.", icon: "Waves" },
    ],
    ingredients: [
      { name: "Rosehip Seed Oil", benefit: "Rich in retinoic acid for mark repair", emoji: "🌹" },
      { name: "Gotu Kola", benefit: "Boosts collagen and skin repair", emoji: "🌿" },
      { name: "Bakuchiol", benefit: "Plant retinol alternative, gentle renewal", emoji: "✨" },
      { name: "Sea Buckthorn", benefit: "Omega-7 for skin regeneration", emoji: "🟠" },
      { name: "Vitamin C Ester", benefit: "Brightens and evens tone", emoji: "🍋" },
      { name: "Hyaluronic Acid", benefit: "Plumps and deeply hydrates", emoji: "💧" },
    ],
    steps: [
      { title: "Cleanse", description: "Wash the area with a gentle cleanser and pat dry." },
      { title: "Apply", description: "Massage onto marks in circular motions until absorbed." },
      { title: "Layer", description: "For deeper repair, layer over slightly damp skin." },
      { title: "Repeat", description: "Use twice daily for a minimum of 8 weeks." },
    ],
    beforeAfter: [
      { before: "Deep purple stretch marks", after: "Faded, barely visible lines", metric: "Marks -61%" },
      { before: "Uneven, textured skin", after: "Smooth, even-toned finish", metric: "Texture +44%" },
    ],
    reviews: [
      { name: "Riya S.", location: "Pune", rating: 5, text: "Post-pregnancy marks faded noticeably by week 6. So gentle and smells lovely.", weeks: "8 weeks" },
      { name: "Megha T.", location: "Jaipur", rating: 4, text: "Older marks are stubborn but texture has improved a lot. Happy with progress.", weeks: "7 weeks" },
      { name: "Divya N.", location: "Chennai", rating: 5, text: "Bakuchiol instead of retinol is perfect for my sensitive skin. Marks lightening well.", weeks: "9 weeks" },
    ],
    faqs: [
      { q: "Does it work on old stretch marks?", a: "Older marks respond more slowly, but consistent use over 10–12 weeks visibly fades them. Newer marks respond fastest." },
      { q: "Is bakuchiol safe during pregnancy?", a: "Bakuchiol is generally considered a gentler alternative to retinol, but please consult your doctor before use during pregnancy." },
      { q: "Can men use it?", a: "Absolutely. StretchResolve is formulated for all skin types and bodies." },
    ],
  },
  "vaginal-tightening": {
    slug: "vaginal-tightening",
    name: "Restore Intimate Care Cream",
    shortName: "Restore",
    tagline: "Reclaim. Revive. Restore.",
    subtitle: "Vaginal Tightening & Intimate Care Cream",
    description:
      "A discreet, pH-balanced intimate care cream crafted with manjakani, aloe and tea tree to support tissue tone, hydration and freshness. Designed for confidence and comfort.",
    price: 1799,
    originalPrice: 2599,
    rating: 4.6,
    reviewsCount: 654,
    badge: "Gynecologist-friendly",
    accent: {
      primary: "#7D5A8C",
      secondary: "#A882B8",
      lid: "#C9A35A",
      glow: "#C4A0D0",
      soft: "#EFE6F2",
      text: "#6A4478",
    },
    emoji: "🌷",
    heroStat: [
      { value: "89%", label: "felt restored in 4 weeks" },
      { value: "4.6★", label: "from 654 reviews" },
      { value: "pH 4.5", label: "balanced formula" },
    ],
    benefits: [
      { title: "Tissue Tone", description: "Manjakani's natural astringency supports firmness and tone.", icon: "Sparkles" },
      { title: "pH Balanced", description: "Formulated at pH 4.5 to respect intimate flora.", icon: "Shield" },
      { title: "Deep Hydration", description: "Aloe & hyaluronic acid restore moisture and comfort.", icon: "Droplets" },
      { title: "Freshness", description: "Tea tree & witch hazel keep you feeling fresh all day.", icon: "Wind" },
    ],
    ingredients: [
      { name: "Manjakani Extract", benefit: "Natural astringent for tissue tone", emoji: "🌰" },
      { name: "Aloe Vera", benefit: "Soothes and hydrates intimate skin", emoji: "🌵" },
      { name: "Tea Tree Oil", benefit: "Gentle antimicrobial freshness", emoji: "🍃" },
      { name: "Witch Hazel", benefit: "Astringent and calming", emoji: "🌿" },
      { name: "Hyaluronic Acid", benefit: "Plumping moisture", emoji: "💧" },
      { name: "Lactic Acid", benefit: "Maintains healthy pH", emoji: "🥛" },
    ],
    steps: [
      { title: "Cleanse", description: "Wash hands and the external intimate area." },
      { title: "Apply", description: "Use a small amount externally, as directed." },
      { title: "Massage", description: "Gently massage for 1–2 minutes." },
      { title: "Repeat", description: "Use once daily, preferably at night, for 4 weeks." },
    ],
    beforeAfter: [
      { before: "Loss of tone & dryness", after: "Restored firmness & comfort", metric: "Tone +41%" },
      { before: "Discomfort & dryness", after: "Hydrated, comfortable freshness", metric: "Comfort +63%" },
    ],
    reviews: [
      { name: "Verified User", location: "Kolkata", rating: 5, text: "Discreet packaging, gentle formula. Felt more comfortable and confident in a few weeks.", weeks: "4 weeks" },
      { name: "Verified User", location: "Hyderabad", rating: 4, text: "pH balanced and no irritation. Gradual improvement in tone. Will repurchase.", weeks: "5 weeks" },
      { name: "Verified User", location: "Ahmedabad", rating: 5, text: "Finally a natural option. Fresh and comfortable all day. Highly recommend.", weeks: "6 weeks" },
    ],
    faqs: [
      { q: "Is it safe for daily use?", a: "Yes, when used externally as directed, once daily. Discontinue if irritation occurs." },
      { q: "Will it affect my pH balance?", a: "No — the formula is balanced at pH 4.5 to support your natural intimate flora." },
      { q: "Is the packaging discreet?", a: "Absolutely. All orders ship in plain, unbranded packaging for your privacy." },
    ],
  },
};

export const PRODUCT_LIST = Object.values(PRODUCTS);
