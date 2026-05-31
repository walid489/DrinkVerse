import React, { useRef, useState, useEffect, Suspense } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, Float, Sphere, Stars, PerspectiveCamera } from "@react-three/drei";
import * as THREE from "three";

// Predefined types for our 3D products
export type RenderMode = "solid" | "wireframe" | "particles";

interface DrinkCanvas3DProps {
  drinkId: string;
  renderMode?: RenderMode;
  accentColor: string;
}

// 1. ENERGY CAN MODEL
function EnergyCan({ renderMode, color }: { renderMode: RenderMode; color: string }) {
  const meshRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (!meshRef.current) return;
    // Auto-rotation
    meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.4;
  });

  const isWire = renderMode === "wireframe";

  return (
    <group ref={meshRef}>
      {/* Central Cylinder Body */}
      <mesh castShadow receiveShadow position={[0, 0, 0]}>
        <cylinderGeometry args={[1, 1, 2.8, 32]} />
        <meshStandardMaterial
          color={isWire ? "#1e293b" : "#111827"}
          roughness={0.15}
          metalness={0.9}
          wireframe={isWire}
        />
      </mesh>

      {/* Cybernetic Accent Ring */}
      <mesh position={[0, 0.8, 0]}>
        <cylinderGeometry args={[1.02, 1.02, 0.1, 32]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={1.5}
          wireframe={isWire}
        />
      </mesh>

      <mesh position={[0, -0.8, 0]}>
        <cylinderGeometry args={[1.02, 1.02, 0.1, 32]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={1.2}
          wireframe={isWire}
        />
      </mesh>

      {/* Base & Top Silver Caps */}
      <mesh position={[0, 1.42, 0]}>
        <cylinderGeometry args={[0.95, 1, 0.08, 32]} />
        <meshStandardMaterial color="#d1d5db" roughness={0.1} metalness={0.95} wireframe={isWire} />
      </mesh>
      <mesh position={[0, -1.42, 0]}>
        <cylinderGeometry args={[1, 0.95, 0.08, 32]} />
        <meshStandardMaterial color="#9ca3af" roughness={0.1} metalness={0.95} wireframe={isWire} />
      </mesh>

      {/* Futuristic Carbon Pattern Stripe (Slightly larger cylinder layered) */}
      {!isWire && renderMode === "solid" && (
        <mesh position={[0, 0, 0]}>
          <cylinderGeometry args={[1.01, 1.01, 1.2, 32]} />
          <meshStandardMaterial
            color="#0f172a"
            roughness={0.4}
            metalness={0.8}
            transparent
            opacity={0.9}
          />
        </mesh>
      )}

      {/* Pull Tab Detail on Top */}
      {!isWire && (
        <mesh position={[0.2, 1.47, 0]} rotation={[0, 0, 0.15]}>
          <boxGeometry args={[0.25, 0.02, 0.4]} />
          <meshStandardMaterial color="#9ca3af" roughness={0.05} metalness={1.0} />
        </mesh>
      )}
    </group>
  );
}

// 2. BIOLUMINESCENT JUICE BOTTLE
function JuiceBottle({ renderMode, color }: { renderMode: RenderMode; color: string }) {
  const groupRef = useRef<THREE.Group>(null);
  const liquidRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.getElapsedTime() * 0.35;
    }
    if (liquidRef.current) {
      // Gentle liquid expansion/pulsing simulation
      const scale = 1 + Math.sin(state.clock.getElapsedTime() * 2) * 0.015;
      liquidRef.current.scale.set(scale, 1, scale);
    }
  });

  const isWire = renderMode === "wireframe";

  return (
    <group ref={groupRef}>
      {/* Outer Glass Bottle Shell */}
      <mesh castShadow position={[0, -0.2, 0]}>
        <cylinderGeometry args={[0.8, 0.9, 2.2, 24]} />
        <meshPhysicalMaterial
          color="#ffffff"
          transparent
          opacity={isWire ? 0.3 : 0.25}
          roughness={0.05}
          transmission={0.9}
          thickness={1.5}
          wireframe={isWire}
        />
      </mesh>

      {/* Bottle Neck tapering upwards */}
      <mesh position={[0, 1.1, 0]}>
        <cylinderGeometry args={[0.4, 0.8, 0.4, 24]} />
        <meshPhysicalMaterial
          color="#ffffff"
          transparent
          opacity={0.3}
          roughness={0.05}
          transmission={0.9}
          wireframe={isWire}
        />
      </mesh>

      {/* Bottle Cap */}
      <mesh position={[0, 1.35, 0]}>
        <cylinderGeometry args={[0.42, 0.42, 0.15, 24]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.1} metalness={0.95} wireframe={isWire} />
      </mesh>

      {/* Glowing Bioluminescent Liquid inside */}
      {!isWire && (
        <mesh ref={liquidRef} position={[0, -0.25, 0]}>
          <cylinderGeometry args={[0.74, 0.84, 1.9, 24]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={1.3}
            transparent
            opacity={0.88}
            roughness={0.1}
          />
        </mesh>
      )}
    </group>
  );
}

