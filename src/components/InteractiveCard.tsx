import React, { useState, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";

interface InteractiveCardProps {
  children: React.ReactNode;
  className?: string;
  glowColor?: string; // e.g. "rgba(0, 242, 255, 0.15)"
}

export default function InteractiveCard({
  children,
  className = "",
  glowColor = "rgba(0, 242, 255, 0.15)",
}: InteractiveCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  // Translate mouse coordinate to relative fraction [-0.5, 0.5]
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Smooth springs for high-end look (no jitter, very fluid lag)
  const springConfig = { damping: 22, stiffness: 200, mass: 0.6 };
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [10, -10]), springConfig);
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-10, 10]), springConfig);

  // Custom coordinate multipliers for the shine effect
  const shineLeft = useTransform(x, [-0.5, 0.5], ["-20%", "120%"]);
  const shineTop = useTransform(y, [-0.5, 0.5], ["-20%", "120%"]);

  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    const relativeX = (e.clientX - rect.left) / width - 0.5;
    const relativeY = (e.clientY - rect.top) / height - 0.5;

    x.set(relativeX);
    y.set(relativeY);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX: rotateX,
        rotateY: rotateY,
        transformStyle: "preserve-3d",
        perspective: 1000,
      }}
      className={`relative group ${className}`}
    >
      {/* 3D Floating container background layer */}
      <div className="absolute inset-0 bg-transparent rounded-[24px] pointer-events-none transition-all duration-500 ease-out z-0" />

      {/* Glow Border Layer */}
      <div
        className="absolute inset-0 -z-10 rounded-[24px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none scale-[1.02]"
        style={{
          boxShadow: `0 0 35px ${glowColor}`,
          border: `1.5px solid ${glowColor.replace(/[^,]+(?=\))/, "0.55")}`,
        }}
      />

      {/* Internal Reflection Specular Shine (Laser Sheen Effect) */}
      <motion.div
        className="absolute inset-0 z-30 pointer-events-none rounded-[24px] overflow-hidden mix-blend-overlay opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: `radial-gradient(circle 120px at var(--shine-x, 50%) var(--shine-y, 50%), rgba(255, 255, 255, 0.16) 0%, rgba(255, 255, 255, 0) 80%)`,
          // We can dynamically compute top/left for the radial gradient
          ["--shine-x" as any]: useTransform(shineLeft, (val) => val),
          ["--shine-y" as any]: useTransform(shineTop, (val) => val),
        } as any}
      />

      {/* Content wrapper with correct preserve-3d context for internal item floating depth */}
      <div
        style={{ transform: "translateZ(30px)", transformStyle: "preserve-3d" }}
        className="relative z-10 h-full flex flex-col justify-between"
      >
        {children}
      </div>
    </motion.div>
  );
}
