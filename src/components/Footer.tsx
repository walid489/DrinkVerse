import { Sparkles, Shield, RefreshCw, Layers } from "lucide-react";

interface FooterProps {
  onScrollToSection: (sectionId: string) => void;
}

export default function Footer({ onScrollToSection }: FooterProps) {
  const links = [
    { id: "hero", label: "Core Core" },
    { id: "featured", label: "Flagships" },
    { id: "categories", label: "Categories" },
    { id: "why-choose-us", label: "Bio-Tech specs" },
    { id: "testimonials", label: "Reviews Feed" }
  ];

  const legalLinks = ["Sub-orbital terms", "On-chain policy", "Telemetry cookies", "Outpost safety"];

  return (
    <footer id="footer" className="bg-cyber-black border-t border-white/5 pt-16 pb-8 relative overflow-hidden text-left">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/5">
        
        {/* Brand block column */}
        <div className="md:col-span-5 flex flex-col gap-4">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => onScrollToSection("hero")}>
            <div className="w-9 h-9 flex items-center justify-center bg-neon-cyan/10 border border-neon-cyan/20 rounded-lg">
              <Sparkles className="w-4.5 h-4.5 text-neon-cyan animate-pulse" />
            </div>
            <div>
              <span className="font-sans text-lg font-black uppercase tracking-wider text-white">
                Drink<span className="text-neon-cyan">Verse</span>
              </span>
              <span className="block font-mono text-[8px] text-neon-cyan/80 tracking-widest uppercase">
                Quantum Elixirs
              </span>
            </div>
          </div>
          
          <p className="font-sans text-xs text-gray-500 max-w-sm leading-relaxed">
            DrinkVerse builds biomechanically active fluids packed inside diamond-hard carbon cylinders to optimize operational capabilities and enhance core cognitive performance parameters.
          </p>

          <div className="flex items-center gap-4 mt-2">
            <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded bg-white/[0.02] border border-white/5 font-mono text-[8px] text-gray-400">
              <Shield className="w-3.5 h-3.5 text-emerald-400" />
              <span>AES-SECURED</span>
            </div>
            <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded bg-white/[0.02] border border-white/5 font-mono text-[8px] text-gray-400">
              <Layers className="w-3.5 h-3.5 text-cyan-400" />
              <span>RECYCLE-100</span>
            </div>
          </div>
        </div>

        {/* Links Column 1 */}
        <div className="md:col-span-3 flex flex-col gap-4">
          <h4 className="font-mono text-[9px] text-gray-400 uppercase tracking-widest font-bold">
            // Core Directories
          </h4>
          <ul className="flex flex-col gap-2.5">
            {links.map((link) => (
              <li key={link.id}>
                <button
                  onClick={() => onScrollToSection(link.id)}
                  className="font-sans text-xs text-gray-500 hover:text-neon-cyan transition-colors uppercase tracking-wider text-left"
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Links Column 2 */}
        <div className="md:col-span-4 flex flex-col gap-4">
          <h4 className="font-mono text-[9px] text-gray-400 uppercase tracking-widest font-bold">
            // Network Status Telemetry
          </h4>
          
          <div className="flex flex-col gap-2 bg-white/5 border border-white/5 p-4 rounded-xl font-mono text-[9px] text-gray-400">
            <div className="flex items-center justify-between">
              <span>LATENCY:</span>
              <span className="text-emerald-400 font-bold">12 MS (STABLE)</span>
            </div>
            <div className="flex items-center justify-between">
              <span>DISPENSER CORE:</span>
              <span className="text-neon-cyan font-bold">ONLINE (DISP:8)</span>
            </div>
            <div className="flex items-center justify-between">
              <span>LEDGER SYNC:</span>
              <span className="text-white">COSMOS-BLOCK-12003Z</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal bar */}
      <div className="max-w-7xl mx-auto px-6 pt-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <span className="font-mono text-[8px] text-gray-600 uppercase tracking-wider">
          © {new Date().getFullYear()} DrinkVerse INC. COGNITIVE LIQUIDS INTEGRATION AGENTS.
        </span>

        <div className="flex gap-4">
          {legalLinks.map((l) => (
            <span
              key={l}
              className="font-mono text-[8px] text-gray-600 hover:text-gray-400 transition-colors cursor-pointer uppercase tracking-wider"
            >
              {l}
            </span>
          ))}
        </div>
      </div>
    </footer>
  );
}