// 3. CHRONO SODA
function ChronoSoda({ renderMode, color }: { renderMode: RenderMode; color: string }) {
  const meshRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.3;
    // Floating movement
    meshRef.current.position.y = Math.sin(state.clock.getElapsedTime() * 1.5) * 0.12;
  });

  const isWire = renderMode === "wireframe";

  return (
    <group ref={meshRef}>
      {/* Can Body */}
      <mesh castShadow position={[0, 0, 0]}>
        <cylinderGeometry args={[0.95, 0.95, 2.6, 32]} />
        <meshStandardMaterial
          color={isWire ? "#334155" : "#e2e8f0"}
          roughness={0.08}
          metalness={0.95}
          wireframe={isWire}
        />
      </mesh>

      {/* Ribbed indent segments on soda can */}
      <mesh position={[0, 0.6, 0]}>
        <cylinderGeometry args={[0.96, 0.96, 0.07, 32]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={1.6}
          roughness={0.1}
          wireframe={isWire}
        />
      </mesh>

      <mesh position={[0, -0.6, 0]}>
        <cylinderGeometry args={[0.96, 0.96, 0.07, 32]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={1.6}
          roughness={0.1}
          wireframe={isWire}
        />
      </mesh>

      {/* Condensation Frost Layer */}
      {!isWire && renderMode === "solid" && (
        <group>
          {/* Condensation pearls around the can body */}
          <mesh position={[0.4, 0.3, 0.8]}>
            <sphereGeometry args={[0.04, 8, 8]} />
            <meshStandardMaterial color="#ffffff" transparent opacity={0.7} roughness={0.0} />
          </mesh>
          <mesh position={[-0.5, -0.2, 0.8]}>
            <sphereGeometry args={[0.05, 8, 8]} />
            <meshStandardMaterial color="#ffffff" transparent opacity={0.7} roughness={0.0} />
          </mesh>
          <mesh position={[0.7, -0.4, -0.4]}>
            <sphereGeometry args={[0.03, 8, 8]} />
            <meshStandardMaterial color="#ffffff" transparent opacity={0.7} roughness={0.0} />
          </mesh>
          <mesh position={[-0.8, 0.5, -0.3]}>
            <sphereGeometry args={[0.04, 8, 8]} />
            <meshStandardMaterial color="#ffffff" transparent opacity={0.7} roughness={0.0} />
          </mesh>
        </group>
      )}

      {/* Chrono Orbiting Particle Ribbon */}
      {!isWire && (
        <group>
          {Array.from({ length: 8 }).map((_, i) => {
            const angle = (i / 8) * Math.PI * 2;
            const radius = 1.35;
            return (
              <mesh key={i} position={[Math.cos(angle) * radius, Math.sin(angle * 2) * 0.3, Math.sin(angle) * radius]}>
                <boxGeometry args={[0.08, 0.08, 0.08]} />
                <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1.5} />
              </mesh>
            );
          })}
        </group>
      )}
    </group>
  );
}

