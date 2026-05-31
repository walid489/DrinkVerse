import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Search, SlidersHorizontal, ArrowUpDown, Star, ShoppingCart, Info, Eye } from "lucide-react";
import { Drink } from "../types";
import InteractiveCard from "./InteractiveCard";

interface ProductGridProps {
  drinks: Drink[];
  selectedCatId: string | null;
  categories: Array<{ id: string; name: string }>;
  onAddToCart: (drink: Drink) => void;
  onOpenProductDetails: (drink: Drink) => void;
}

export default function ProductGrid({
  drinks,
  selectedCatId,
  categories,
  onAddToCart,
  onOpenProductDetails,
}: ProductGridProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<"rating" | "price-asc" | "price-desc" | "default">("default");

  // Get active category name
  const activeCategoryName = useMemo(() => {
    if (!selectedCatId) return null;
    return categories.find((c) => c.id === selectedCatId)?.name || null;
  }, [selectedCatId, categories]);

  // Filters and sorts drinks
  const filteredSortedDrinks = useMemo(() => {
    let result = [...drinks];

    // Category Filter
    if (activeCategoryName) {
      result = result.filter(
        (drink) => drink.category.toLowerCase() === activeCategoryName.toLowerCase()
      );
    }

    // Search Query Filter
    if (searchQuery.trim() !== "") {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (drink) =>
          drink.name.toLowerCase().includes(q) ||
          drink.tagline.toLowerCase().includes(q) ||
          drink.description.toLowerCase().includes(q) ||
          drink.features.some((f) => f.toLowerCase().includes(q))
      );
    }

    // Sort Handler
    if (sortBy === "rating") {
      result.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === "price-asc") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
      result.sort((a, b) => b.price - a.price);
    }

    return result;
  }, [drinks, activeCategoryName, searchQuery, sortBy]);

  return (
    <section id="featured" className="py-24 relative bg-cyber-black border-t border-white/5">
      {/* Background visual helpers */}
      <div className="absolute top-0 right-1/4 w-[350px] h-[350px] bg-neon-purple/5 rounded-full blur-[90px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        {/* Section Title */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
        >
          <div className="text-left" id="grid-header">
            <span className="font-mono text-[10px] text-neon-cyan tracking-[0.2em] font-bold uppercase">
              Synergistic Dispensary
            </span>
            <h2 className="font-sans text-3xl md:text-5xl font-black uppercase text-white tracking-tight mt-2.5">
              Available <span className="text-transparent bg-gradient-to-r from-neon-cyan via-neon-purple to-neon-pink bg-clip-text">Constructs</span>
            </h2>
            <p className="font-sans text-xs md:text-sm text-gray-500 mt-2">
              {activeCategoryName 
                ? `Showing exclusive formulations in our ${activeCategoryName} group.` 
                : "A collection of ultra-premium drinks optimized for human output."}
            </p>
          </div>

          {/* Search and Filters panel */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full md:w-auto">
            {/* Search Input */}
            <div className="relative flex-1 sm:w-64">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500">
                <Search className="w-4 h-4" />
              </span>
              <input
                type="text"
                placeholder="Find formula code..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full h-11 pl-10 pr-4 rounded-xl bg-white/5 border border-white/5 hover:border-white/10 focus:border-neon-cyan/40 text-white placeholder-gray-500 font-sans text-xs focus:outline-none transition-all duration-300"
                id="search-input"
              />
            </div>

            {/* Price/Rating Sorter */}
            <div className="relative min-w-[170px]">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500">
                <ArrowUpDown className="w-3.5 h-3.5" />
              </span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="w-full h-11 pl-10 pr-8 rounded-xl bg-white/5 border border-white/5 hover:border-white/10 text-white font-mono text-[10px] focus:outline-none appearance-none cursor-pointer tracking-wider uppercase"
                id="sort-select"
              >
                <option value="default" className="bg-cyber-black text-gray-300">Default Feed</option>
                <option value="rating" className="bg-cyber-black text-gray-300">Top Rated</option>
                <option value="price-asc" className="bg-cyber-black text-gray-300">Price: Low to High</option>
                <option value="price-desc" className="bg-cyber-black text-gray-300">Price: High to Low</option>
              </select>
            </div>
          </div>
        </motion.div>

        {/* Dynamic products feed */}
        <AnimatePresence mode="popLayout">
          {filteredSortedDrinks.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="text-center py-20 bg-white/5 border border-white/5 rounded-3xl"
            >
              <Info className="w-10 h-10 text-cyan-400 mx-auto mb-4 animate-pulse" />
              <p className="font-mono text-xs uppercase tracking-widest text-gray-400">
                NO ENHANCER ALIGNED WITH YOUR SEARCH TERM
              </p>
              <button 
                onClick={() => { setSearchQuery(""); setSortBy("default"); }}
                className="mt-4 px-5 py-2 rounded-full font-mono text-[9px] font-black border border-cyan-400/20 text-cyan-400 hover:bg-cyan-500/5 uppercase tracking-wider transition-colors"
              >
                Reset Search Filters
              </button>
            </motion.div>
          ) : (
            <motion.div 
              layout
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
            >
              {filteredSortedDrinks.map((drink, idx) => (
                <motion.div
                  layout
                  key={drink.id}
                  id={`product-card-${drink.id}`}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.7, delay: (idx % 4) * 0.08, ease: [0.16, 1, 0.3, 1] }}
                  className="h-full"
                >
                  <InteractiveCard
                    glowColor={drink.accentColor || "rgba(0, 242, 255, 0.15)"}
                    className="h-full p-6 rounded-3xl bg-white/[0.04] border border-white/10 hover:border-white/20 transition-all duration-300"
                  >
                    {/* Status Banner */}
                    {drink.isTrending && (
                      <span className="absolute top-4 left-4 z-20 px-2 py-0.5 rounded bg-amber-500/15 border border-amber-500/20 font-mono text-[8px] text-amber-400 font-bold uppercase tracking-widest">
                        TRENDING
                      </span>
                    )}

                    {/* Thumbnail / Visual Area */}
                    <div 
                      onClick={() => onOpenProductDetails(drink)}
                      className="relative h-56 flex items-center justify-center cursor-pointer mb-5 overflow-hidden rounded-xl bg-gradient-to-b from-white/[0.02] to-transparent border border-white/5 group-hover:bg-white/[0.04] transition-colors"
                    >
                      {/* Glowing Back Aura */}
                      <div 
                        className="absolute w-24 h-24 rounded-full blur-[25px] opacity-15 group-hover:opacity-30 transition-all duration-500 pointer-events-none"
                        style={{ backgroundColor: drink.accentColor }}
                      />
                      
                      {/* Product visual - 3D rotate zoom hover */}
                      <img
                        src={drink.image}
                        alt={drink.name}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        className="w-36 h-36 object-contain group-hover:scale-110 group-hover:rotate-6 transition-transform duration-500 drop-shadow-[0_4px_12px_rgba(0,0,0,0.6)]"
                      />

                      {/* Quick view mask overlay */}
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity duration-300">
                        <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/10 font-sans text-[10px] font-bold uppercase tracking-wider text-white">
                          <Eye className="w-3.5 h-3.5 text-neon-cyan" />
                          Quick Diagnose
                        </div>
                      </div>
                    </div>

                    {/* Text Content */}
                    <div className="flex flex-col gap-2 text-left">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[8px] text-neon-cyan tracking-wider uppercase font-bold">
                          {drink.category}
                        </span>
                        <div className="flex items-center gap-1">
                          <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                          <span className="font-mono text-[9px] text-gray-400 font-bold">
                            {drink.rating}
                          </span>
                        </div>
                      </div>

                      <h3 
                        onClick={() => onOpenProductDetails(drink)}
                        className="font-sans text-base font-black text-white uppercase group-hover:text-neon-cyan transition-colors duration-300 cursor-pointer"
                      >
                        {drink.name}
                      </h3>

                      <p className="font-sans text-xs text-gray-400 tracking-wide line-clamp-2 md:h-10 leading-relaxed">
                        {drink.tagline} . {drink.description}
                      </p>

                      {/* Features Tag Pills */}
                      <div className="flex flex-wrap gap-1.5 mt-2 overflow-hidden h-5">
                        {drink.features.slice(0, 1).map((f) => (
                          <span key={f} className="px-1.5 py-0.5 rounded bg-white/5 border border-white/5 font-mono text-[8px] text-gray-500">
                            {f}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Pricing and Action Drawer Row */}
                    <div className="flex items-center justify-between mt-6 pt-4 border-t border-white/5">
                      <div className="flex flex-col">
                        <span className="font-mono text-[8px] text-gray-500 tracking-wider">UNIT INVESTMENT</span>
                        <span className="font-mono text-base font-black text-white tracking-wide">
                          ${drink.price.toFixed(2)}
                        </span>
                      </div>

                      <button
                        onClick={() => onAddToCart(drink)}
                        className="flex items-center justify-center gap-2 h-10 px-4 rounded-xl font-sans text-[10px] font-black uppercase tracking-widest text-black bg-white hover:bg-neon-cyan active:scale-95 transition-all duration-300 shadow-[0_0_15px_rgba(255,255,255,0.05)] hover:shadow-[0_0_20px_rgba(0,242,255,0.35)] cursor-pointer"
                      >
                        <ShoppingCart className="w-3.5 h-3.5" />
                        SECURE
                      </button>
                    </div>
                  </InteractiveCard>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
