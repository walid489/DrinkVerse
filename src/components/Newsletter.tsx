import { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Send, Key, Sparkles, Check } from "lucide-react";
import InteractiveButton from "./InteractiveButton";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");
  const [promoCode, setPromoCode] = useState("");

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    setStatus("loading");
    
    // Simulate high-tech sub-space registration
    setTimeout(() => {
      // Generate a custom holographic voucher code
      const randHash = Math.floor(Math.random() * 899 + 100);
      setPromoCode(`DRINKVERSE-SUB-${randHash}Z`);
      setStatus("success");
      setEmail("");
    }, 2000);
  };

  return (
    <section id="newsletter" className="py-24 relative overflow-hidden bg-cyber-black border-t border-white/5">
      {/* Background neon sparks */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[70%] bg-neon-cyan/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.96, y: 35 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="p-8 md:p-12 rounded-3xl bg-white/5 border border-white/5 backdrop-blur-md relative overflow-hidden shadow-[0_0_30px_rgba(34,211,238,0.02)]"
        >
          {/* Subtle decoration lines */}
          <div className="absolute top-0 left-0 w-8 h-8 border-t border-l border-white/10" />
          <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-white/10" />
          <div className="absolute bottom-0 left-0 w-8 h-8 border-b border-l border-white/10" />
          <div className="absolute bottom-0 right-0 w-8 h-8 border-b border-r border-white/10" />

          {/* Icon */}
          <div className="w-12 h-12 rounded-xl bg-neon-cyan/10 border border-neon-cyan/20 flex items-center justify-center mx-auto mb-6 shadow-[0_0_15px_rgba(0,242,255,0.15)]">
            <Sparkles className="w-5 h-5 text-neon-cyan" />
          </div>

          <span className="font-mono text-[10px] text-neon-cyan tracking-[0.2em] font-bold uppercase block mb-3">
            Holographic Registry Channels
          </span>
          <h2 className="font-sans text-2xl md:text-4xl font-black uppercase text-white tracking-tight">
            Connect Your <span className="bg-gradient-to-r from-neon-cyan to-neon-pink bg-clip-text text-transparent">Operator Signal</span>
          </h2>
          <p className="font-sans text-xs md:text-sm text-gray-400 max-w-md mx-auto mt-4 leading-relaxed">
            Subscribe your personal mailbox to receive telemetry alerts on upcoming limited-edition small-batch drops, sub-zero capsules, and functional bio-upgrades.
          </p>

          {/* Multi-state interactive form slider */}
          <div className="mt-8 max-w-md mx-auto">
            {status === "idle" && (
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2.5">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Insert operator mailbox code..."
                  className="flex-1 h-12 px-4 rounded-xl bg-black border border-white/10 focus:outline-none focus:border-neon-cyan/50 text-white font-mono text-xs placeholder-gray-600"
                />
                <InteractiveButton
                  type="submit"
                  variant="primary"
                  className="h-12 px-6 rounded-xl text-black font-sans text-xs font-black uppercase tracking-wider cursor-pointer shrink-0"
                >
                  <Send className="w-3.5 h-3.5" />
                  SUBSCRIBE
                </InteractiveButton>
              </form>
            )}

            {status === "loading" && (
              <div className="py-2.5 flex flex-col items-center justify-center gap-3">
                <div className="w-6 h-6 rounded-full border border-neon-cyan border-t-transparent animate-spin" />
                <span className="font-mono text-[9px] text-neon-cyan tracking-wider uppercase animate-pulse">
                  ESTABLISHING BIOMETRIC FREQUENCY PROTOCOL...
                </span>
              </div>
            )}

            {status === "success" && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/25 flex flex-col gap-3"
              >
                <div className="flex items-center justify-center gap-2 text-emerald-400">
                  <Check className="w-5 h-5" />
                  <span className="font-mono text-[10px] font-bold tracking-widest uppercase">
                    OPERATOR SECURED IN CORE REGISTRY
                  </span>
                </div>
                
                <p className="font-sans text-xs text-gray-400">
                  Mailbox added. A complimentary welcome vector has been initialized. Take your private discount voucher code to secure 15% off your next checkout:
                </p>

                {/* Voucher display */}
                <div className="bg-black/80 px-4 py-2.5 rounded-lg border border-white/5 border-dashed flex items-center justify-between">
                  <span className="font-mono text-[10px] text-white font-bold tracking-widest uppercase">{promoCode}</span>
                  <div className="flex items-center gap-1 font-mono text-[8px] text-neon-cyan uppercase font-black">
                    <Key className="w-3 h-3" />
                    <span>LOCKED</span>
                  </div>
                </div>

                <button 
                  onClick={() => setStatus("idle")}
                  className="font-mono text-[9px] text-emerald-400/60 hover:text-emerald-400 transition-colors uppercase tracking-wider mt-1"
                >
                  Click here to register another signal
                </button>
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