// 4. NEBULA MOCKTAIL
function NebulaMocktail({ renderMode, color }: { renderMode: RenderMode; color: string }) {
  const meshRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.45;
  });

  const isWire = renderMode === "wireframe";

  return (
    <group ref={meshRef}>
      {/* Martini Style V-Shaped Form Cup */}
      <mesh castShadow position={[0, 0.6, 0]}>
        <coneGeometry args={[1.2, 1.4, 24, 1, true]} />
        <meshPhysicalMaterial
          color="#ffffff"
          transparent
          opacity={isWire ? 0.3 : 0.15}
          roughness={0.02}
          transmission={0.95}
          thickness={1.2}
          side={THREE.DoubleSide}
          wireframe={isWire}
        />
      </mesh>

      {/* Solid filled drink liquid inside conical cup */}
      {!isWire && (
        <mesh position={[0, 0.45, 0]}>
          <coneGeometry args={[1.05, 1.1, 24]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={1.2}
            transparent
            opacity={0.85}
            roughness={0.05}
          />
        </mesh>
      )}

      {/* Stem of the modern glass */}
      <mesh position={[0, -0.5, 0]}>
        <cylinderGeometry args={[0.06, 0.06, 1.0, 16]} />
        <meshPhysicalMaterial
          color="#ffffff"
          transparent
          opacity={0.2}
          roughness={0.05}
          transmission={0.9}
          wireframe={isWire}
        />
      </mesh>

      {/* Flat Circular Glass Base */}
      <mesh position={[0, -1.0, 0]}>
        <cylinderGeometry args={[0.65, 0.65, 0.06, 24]} />
        <meshPhysicalMaterial
          color="#ffffff"
          transparent
          opacity={0.2}
          roughness={0.05}
          transmission={0.95}
          wireframe={isWire}
        />
      </mesh>

      {/* Floating Cosmos stardust particles near the mocktail rim */}
      {!isWire && (
        <group>
          {Array.from({ length: 12 }).map((_, i) => {
            const angle = (i / 12) * Math.PI * 2;
            const speed = 0.5 + i * 0.1;
            return (
              <MovingSparkle key={i} angle={angle} speed={speed} color={color} />
            );
          })}
        </group>
      )}
    </group>
  );
}

// Nested component to keep useFrame isolated and performant for sparkles
function MovingSparkle({ angle, speed, color }: { angle: number; speed: number; color: string }) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!ref.current) return;
    const time = state.clock.getElapsedTime() * speed;
    const r = 1.1 + Math.sin(time) * 0.15;
    ref.current.position.x = Math.cos(angle + time * 0.3) * r;
    ref.current.position.y = 0.9 + Math.cos(time * 0.8) * 0.15;
    ref.current.position.z = Math.sin(angle + time * 0.3) * r;
  });

  return (
    <mesh ref={ref}>
      <sphereGeometry args={[0.03, 6, 6]} />
      <meshBasicMaterial color={color} transparent opacity={0.8} />
    </mesh>
  );
}

