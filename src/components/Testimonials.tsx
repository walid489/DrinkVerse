import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Star, MessageSquareCode, Activity, BrainCircuit, HeartCrack, Percent, Shield, Sparkles, Orbit } from "lucide-react";
import { TESTIMONIALS } from "../data";
import InteractiveCard from "./InteractiveCard";

interface BiometricData {
  atpBoost: number;
  synapseSpeed: string;
  deltaAlign: number;
  glowRate: string;
}

const BIOMETRICS_PRESETS: Record<string, BiometricData> = {
  t1: { atpBoost: 140, synapseSpeed: "4.2 ms", deltaAlign: 95, glowRate: "12% Bios" },
  t2: { atpBoost: 290, synapseSpeed: "1.1 ms", deltaAlign: 42, glowRate: "45% Warp" },
  t3: { atpBoost: 320, synapseSpeed: "2.8 ms", deltaAlign: 82, glowRate: "92% Bio" }
};

export default function Testimonials() {
  const [selectedId, setSelectedId] = useState<string>("t1");
  const activeTestimonial = TESTIMONIALS.find((t) => t.id === selectedId) || TESTIMONIALS[0];
  const activeBiometric = BIOMETRICS_PRESETS[selectedId] || BIOMETRICS_PRESETS.t1;

  return (
    <section id="testimonials" className="py-24 relative overflow-hidden bg-cyber-black border-t border-white/5">
      {/* Immersive background glow elements */}
      <div className="absolute top-1/4 right-[8%] w-[500px] h-[500px] bg-neon-purple/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-12 left-[12%] w-[400px] h-[400px] bg-neon-cyan/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        {/* Section header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-16" 
          id="testimonials-header"
        >
          <span className="font-mono text-[10px] text-neon-cyan tracking-[0.25em] font-medium uppercase block">
            VERIFIED NEURAL BIOMETRICS
          </span>
          <h2 className="font-sans text-3xl md:text-5xl font-black uppercase text-white tracking-tight mt-3">
            Physiological <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-cyan via-neon-purple to-neon-pink">Endorsements</span>
          </h2>
          <p className="font-sans text-xs md:text-sm text-gray-500 max-w-xl mx-auto mt-4 leading-relaxed">
            Live neural transcripts linked with biometric monitors. Hover or choose any pilot recipient below to examine real-time cellular telemetry responses.
          </p>
        </motion.div>

        {/* Console grid layout: Left for Testimonials list, Right for Live Telemetry HUD */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch pt-2">
          
          {/* Left Block: Interactive Testimonials cards (7 cols on Desktop) */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            <div className="flex items-center justify-between font-mono text-[8.5px] text-gray-500 tracking-widest uppercase border-b border-white/5 pb-2">
              <span>// OPERATIONAL LOG ENTRIES</span>
              <span className="text-neon-cyan">SYS_STATUS: ACTIVE</span>
            </div>

            {TESTIMONIALS.map((t, idx) => {
              const isSelected = t.id === selectedId;
              return (
                <motion.div
                  key={t.id}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                  onClick={() => setSelectedId(t.id)}
                  className="cursor-pointer group"
                >
                  <InteractiveCard
                    glowColor={isSelected ? "rgba(0, 242, 255, 0.22)" : "rgba(255, 255, 255, 0.04)"}
                    className={`p-6 rounded-2xl bg-white/[0.02] border transition-all duration-300 relative overflow-hidden flex flex-col justify-between text-left ${
                      isSelected 
                        ? "border-neon-cyan/40 bg-white/[0.04]" 
                        : "border-white/5 hover:border-white/15 hover:bg-white/[0.03]"
                    }`}
                  >
                    <div className="relative">
                      {/* Interactive indicator pin indicator */}
                      <div className="absolute top-0 right-0 flex items-center gap-1.5 font-mono text-[8.5px] text-gray-500">
                        {isSelected && (
                          <motion.span 
                            layoutId="active-led"
                            className="w-1.5 h-1.5 rounded-full bg-neon-cyan shadow-[0_0_8px_#00f2ff]" 
                          />
                        )}
                        <span>[ PILOT {idx + 1} ]</span>
                      </div>

                      {/* Stars */}
                      <div className="flex gap-1 mb-3.5">
                        {Array.from({ length: t.rating }).map((_, i) => (
                          <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />
                        ))}
                      </div>

                      {/* Comment text */}
                      <p className="font-sans text-xs text-gray-300 leading-relaxed italic mb-5 pr-14 select-none">
                        "{t.comment}"
                      </p>
                    </div>

                    {/* Author profile */}
                    <div className="flex items-center gap-3.5 pt-3.5 border-t border-white/5 mt-auto">
                      <div className={`w-8.5 h-8.5 rounded-lg ${t.avatarBg} flex items-center justify-center font-mono text-[10px] font-black text-black z-10`}>
                        {t.author.charAt(0)}
                      </div>
                      <div>
                        <h4 className="font-sans text-xs font-black text-white uppercase tracking-wide group-hover:text-neon-cyan transition-colors">
                          {t.author}
                        </h4>
                        <span className="font-mono text-[8px] text-gray-500 tracking-wider">
                          {t.role}
                        </span>
                      </div>
                    </div>
                  </InteractiveCard>
                </motion.div>
              );
            })}
          </div>

          {/* Right Block: Simulated Neural HUD Diagnostic (5 cols on Desktop) */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="flex items-center justify-between font-mono text-[8.5px] text-gray-500 tracking-widest uppercase border-b border-white/5 pb-2 mb-4">
              <span>// RECIPIENT BIOMETRIC READOUT</span>
              <span className="text-neon-pink">LIVE_TRANSCRIPTS</span>
            </div>

            <InteractiveCard
              glowColor="rgba(112, 0, 255, 0.25)"
              className="p-8 rounded-3xl bg-black/40 border border-white/10 flex-1 flex flex-col justify-between text-left relative overflow-hidden backdrop-blur-2xl"
            >
              {/* Retro digital layout lines */}
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0)_60%,rgba(112,0,255,0.08)_100%)] pointer-events-none" />
              <div className="absolute left-0 top-0 h-full w-[1px] bg-gradient-to-b from-neon-purple/20 via-transparent to-neon-cyan/20" />
              <div className="absolute right-0 top-0 h-full w-[1px] bg-gradient-to-b from-neon-cyan/20 via-transparent to-neon-pink/20" />

              <div className="flex flex-col gap-6 relative z-10 w-full">
                {/* Header info */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Activity className="w-4.5 h-4.5 text-neon-pink animate-pulse" />
                    <span className="font-mono text-[9px] text-white tracking-widest uppercase">
                      COGNITIVE_TELEMENTRY // REHAB
                    </span>
                  </div>
                  <span className="font-mono text-[8px] text-neon-cyan bg-neon-cyan/10 px-2 py-0.5 rounded-md border border-neon-cyan/20">
                    STABLE
                  </span>
                </div>

                {/* Simulated Target Recipient Name */}
                <div className="border-b border-white/5 pb-4">
                  <span className="font-mono text-[8px] text-gray-500 block uppercase tracking-widest">
                    SUBJECT ID REGISTERED
                  </span>
                  <h3 className="font-sans text-lg font-black text-white uppercase tracking-tight mt-1">
                    {activeTestimonial.author}
                  </h3>
                  <p className="font-mono text-[9px] text-gray-400 mt-1 uppercase">
                    {activeTestimonial.role}
                  </p>
                </div>

                {/* Animated Bio Waveform lines */}
                <div className="bg-black/60 rounded-xl p-4.5 border border-white/5 relative overflow-hidden h-[90px] flex flex-col justify-end">
                  <div className="absolute top-2 left-3 flex items-center gap-1.5">
                    <BrainCircuit className="w-3 h-3 text-neon-cyan animate-spin" style={{ animationDuration: "12s" }} />
                    <span className="font-mono text-[7px] text-gray-500 tracking-wider">SYNAPTIC PULSING CHANNELS</span>
                  </div>
                  
                  {/* Glowing frequency wave indicator using HTML divs */}
                  <div className="flex items-end justify-between gap-1 h-[45px] w-full">
                    {Array.from({ length: 24 }).map((_, i) => {
                      const heights = [28, 42, 35, 12, 18, 48, 30, 22, 14, 28, 45, 38, 20, 25, 48, 15, 20, 32, 45, 18, 12, 28, 35, 22];
                      const val = heights[(i + idxOffset(selectedId)) % heights.length];
                      return (
                        <motion.div
                          key={i}
                          className="flex-1 bg-gradient-to-t from-neon-cyan/50 to-neon-purple rounded-full"
                          animate={{ height: [`${val * 0.4}px`, `${val}px`, `${val * 0.4}px`] }}
                          transition={{
                            repeat: Infinity,
                            duration: 1.2 + (i % 3) * 0.3,
                            ease: "easeInOut"
                          }}
                        />
                      );
                    })}
                  </div>
                </div>

                {/* Numerical parameters list */}
                <div className="grid grid-cols-2 gap-4 mt-1">
                  {/* ATP Output */}
                  <div className="bg-white/[0.015] border border-white/5 rounded-xl p-3">
                    <span className="font-mono text-[7.5px] text-gray-500 block tracking-widest uppercase">
                      ATP GENERATION MULTIPLIER
                    </span>
                    <div className="flex items-center gap-1.5 mt-1">
                      <span className="font-mono text-base font-black text-neon-cyan">
                        +{activeBiometric.atpBoost}%
                      </span>
                      <Orbit className="w-3.5 h-3.5 text-neon-cyan animate-spin shrink-0" />
                    </div>
                  </div>

                  {/* Synaptic delay */}
                  <div className="bg-white/[0.015] border border-white/5 rounded-xl p-3">
                    <span className="font-mono text-[7.5px] text-gray-500 block tracking-widest uppercase">
                      SYNAPSE METRIC VELOCITY
                    </span>
                    <div className="flex items-center gap-1.5 mt-1">
                      <span className="font-mono text-base font-black text-neon-purple">
                        {activeBiometric.synapseSpeed}
                      </span>
                      <Percent className="w-3.5 h-3.5 text-neon-purple animate-pulse shrink-0" />
                    </div>
                  </div>

                  {/* Circadian Alignment */}
                  <div className="bg-white/[0.015] border border-white/5 rounded-xl p-3">
                    <span className="font-mono text-[7.5px] text-gray-500 block tracking-widest uppercase">
                      DELTA ALIGN MATRIX
                    </span>
                    <div className="flex items-center gap-1.5 mt-1">
                      <span className="font-mono text-base font-black text-neon-pink">
                        {activeBiometric.deltaAlign}%
                      </span>
                      <Shield className="w-3.5 h-3.5 text-neon-pink shrink-0" />
                    </div>
                  </div>

                  {/* Bio Glow rate */}
                  <div className="bg-white/[0.015] border border-white/5 rounded-xl p-3">
                    <span className="font-mono text-[7.5px] text-gray-500 block tracking-widest uppercase">
                      BIOLUMINESCENT GLOW
                    </span>
                    <div className="flex items-center gap-1.5 mt-1">
                      <span className="font-mono text-base font-black text-amber-400">
                        {activeBiometric.glowRate}
                      </span>
                      <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    </div>
                  </div>
                </div>

              </div>

              {/* Verified seal telemetry watermark */}
              <div className="flex items-center gap-1.5 text-gray-600 font-mono text-[7px] tracking-widest mt-6 pt-3 border-t border-white/5">
                <span>[ DRINKVERSE_CORES_INDEX_V.022 // SECURED ]</span>
              </div>
            </InteractiveCard>
          </div>

        </div>
      </div>
    </section>
  );
}

// Simple deterministic helper to vary the dynamic wave pattern starting point
function idxOffset(id: string): number {
  switch (id) {
    case "t2":
      return 6;
    case "t3":
      return 14;
    default:
      return 0;
  }
}

