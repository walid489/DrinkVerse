import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ShoppingCart, Menu, X,Sparkles, ShieldCheck, Heart, ArrowRight } from "lucide-react";
import { CartItem } from "../types";

interface NavbarProps {
  cart: CartItem[];
  onOpenCart: () => void;
  onScrollToSection: (sectionId: string) => void;
  activeSection: string;
}

export default function Navbar({ cart, onOpenCart, onScrollToSection, activeSection }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  const navItems = [
    { id: "hero", label: "Core Core" },
    { id: "featured", label: "Flagships" },
    { id: "categories", label: "Categories" },
    { id: "why-choose-us", label: "Bio-Tech" },
    { id: "testimonials", label: "Reviews" },
  ];

  return (
    <motion.header
      id="main-nav"
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-0 left-0 w-full z-50 bg-cyber-black/75 backdrop-blur-xl border-b border-white/5"
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <div 
          onClick={() => onScrollToSection("hero")}
          className="flex items-center gap-3 cursor-pointer group"
          id="nav-logo"
        >
          <div className="relative w-10 h-10 flex items-center justify-center bg-neon-cyan/10 border border-neon-cyan/20 rounded-lg overflow-hidden glowing-logo shadow-[0_0_15px_rgba(0,242,255,0.15)] group-hover:shadow-[0_0_25px_rgba(0,242,255,0.4)] transition-all duration-300">
            <Sparkles className="w-5 h-5 text-neon-cyan group-hover:scale-110 transition-transform duration-300" />
            <div className="absolute inset-0 bg-gradient-to-tr from-neon-cyan/20 via-transparent to-neon-pink/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </div>
          <div>
            <span className="font-sans text-xl font-black uppercase tracking-wider bg-gradient-to-r from-white via-cyan-100 to-neon-cyan bg-clip-text text-transparent group-hover:brightness-110 transition-all duration-300">
              Drink<span className="text-neon-cyan">Verse</span>
            </span>
            <span className="block font-mono text-[8px] text-neon-cyan/80 tracking-widest uppercase">
              Quantum Elixirs
            </span>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1 bg-white/5 border border-white/5 px-2 py-1.5 rounded-full backdrop-blur-md">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onScrollToSection(item.id)}
              className={`relative px-4 py-1.5 rounded-full font-sans text-xs font-semibold tracking-wider uppercase transition-colors duration-300 ${
                activeSection === item.id
                  ? "text-neon-cyan"
                  : "text-gray-400 hover:text-white"
              }`}
              id={`nav-link-${item.id}`}
            >
              {activeSection === item.id && (
                <motion.span
                  layoutId="activeNavBg"
                  className="absolute inset-0 bg-neon-cyan/10 border border-neon-cyan/20 rounded-full -z-10"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              {item.label}
            </button>
          ))}
        </nav>

        {/* Action icons */}
        <div className="flex items-center gap-4">
          {/* Cart Icon Button */}
          <button
            onClick={onOpenCart}
            className="relative p-2.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/5 hover:border-neon-cyan/30 text-white hover:text-neon-cyan transition-all duration-300 group shadow-[0_0_15px_rgba(255,255,255,0.02)]"
            id="nav-cart-btn"
          >
            <ShoppingCart className="w-4.5 h-4.5 group-hover:scale-105 transition-transform duration-300" />
            <AnimatePresence>
              {totalItems > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  className="absolute -top-1 -right-1 flex h-4.5 w-4.5 items-center justify-center rounded-full bg-neon-cyan text-[9px] font-sans font-black text-black shadow-[0_0_10px_rgba(0,242,255,0.6)]"
                >
                  {totalItems}
                </motion.span>
              )}
            </AnimatePresence>
          </button>

          {/* Holographic Verification Status */}
          <div className="hidden lg:flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-emerald-500/5 border border-emerald-500/10 font-mono text-[9px] text-emerald-400/90 tracking-wider shadow-[0_0_15px_rgba(16,185,129,0.05)]">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            SECURED ENDPOINT
          </div>

          {/* Mobile menu trigger */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 rounded-lg bg-white/5 border border-white/5 text-gray-400 hover:text-white md:hidden transition-colors"
            id="mobile-menu-trigger"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden bg-[#0a0c10] border-t border-white/5 overflow-hidden absolute top-20 left-0 w-full shadow-2xl z-40"
          >
            <div className="px-6 py-6 flex flex-col gap-4">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    onScrollToSection(item.id);
                    setIsOpen(false);
                  }}
                  className={`w-full py-2.5 text-left font-sans text-xs font-semibold uppercase tracking-wider border-b border-white/5 ${
                    activeSection === item.id ? "text-cyan-400 pl-2" : "text-gray-400"
                  } transition-all duration-300 flex items-center justify-between`}
                  id={`mobile-nav-link-${item.id}`}
                >
                  <span>{item.label}</span>
                  <ArrowRight className="w-4 h-4 text-cyan-500/50" />
                </button>
              ))}
              <div className="mt-2 py-3 px-4 rounded-lg bg-cyan-500/5 border border-cyan-500/10 text-center font-mono text-[10px] text-cyan-400">
                ⚡ CURRENT LEVEL: CORE FLUID MATRIX
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