// 5. QUANTUM COFFEE MUG
function QuantumCoffee({ renderMode, color }: { renderMode: RenderMode; color: string }) {
  const groupRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y = state.clock.getElapsedTime() * 0.33;
  });

  const isWire = renderMode === "wireframe";

  return (
    <group ref={groupRef}>
      {/* Outer double walled insulated cylinder */}
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[1.0, 1.0, 1.8, 24]} />
        <meshPhysicalMaterial
          color="#e2e8f0"
          transparent
          opacity={isWire ? 0.3 : 0.22}
          roughness={0.05}
          transmission={0.92}
          thickness={1.5}
          wireframe={isWire}
        />
      </mesh>

      {/* Inner wall */}
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[0.84, 0.84, 1.6, 24]} />
        <meshPhysicalMaterial
          color="#ffffff"
          transparent
          opacity={0.1}
          roughness={0.05}
          transmission={0.95}
          wireframe={isWire}
        />
      </mesh>

      {/* Floating Espresso dark liquid */}
      {!isWire && (
        <mesh position={[0, -0.1, 0]}>
          <cylinderGeometry args={[0.82, 0.82, 1.3, 24]} />
          <meshStandardMaterial
            color="#2d1a10"
            roughness={0.3}
            metalness={0.1}
          />
        </mesh>
      )}

      {/* Glowing synapsed golden crema top disk */}
      {!isWire && (
        <mesh position={[0, 0.56, 0]}>
          <cylinderGeometry args={[0.81, 0.81, 0.03, 24]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={1.4}
            roughness={0.7}
          />
        </mesh>
      )}

      {/* Insulated Glass Handle representation */}
      <mesh position={[-1.1, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <torusGeometry args={[0.42, 0.08, 12, 24]} />
        <meshPhysicalMaterial
          color="#ffffff"
          transparent
          opacity={0.18}
          transmission={0.9}
          roughness={0.05}
          wireframe={isWire}
        />
      </mesh>
    </group>
  );
}

// 6. FLOATING AMBIENT SYSTEM ELEMENTS
function FloatingAtmosphere({ color }: { color: string }) {
  const count = 18;
  const particlesRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!particlesRef.current) return;
    const time = state.clock.getElapsedTime();
    particlesRef.current.children.forEach((child, i) => {
      // Gentle hovering wave logic
      const mesh = child as THREE.Mesh;
      mesh.position.y += Math.sin(time + i) * 0.002;
      mesh.rotation.x += 0.005;
      mesh.rotation.y += 0.008;
    });
  });

  return (
    <group ref={particlesRef}>
      {Array.from({ length: count }).map((_, i) => {
        // Pseudo-random distribution in 3D sphere radius of around 4.5
        const u = Math.random();
        const v = Math.random();
        const theta = u * 2.0 * Math.PI;
        const phi = Math.acos(2.0 * v - 1.0);
        const r = 2.4 + Math.random() * 2.2;
        
        const x = r * Math.sin(phi) * Math.cos(theta);
        const y = r * Math.sin(phi) * Math.sin(theta);
        const z = r * Math.cos(phi);

        const isCube = i % 3 === 0;

        return (
          <mesh key={i} position={[x, y, z]} scale={0.05 + Math.random() * 0.06}>
            {isCube ? (
              <boxGeometry args={[1, 1, 1]} />
            ) : (
              <octahedronGeometry args={[1, 0]} />
            )}
            <meshStandardMaterial
              color={i % 2 === 0 ? "#ffffff" : color}
              emissive={i % 2 === 0 ? undefined : color}
              emissiveIntensity={1.0}
              transparent
              opacity={0.5 + Math.random() * 0.4}
            />
          </mesh>
        );
      })}
    </group>
  );
}

// 7. LIGHT TRACKING MOUSE & CAMERA SPRING EFFECT
function SceneInteraction() {
  const { camera, pointer } = useThree();
  const lightRef = useRef<THREE.PointLight>(null);

  useFrame(() => {
    // Dynamic lightweight camera tilting towards coordinate pointer
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, pointer.x * 2.2, 0.05);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, pointer.y * 1.5 + 0.3, 0.05);
    camera.lookAt(0, 0, 0);

    // Dynamic direct spotlight following pointer coordinates for high-end ray reflection
    if (lightRef.current) {
      lightRef.current.position.x = pointer.x * 5.0;
      lightRef.current.position.y = pointer.y * 5.0 + 3.0;
    }
  });

  return (
    <>
      <pointLight
        ref={lightRef}
        intensity={3.5}
        distance={25}
        color="#ffffff"
        position={[0, 4, 3]}
        castShadow
      />
    </>
  );
}

