import { motion } from "motion/react";
import { Category } from "../types";

interface CategoryFiltersProps {
  categories: Category[];
  selectedCatId: string | null;
  onSelectCatId: (catId: string | null) => void;
  drinksCountByCat: Record<string, number>;
}

export default function CategoryFilters({ categories, selectedCatId, onSelectCatId, drinksCountByCat }: CategoryFiltersProps) {
  
  const getGlowShadow = (color: string) => {
    switch (color) {
      case "cyan":
        return "hover:shadow-[0_0_25px_rgba(0,242,255,0.18)] hover:border-neon-cyan/35";
      case "pink":
        return "hover:shadow-[0_0_25px_rgba(255,0,229,0.18)] hover:border-neon-pink/35";
      case "amber":
        return "hover:shadow-[0_0_25px_rgba(245,158,11,0.15)] hover:border-amber-500/30";
      case "purple":
        return "hover:shadow-[0_0_25px_rgba(112,0,255,0.18)] hover:border-neon-purple/35";
      default:
        return "hover:shadow-[0_0_25px_rgba(255,255,255,0.08)]";
    }
  };

  const getAccentText = (color: string) => {
    switch (color) {
      case "cyan": return "text-neon-cyan";
      case "pink": return "text-neon-pink";
      case "amber": return "text-amber-400";
      case "purple": return "text-neon-purple";
      default: return "text-white";
    }
  };

  const getAccentBg = (color: string) => {
    switch (color) {
      case "cyan": return "bg-neon-cyan";
      case "pink": return "bg-neon-pink";
      case "amber": return "bg-amber-500";
      case "purple": return "bg-neon-purple";
      default: return "bg-white";
    }
  };

  return (
    <section id="categories" className="py-20 relative overflow-hidden bg-cyber-black">
      {/* Background blobs */}
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-cyan-500/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-purple-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        {/* Section Heading */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-16" 
          id="categories-header"
        >
          <span className="font-mono text-[10px] text-neon-cyan tracking-[0.2em] font-bold uppercase">
            Functional Taxonomy
          </span>
          <h2 className="font-sans text-3xl md:text-5xl font-black uppercase text-white tracking-tight mt-2.5">
            Select Your <span className="bg-gradient-to-r from-neon-cyan to-neon-pink bg-clip-text text-transparent">Matrix Type</span>
          </h2>
          <p className="font-sans text-xs md:text-sm text-gray-500 max-w-lg mx-auto mt-4">
            Filter our flagship inventory by functional enhancement targets. Each category corresponds to distinct physiological outcomes.
          </p>
        </motion.div>

        {/* Global Reset Grid Option */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="flex justify-center mb-8"
        >
          <button
            onClick={() => onSelectCatId(null)}
            className={`px-6 py-2 rounded-full font-mono text-[10px] uppercase font-bold tracking-widest transition-all duration-300 border ${
              selectedCatId === null
                ? "bg-neon-cyan text-black border-neon-cyan shadow-[0_0_15px_rgba(0,242,255,0.3)]"
                : "bg-white/5 text-gray-400 hover:text-white border-white/5 hover:border-white/10"
            }`}
          >
            DISPENSE ALL SYSTEMS (8 FORMULAS)
          </button>
        </motion.div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat, idx) => {
            const count = drinksCountByCat[cat.name] || 0;
            const isSelected = selectedCatId === cat.id;

            return (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.7, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -6, scale: 1.01 }}
                onClick={() => onSelectCatId(cat.id)}
                className={`group relative flex flex-col justify-between p-6 rounded-2xl cursor-pointer border backdrop-blur-md transition-all duration-300 bg-gradient-to-b ${
                  isSelected 
                    ? `bg-white/[0.07] border-white/20 ${getGlowShadow(cat.glowColor)}` 
                    : `bg-white/5 border-white/5 ${getGlowShadow(cat.glowColor)}`
                }`}
                id={`cat-card-${cat.id}`}
              >
                {/* Background Dynamic Glow on Active / Hover */}
                <div 
                  className={`absolute inset-0 rounded-2xl bg-gradient-to-tr ${cat.gradientFrom} ${cat.gradientTo} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} 
                />

                {/* Top Section */}
                <div className="relative z-10 flex items-start justify-between">
                  <div className="flex flex-col gap-1.5">
                    <span className="font-mono text-[8px] text-gray-500 tracking-wider">
                      SYSTEM PREVIEW
                    </span>
                    <h3 className={`font-sans text-lg font-black uppercase tracking-tight text-white ${isSelected ? getAccentText(cat.glowColor) : ""}`}>
                      {cat.name}
                    </h3>
                  </div>

                  {/* Count indicator in Monospace */}
                  <span className={`px-2 py-0.5 rounded font-mono text-[9px] font-bold tracking-wider ${
                    isSelected ? "bg-white/10 text-white" : "bg-white/5 text-gray-500"
                  }`}>
                    {count} CORES
                  </span>
                </div>

                {/* Middle can miniature floating element */}
                <div className="relative z-10 h-36 flex items-center justify-center my-6">
                  <div 
                    className={`absolute w-16 h-16 rounded-full blur-xl opacity-30 group-hover:opacity-60 transition-opacity duration-500 ${getAccentBg(cat.glowColor)}`} 
                  />
                  <img
                    src={cat.image}
                    alt={cat.name}
                    referrerPolicy="no-referrer"
                    className="w-24 h-24 object-contain group-hover:scale-105 transition-transform duration-500 drop-shadow-[0_8px_16px_rgba(0,0,0,0.5)]"
                  />
                </div>

                {/* Bottom descriptor */}
                <div className="relative z-10 pt-4 border-t border-white/5 flex flex-col gap-1 text-left">
                  <span className={`font-mono text-[8px] font-bold uppercase tracking-wider ${getAccentText(cat.glowColor)}`}>
                    {cat.tagline}
                  </span>
                  <p className="font-sans text-xs text-gray-400 line-clamp-2 md:h-10">
                    {cat.description}
                  </p>
                </div>

                {/* Highlight Glow Border */}
                {isSelected && (
                  <div 
                    className="absolute -inset-[1px] -z-10 rounded-2xl animate-pulse"
                    style={{
                      border: `1.5px solid ${
                        cat.glowColor === "cyan" 
                          ? "#00f2ff" 
                          : cat.glowColor === "pink" 
                          ? "#ff00e5" 
                          : cat.glowColor === "amber" 
                          ? "#f59e0b" 
                          : "#7000ff"
                      }`
                    }}
                  />
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
