import { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Trash2, Plus, Minus, Tag, CreditCard, Sparkles, Check, Send, Key } from "lucide-react";
import { CartItem } from "../types";

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onUpdateQuantity: (drinkId: string, infusion: string, change: number) => void;
  onRemoveItem: (drinkId: string, infusion: string) => void;
  onClearCart: () => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  // Promo code variables
  const [promoInput, setPromoInput] = useState("");
  const [discountPercent, setDiscountPercent] = useState(0);
  const [promoApplied, setPromoApplied] = useState<string | null>(null);
  const [promoError, setPromoError] = useState(false);

  // Simulation checkout variables
  const [checkoutStep, setCheckoutStep] = useState<"idle" | "form" | "confirming" | "success">("idle");
  const [checkoutProgress, setCheckoutProgress] = useState(0);
  const [cardName, setCardName] = useState("");
  const [cardNumber, setCardNumber] = useState("");

  // Calculated variables
  const subtotal = cart.reduce((acc, item) => {
    const addPrice = item.selectedInfusion === "Standard State" ? 0 : 
                     item.selectedInfusion === "Quantum Crystals" ? 2.5 :
                     item.selectedInfusion === "Chrono Sparks" ? 4.5 : 3.5;
    return acc + (item.drink.price + addPrice) * item.quantity;
  }, 0);

  const discountVal = subtotal * (discountPercent / 100);
  const deliveryFee = subtotal > 0 ? (promoApplied === "COSMIC" ? 0 : 4.99) : 0;
  const grandTotal = Math.max(0, subtotal - discountVal + deliveryFee);

  // Apply promo handler
  const handleApplyPromo = () => {
    setPromoError(false);
    const code = promoInput.trim().toUpperCase();
    if (code === "DRINKVERSE50") {
      setDiscountPercent(50);
      setPromoApplied("DRINKVERSE50");
    } else if (code === "NEO20") {
      setDiscountPercent(20);
      setPromoApplied("NEO20");
    } else if (code === "COSMIC") {
      setDiscountPercent(0); // free warp delivery code
      setPromoApplied("COSMIC");
    } else {
      setPromoError(true);
      setTimeout(() => setPromoError(false), 3000);
    }
    setPromoInput("");
  };

  // Launch simulated transaction
  const handleCheckoutLaunch = () => {
    if (cart.length === 0) return;
    setCheckoutStep("form");
  };

  const startTransactionProcess = (e: FormEvent) => {
    e.preventDefault();
    if (!cardNumber.trim() || !cardName.trim()) return;

    setCheckoutStep("confirming");
    setCheckoutProgress(10);

    const timer = setInterval(() => {
      setCheckoutProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setCheckoutStep("success");
          onClearCart();
          return 100;
        }
        return prev + 15;
      });
    }, 450);
  };

  return (
    <>
      {/* Drawer Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-[#040507]/80 backdrop-blur-md"
          />
        )}
      </AnimatePresence>

      {/* Slide-out Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed top-0 right-0 z-50 h-screen w-full sm:w-[460px] bg-cyber-black border-l border-white/10 shadow-[0_0_40px_rgba(0,0,0,0.8)] flex flex-col justify-between"
            id="cart-drawer-container"
          >
            {/* Header drawer info */}
            <div className="p-6 border-b border-white/5 flex items-center justify-between">
              <div>
                <h3 className="font-sans text-lg font-black text-white uppercase tracking-tight flex items-center gap-2">
                  <span>Fluid Receptacle</span>
                  <span className="font-mono text-[9px] px-2 py-0.5 rounded bg-neon-cyan/10 text-neon-cyan font-bold tracking-widest uppercase">
                    ({cart.length} CORES)
                  </span>
                </h3>
                <span className="block font-mono text-[8px] text-gray-500">YOUR OPTIMIZED CORE STOCK FEED</span>
              </div>
              <button
                onClick={onClose}
                className="p-2.5 rounded-full hover:bg-white/5 text-gray-400 hover:text-white transition-colors"
                id="close-cart-btn"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Middle panel items list */}
            <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-4">
              {cart.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-2/3 text-center">
                  <div className="relative w-16 h-16 rounded-full bg-white/5 border border-white/5 flex items-center justify-center text-gray-500 mb-4 glowing-logo">
                    <Trash2 className="w-6 h-6 text-gray-600 animate-pulse" />
                  </div>
                  <p className="font-mono text-xs text-gray-400 uppercase tracking-widest leading-relaxed">
                    YOUR FUEL RECEPTACLE IS EMPTY.
                    <br />
                    <span className="text-gray-600 text-[10px] mt-1.5 block">SELECT AND STACK CYBERNETIC CORES.</span>
                  </p>
                </div>
              ) : (
                <div className="flex flex-col gap-4">
                  {cart.map((item) => {
                    const addPrice = item.selectedInfusion === "Standard State" ? 0 : 
                                     item.selectedInfusion === "Quantum Crystals" ? 2.5 :
                                     item.selectedInfusion === "Chrono Sparks" ? 4.5 : 3.5;
                    const itemUnitCost = item.drink.price + addPrice;
                    const itemTotalCost = itemUnitCost * item.quantity;

                    return (
                      <div
                        key={`${item.drink.id}-${item.selectedInfusion}`}
                        className="p-4 rounded-xl bg-white/5 border border-white/5 flex gap-4 items-center justify-between group transition-all duration-300 hover:border-white/10"
                      >
                        {/* Left image thumbnail */}
                        <div className="w-14 h-14 bg-black/40 rounded-lg flex items-center justify-center border border-white/5 p-1 flex-shrink-0">
                          <img
                            src={item.drink.image}
                            alt={item.drink.name}
                            referrerPolicy="no-referrer"
                            className="w-12 h-12 object-contain"
                          />
                        </div>

                        {/* Middle textual information */}
                        <div className="flex-1 min-w-0 text-left">
                          <h4 className="font-sans text-xs font-black uppercase text-white truncate">
                            {item.drink.name}
                          </h4>
                          <span className="block font-mono text-[9px] text-neon-cyan uppercase tracking-wider font-semibold">
                            {item.selectedInfusion}
                          </span>
                          <span className="block font-mono text-[9px] text-gray-500 font-bold mt-1">
                            ${itemUnitCost.toFixed(2)} X {item.quantity}
                          </span>
                        </div>

                        {/* Quantity management & total cost */}
                        <div className="flex flex-col items-end gap-2">
                          <span className="font-mono text-xs font-bold text-white tracking-wide">
                            ${itemTotalCost.toFixed(2)}
                          </span>

                          <div className="flex items-center gap-1.5 bg-black/60 rounded-lg border border-white/10 p-1">
                            <button
                              onClick={() => onUpdateQuantity(item.drink.id, item.selectedInfusion, -1)}
                              className="p-1 rounded bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
                            >
                              <Minus className="w-2.5 h-2.5" />
                            </button>
                            <span className="font-mono text-[10px] font-bold text-white px-1">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => onUpdateQuantity(item.drink.id, item.selectedInfusion, 1)}
                              className="p-1 rounded bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
                            >
                              <Plus className="w-2.5 h-2.5" />
                            </button>
                            <button
                              onClick={() => onRemoveItem(item.drink.id, item.selectedInfusion)}
                              className="p-1 rounded bg-red-950/20 hover:bg-red-950/40 text-rose-500 hover:text-rose-400 transition-colors ml-1"
                            >
                              <Trash2 className="w-2.5 h-2.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Bottom summary and checkouts */}
            <div className="p-6 border-t border-white/5 bg-[#0a0b0e] flex flex-col gap-4">
              {/* Promo code panel */}
              {cart.length > 0 && (
                <div className="flex flex-col gap-1.5 pb-2 border-b border-white/5">
                  <span className="font-mono text-[8px] text-gray-500 uppercase tracking-widest text-left block">
                    Quantum Promo Code Channel:
                  </span>
                  
                  {promoApplied ? (
                    <div className="flex items-center justify-between p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-mono text-[10px]">
                      <div className="flex items-center gap-1.5">
                        <Check className="w-4.5 h-4.5" />
                        <span>CODE '{promoApplied}' LINKED</span>
                      </div>
                      <span className="font-bold">
                        {promoApplied === "COSMIC" ? "FREE DELIVERY" : `-${discountPercent}%`}
                      </span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-2">
                      <div className="relative flex-1">
                        <Tag className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-500" />
                        <input
                          type="text"
                          placeholder="DRINKVERSE50, NEO20"
                          value={promoInput}
                          onChange={(e) => setPromoInput(e.target.value)}
                          className="w-full h-10 pl-9 pr-3 rounded-lg bg-black border border-white/10 focus:outline-none focus:border-neon-cyan/50 text-white font-mono text-[10px] placeholder-gray-600 focus:tracking-widest transition-all"
                        />
                      </div>
                      <button
                        onClick={handleApplyPromo}
                        className="h-10 px-4 rounded-lg bg-white/5 hover:bg-white/10 text-white hover:text-neon-cyan border border-white/10 font-mono text-[10px] transition-colors"
                      >
                        LINK
                      </button>
                    </div>
                  )}

                  {promoError && (
                    <span className="text-[8px] font-mono text-rose-500 uppercase tracking-wider text-left block">
                      ⚠ ERROR CODE: INVALID TUNNEL ADDRESS
                    </span>
                  )}
                </div>
              )}

              {/* Subtotals readouts */}
              <div className="flex flex-col gap-2 font-mono text-[10px]">
                <div className="flex justify-between text-gray-500">
                  <span className="uppercase">STACK SUBTOTAL</span>
                  <span className="text-white">${subtotal.toFixed(2)}</span>
                </div>
                
                {discountPercent > 0 && (
                  <div className="flex justify-between text-emerald-400">
                    <span className="uppercase">BIOMETRIC OFF ({discountPercent}%)</span>
                    <span>-${discountVal.toFixed(2)}</span>
                  </div>
                )}

                <div className="flex justify-between text-gray-500">
                  <span className="uppercase">WARP SHIPMENT VELOCITY FEE</span>
                  <span className="text-white">
                    {deliveryFee === 0 ? "FREE" : `$${deliveryFee.toFixed(2)}`}
                  </span>
                </div>

                <div className="flex justify-between text-base font-black text-white pt-2 border-t border-white/5 font-sans">
                  <span className="uppercase">TOTAL OUTPOST COST</span>
                  <span className="font-mono text-neon-cyan shadow-[0_0_15px_rgba(0,242,255,0.3)]">
                    ${grandTotal.toFixed(2)}
                  </span>
                </div>
              </div>

              {/* Action Button */}
              {cart.length > 0 ? (
                <button
                  onClick={handleCheckoutLaunch}
                  className="w-full h-12 mt-2 rounded-xl bg-white hover:bg-neon-cyan text-black font-sans text-xs font-black uppercase tracking-widest flex items-center justify-center gap-2 shadow-[0_4px_20px_rgba(255,255,255,0.05)] hover:shadow-[0_4px_25px_rgba(0,242,255,0.45)] transition-all duration-300 cursor-pointer"
                  id="checkout-btn"
                >
                  <CreditCard className="w-4 h-4" />
                  CHECKOUT FLUIDS
                </button>
              ) : (
                <button
                  disabled
                  className="w-full h-12 mt-2 rounded-xl bg-white/5 border border-white/5 text-gray-500 font-sans text-xs font-black uppercase tracking-widest cursor-not-allowed"
                >
                  VESSEL INACTIVE
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Checkout Transaction Simulation Modal Overlay */}
      <AnimatePresence>
        {checkoutStep !== "idle" && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
            {/* Dark background overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => { if (checkoutStep === "success" || checkoutStep === "form") setCheckoutStep("idle"); }}
              className="absolute inset-0 bg-black/95 backdrop-blur-xl"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-md bg-cyber-black border border-white/10 rounded-2xl p-6 z-10 text-left"
              id="checkout-simulation-modal"
            >
              <button
                onClick={() => setCheckoutStep("idle")}
                className="absolute top-4 right-4 text-gray-500 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>

              {checkoutStep === "form" && (
                <form onSubmit={startTransactionProcess} className="flex flex-col gap-4">
                  <div>
                    <span className="font-mono text-[9px] text-neon-cyan tracking-wider font-bold block">// SECURE GATEWAY CHECKOUT</span>
                    <h3 className="font-sans text-xl font-black text-white uppercase mt-1">Dispenser Authorization</h3>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="font-mono text-[8px] text-gray-500 uppercase">RECIPIENT FULL CODENAME</label>
                    <input
                      type="text"
                      required
                      value={cardName}
                      onChange={(e) => setCardName(e.target.value)}
                      placeholder="e.g., COMMANDER VALERIUS"
                      className="w-full h-11 px-4 rounded-xl bg-black border border-white/10 text-white font-mono text-xs focus:outline-none focus:border-neon-cyan/50 uppercase"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="font-mono text-[8px] text-gray-500 uppercase">QUANTUM CREDIT IDENTIFIER</label>
                    <div className="relative">
                      <CreditCard className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-600" />
                      <input
                        type="text"
                        required
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value)}
                        placeholder="XXXX - XXXX - XXXX - XXXX"
                        className="w-full h-11 pl-10 pr-4 rounded-xl bg-black border border-white/10 text-white font-mono text-xs focus:outline-none focus:border-neon-cyan/50"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 mt-1">
                    <div className="flex flex-col gap-1.5">
                      <label className="font-mono text-[8px] text-gray-500 uppercase">CYBER EXPIRY</label>
                      <input type="text" required placeholder="12 / 2030" className="w-full h-11 px-4 rounded-xl bg-black border border-white/10 text-white font-mono text-xs focus:outline-none" />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="font-mono text-[8px] text-gray-500 uppercase">VERIFICATION VECTOR</label>
                      <input type="password" required placeholder="***" className="w-full h-11 px-4 rounded-xl bg-black border border-white/10 text-white font-mono text-xs focus:outline-none" />
                    </div>
                  </div>

                  <div className="p-3 bg-white/5 border border-white/5 rounded-xl font-mono text-[9px] text-gray-400 flex flex-col gap-1">
                    <div className="flex justify-between">
                      <span>VESSELS CHARGED:</span>
                      <span className="font-bold text-white">${grandTotal.toFixed(2)}</span>
                    </div>
                    <div className="flex gap-1 items-center mt-1.5 text-neon-cyan font-bold">
                      <Key className="w-3.5 h-3.5" />
                      <span>AES-256 SYMMETRIC NANITE ENCRYPTED</span>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full h-12 rounded-xl bg-white hover:bg-neon-cyan text-black font-sans text-xs font-black uppercase tracking-widest flex items-center justify-center gap-2 cursor-pointer mt-2 transition-colors shadow-[0_0_15px_rgba(255,255,255,0.05)] hover:shadow-[0_0_20px_rgba(0,242,255,0.35)]"
                  >
                    <Key className="w-4 h-4" />
                    APPROVE STACK ALLOCATION
                  </button>
                </form>
              )}

              {checkoutStep === "confirming" && (
                <div className="py-12 flex flex-col items-center justify-center text-center gap-6">
                  {/* Holographic scanner laser */}
                  <div className="relative w-16 h-16 rounded-full border border-neon-cyan/30 flex items-center justify-center overflow-hidden">
                    <div className="absolute inset-0 bg-neon-cyan/10 animate-pulse" />
                    <Key className="w-6 h-6 text-neon-cyan animate-[spin_4s_linear_infinite]" />
                    <div className="absolute top-1/2 left-0 w-full h-0.5 bg-neon-cyan shadow-[0_0_10px_rgba(0,242,255,0.8)] animate-[bounce_2s_infinite]" />
                  </div>

                  <div className="flex flex-col gap-2">
                    <span className="font-mono text-[10px] text-neon-cyan tracking-widest uppercase animate-pulse">
                      AUTHENTICATING DNA SPECTRUM...
                    </span>
                    <p className="font-sans text-xs text-gray-400 max-w-xs">
                      Establishing sub-space quantum tunnel parameters. Charging credit matrix with secure hash blocks.
                    </p>
                  </div>

                  {/* High precision loading status bar */}
                  <div className="w-full h-2 bg-neutral-900 border border-white/5 rounded-full overflow-hidden">
                    <div 
                      className="bg-neon-cyan h-full rounded-full transition-all duration-300 shadow-[0_0_8px_rgba(0,242,255,0.5)]" 
                      style={{ width: `${checkoutProgress}%` }}
                    />
                  </div>

                  <span className="font-mono text-[9px] text-gray-500 uppercase tracking-widest font-semibold text-[8px]">
                    HASH STREAM: SHA256-F7301...99B
                  </span>
                </div>
              )}

              {checkoutStep === "success" && (
                <div className="py-8 flex flex-col items-center text-center gap-6">
                  {/* Neon check indicator */}
                  <div className="w-16 h-16 rounded-full bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shadow-[0_0_25px_rgba(16,185,129,0.3)]">
                    <Check className="w-8 h-8" />
                  </div>

                  <div className="flex flex-col gap-2">
                    <span className="font-mono text-[10px] text-emerald-400 font-bold tracking-widest uppercase">
                      TRANSACTION CONFIRMED & DISPATCHED!
                    </span>
                    <h4 className="font-sans text-xl font-black text-white uppercase">Vessel Allocation Initiated</h4>
                    <p className="font-sans text-xs text-gray-400 max-w-sm mt-1">
                      Thanks, <span className="font-bold text-white uppercase">{cardName || "OPERATOR"}</span>. Your quantum fluids have been processed. Electric levitation capsules are being launched towards your coordinates!
                    </p>
                  </div>

                  {/* Dynamic receipt */}
                  <div className="w-full p-4 rounded-xl bg-white/5 border border-white/10 font-mono text-[9px] text-left text-gray-400 flex flex-col gap-2">
                    <div className="text-white font-bold pb-1 text-center border-b border-white/5 uppercase select-none tracking-widest">// OFFICIAL ALLOCATION DISPENSE //</div>
                    <div className="flex justify-between">
                      <span>SHIPMENT SPEED:</span>
                      <span className="text-neon-cyan font-bold">WARP SPEED</span>
                    </div>
                    <div className="flex justify-between">
                      <span>SIGNATURE HASH:</span>
                      <span>HASH-{Math.floor(Math.random() * 899999 + 100000)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>COORDINATES DETECTED:</span>
                      <span className="text-white">OUTPOST SECTOR 4</span>
                    </div>
                  </div>

                  <button
                    onClick={() => { setCheckoutStep("idle"); onClose(); }}
                    className="w-full h-11 rounded-xl bg-white/10 hover:bg-white/20 text-white font-sans text-xs font-black uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    RETURN TO DrinkVerse MAIN LOBBY
                  </button>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