// MAIN R3F 3D CANVAS WRAPPER CONTAINER
export default function DrinkCanvas3D({ drinkId, renderMode = "solid", accentColor }: DrinkCanvas3DProps) {
  const [inView, setInView] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);

  // Intersection observer to pause calculations immediately when not scrolled into focus to support performance
  useEffect(() => {
    if (!containerRef.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { threshold: 0.05 }
    );
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  const selectColor = () => {
    switch (drinkId) {
      case "showcase-energy":
        return "#00f2ff";
      case "showcase-juice":
        return "#ff00e5";
      case "showcase-soda":
        return "#f59e0b";
      case "showcase-mocktail":
        return "#a855f7";
      case "showcase-coffee":
        return "#d97706";
      default:
        return accentColor;
    }
  };

  const activeColor = selectColor();

  const renderProductModel = () => {
    if (renderMode === "particles") {
      return (
        <group>
          {/* Diagnostic atomic cloud wireframe representing product volume */}
          <mesh>
            <sphereGeometry args={[1.5, 14, 14]} />
            <meshBasicMaterial color={activeColor} wireframe transparent opacity={0.12} />
          </mesh>
          <Stars radius={10} depth={20} count={350} factor={4} saturation={0.8} fade speed={2} />
        </group>
      );
    }

    switch (drinkId) {
      case "showcase-energy":
        return <EnergyCan renderMode={renderMode} color={activeColor} />;
      case "showcase-juice":
        return <JuiceBottle renderMode={renderMode} color={activeColor} />;
      case "showcase-soda":
        return <ChronoSoda renderMode={renderMode} color={activeColor} />;
      case "showcase-mocktail":
        return <NebulaMocktail renderMode={renderMode} color={activeColor} />;
      case "showcase-coffee":
        return <QuantumCoffee renderMode={renderMode} color={activeColor} />;
      default:
        return <EnergyCan renderMode={renderMode} color={activeColor} />;
    }
  };

  return (
    <div ref={containerRef} className="relative w-full h-full min-h-[300px] flex items-center justify-center cursor-grab active:cursor-grabbing select-none bg-black/40 rounded-3xl overflow-hidden border border-white/5">
      
      {/* Absolute diagnostic mode identifier text */}
      <div className="absolute top-4 left-4 z-20 font-mono text-[7px] text-gray-500 uppercase tracking-widest flex items-center gap-1.5 bg-black/50 px-2.5 py-1 rounded-md pointer-events-none">
        <span className={`w-1 h-1 rounded-full ${renderMode === "wireframe" ? "bg-cyan-400 animate-pulse" : "bg-emerald-400"}`} />
        <span>SYS-RENDER // {renderMode.toUpperCase()}</span>
      </div>

      {inView ? (
        <Suspense
          fallback={
            <div className="flex flex-col items-center justify-center gap-3 font-mono text-[10px] text-gray-500 uppercase">
              <div className="w-8 h-8 rounded-full border border-white/15 border-t-white animate-spin" />
              <span>BOOTING 3D FREQUENCY MATRIX...</span>
            </div>
          }
        >
          <Canvas
            shadows
            gl={{ antialias: true, powerPreference: "high-performance" }}
            camera={{ position: [0, 0, 4.2], fov: 50 }}
            className="w-full h-full"
          >
            {/* Dark deep base space environment */}
            <ambientLight intensity={renderMode === "wireframe" ? 1.5 : 0.8} />
            <directionalLight position={[5, 10, 5]} intensity={1.8} castShadow />

            <Float speed={1.8} floatIntensity={1.3} floatingRange={[-0.1, 0.1]}>
              <group position={[0, -0.1, 0]}>
                {renderProductModel()}
              </group>
            </Float>

            {/* Orbiting environmental stardust/sparks */}
            <FloatingAtmosphere color={activeColor} />

            {/* Spring mouse tilt logic */}
            <SceneInteraction />

            {/* Custom controls so user can spin the bottles around to inspect detailing */}
            <OrbitControls
              enableZoom={false}
              enablePan={false}
              minPolarAngle={Math.PI / 4}
              maxPolarAngle={Math.PI / 1.6}
            />
          </Canvas>
        </Suspense>
      ) : (
        <div className="font-mono text-[9px] text-gray-600 uppercase tracking-widest">
          STANDBY // SCROLL TO RENDER VISUAL
        </div>
      )}
    </div>
  );
}
