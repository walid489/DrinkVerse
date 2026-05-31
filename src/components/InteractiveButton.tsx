import React, { useState, useRef, useEffect } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

interface InteractiveButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  className?: string;
  variant?: "primary" | "secondary" | "cyber" | "blank";
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  type?: "button" | "submit" | "reset";
}

export default function InteractiveButton({
  children,
  className = "",
  variant = "primary",
  onClick,
  ...props
}: InteractiveButtonProps) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [ripples, setRipples] = useState<Array<{ id: number; x: number; y: number }>>([]);

  // Magnetic state offsets
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springConfig = { damping: 15, stiffness: 150, mass: 0.5 };
  const springX = useSpring(x, springConfig);
  const springY = useSpring(y, springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!buttonRef.current) return;
    const rect = buttonRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    // Calculate distance from center to build the magnetic suction
    const relativeX = e.clientX - rect.left - width / 2;
    const relativeY = e.clientY - rect.top - height / 2;

    // Limit pulling range to 14px maximum
    x.set(relativeX * 0.22);
    y.set(relativeY * 0.22);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const handlePointerDown = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!buttonRef.current) return;
    const rect = buttonRef.current.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;

    const newRipple = {
      id: Date.now(),
      x: clickX,
      y: clickY,
    };

    setRipples((prev) => [...prev, newRipple]);
  };

  // Clean obsolete ripples
  useEffect(() => {
    if (ripples.length === 0) return;
    const timer = setTimeout(() => {
      setRipples((prev) => prev.slice(1));
    }, 700);
    return () => clearTimeout(timer);
  }, [ripples]);

  // Variant helper classes
  const getVariants = () => {
    switch (variant) {
      case "primary":
        return "bg-white text-black hover:text-black font-sans shadow-[0_4px_20px_rgba(255,255,255,0.1)] hover:shadow-[0_0_25px_rgba(0,242,255,0.45)]";
      case "secondary":
        return "bg-white/10 text-white hover:bg-white/20 border border-white/15";
      case "cyber":
        return "bg-gradient-to-r from-neon-cyan via-neon-purple to-neon-pink text-white border border-transparent shadow-[0_4px_24px_rgba(0,242,255,0.15)] hover:shadow-[0_0_30px_rgba(168,85,247,0.4)] font-sans font-black";
      case "blank":
        return "";
      default:
        return "";
    }
  };

  return (
    <motion.button
      ref={buttonRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onPointerDown={handlePointerDown}
      onClick={(e) => {
        if (onClick) onClick(e as any);
      }}
      style={{
        x: springX as any,
        y: springY as any,
      }}
      className={`relative overflow-hidden transition-all select-none duration-150 active:scale-95 ${getVariants()} ${className}`}
      {...(props as any)}
    >
      {/* Liquid fluid gradient shimmer layer */}
      <div className="absolute inset-0 z-0 opacity-0 group-hover:opacity-100 bg-gradient-to-r from-transparent via-white/15 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] pointer-events-none" />

      {/* Action Click waves (Ripple Effect) */}
      {ripples.map((rip) => (
        <span
          key={rip.id}
          className="absolute z-10 w-4 h-4 rounded-full bg-white/25 pointer-events-none -translate-x-1/2 -translate-y-1/2 animate-[ripple_0.75s_cubic-bezier(0.1,0.8,0.3,1)_forwards]"
          style={{
            left: rip.x,
            top: rip.y,
          }}
        />
      ))}

      {/* Button content (must be z-20 for layering over background) */}
      <span className="relative z-20 flex items-center justify-center gap-2 pointer-events-none">
        {children}
      </span>
    </motion.button>
  );
}
