import React, { useState, useRef } from "react";
import { motion } from "motion/react";
import { Sparkles, Eye, ShoppingCart, Shield, Cpu, Activity, Zap, Compass, Image, Box, Grid, Binary } from "lucide-react";
import { Drink } from "../types";
import InteractiveButton from "./InteractiveButton";
import InteractiveCard from "./InteractiveCard";
import DrinkCanvas3D, { RenderMode } from "./DrinkCanvas3D";

// Import premium 3D assets statically to ensure proper loading in production
import energyShowcaseImg from "../assets/images/energy_showcase_1780218347896.png";
import juiceShowcaseImg from "../assets/images/juice_showcase_1780218364842.png";
import sodaShowcaseImg from "../assets/images/soda_showcase_1780218380505.png";
import mocktailShowcaseImg from "../assets/images/mocktail_showcase_1780218398744.png";
import coffeeShowcaseImg from "../assets/images/coffee_showcase_1780218413047.png";

// Handcrafted showcase formulas using the realistic 3D generative assets
export const SHOWCASE_DRINKS: Drink[] = [
  {
    id: "showcase-energy",
    name: "NEO-DRIVE KINETIC",
    tagline: "HYPER-CHARGED DRIVE MATRIX",
    description: "Sleek carbon-etched canister containing high-potency cold-fission athletic stimulants designed to expand physical response velocity by 240% during complex physical maneuvers.",
    category: "Neo-Energy",
    price: 36.99,
    rating: 4.98,
    reviewsCount: 1540,
    reviews: [],
    image: energyShowcaseImg,
    features: ["+240% Physical Responsiveness", "Zero Cardiovascular Fatigue", "8-Hour Synaptic High Plateau"],
    specs: {
      energyValue: "920 Giga-Joules",
      cognitiveMultiplier: "2.1x Output",
      cellularGlowRate: "18% Bios Rate",
      halfLifeValue: "5.0 Hours",
      dnaRepairIndex: "96.2/100"
    },
    neonColor: {
      text: "text-cyan-400",
      border: "border-cyan-500/30",
      glow: "shadow-[0_0_20px_rgba(0,242,255,0.4)]",
      bg: "bg-cyan-500"
    },
    gradientBg: "from-cyan-950/40 via-blue-950/20 to-black",
    accentColor: "rgba(0, 242, 255, 0.25)",
    isFeatured: true,
    isTrending: true
  },
  {
    id: "showcase-juice",
    name: "PLASMA BIO-FLUX",
    tagline: "BIOLUMINESCENT PLASMA JUICE",
    description: "Formulated with custom cold-pressed cellular superfoods and bioluminescent ruby enzymes to provide immediate bloodstream rejuvenation, intensive muscle repair, and absolute antioxidant shield protection.",
    category: "Plasma Bio-Flux",
    price: 45.00,
    rating: 4.95,
    reviewsCount: 980,
    reviews: [],
    image: juiceShowcaseImg,
    features: ["Active Cellular DNA Shield", "Dynamic Vascular Restoration", "Organic Internal Shimmer Aura"],
    specs: {
      energyValue: "490 Giga-Joules",
      cognitiveMultiplier: "1.3x Comfort",
      cellularGlowRate: "95% Bio-Active",
      halfLifeValue: "8.5 Hours",
      dnaRepairIndex: "99.2/100"
    },
    neonColor: {
      text: "text-pink-400",
      border: "border-pink-500/30",
      glow: "shadow-[0_0_20px_rgba(255,0,229,0.4)]",
      bg: "bg-pink-500"
    },
    gradientBg: "from-pink-950/40 via-purple-950/20 to-black",
    accentColor: "rgba(255, 0, 229, 0.25)",
    isFeatured: true,
    isTrending: true
  },
  {
    id: "showcase-soda",
    name: "CHRONO TONIC GOLD",
    tagline: "TEMPORAL FLUID ALIGNER",
    description: "Premium carbonated silver soda crafted with active temporal herbal elements. Slows biological clock scaling, regulates baseline pressure levels, and triggers peaceful recovery phases.",
    category: "Chrono Tonic",
    price: 49.99,
    rating: 4.99,
    reviewsCount: 2180,
    reviews: [],
    image: sodaShowcaseImg,
    features: ["Temporal Age-Decline", "Binaural Biological Balancer", "Gold Crema Carbon Index"],
    specs: {
      energyValue: "150 Giga-Joules",
      cognitiveMultiplier: "0.4x Speed Dilation",
      cellularGlowRate: "8% Golden Glow",
      halfLifeValue: "12.0 Hours",
      dnaRepairIndex: "98.5/100"
    },
    neonColor: {
      text: "text-amber-400",
      border: "border-amber-500/30",
      glow: "shadow-[0_0_20px_rgba(245,158,11,0.4)]",
      bg: "bg-amber-500"
    },
    gradientBg: "from-amber-950/40 via-yellow-950/10 to-black",
    accentColor: "rgba(245, 158, 11, 0.25)",
    isFeatured: true,
    isTrending: true
  },
  {
    id: "showcase-mocktail",
    name: "NEBULA MOCKTAIL",
    tagline: "COSMOS SPECTRUM INFUSION",
    description: "Layered mocktail blending a celestial teal, violet, and deep indigo colorway with cosmic energetic electrolytes. Amplifies right-brain abstract imagination, spatial projection, and relaxed focus.",
    category: "Quantum Void",
    price: 39.50,
    rating: 4.96,
    reviewsCount: 1120,
    reviews: [],
    image: mocktailShowcaseImg,
    features: ["+300% Creative Focus Index", "Celestial Teal-Violet Contrast", "0% Synaptic Stress Levels"],
    specs: {
      energyValue: "780 Giga-Joules",
      cognitiveMultiplier: "3.4x Abstracting",
      cellularGlowRate: "65% Cosmic Aura",
      halfLifeValue: "6.0 Hours",
      dnaRepairIndex: "94.0/100"
    },
    neonColor: {
      text: "text-purple-400",
      border: "border-purple-500/30",
      glow: "shadow-[0_0_20px_rgba(168,85,247,0.4)]",
      bg: "bg-purple-500"
    },
    gradientBg: "from-purple-950/40 via-violet-950/20 to-black",
    accentColor: "rgba(168, 85, 247, 0.25)",
    isFeatured: true,
    isTrending: true
  },
  {
    id: "showcase-coffee",
    name: "QUANTUM GOLD ESPRESSO",
    tagline: "SYNAPSED STIMULATING DECOCTION",
    description: "Premium gold-fused espresso served in custom visual double-walled clear glass container. Features active neurotransmitter synapse multipliers suspended in natural crema matrix for instant deep cognitive focus.",
    category: "Quantum Void",
    price: 32.00,
    rating: 4.97,
    reviewsCount: 1390,
    reviews: [],
    image: coffeeShowcaseImg,
    features: ["Zero-Delay Brain Fog Wipe", "Gold Synaptic Connection Crema", "High Cellular ATP Activation"],
    specs: {
      energyValue: "890 Giga-Joules",
      cognitiveMultiplier: "3.5x Processing",
      cellularGlowRate: "10% Thermal Glow",
      halfLifeValue: "4.0 Hours",
      dnaRepairIndex: "95.5/100"
    },
    neonColor: {
      text: "text-amber-500",
      border: "border-amber-600/30",
      glow: "shadow-[0_0_20px_rgba(217,119,6,0.4)]",
      bg: "bg-amber-600"
    },
    gradientBg: "from-amber-950/30 via-stone-900/40 to-black",
    accentColor: "rgba(217, 119, 6, 0.25)",
    isFeatured: true,
    isTrending: true
  }
];

