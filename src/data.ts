import { Drink, Category, Testimonial } from "./types";

// Import images statically as ES modules so Vite can bundle and cache them under all deployment targets
import neoDriveImg from "./assets/images/neo_drive_can_1780216293950.png";
import plasmaFluxImg from "./assets/images/plasma_flux_bottle_1780216311713.png";
import chronoShiftImg from "./assets/images/chrono_shift_can_1780216328216.png";
import voidChargeImg from "./assets/images/void_charge_can_1780216345418.png";

export const CATEGORIES: Category[] = [
  {
    id: "neo-energy",
    name: "Neo-Energy",
    tagline: "Hyper-Charged Drive Matrices",
    description: "Cold-fission kinetic carbonation designed for heavy-duty cognitive tasks, neural overrides, and fast cellular recovery.",
    image: neoDriveImg,
    glowColor: "cyan",
    gradientFrom: "from-cyan-500/10",
    gradientTo: "to-blue-500/10"
  },
  {
    id: "plasma-flux",
    name: "Plasma Bio-Flux",
    tagline: "Bioluminescent Organ-Enhancer",
    description: "Rich micro-nutrient suspensions offering targeted cellular hydration, dynamic internal glow, and blood-oxygen multipliers.",
    image: plasmaFluxImg,
    glowColor: "pink",
    gradientFrom: "from-pink-500/10",
    gradientTo: "to-rose-500/10"
  },
  {
    id: "chrono-shift",
    name: "Chrono Tonic",
    tagline: "Circadian Rhythm Regulators",
    description: "Time-dilation herbal distillations crafted to decelerate aging, stabilize delta sleep waves, and reset molecular stress markers.",
    image: chronoShiftImg,
    glowColor: "amber",
    gradientFrom: "from-amber-500/10",
    gradientTo: "to-orange-500/10"
  },
  {
    id: "void-charge",
    name: "Quantum Void",
    tagline: "Warp-Core Brain Accelerators",
    description: "Quantum-spun electrolytes that amplify synapse transition speeds, unlock deep focus, and provide immediate alpha wave alignment.",
    image: voidChargeImg,
    glowColor: "purple",
    gradientFrom: "from-purple-500/10",
    gradientTo: "to-violet-500/10"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    author: "Zael Vexler",
    role: "Quantum Mechanics Fleet Lead",
    comment: "DrinkVerse has revolutionized our deep-sleep intervals during cross-sector space transitions. Chrono-Shift is an absolute masterclass in cellular time dilation. Waking up feels like no time has passed at all.",
    rating: 5,
    avatarBg: "bg-cyan-500"
  },
  {
    id: "t2",
    author: "Kira Thorne",
    role: "Neural Net Architect, CyberDrive Inc",
    comment: "Void-Charge is the only stimulant that doesn't trigger jittery hand tremors or synaptic noise. My lines of AI code are mathematically flawless when I have the violet glow flowing in my setup.",
    rating: 5,
    avatarBg: "bg-purple-500"
  },
  {
    id: "t3",
    author: "Dr. Ethan Cole",
    role: "Bio-Synthetic Redundant Organologist",
    comment: "The blood-oxygen multiplier in Plasma-Flux is verified bio-harmonious. I drink a vial before 16-hour regenerative surgeries; it removes the fatigue factor completely. Remarkable innovation.",
    rating: 5,
    avatarBg: "bg-pink-500"
  }
];

