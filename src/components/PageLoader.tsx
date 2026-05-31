import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, Shield, Cpu, Activity, Zap } from "lucide-react";

interface PageLoaderProps {
  onComplete: () => void;
}

const BOOT_TEXTS = [
  { range: [0, 18], text: "ACQUIRING NEURAL INTEGRATION CHANNELS" },
  { range: [19, 38], text: "BUFFERING BIO-FLUX SYNAPTIC VALUATIONS" },
  { range: [39, 62], text: "MATERIALIZING 3D GLASS VECTOR MESHES" },
  { range: [63, 80], text: "LINKING QUANTUM DISPATCH SHIELD CORES" },
  { range: [81, 95], text: "CALIBRATING DISPENSARY CONSOLE CHASSIS" },
  { range: [96, 100], text: "SYNAPTIC BRIDGE FULLY OPERATIONAL" }
];

export default function PageLoader({ onComplete }: PageLoaderProps) {
  const [progress, setProgress] = useState(0);
  const [activePhrase, setActivePhrase] = useState(BOOT_TEXTS[0].text);

  useEffect(() => {
    // Disable body scroll when loader holds viewport
    document.body.style.overflow = "hidden";
    
    let currentProgress = 0;
    
    // Smooth custom interval scaling to 100%
    const interval = setInterval(() => {
      // Small random increments for a realistic telemetry stream loading feel
      const increment = Math.floor(Math.random() * 4) + 2; 
      currentProgress = Math.min(100, currentProgress + increment);
      
      setProgress(currentProgress);

      const phraseMatch = BOOT_TEXTS.find(
        (phrase) => currentProgress >= phrase.range[0] && currentProgress <= phrase.range[1]
      );
      if (phraseMatch) {
         setActivePhrase(phraseMatch.text);
      }

      if (currentProgress === 100) {
        clearInterval(interval);
        // Generous delay at 100% to let users digest the complete message
        const timeout = setTimeout(() => {
          document.body.style.overflow = "unset";
          onComplete();
        }, 800);
        return () => clearTimeout(timeout);
      }
    }, 45);

    return () => {
      clearInterval(interval);
      document.body.style.overflow = "unset";
    };
  }, [onComplete]);

  return (
    <motion.div
      id="page-loader-screen"
      className="fixed inset-0 w-full h-full bg-cyber-black z-[9999] flex flex-col items-center justify-center px-6 overflow-hidden select-none"
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Decorative ambient glowing lines background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(112,0,255,0.08)_0%,transparent_70%)] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[1px] bg-gradient-to-r from-transparent via-cyan-500/10 to-transparent pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1px] h-[400px] bg-gradient-to-b from-transparent via-purple-500/10 to-transparent pointer-events-none" />

      <div className="flex flex-col items-center max-w-sm w-full gap-8 text-center relative z-10">
        {/* Futuristic Cyber Spinner with orbiting circles */}
        <div className="relative w-28 h-28 flex items-center justify-center">
          {/* Pulsing focal hexagon or sparkles logo icon */}
          <motion.div
            animate={{
              scale: [1, 1.08, 1],
              borderColor: ["rgba(0, 242, 255, 0.25)", "rgba(255, 0, 229, 0.4)", "rgba(0, 242, 255, 0.25)"]
            }}
            transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
            className="w-16 h-16 rounded-2xl bg-white/[0.02] border flex items-center justify-center shadow-[0_0_20px_rgba(0,242,255,0.05)]"
          >
            <Sparkles className="w-7 h-7 text-neon-cyan animate-pulse" />
          </motion.div>

          {/* Orbiting Ring 1 */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 4.5, ease: "linear" }}
            className="absolute inset-0 rounded-full border border-dashed border-neon-cyan/20 p-2"
          />

          {/* Orbiting Ring 2 */}
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ repeat: Infinity, duration: 6, ease: "linear" }}
            className="absolute inset-[10px] rounded-full border border-[0.5px] border-neon-pink/15"
          />

          {/* Diagnostic Sparkle Dot */}
          <motion.div
            animate={{
              rotate: 360,
            }}
            transition={{ repeat: Infinity, duration: 3, ease: "linear" }}
            className="absolute inset-0 pointer-events-none"
          >
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-neon-cyan shadow-[0_0_10px_#00f2ff]" />
          </motion.div>
        </div>

        {/* Text Area */}
        <div className="flex flex-col gap-2.5">
          <div className="flex items-center justify-center gap-2">
            <span className="font-mono text-[9px] text-neon-cyan tracking-[0.2em] font-black uppercase">
              DRINKVERSE COMPILATION // INITIALIZING
            </span>
          </div>

          <p className="font-sans text-xl font-extrabold text-white tracking-tight uppercase min-h-[32px] max-w-[280px]">
            Calibrating Elixirs
          </p>

          {/* Live Progress Bar with neon glows */}
          <div className="w-full h-[3px] bg-white/5 rounded-full overflow-hidden relative border border-white/5 mt-2">
            <motion.div
              className="absolute left-0 top-0 h-full bg-gradient-to-r from-neon-cyan via-neon-purple to-neon-pink rounded-full"
              style={{ width: `${progress}%` }}
              layout
            />
          </div>

          {/* Numeric Percent indicators styled in monospace */}
          <div className="flex items-center justify-between font-mono text-[8.5px] text-gray-500 uppercase tracking-widest mt-1">
            <span className="text-neon-cyan/80">CORE STATUS // LOAD</span>
            <span className="text-white font-black font-mono">{progress}%</span>
          </div>
        </div>

        {/* Simulated Telemetry log entries appearing beneath */}
        <div className="w-full py-3 px-4.5 rounded-xl bg-white/[0.01] border border-white/5 font-mono text-left relative overflow-hidden backdrop-blur-md min-h-[44px]">
          <div className="absolute inset-0 bg-gradient-to-b from-white/[0.01]/0 to-black/30 pointer-events-none" />
          <div className="flex items-start gap-2.5">
            <span className="text-[7.5px] text-gray-500 font-bold block shrink-0 mt-0.5">
              [TELEMETRY]
            </span>
            <span className="text-[8.5px] text-gray-300 font-medium block animate-pulse uppercase leading-relaxed tracking-wider">
              {activePhrase}...
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
