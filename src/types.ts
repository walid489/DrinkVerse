export interface Review {
  id: string;
  author: string;
  rating: number;
  comment: string;
  date: string;
  avatarBg?: string;
}

export interface Drink {
  id: string;
  name: string;
  tagline: string;
  description: string;
  category: string;
  price: number;
  rating: number;
  reviewsCount: number;
  reviews: Review[];
  image: string;
  features: string[];
  specs: {
    energyValue: string;
    cognitiveMultiplier: string;
    cellularGlowRate: string;
    halfLifeValue: string;
    dnaRepairIndex: string;
  };
  neonColor: {
    text: string;
    border: string;
    glow: string;
    bg: string;
  };
  gradientBg: string;
  accentColor: string;
  isTrending?: boolean;
  isFeatured?: boolean;
}

export interface CartItem {
  drink: Drink;
  quantity: number;
  selectedInfusion: string; // "Quantum Crystals", "Chrono Sparks", "Plasma Pulse" "Standard State"
}

export interface Testimonial {
  id: string;
  author: string;
  role: string;
  comment: string;
  rating: number;
  avatarBg: string;
}

export interface Category {
  id: string;
  name: string;
  tagline: string;
  description: string;
  image: string;
  glowColor: string;
  gradientFrom: string;
  gradientTo: string;
}