export const REALTTIME_DRINKS: Drink[] = [
  {
    id: "d1",
    name: "NEO-DRIVE",
    tagline: "KINETIC ENERGY CORE",
    description: "Our flagship hyper-stimulant. Cold-fission kinetic carbonation packed with highly specialized sub-atomic nutrients to boost short-term kinetic responsiveness and fast reflexes by up to 240%. Features high-energy, eye-catching laser stripe design with cold cobalt condensation.",
    category: "Neo-Energy",
    price: 34.99,
    rating: 4.92,
    reviewsCount: 1420,
    reviews: [
      { id: "r1", author: "Jaxson Carter", rating: 5, comment: "Pure adrenaline. Tastes like carbonated stardust and keeps me hyperactive for 6 hours.", date: "2026-05-20" },
      { id: "r2", author: "Nova Sterling", rating: 4, comment: "Stunning neon blue container. Best design in the market today.", date: "2026-05-18" }
    ],
    image: neoDriveImg,
    features: ["+240% Kinetic Responsiveness", "Zero Blood Pressure Spikes", "6-Hour Extended Synaptic Plateau"],
    specs: {
      energyValue: "880 Giga-Joules",
      cognitiveMultiplier: "1.8x Speed",
      cellularGlowRate: "12% Bios",
      halfLifeValue: "4.5 Hours",
      dnaRepairIndex: "94.5/100"
    },
    neonColor: {
      text: "text-cyan-400",
      border: "border-cyan-500/30",
      glow: "shadow-[0_0_20px_rgba(34,211,238,0.3)]",
      bg: "bg-cyan-500"
    },
    gradientBg: "from-cyan-950/40 via-blue-950/20 to-black",
    accentColor: "#22d3ee",
    isFeatured: true,
    isTrending: true
  },
  {
    id: "d2",
    name: "PLASMA-FLUX",
    tagline: "BIOLUMINESCENT REGENERATOR",
    description: "Infused with medical-grade bioluminescent organic serum matrices to provide active cell repair and organ oxygenation. Its subtle ruby red glow stimulates the human blood vessels, restoring hydration and providing immediate protection from internal oxidative stress.",
    category: "Plasma Bio-Flux",
    price: 42.50,
    rating: 4.88,
    reviewsCount: 890,
    reviews: [
      { id: "r3", author: "Dr. Sarah Thorne", rating: 5, comment: "I use this after long research laboratory runs. The cellular repair index is absolutely real.", date: "2026-05-24" },
      { id: "r4", author: "Cyborg-Alpha", rating: 5, comment: "Gleams brightly in my dark cooling rig. 10/10 visual aesthetic.", date: "2026-05-22" }
    ],
    image: plasmaFluxImg,
    features: ["Active Cellular DNA Shield", "Dynamic Bioluminescent Lumens", "Intense Vascular Oxygen Boost"],
    specs: {
      energyValue: "450 Giga-Joules",
      cognitiveMultiplier: "1.2x Comfort",
      cellularGlowRate: "92% Bio-Active",
      halfLifeValue: "8.0 Hours",
      dnaRepairIndex: "98.8/100"
    },
    neonColor: {
      text: "text-pink-400",
      border: "border-pink-500/30",
      glow: "shadow-[0_0_20px_rgba(244,63,94,0.3)]",
      bg: "bg-pink-500"
    },
    gradientBg: "from-pink-950/40 via-red-950/20 to-black",
    accentColor: "#f43f5e",
    isFeatured: true,
    isTrending: false
  },
  {
    id: "d3",
    name: "CHRONO-SHIFT",
    tagline: "TEMPORAL FLUID ALIGNER",
    description: "Sleek matte white bottle containing golden herbal quantum micro-compounds designed to decelerate biological time scaling. Regulates heart rates, deepens state-5 delta wave sleep, and neutralizes residual emotional stress.",
    category: "Chrono Tonic",
    price: 49.99,
    rating: 4.96,
    reviewsCount: 2012,
    reviews: [
      { id: "r5", author: "Valerius Kane", rating: 5, comment: "Literally turns off brain chatter so I can sleep on command. Best sleep-regulating drink ever.", date: "2026-05-28" }
    ],
    image: chronoShiftImg,
    features: ["Dilation Circadian Lockdown", "Reverses Biological Age Markers", "Instant Delta-5 Waves Sleep Trigger"],
    specs: {
      energyValue: "120 Giga-Joules",
      cognitiveMultiplier: "0.5x Dilation",
      cellularGlowRate: "5% Slow Aura",
      halfLifeValue: "12.0 Hours",
      dnaRepairIndex: "97.2/100"
    },
    neonColor: {
      text: "text-amber-400",
      border: "border-amber-500/30",
      glow: "shadow-[0_0_20px_rgba(245,158,11,0.3)]",
      bg: "bg-amber-500"
    },
    gradientBg: "from-amber-950/40 via-yellow-950/20 to-black",
    accentColor: "#f59e0b",
    isFeatured: false,
    isTrending: true
  },
  {
    id: "d4",
    name: "VOID-CHARGE",
    tagline: "WARP CORE FOCUS FUEL",
    description: "Quantum-spun focus propellant centered inside carbon-fiber reinforcement. This product initiates hyper-synaptic pathways creating absolute absolute lock-in on complex digital tasks. Amplifies abstract memory recall by up to 300%.",
    category: "Quantum Void",
    price: 38.00,
    rating: 4.95,
    reviewsCount: 1670,
    reviews: [
      { id: "r6", author: "Selene Cross", rating: 5, comment: "I drank void charge during my space hackathon and coded for 20 hours uninterrupted. Absolute madness.", date: "2026-05-25" }
    ],
    image: voidChargeImg,
    features: ["+300% Abstract Focus Capacity", "Nanite Synaptic Tunneling", "Zero Post-Stimulant Recovery Crash"],
    specs: {
      energyValue: "950 Giga-Joules",
      cognitiveMultiplier: "3.2x Focus",
      cellularGlowRate: "45% Warp Aura",
      halfLifeValue: "5.0 Hours",
      dnaRepairIndex: "92.1/100"
    },
    neonColor: {
      text: "text-purple-400",
      border: "border-purple-500/30",
      glow: "shadow-[0_0_20px_rgba(168,85,247,0.3)]",
      bg: "bg-purple-500"
    },
    gradientBg: "from-purple-950/40 via-violet-950/20 to-black",
    accentColor: "#a855f7",
    isFeatured: false,
    isTrending: true
  },
  // Extra items to make the catalog rich
  {
    id: "d5",
    name: "CHRONO-COBALT",
    tagline: "VELOCITY REGULATOR",
    description: "A fast-acting kinetic inhibitor that balances high heart rates during heavy physical workloads. Engineered in an electric blue container with silver micro-conductors to regulate and optimize performance.",
    category: "Chrono Tonic",
    price: 29.99,
    rating: 4.76,
    reviewsCount: 340,
    reviews: [],
    image: neoDriveImg, // reusing the high quality image with color filters or layout
    features: ["Stabilizes Hyper-Cardio Output", "Cooling Bio-Gel Synthesis", "Immediate Core Regulation"],
    specs: {
      energyValue: "200 Giga-Joules",
      cognitiveMultiplier: "0.8x Smoothness",
      cellularGlowRate: "10% Cobalt Aura",
      halfLifeValue: "2.5 Hours",
      dnaRepairIndex: "95.0/100"
    },
    neonColor: {
      text: "text-blue-400",
      border: "border-blue-500/30",
      glow: "shadow-[0_0_20px_rgba(59,130,246,0.3)]",
      bg: "bg-blue-500"
    },
    gradientBg: "from-blue-950/40 via-cyan-950/10 to-black",
    accentColor: "#3b82f6",
    isFeatured: false,
    isTrending: false
  },
  {
    id: "d6",
    name: "AETHER-BURST",
    tagline: "COGNITIVE SPARKS CORE",
    description: "A liquid gold suspension blended with celestial neural cells. Designed to unlock abstract creativity, spatial coordination, and beautiful audio-visual synthesis loops.",
    category: "Neo-Energy",
    price: 36.50,
    rating: 4.85,
    reviewsCount: 420,
    reviews: [],
    image: chronoShiftImg,
    features: ["+180% Creative Synapses", "Binaural Sensorium Harmonization", "Golden Cellular Shimmer Effect"],
    specs: {
      energyValue: "710 Giga-Joules",
      cognitiveMultiplier: "2.2x Abstract",
      cellularGlowRate: "35% Golden Shimmer",
      halfLifeValue: "3 hours",
      dnaRepairIndex: "96.2/100"
    },
    neonColor: {
      text: "text-yellow-400",
      border: "border-yellow-500/30",
      glow: "shadow-[0_0_20px_rgba(234,179,8,0.3)]",
      bg: "bg-yellow-500"
    },
    gradientBg: "from-yellow-950/40 via-amber-950/10 to-black",
    accentColor: "#eab308",
    isFeatured: false,
    isTrending: false
  },
  {
    id: "d7",
    name: "CYBER-SPARK",
    tagline: "QUANTUM ION CHARGER",
    description: "Packed with active ion cells and sub-atomic minerals. Enhances speed and reflex response. Has a stunning cybernetic neon orange aesthetic.",
    category: "Quantum Void",
    price: 31.00,
    rating: 4.71,
    reviewsCount: 610,
    reviews: [],
    image: voidChargeImg,
    features: ["+150% Velocity Index", "Electrolytic Superconductivity", "Anti-Sore Muscle Nanites"],
    specs: {
      energyValue: "640 Giga-Joules",
      cognitiveMultiplier: "1.9x Electric",
      cellularGlowRate: "40% Spark Index",
      halfLifeValue: "4 hours",
      dnaRepairIndex: "93.0/100"
    },
    neonColor: {
      text: "text-orange-400",
      border: "border-orange-500/30",
      glow: "shadow-[0_0_20px_rgba(249,115,22,0.3)]",
      bg: "bg-orange-500"
    },
    gradientBg: "from-orange-950/40 via-red-950/10 to-black",
    accentColor: "#f97316",
    isFeatured: false,
    isTrending: false
  },
  {
    id: "d8",
    name: "AMALGAM-VITAL",
    tagline: "BI-ORGANIC HYBRID",
    description: "A luxury pink bioluminescent drink designed for comprehensive daily intake. Regulates cellular fluid balance, improves metabolism, and supports structural muscle tissue repair with nano-chaperones.",
    category: "Plasma Bio-Flux",
    price: 45.00,
    rating: 4.90,
    reviewsCount: 520,
    reviews: [],
    image: plasmaFluxImg,
    features: ["Total Metabolism Harmonizer", "Micro-Protein Active Complexes", "Sustained Vitality Bio-Aura"],
    specs: {
      energyValue: "520 Giga-Joules",
      cognitiveMultiplier: "1.4x Vitality",
      cellularGlowRate: "85% Biolum",
      halfLifeValue: "10 hours",
      dnaRepairIndex: "99.1/100"
    },
    neonColor: {
      text: "text-rose-400",
      border: "border-rose-500/30",
      glow: "shadow-[0_0_20px_rgba(244,63,94,0.3)]",
      bg: "bg-rose-500"
    },
    gradientBg: "from-rose-950/40 via-pink-950/10 to-black",
    accentColor: "#f43f5e",
    isFeatured: false,
    isTrending: false
  }
];

export const BENEFITS = [
  {
    id: "b1",
    title: "Quantum Bio-Infusion",
    description: "Every formula features atomized liquid minerals designed for instantaneous absorption. Zero digestive latency."
  },
  {
    id: "b2",
    title: "Luminescent Aura",
    description: "Natural organic glowing enzymes illuminate you internally. Drink responsibly to shine under bio-reactive lighting."
  },
  {
    id: "b3",
    title: "Carbon-Engraved Cylinders",
    description: "Fully recyclable, diamond-hard, vacuum-sealed canisters which store temporal and pressure properties indefinitely."
  },
  {
    id: "b4",
    title: "Eco-Warp Shipping",
    description: "Delivered strictly via electric levitation pods in record-breaking times. Carbon emission is physically impossible."
  }
];
