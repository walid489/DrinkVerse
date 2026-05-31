import React, { useState } from "react";
import { motion } from "motion/react";
import { ShieldAlert, Zap, Cpu, Compass, Sparkles, AlertTriangle, ArrowUpRight } from "lucide-react";
import { BENEFITS } from "../data";
import InteractiveCard from "./InteractiveCard";

interface BenefitSpec {
  label: string;
  value: string;
}

const BENEFIT_METRICS: Record<string, BenefitSpec[]> = {
  b1: [
    { label: "ABSORPTION LATENCY", value: "0.14 ms" },
    { label: "ION BIO-AVAILABILITY", value: "99.85%" }
  ],
  b2: [
    { label: "LUMENS INTENSITY", value: "1,420 lm" },
    { label: "DYNAMIC LUMINESCENCE", value: "GRADE-III" }
  ],
  b3: [
    { label: "SHEAR RESISTANCE", value: "980 GPa" },
    { label: "THERMO STABILITY", value: "2,200°C" }
  ],
  b4: [
    { label: "TRANSIT SYSTEM SPEED", value: "MACH 1.8" },
    { label: "EFFICIENCY COEFFICIENT", value: "99.98%" }
  ]
};

export default function WhyChooseUs() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const getFeatureIcon = (idx: number) => {
    switch (idx) {
      case 0:
        return <Cpu className="w-5 h-5 text-neon-cyan" />;
      case 1:
        return <Sparkles className="w-5 h-5 text-neon-pink" />;
      case 2:
        return <ShieldAlert className="w-5 h-5 text-amber-400" />;
      default:
        return <Compass className="w-5 h-5 text-neon-purple" />;
    }
  };

  const getGlowColor = (idx: number) => {
    switch (idx) {
      case 0:
        return "rgba(0, 242, 255, 0.16)";
      case 1:
        return "rgba(255, 0, 229, 0.16)";
      case 2:
        return "rgba(245, 158, 11, 0.12)";
      default:
        return "rgba(112, 0, 255, 0.16)";
    }
  };

  return (
    <section id="why-choose-us" className="py-24 relative overflow-hidden bg-cyber-black border-t border-white/5">
      {/* Background radial overlays */}
      <div className="absolute top-1/2 left-1/4 w-[380px] h-[380px] bg-neon-pink/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        {/* Title structure */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-16" 
          id="why-choose-us-header"
        >
          <span className="font-mono text-[10px] text-neon-cyan tracking-[0.2em] font-bold uppercase">
            Engineering Guidelines
          </span>
          <h2 className="font-sans text-3xl md:text-5xl font-black uppercase text-white tracking-tight mt-2.5">
            Systemic <span className="bg-gradient-to-r from-neon-cyan via-neon-purple to-neon-pink bg-clip-text text-transparent">Specifications</span>
          </h2>
          <p className="font-sans text-xs md:text-sm text-gray-500 max-w-lg mx-auto mt-4">
            DrinkVerse formulations are audited by cyber-hydrology labs to maintain zero biocompatible errors with organic and carbon skeletons alike.
          </p>
        </motion.div>

        {/* Benefits Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {BENEFITS.map((b, idx) => {
            const metrics = BENEFIT_METRICS[b.id] || [];
            const isHovered = hoveredIdx === idx;
            
            return (
              <motion.div
                key={b.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.7, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="h-full"
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
              >
                <InteractiveCard
                  glowColor={getGlowColor(idx)}
                  className={`h-full p-7 bg-white/[0.01] border rounded-2xl backdrop-blur-md transition-all duration-300 flex flex-col justify-between ${
                    isHovered ? "border-white/15 bg-white/[0.02]" : "border-white/5"
                  }`}
                >
                  <div>
                    {/* Dynamic corner tech bracket visuals */}
                    <div className="absolute top-4 right-4 flex items-center gap-1 font-mono text-[8.5px] text-gray-600 group-hover:text-neon-cyan transition-colors">
                      <span>[ FORMULARY {idx + 1} ]</span>
                      <ArrowUpRight className="w-2.5 h-2.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>

                    {/* Icon Circle */}
                    <div className="w-11 h-11 rounded-xl bg-white/5 border border-white/5 flex items-center justify-center mb-6 shadow-sm">
                      {getFeatureIcon(idx)}
                    </div>

                    {/* Texts */}
                    <div className="text-left flex flex-col gap-2.5 mt-4">
                      <h3 className="font-sans text-base font-black uppercase tracking-tight text-white group-hover:text-neon-cyan transition-colors duration-300">
                        {b.title}
                      </h3>
                      <p className="font-sans text-xs text-gray-400 leading-relaxed">
                        {b.description}
                      </p>
                    </div>
                  </div>

                  {/* Hover telemetry specifications section */}
                  <div className="mt-6 pt-5 border-t border-white/5 flex flex-col gap-3">
                    {metrics.map((metric, mIdx) => (
                      <div key={mIdx} className="flex justify-between items-center font-mono text-[9px]">
                        <span className="text-gray-500 uppercase tracking-widest">{metric.label}</span>
                        <span className={`font-black ${
                          idx === 0 ? "text-neon-cyan" : idx === 1 ? "text-neon-pink" : idx === 2 ? "text-amber-400" : "text-neon-purple"
                        }`}>
                          {metric.value}
                        </span>
                      </div>
                    ))}
                    
                    {/* Visual dynamic loading block showing active tracking */}
                    <div className="h-1 bg-black/40 rounded-full overflow-hidden relative border border-white/5 mt-1.5">
                      <motion.div 
                        className={`absolute left-0 top-0 h-full bg-gradient-to-r ${
                          idx === 0 ? "from-neon-cyan to-blue-500" : idx === 1 ? "from-neon-pink to-red-500" : idx === 2 ? "from-amber-400 to-orange-500" : "from-neon-purple to-indigo-500"
                        }`}
                        animate={{ 
                          width: isHovered ? "100%" : "35%",
                          x: isHovered ? [0, 15, 0] : 0
                        }}
                        transition={{ 
                          width: { duration: 0.6, ease: "easeOut" },
                          x: { repeat: Infinity, duration: 1.5, ease: "easeInOut" }
                        }}
                      />
                    </div>
                  </div>

                  {/* Tech decorative line */}
                  <div className="w-0 group-hover:w-full h-[1px] bg-gradient-to-r from-neon-cyan to-transparent transition-all duration-500 mt-5" />
                </InteractiveCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

