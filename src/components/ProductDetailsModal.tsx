import { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Star, ShoppingCart, Info, Flame, ThumbsUp, Send } from "lucide-react";
import { Drink, Review } from "../types";

interface ProductDetailsModalProps {
  drink: Drink;
  onClose: () => void;
  onAddToCartWithCustom: (drink: Drink, customization: string) => void;
  onSubmitReview: (drinkId: string, review: Review) => void;
}

export default function ProductDetailsModal({
  drink,
  onClose,
  onAddToCartWithCustom,
  onSubmitReview,
}: ProductDetailsModalProps) {
  const [activeTab, setActiveTab] = useState<"specs" | "reviews">("specs");
  
  // Custom formula infusion selection
  const [infusion, setInfusion] = useState("Standard State");

  // Review Form state
  const [reviewerName, setReviewerName] = useState("");
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState("");
  const [reviewSuccess, setReviewSuccess] = useState(false);

  // Infusions preset list
  const infusionsList = [
    { name: "Standard State", desc: "Original formula optimization", addPrice: 0 },
    { name: "Quantum Crystals", desc: "Infuse micro-crystalline neurons (+15% focus)", addPrice: 2.5 },
    { name: "Chrono Sparks", desc: "Inject active circadian temporal salts (+30% longevity)", addPrice: 4.5 },
    { name: "Plasma Pulse", desc: "Bioluminescent oxygen-stabilizing bubbles", addPrice: 3.5 },
  ];

  // Submit Handler
  const handleReviewSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!reviewerName.trim() || !reviewComment.trim()) return;

    const newReview: Review = {
      id: "rev-" + Date.now(),
      author: reviewerName,
      rating: reviewRating,
      comment: reviewComment,
      date: new Date().toISOString().split("T")[0],
      avatarBg: "bg-cyan-500",
    };

    onSubmitReview(drink.id, newReview);
    setReviewerName("");
    setReviewComment("");
    setReviewSuccess(true);
    setTimeout(() => {
      setReviewSuccess(false);
    }, 4000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Background Dimmed Overlay */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-[#040507]/90 backdrop-blur-md"
      />

      {/* Main Container */}
      <motion.div
        initial={{ scale: 0.95, opacity: 0, y: 30 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.95, opacity: 0, y: 30 }}
        transition={{ type: "spring", stiffness: 350, damping: 28 }}
        className="relative w-full max-w-5xl h-[90vh] md:h-auto md:max-h-[85vh] overflow-y-auto bg-black/95 border border-white/10 rounded-3xl z-10 flex flex-col md:flex-row shadow-[0_0_50px_rgba(0,242,255,0.12)]"
        id={`details-modal-${drink.id}`}
      >
        {/* Close Button on Top Right */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 z-20 p-2 rounded-full bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
          id="close-modal-btn"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left Section: Immersive product presentation */}
        <div className="flex-1 min-h-[300px] md:min-h-auto bg-gradient-to-b from-white/[0.02] to-transparent p-8 flex flex-col items-center justify-center relative border-b md:border-b-0 md:border-r border-white/5">
          <div 
            className="absolute w-[200px] h-[200px] rounded-full blur-[45px] opacity-20 pointer-events-none"
            style={{ backgroundColor: drink.accentColor }}
          />

          {/* Spinning / Floating interactive item */}
          <motion.img
            src={drink.image}
            alt={drink.name}
            referrerPolicy="no-referrer"
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="relative z-10 w-64 h-64 md:w-80 md:h-80 object-contain drop-shadow-[0_12px_24px_rgba(0,0,0,0.6)]"
          />

          <div className="relative z-10 mt-6 grid grid-cols-2 gap-4 w-full max-w-xs bg-white/5 border border-white/5 p-3 rounded-xl font-mono text-[9px] text-gray-400">
            <div>
              <span className="block text-[8px] text-gray-500">HALF-LIFE RATIO</span>
              <span className="font-bold text-white uppercase">{drink.specs.halfLifeValue}</span>
            </div>
            <div>
              <span className="block text-[8px] text-gray-500">CELL GLOW ACTIVE</span>
              <span className="font-bold text-white uppercase">{drink.specs.cellularGlowRate}</span>
            </div>
          </div>
        </div>

        {/* Right Section: Core configurations & reviews */}
        <div className="flex-1 p-6 md:p-8 flex flex-col justify-between text-left h-full overflow-y-auto">
          <div>
            {/* Header info */}
            <div className="flex items-center justify-between gap-4">
              <span className="font-mono text-[10px] text-neon-cyan tracking-widest font-black uppercase">
                {drink.category}
              </span>
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-white/5 border border-white/5 font-mono text-[10px] text-amber-400 font-bold">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                <span>{drink.rating}</span>
                <span className="text-gray-500">({drink.reviewsCount} DECISIONS)</span>
              </div>
            </div>

            <h2 className="font-sans text-3xl md:text-4xl font-black text-white uppercase tracking-tight mt-3">
              {drink.name}
            </h2>
            <p className="font-mono text-[10px] text-gray-400 tracking-wider font-semibold mt-1.5 uppercase">
              // {drink.tagline}
            </p>

            <p className="font-sans text-xs md:text-sm text-gray-400 leading-relaxed mt-4">
              {drink.description}
            </p>

            {/* Config Tabs Nav */}
            <div className="flex gap-1.5 bg-white/5 border border-white/5 p-1 rounded-xl mt-6">
              <button
                onClick={() => setActiveTab("specs")}
                className={`flex-1 py-2 rounded-lg font-mono text-[10px] tracking-widest uppercase font-bold transition-all duration-300 ${
                  activeTab === "specs"
                    ? "bg-white/10 text-white shadow-md"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                1. System Specs
              </button>
              <button
                onClick={() => setActiveTab("reviews")}
                className={`flex-1 py-1.5 rounded-lg font-mono text-[10px] tracking-widest uppercase font-bold transition-all duration-300 ${
                  activeTab === "reviews"
                    ? "bg-white/10 text-white shadow-md"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                2. Operator Reviews ({drink.reviews.length})
              </button>
            </div>

            {/* Dynamic tab contents */}
            <div className="mt-5">
              {activeTab === "specs" ? (
                <div className="flex flex-col gap-4">
                  {/* Detailed features list */}
                  <div className="flex flex-col gap-2">
                    <span className="font-mono text-[9px] text-gray-500 uppercase tracking-widest block mb-1">
                      BIOMETRIC TARGET INDEXE:
                    </span>
                    <div className="grid grid-cols-1 gap-2">
                       {drink.features.map((feat) => (
                        <div key={feat} className="flex items-center gap-2.5 px-3 py-2 rounded-lg bg-white/5 border border-white/5 font-sans text-xs text-white">
                          <Flame className="w-4 h-4 text-neon-cyan" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* CUSTOM NEON INFUSION CONTROL BLOCK */}
                  <div className="mt-3 flex flex-col gap-2">
                    <span className="font-mono text-[9px] text-gray-500 uppercase tracking-widest block">
                      VESSEL NEUTRON INFUSION Customization:
                    </span>
                    <div className="grid grid-cols-2 gap-2">
                      {infusionsList.map((inf) => (
                        <button
                          key={inf.name}
                          type="button"
                          onClick={() => setInfusion(inf.name)}
                          className={`flex flex-col justify-between p-2.5 rounded-xl border text-left transition-all duration-300 ${
                            infusion === inf.name
                              ? "bg-neon-cyan/10 border-neon-cyan"
                              : "bg-black border-white/5 hover:border-white/10"
                          }`}
                        >
                          <span className="font-sans text-[11px] font-bold text-white block">
                            {inf.name}
                          </span>
                          <span className="font-mono text-[8px] text-neon-cyan tracking-wide font-medium mt-1">
                            {inf.addPrice === 0 ? "Included" : `+$${inf.addPrice.toFixed(2)}`}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col gap-6 max-h-[350px] overflow-y-auto pr-1">
                  {/* Operator Reviews List */}
                  <div className="flex flex-col gap-3">
                    {drink.reviews.length === 0 ? (
                      <div className="text-center py-8 bg-white/5 border border-white/5 rounded-xl">
                        <p className="font-mono text-[10px] text-gray-500 uppercase tracking-wider">
                          No operators have reviewed this construct yet.
                        </p>
                      </div>
                    ) : (
                      drink.reviews.map((rev) => (
                        <div key={rev.id} className="p-4 rounded-xl bg-white/5 border border-white/5 flex flex-col gap-2">
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex items-center gap-2">
                              <div className="w-6 h-6 rounded-full bg-neon-cyan/20 flex items-center justify-center font-mono text-[9px] font-black text-neon-cyan">
                                {rev.author.charAt(0).toUpperCase()}
                              </div>
                              <span className="font-sans text-[11px] font-black text-white uppercase">{rev.author}</span>
                            </div>
                            <span className="font-mono text-[9px] text-gray-500">{rev.date}</span>
                          </div>
                          
                          {/* Rating stars */}
                          <div className="flex items-center gap-0.5">
                            {Array.from({ length: 5 }).map((_, i) => (
                              <Star
                                key={i}
                                className={`w-3 h-3 ${
                                  i < rev.rating
                                    ? "text-amber-400 fill-amber-400"
                                    : "text-gray-600"
                                }`}
                              />
                            ))}
                          </div>
                          <p className="font-sans text-xs text-gray-400 leading-relaxed italic">
                            "{rev.comment}"
                          </p>
                        </div>
                      ))
                    )}
                  </div>

                  {/* Add Operator Review Form */}
                  <form onSubmit={handleReviewSubmit} className="mt-4 p-4 rounded-xl bg-white/5 border border-white/5 border-dashed flex flex-col gap-3">
                    <span className="font-mono text-[10px] text-gray-400 uppercase tracking-wider block font-bold">
                      Add Your Synergistic Feedback:
                    </span>

                    {reviewSuccess && (
                      <div className="p-3.5 rounded-lg bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 font-mono text-[9px] text-center uppercase tracking-wider animate-pulse">
                        REVIEW DISPATCHED SUCCESSFULLY! SYSTEM UPDATING INDEXES.
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[8px] text-gray-500 font-mono mb-1 uppercase tracking-wider">OPERATOR CODENAME</label>
                        <input
                          type="text"
                          required
                          value={reviewerName}
                          onChange={(e) => setReviewerName(e.target.value)}
                          placeholder="e.g., Nova Carter"
                           aria-describedby="reviewer-codename-help"
                          className="w-full h-9 rounded-lg bg-black px-3 text-xs text-white border border-white/10 focus:outline-none focus:border-neon-cyan/50"
                        />
                      </div>
                      <div>
                        <label className="block text-[8px] text-gray-500 font-mono mb-1 uppercase tracking-wider">HARMONIC RATING</label>
                        <select
                          value={reviewRating}
                          onChange={(e) => setReviewRating(Number(e.target.value))}
                          className="w-full h-9 rounded-lg bg-black px-3 text-xs text-white border border-white/10 focus:outline-none focus:border-neon-cyan/50"
                        >
                          <option value="5" className="bg-black">5 Stars (Dynamic Synergy)</option>
                          <option value="4" className="bg-black">4 Stars (Stabilized Output)</option>
                          <option value="3" className="bg-black">3 Stars (Normal Response)</option>
                          <option value="2" className="bg-black">2 Stars (Sub-Amplify Noise)</option>
                          <option value="1" className="bg-black">1 Star (Cellular Drop)</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[8px] text-gray-500 font-mono mb-1 uppercase tracking-wider">DIAGNOSTIC COMMENT</label>
                      <textarea
                        required
                        rows={2}
                        value={reviewComment}
                        onChange={(e) => setReviewComment(e.target.value)}
                        placeholder="State your physiological sensory feedback..."
                        className="w-full rounded-lg bg-black p-3 text-xs text-white border border-white/10 focus:outline-none focus:border-neon-cyan/50 resize-hidden"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full h-10 mt-1.5 rounded-lg bg-white hover:bg-neon-cyan text-black font-sans text-[10px] font-black uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer transition-colors shadow-[0_0_15px_rgba(255,255,255,0.05)] hover:shadow-[0_0_20px_rgba(0,242,255,0.3)]"
                    >
                      <Send className="w-3.5 h-3.5" />
                      DISPATCH FEEDBACK PROTOCOL
                    </button>
                  </form>
                </div>
              )}
            </div>
          </div>

          {/* Pricing and Action row */}
          <div className="flex items-center justify-between gap-6 border-t border-white/5 pt-6 mt-8">
            <div className="flex flex-col">
              <span className="font-mono text-[9px] text-gray-500 uppercase tracking-widest block">Estimated Core Investment</span>
              <div className="flex items-baseline gap-2 mt-1">
                <span className="font-mono text-2xl font-black text-white">
                  ${(drink.price + (infusionsList.find((i) => i.name === infusion)?.addPrice || 0)).toFixed(2)}
                </span>
                <span className="font-mono text-[9px] text-neon-cyan uppercase tracking-wider font-semibold">
                  (with {infusion})
                </span>
              </div>
            </div>

            <button
              onClick={() => onAddToCartWithCustom(drink, infusion)}
              className="flex items-center justify-center gap-2 h-12 px-6 rounded-full font-sans text-[11px] font-black uppercase tracking-widest text-black bg-white hover:bg-neon-cyan active:scale-95 transition-all duration-300 shadow-[0_0_15px_rgba(255,255,255,0.05)] hover:shadow-[0_0_25px_rgba(0,242,255,0.35)] cursor-pointer"
            >
              <ShoppingCart className="w-4 h-4" />
              INFUSE VESSEL
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
