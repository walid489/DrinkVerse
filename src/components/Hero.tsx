import React, { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ShoppingCart, Star, Zap, Activity, BatteryCharging, ShieldAlert, Award, ArrowRight, Sparkles } from "lucide-react";
import { Drink } from "../types";
import InteractiveButton from "./InteractiveButton";

interface HeroProps {
  flagshipDrinks: Drink[];
  onAddToCart: (drink: Drink) => void;
  onOpenProductDetails: (drink: Drink) => void;
  onScrollToSection?: (sectionId: string) => void;
}

export default function Hero({ 
  flagshipDrinks, 
  onAddToCart, 
  onOpenProductDetails,
  onScrollToSection
}: HeroProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const drink = flagshipDrinks[activeIdx] || flagshipDrinks[0];

  // Mouse move parallax tracking
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHoveringImg, setIsHoveringImg] = useState(false);

  // Magnetic button offsets
  const [shopBtnOffset, setShopBtnOffset] = useState({ x: 0, y: 0 });
  const [exploreBtnOffset, setExploreBtnOffset] = useState({ x: 0, y: 0 });
  const [infuseBtnOffset, setInfuseBtnOffset] = useState({ x: 0, y: 0 });

  // Generate dynamic fluid particles/bubbles
  const bubbles = useMemo(() => {
    return Array.from({ length: 18 }).map((_, i) => ({
      id: i,
      left: `${5 + Math.random() * 90}%`,
      size: 4 + Math.random() * 8,
      delay: Math.random() * 8,
      duration: 6 + Math.random() * 10,
      opacity: 0.15 + Math.random() * 0.3,
    }));
  }, []);

  // Generate background stars/sparks
  const stars = useMemo(() => {
    return Array.from({ length: 22 }).map((_, i) => ({
      id: i,
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      size: 1.5 + Math.random() * 3,
      delay: Math.random() * 5,
      duration: 3 + Math.random() * 6,
    }));
  }, []);

  // Monitor mouse position for interactive 3D parallax
  useEffect(() => {
    const handleGlobalMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      // Coordinates normalized to -0.5 to 0.5
      const rotateX = (clientX - innerWidth / 2) / innerWidth;
      const rotateY = (clientY - innerHeight / 2) / innerHeight;
      setMousePos({ x: rotateX, y: rotateY });
    };

    window.addEventListener("mousemove", handleGlobalMouseMove);
    return () => window.removeEventListener("mousemove", handleGlobalMouseMove);
  }, []);

  // Magnetic button utility handler
  const handleMagneticMove = (
    e: React.MouseEvent<HTMLButtonElement>,
    setOffset: React.Dispatch<React.SetStateAction<{ x: number; y: number }>>
  ) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const btnCenterX = rect.left + rect.width / 2;
    const btnCenterY = rect.top + rect.height / 2;
    const distanceX = e.clientX - btnCenterX;
    const distanceY = e.clientY - btnCenterY;

    // Apply suction effect (30% of actual movement distance)
    setOffset({ x: distanceX * 0.3, y: distanceY * 0.3 });
  };

  const resetMagneticOffset = (
    setOffset: React.Dispatch<React.SetStateAction<{ x: number; y: number }>>
  ) => {
    setOffset({ x: 0, y: 0 });
  };

  // Helper icons for biomechanical specs
  const getSpecIcon = (key: string) => {
    switch (key) {
      case "energyValue":
        return <BatteryCharging className="w-4 h-4 text-neon-cyan" />;
      case "cognitiveMultiplier":
        return <Zap className="w-4 h-4 text-neon-purple" />;
      case "cellularGlowRate":
        return <Activity className="w-4 h-4 text-neon-pink" />;
      default:
        return <Award className="w-4 h-4 text-amber-400" />;
    }
  };

  // Staggered Text Reveal Configs (Apple Release Slide-up)
  const containerVariants: any = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants: any = {
    hidden: { opacity: 0, y: 35 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 90,
        damping: 14,
      },
    },
  };

  const handleScrollToGrid = () => {
    if (onScrollToSection) {
      onScrollToSection("featured");
    } else {
      const el = document.getElementById("featured");
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleScrollToCategories = () => {
    if (onScrollToSection) {
      onScrollToSection("categories");
    } else {
      const el = document.getElementById("categories");
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen pt-24 pb-20 flex flex-col justify-center overflow-hidden bg-black text-white select-none"
    >
      {/* Dynamic Animated Particle Fields & Floating Bubbles */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        {/* Bioluminescent Gradient Lighting behind bottle */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-[20%] -translate-y-1/2 w-[700px] h-[700px] rounded-full opacity-20 blur-[160px] transition-all duration-1000 ease-in-out"
          style={{
            backgroundColor: drink.accentColor || "#00f2ff",
            transform: `translate(${mousePos.x * -60}px, ${mousePos.y * -60}px) translate(-50%, -50%)`,
          }}
        />

        {/* Dynamic Sparkle field */}
        {stars.map((star) => (
          <motion.div
            key={`star-${star.id}`}
            className="absolute rounded-full bg-white opacity-40"
            style={{
              top: star.top,
              left: star.left,
              width: star.size,
              height: star.size,
            }}
            animate={{
              opacity: [0.1, 0.7, 0.1],
              scale: [0.8, 1.2, 0.8],
            }}
            transition={{
              duration: star.duration,
              delay: star.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}

        {/* Rising Fluid Bubbles */}
        {bubbles.map((bub) => (
          <motion.div
            key={`bubble-${bub.id}`}
            className="absolute rounded-full border border-white/10"
            style={{
              bottom: "-5%",
              left: bub.left,
              width: bub.size,
              height: bub.size,
              opacity: bub.opacity,
              background: `radial-gradient(circle, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0) 70%)`,
            }}
            animate={{
              y: ["0vh", "-110vh"],
              x: [0, (bub.id % 2 === 0 ? 30 : -30) * Math.sin(bub.id)],
              opacity: [0, bub.opacity, bub.opacity, 0],
            }}
            transition={{
              duration: bub.duration,
              delay: bub.delay,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        ))}

        {/* Tech Grid Pattern */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.015)_1px,transparent_1px)] [background-size:24px_24px] opacity-35" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        {/* Left Column: Interactive Marketing Narrative */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="lg:col-span-7 flex flex-col gap-6 text-left"
          id="hero-left-content"
        >
          {/* Release Tag */}
          <motion.div variants={itemVariants} className="inline-flex items-center gap-2.5 px-4.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 w-fit font-mono text-[10px] text-neon-cyan tracking-[0.25em] uppercase">
            <span className="h-2 w-2 rounded-full bg-neon-cyan animate-pulse shadow-[0_0_8px_#00f2ff]" />
            DRINKVERSE DISCOVERY • SERIES II FORMULAS
          </motion.div>

          {/* Headline - Revealing like luxury brand */}
          <motion.h1 variants={itemVariants} className="font-sans text-5xl md:text-7xl font-black uppercase tracking-tighter leading-[0.95] text-white">
            <span className="inline-block">
              {"Experience".split("").map((c, i) => (
                <motion.span
                  key={i}
                  className="inline-block transition-colors hover:text-neon-cyan"
                  whileHover={{ y: -8, scale: 1.15 }}
                  transition={{ type: "spring" as any, stiffness: 350, damping: 12 }}
                >
                  {c}
                </motion.span>
              ))}
            </span>
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-neutral-200 to-neutral-400 inline-block select-none">
              {"The Future Of".split("").map((c, i) => (
                <motion.span
                  key={i}
                  className="inline-block transition-colors hover:text-neon-purple"
                  whileHover={{ y: -6, scale: 1.12 }}
                  transition={{ type: "spring" as any, stiffness: 350, damping: 12 }}
                  style={{ marginRight: c === " " ? "0.22em" : "0px" }}
                >
                  {c === " " ? "\u00A0" : c}
                </motion.span>
              ))}
            </span>{" "}
            <br />
            <span className="bg-gradient-to-r from-neon-cyan via-neon-purple to-neon-pink bg-clip-text text-transparent inline-block select-none">
              {"Refreshment".split("").map((c, i) => (
                <motion.span
                  key={i}
                  className="inline-block transition-all hover:text-neon-pink"
                  whileHover={{ 
                    y: -12, 
                    scale: 1.25,
                  }}
                  transition={{ type: "spring" as any, stiffness: 350, damping: 10 }}
                >
                  {c}
                </motion.span>
              ))}
            </span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p variants={itemVariants} className="font-sans text-sm md:text-base text-gray-400 max-w-lg leading-relaxed">
            Premium drinks crafted for modern lifestyles. Enhanced with kinetic, neuro-focused, and bio-harmonic properties to elevate your cognitive, sleep, and performance states.
          </motion.p>

          {/* Mini Interactive Drink Selector */}
          <motion.div variants={itemVariants} className="flex flex-col gap-2 mt-2">
            <span className="font-mono text-[9px] text-neutral-500 uppercase tracking-widest">// SELECT ACTIVE ELIXIR MATRICES</span>
            <div className="flex flex-wrap gap-2">
              {flagshipDrinks.map((fd, idx) => (
                <button
                  key={fd.id}
                  onClick={() => setActiveIdx(idx)}
                  className={`flex items-center gap-2.5 px-4.5 py-2.5 rounded-xl font-sans text-[11px] font-bold uppercase tracking-wider transition-all duration-300 border ${
                    activeIdx === idx
                      ? "bg-white/10 text-white border-white/10"
                      : "bg-transparent text-gray-500 hover:text-white border-white/5 hover:border-white/10"
                  }`}
                  style={{
                    boxShadow: activeIdx === idx ? `0 0 15px ${drink.accentColor}25` : "none",
                  }}
                >
                  <div
                    className="w-1.5 h-1.5 rounded-full transition-colors duration-300"
                    style={{
                      backgroundColor: activeIdx === idx ? drink.accentColor : "#4b5563",
                      boxShadow: activeIdx === idx ? `0 0 8px ${drink.accentColor}` : "none",
                    }}
                  />
                  {fd.name}
                </button>
              ))}
            </div>
          </motion.div>

          {/* Dynamic Specifications Glassmorphism Card */}
          <motion.div 
            variants={itemVariants}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-1 max-w-2xl bg-white/[0.03] border border-white/10 p-5 rounded-2xl backdrop-blur-xl shadow-[0_15px_40px_rgba(0,0,0,0.4)] hover:border-white/20 transition-all duration-500"
          >
            {Object.entries(drink.specs).map(([key, val]) => (
              <div key={key} className="flex flex-col gap-1 border-r border-white/5 last:border-0 pr-2 last:pr-0">
                <div className="flex items-center gap-1.5 text-gray-500 font-mono text-[8px] uppercase tracking-widest">
                  {getSpecIcon(key)}
                  <span>{key.replace(/([A-Z])/g, " $1")}</span>
                </div>
                <div className="font-mono text-xs font-bold text-white tracking-wide mt-1">
                  {val}
                </div>
              </div>
            ))}
          </motion.div>

          {/* Premium Call to Actions - Magnetic Core */}
          <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-4 mt-3">
            {/* Shop Now Primary Button */}
            <InteractiveButton
              onClick={handleScrollToGrid}
              variant="primary"
              className="px-8 h-14 rounded-full text-xs uppercase tracking-widest cursor-pointer"
            >
              <span>SHOP NOW</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </InteractiveButton>

            {/* Explore Collection Button */}
            <InteractiveButton
              onClick={handleScrollToCategories}
              variant="secondary"
              className="px-8 h-14 rounded-full text-xs font-black uppercase tracking-widest cursor-pointer"
            >
              EXPLORE COLLECTION
            </InteractiveButton>

            {/* Vessel Infusion Action */}
            <InteractiveButton
              onClick={() => onAddToCart(drink)}
              variant="cyber"
              className="px-6.5 h-14 rounded-full text-xs uppercase tracking-widest cursor-pointer"
            >
              <ShoppingCart className="w-3.5 h-3.5" />
              <span>SECURE VESSEL</span>
            </InteractiveButton>
          </motion.div>
        </motion.div>

        {/* Right Column: Premium 3D Floating Product Showcase */}
        <div className="lg:col-span-5 relative flex items-center justify-center min-h-[460px]" id="hero-right-can">
          {/* Orbital Neon Tech Rings */}
          <div className="absolute w-[420px] h-[420px] rounded-full border border-white/5 animate-[spin_45s_linear_infinite] opacity-60" />
          <div className="absolute w-[320px] h-[320px] rounded-full border border-dashed border-white/10 animate-[spin_25s_linear_infinite_reverse] opacity-50" />
          <div className="absolute w-[240px] h-[240px] rounded-full border border-neon-cyan/10 animate-[spin_12s_linear_infinite] opacity-30" />

          {/* Interactive Mouse Parallax Container for Bottle */}
          <AnimatePresence mode="wait">
            <motion.div
              key={drink.id}
              initial={{ scale: 0.8, opacity: 0, rotate: -20, y: 30 }}
              animate={{ scale: 1, opacity: 1, rotate: 0, y: 0 }}
              exit={{ scale: 0.8, opacity: 0, rotate: 20, y: -30 }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              onMouseEnter={() => setIsHoveringImg(true)}
              onMouseLeave={() => setIsHoveringImg(false)}
              className="relative w-[340px] h-[440px] flex items-center justify-center"
              style={{
                // 3D Tilt calculation based on mouse coordinates relative to center
                transformStyle: "preserve-3d",
                transform: `perspective(1000px) rotateY(${mousePos.x * 30}deg) rotateX(${mousePos.y * -30}deg)`,
                transition: isHoveringImg ? "none" : "transform 0.5s ease-out",
              }}
            >
              {/* Core Bottle glow ring */}
              <div
                className="absolute w-[260px] h-[260px] rounded-full blur-[50px] opacity-40 animate-[pulse_5s_ease-in-out_infinite]"
                style={{
                  backgroundColor: drink.accentColor || "#00f2ff",
                  transform: `translateZ(-50px) translate(${mousePos.x * 20}px, ${mousePos.y * 20}px)`,
                }}
              />

              {/* Master Floating 3D can/bottle image */}
              <motion.img
                src={drink.image}
                alt={drink.name}
                referrerPolicy="no-referrer"
                animate={{
                  y: [-16, 16, -16],
                  rotate: [-3, 3, -3],
                }}
                transition={{
                  duration: 5.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="relative z-10 w-full h-[400px] object-contain cursor-pointer drop-shadow-[0_15px_30px_rgba(0,0,0,0.7)] hover:brightness-110"
                onClick={() => onOpenProductDetails(drink)}
                style={{
                  transformStyle: "preserve-3d",
                  transform: `translateZ(40px)`,
                }}
              />

              {/* Real-time Glowing reflection overlay sheen inside 3D coordinate space */}
              <motion.div
                className="absolute inset-0 pointer-events-none z-20 mix-blend-overlay rounded-full opacity-0 hover:opacity-40 transition-opacity duration-300"
                style={{
                  background: `linear-gradient(${135 + mousePos.x * 45}deg, rgba(255,255,255,0.4) 0%, rgba(255,255,255,0) 60%)`,
                }}
              />

              {/* Floating Holographic specs tags with subtle parallax */}
              <motion.div
                initial={{ opacity: 0, x: 25 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.45 }}
                className="absolute right-[-20px] top-12 z-30 px-3.5 py-2 bg-black/85 backdrop-blur-md rounded-xl border border-white/10 font-mono text-[9px] text-white/90 shadow-[0_10px_25px_rgba(0,0,0,0.6)] flex items-center gap-1.5"
                style={{
                  transform: `translateZ(60px) translate(${mousePos.x * 12}px, ${mousePos.y * 12}px)`,
                }}
              >
                <div className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_#34d399]" />
                <span>FORMULA VERIFIED</span>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -25 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.55 }}
                className="absolute left-[-25px] bottom-16 z-30 px-3.5 py-2 bg-black/85 backdrop-blur-md rounded-xl border border-white/10 font-mono text-[9px] text-white/90 shadow-[0_10px_25px_rgba(0,0,0,0.6)] flex items-center gap-1.5"
                style={{
                  transform: `translateZ(75px) translate(${mousePos.x * 18}px, ${mousePos.y * 18}px)`,
                }}
              >
                <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                <span>{drink.rating} (OVER {drink.reviewsCount} AUDITS)</span>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
