import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronUp } from "lucide-react";

export default function BackToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 450) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  return (
    <div id="back-to-top-container" className="fixed bottom-6 right-24 z-50">
      <AnimatePresence>
        {isVisible && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 15 }}
            whileHover={{ scale: 1.1, borderColor: "rgba(0, 242, 255, 0.45)" }}
            onClick={scrollToTop}
            id="back-to-top-btn"
            className="w-14 h-14 rounded-full bg-cyber-black/90 border border-white/5 hover:border-neon-cyan/50 text-white hover:text-neon-cyan flex items-center justify-center cursor-pointer shadow-[0_4px_25px_rgba(0,0,0,0.6)] backdrop-blur-md group transition-all"
            title="Core Return Pipeline"
          >
            <ChevronUp className="w-5.5 h-5.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