interface PremiumShowcaseProps {
  onAddToCart: (drink: Drink) => void;
  onOpenProductDetails: (drink: Drink) => void;
}

export default function PremiumShowcase({ onAddToCart, onOpenProductDetails }: PremiumShowcaseProps) {
  const [activeDrinkIdx, setActiveDrinkIdx] = useState(0);
  const drink = SHOWCASE_DRINKS[activeDrinkIdx];
  const [viewMode, setViewMode] = useState<"2d" | "3d">("3d");
  const [renderMode, setRenderMode] = useState<RenderMode>("solid");

  // Specific visual features icons
  const getPropIcon = (key: string) => {
    switch (key) {
      case "energyValue":
        return <Zap className="w-4 h-4 text-cyan-400" />;
      case "cognitiveMultiplier":
        return <Cpu className="w-4 h-4 text-purple-400" />;
      case "cellularGlowRate":
        return <Activity className="w-4 h-4 text-pink-400" />;
      case "halfLifeValue":
        return <Compass className="w-4 h-4 text-amber-400" />;
      default:
        return <Shield className="w-4 h-4 text-emerald-400" />;
    }
  };

  const activeGlowColor = drink.id === "showcase-energy" 
    ? "rgba(0, 242, 255, 0.25)" 
    : drink.id === "showcase-juice" 
    ? "rgba(255, 0, 229, 0.25)"
    : drink.id === "showcase-soda"
    ? "rgba(245, 158, 11, 0.25)"
    : drink.id === "showcase-mocktail"
    ? "rgba(168, 85, 247, 0.25)"
    : "rgba(217, 119, 6, 0.25)";

  return (
    <section id="premium-showcase" className="relative py-24 bg-black overflow-hidden border-t border-b border-white/5">
      {/* Background glowing gradients */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-radial from-neon-purple/5 to-transparent rounded-full blur-[160px] pointer-events-none z-0" />
      
      {/* Dynamic color-changing aura matching the active showcase drink */}
      <motion.div
        animate={{
          backgroundColor: drink.id === "showcase-energy" 
            ? "#00f2ff" 
            : drink.id === "showcase-juice" 
            ? "#ff00e5"
            : drink.id === "showcase-soda"
            ? "#f59e0b"
            : drink.id === "showcase-mocktail"
            ? "#a855f7"
            : "#d97706",
        }}
        transition={{ duration: 1.2, ease: "easeInOut" }}
        className="absolute top-1/4 right-1/4 w-[400px] h-[400px] opacity-10 rounded-full blur-[140px] pointer-events-none z-0"
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 mb-4"
          >
            <Sparkles className="w-3.5 h-3.5 text-neon-cyan animate-pulse" />
            <span className="font-mono text-[9px] text-neon-cyan tracking-[0.2em] font-black uppercase">
              REVOLUTIONARY DISPENSARIUM
            </span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="font-sans text-4xl md:text-5xl font-black text-white uppercase tracking-tighter"
          >
            PREMIUM FORMULARY SHOWCASE
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="font-sans text-xs md:text-sm text-gray-500 max-w-lg mx-auto mt-4"
          >
            Engage with five curated state-of-the-art biological upgrades. Hover or select to test live 3D simulations.
          </motion.p>
        </div>

        {/* Categories Tabs Selector */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {SHOWCASE_DRINKS.map((d, idx) => {
            const isActive = idx === activeDrinkIdx;
            return (
              <button
                key={d.id}
                onClick={() => setActiveDrinkIdx(idx)}
                className={`px-5 py-2.5 rounded-full font-mono text-[10px] uppercase font-black tracking-widest transition-all duration-300 border ${
                  isActive
                    ? "bg-white text-black border-white shadow-[0_0_20px_rgba(255,255,255,0.25)]"
                    : "bg-white/5 text-gray-400 border-white/5 hover:border-white/20 hover:text-white"
                }`}
              >
                {d.category.replace("Plasma ", "").replace("Neo-", "")}
              </button>
            );
          })}
        </div>

        {/* 3D Showcase Split Section Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* LEFT COLUMN: Luxurious 3D Interactive Card & Floating Image */}
          <div className="lg:col-span-6 flex justify-center w-full">
            <motion.div
              key={drink.id}
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-[440px]"
            >
              <InteractiveCard
                glowColor={activeGlowColor}
                className="w-full aspect-[4/5] rounded-[32px] bg-white/[0.02]/30 border border-white/10 flex flex-col justify-between p-8 backdrop-blur-2xl relative overflow-hidden shadow-2xl group transition-all duration-500 hover:border-white/20"
              >
                {/* Mirror glare glow overlay on card */}
                <div className="absolute inset-0 -z-10 bg-gradient-to-tr from-white/0 via-white/[0.03] to-white/0 pointer-events-none" />

                {/* Sub-header inside card */}
                <div className="flex justify-between items-start w-full relative z-10">
                  <div>
                    <span className="font-mono text-[9px] text-neon-cyan tracking-widest font-black uppercase">
                      SYSTEM ID: {drink.id.toUpperCase()}
                    </span>
                    <h3 className="font-sans text-2xl font-black text-white uppercase mt-1 tracking-tight">
                      {drink.name}
                    </h3>
                  </div>
                  <span className="font-mono text-xs font-black text-white/50 bg-white/5 px-2.5 py-1 rounded-lg border border-white/10">
                    TM // 15
                  </span>
                </div>

                {/* 2D / 3D Mode Selector Tabs */}
                <div className="flex items-center justify-between w-full mt-3 p-1 rounded-xl bg-black/40 border border-white/5 relative z-20">
                  <button
                    onClick={() => setViewMode("3d")}
                    className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg font-mono text-[9px] font-bold uppercase tracking-wider transition-all cursor-pointer ${
                      viewMode === "3d"
                        ? "bg-white/15 text-white border border-white/10 shadow-[0_2px_10px_rgba(255,255,255,0.05)]"
                        : "text-gray-500 hover:text-gray-300 border border-transparent"
                    }`}
                  >
                    <Box className="w-3 h-3 text-neon-cyan" />
                    <span>3D LAB</span>
                  </button>
                  <button
                    onClick={() => setViewMode("2d")}
                    className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg font-mono text-[9px] font-bold uppercase tracking-wider transition-all cursor-pointer ${
                      viewMode === "2d"
                        ? "bg-white/15 text-white border border-white/10 shadow-[0_2px_10px_rgba(255,255,255,0.05)]"
                        : "text-gray-500 hover:text-gray-300 border border-transparent"
                    }`}
                  >
                    <Image className="w-3 h-3 text-neon-pink" />
                    <span>2D PORTRAIT</span>
                  </button>
                </div>

                {/* Sub-tabs for 3D Render style */}
                {viewMode === "3d" && (
                  <div className="flex items-center justify-between gap-1 w-full mt-2.5 p-1 rounded-lg bg-black/25 border border-white/5 relative z-20">
                    <button
                      onClick={() => setRenderMode("solid")}
                      className={`flex-1 flex items-center justify-center gap-1 py-1 rounded-md font-mono text-[8.5px] uppercase tracking-wider transition-all cursor-pointer ${
                        renderMode === "solid"
                          ? "text-neon-cyan bg-white/5 font-black"
                          : "text-gray-500 hover:text-gray-400"
                      }`}
                    >
                      <Box className="w-2.5 h-2.5" />
                      <span>SOLID</span>
                    </button>
                    <button
                      onClick={() => setRenderMode("wireframe")}
                      className={`flex-1 flex items-center justify-center gap-1 py-1 rounded-md font-mono text-[8.5px] uppercase tracking-wider transition-all cursor-pointer ${
                        renderMode === "wireframe"
                          ? "text-neon-purple bg-white/5 font-black"
                          : "text-gray-500 hover:text-gray-400"
                      }`}
                    >
                      <Grid className="w-2.5 h-2.5" />
                      <span>WIRE</span>
                    </button>
                    <button
                      onClick={() => setRenderMode("particles")}
                      className={`flex-1 flex items-center justify-center gap-1 py-1 rounded-md font-mono text-[8.5px] uppercase tracking-wider transition-all cursor-pointer ${
                        renderMode === "particles"
                          ? "text-neon-pink bg-white/5 font-black"
                          : "text-gray-500 hover:text-gray-400"
                      }`}
                    >
                      <Binary className="w-2.5 h-2.5" />
                      <span>PARTICLES</span>
                    </button>
                  </div>
                )}

                {/* Display Space */}
                <div className="relative flex-1 flex items-center justify-center p-3 min-h-[280px]">
                  {viewMode === "2d" ? (
                    <>
                      {/* Rotating background radial glow vector */}
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ repeat: Infinity, duration: 25, ease: "linear" }}
                        className="absolute w-[180px] h-[180px] rounded-full blur-[40px] opacity-10 pointer-events-none border border-dashed border-white/10"
                        style={{ backgroundColor: drink.accentColor }}
                      />

                      {/* Gently floating premium render image */}
                      <motion.img
                        src={drink.image}
                        alt={drink.name}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        animate={{ y: [0, -14, 0] }}
                        transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut" }}
                        className="w-56 h-56 object-contain pointer-events-none drop-shadow-[0_15px_35px_rgba(0,0,0,0.85)] group-hover:scale-110 group-hover:rotate-6 transition-transform duration-500 z-10"
                      />
                    </>
                  ) : (
                    <div className="absolute inset-0 w-full h-full p-1 z-10">
                      <DrinkCanvas3D
                        drinkId={drink.id}
                        renderMode={renderMode}
                        accentColor={drink.accentColor}
                      />
                    </div>
                  )}
                </div>

                {/* Action quick links inside the card */}
                <div className="flex items-center justify-between w-full pt-4 border-t border-white/5 relative z-10 bg-black/15 py-2 px-4 rounded-2xl backdrop-blur-sm">
                  <div className="flex flex-col">
                    <span className="font-mono text-[7px] text-gray-500 uppercase tracking-widest">ESTIMATED VALUATION</span>
                    <span className="font-mono text-lg font-black text-white">
                      ${drink.price.toFixed(2)}
                    </span>
                  </div>

                  {/* Quick Diagnose / View Button */}
                  <button
                    onClick={() => onOpenProductDetails(drink)}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/5 hover:bg-white/15 border border-white/10 hover:border-white/30 font-sans text-[9px] font-black uppercase tracking-wider text-white select-none transition-all cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5 text-neon-cyan" />
                    <span>DIAGNOSE</span>
                  </button>
                </div>
              </InteractiveCard>
            </motion.div>
          </div>

          {/* RIGHT COLUMN: Interactive specifications, specs slider, diagnostics */}
          <div className="lg:col-span-6 flex flex-col text-left gap-6 w-full">
            <motion.div
              key={drink.id}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col gap-6"
            >
              <div>
                <span className="font-mono text-[9px] text-neon-pink tracking-[0.2em] font-black uppercase">
                  CLASSIFIED SPECS FILE
                </span>
                <h3 className="font-sans text-3xl font-black text-white uppercase tracking-tight mt-1">
                  {drink.name}
                </h3>
                <p className="font-sans text-xs text-gray-400 mt-2 leading-relaxed">
                  {drink.description}
                </p>
              </div>

              {/* SPECIFICATION LABELS GRID (Glass cards) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {Object.entries(drink.specs).map(([key, val], idx) => {
                  // Human-readable spec label converters
                  const getSpecLabel = (k: string) => {
                    return k
                      .replace(/([A-Z])/g, " $1")
                      .toUpperCase()
                      .replace("VALUE", "")
                      .trim();
                  };

                  return (
                    <div
                      key={key}
                      className="p-4 rounded-xl bg-white/[0.02] border border-white/5 backdrop-blur-md hover:border-white/15 hover:bg-white/[0.04] transition-all duration-300 flex items-center justify-between gap-3 group"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center border border-white/10 group-hover:scale-105 transition-transform">
                          {getPropIcon(key)}
                        </div>
                        <div className="flex flex-col text-left">
                          <span className="font-mono text-[7px] text-gray-500 uppercase tracking-widest leading-none">
                            {getSpecLabel(key)}
                          </span>
                          <span className="font-mono text-xs font-black text-white mt-1">
                            {val}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* HIGHLIGHT FEATURES LIST */}
              <div className="p-5 rounded-2xl bg-white/[0.02]/40 border border-white/5 backdrop-blur-md text-left flex flex-col gap-3">
                <span className="font-mono text-[8px] text-gray-500 uppercase tracking-widest font-black">
                  ON-CHAIN FUNCTIONAL BENEFITS
                </span>
                <div className="flex flex-col gap-2">
                  {drink.features.map((feature, i) => (
                    <div key={i} className="flex items-center gap-2.5">
                      <div className="w-1.5 h-1.5 bg-neon-cyan rounded-full shadow-[0_0_8px_rgba(0,242,255,0.8)]" />
                      <span className="font-sans text-xs text-gray-300">
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* PURCHASE AND CHECKOUT ROW */}
              <div className="flex flex-wrap items-center gap-4 mt-2">
                <InteractiveButton
                  onClick={() => onAddToCart(drink)}
                  variant="primary"
                  className="px-8 h-12 rounded-xl text-xs uppercase tracking-widest flex items-center gap-2 shrink-0 cursor-pointer text-black"
                >
                  <ShoppingCart className="w-4 h-4" />
                  <span>SECURE FORMULA</span>
                </InteractiveButton>

                <InteractiveButton
                  onClick={() => onOpenProductDetails(drink)}
                  variant="secondary"
                  className="px-6 h-12 rounded-xl text-xs uppercase tracking-widest border border-white/15 hover:border-white/30 cursor-pointer"
                >
                  <span>DIAGNOSTIC ARCHIVE</span>
                </InteractiveButton>
              </div>

            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
}
