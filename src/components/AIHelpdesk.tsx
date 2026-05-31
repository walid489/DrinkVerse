import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MessageSquare, Send, X, Sparkles, Cpu, SendHorizontal, Bot, User, BrainCircuit } from "lucide-react";

interface Message {
  id: string;
  sender: "user" | "bot";
  text: string;
  timestamp: string;
}

const BOT_CORE_LORE: Record<string, string> = {
  energy: "🔬 NEO-DRIVE KINETIC contains high-density athletic stimulants and micro-dose cold-fission molecules. It boosts athletic response rate by 240% with zero heart fatigue markers because it directly powers cellular ATP.",
  juice: "🩸 PLASMA BIO-FLUX is configured with pure cold-pressed botanical enzymes and bioluminescent cellular active ingredients. This helps form a cellular antioxidant shield that repairs vascular oxidation instantly.",
  soda: "🕒 CHRONO TONIC GOLD regulates baseline physical pressures and decelerates biological age scaling. Gold nano-lines swirling in the carbonation matrix sustain an optimal recovery plateau.",
  mocktail: "🌌 NEBULA MOCKTAIL is a relaxing focused stimulant that activates right-brain abstract imaginations. It balances celestial indigo gradients with clean, energy-filled electrolytes to relieve synaptic pressure.",
  coffee: "☕ QUANTUM GOLD ESPRESSO leverages double-walled thermal glassing to suspend active neurotransmitter synapse multipliers in physical crema. Instantaneous mind-fog clearance guaranteed.",
  discount: "🎁 OPERATOR DETECTED: You can apply code 'DRINKVERSE50' inside the Vessel Core receptacle to claim a 50% discount on all cellular formula orders today!",
  promo: "🎁 SPECIAL PROMO ACTIVE: Claim 15% discount code 'COSMIC-RECOVERY' during checkout parameters! Or use the limited 'DRINKVERSE50' for a massive core discount."
};

const DEFAULT_REPLY = "✨ AFFIRMATIVE, DRIFT-INTEGRANT. Core registry is active. Ask about: 'energy', 'juice', 'soda', 'mocktail', 'coffee', 'discount', or 'delivery' parameter rules to fetch specifications.";

export default function AIHelpdesk() {
  const [isOpen, setIsOpen] = useState(false);
  const [inputVal, setInputVal] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "initial",
      sender: "bot",
      text: "💫 WELCOME COGNITIVE DRIFT PILOT. I am Core AI Consultant. How may I optimize your physical state formulary today? Select a query outline or write custom text parameters.",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Auto scroll triggers when messages change
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const handleQuery = (phrase: string) => {
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    // Append user message
    const userMsg: Message = {
      id: Math.random().toString(),
      sender: "user",
      text: phrase,
      timestamp: time
    };

    setMessages((prev) => [...prev, userMsg]);
    setIsTyping(true);

    // Simulate bot analysis thinking phase
    setTimeout(() => {
      const queryLower = phrase.toLowerCase();
      let answer = DEFAULT_REPLY;

      // Keyword scanning logic
      if (queryLower.includes("energy") || queryLower.includes("kinetic") || queryLower.includes("drive")) {
        answer = BOT_CORE_LORE.energy;
      } else if (queryLower.includes("juice") || queryLower.includes("plasma") || queryLower.includes("bio")) {
        answer = BOT_CORE_LORE.juice;
      } else if (queryLower.includes("soda") || queryLower.includes("chrono") || queryLower.includes("tonic")) {
        answer = BOT_CORE_LORE.soda;
      } else if (queryLower.includes("mocktail") || queryLower.includes("nebula") || queryLower.includes("cosmos")) {
        answer = BOT_CORE_LORE.mocktail;
      } else if (queryLower.includes("coffee") || queryLower.includes("quantum") || queryLower.includes("espresso")) {
        answer = BOT_CORE_LORE.coffee;
      } else if (queryLower.includes("discount") || queryLower.includes("promo") || queryLower.includes("code") || queryLower.includes("voucher")) {
        answer = BOT_CORE_LORE.discount;
      } else if (queryLower.includes("delivery") || queryLower.includes("warp") || queryLower.includes("ship")) {
        answer = "🚀 WARP DISPATCH is active worldwide. Recipients bypass standard transit lines using localized pneumatic drift lines. Fully sterile and chilled under absolute pressure.";
      }

      const botMsg: Message = {
        id: Math.random().toString(),
        sender: "bot",
        text: answer,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 900);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputVal.trim()) return;
    const originalText = inputVal;
    setInputVal("");
    handleQuery(originalText);
  };

  const presets = [
    { label: "🧬 Energy specs", value: "Analyze Neo-Drive Kinetic formulation" },
    { label: "🧪 Plasma active", value: "What is Plasma Bio-flux active formula?" },
    { label: "🕒 Chrono aging", value: "Explain Chrono Gold aging regulations" },
    { label: "🎁 Get system codes", value: "Are there active discount codes?" }
  ];

  return (
    <div id="ai-helpdesk-container" className="fixed bottom-6 right-6 z-50">
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            whileHover={{ scale: 1.08 }}
            onClick={() => setIsOpen(true)}
            id="helpdesk-trigger-btn"
            className="w-14 h-14 rounded-full bg-cyber-black border border-neon-cyan/30 text-neon-cyan flex items-center justify-center cursor-pointer shadow-[0_0_20px_rgba(0,242,255,0.25)] relative overflow-hidden group transition-all"
          >
            {/* Ambient rotating spin lines */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,242,255,0.15)_0%,transparent_70%)] pointer-events-none" />
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 8, ease: "linear" }}
              className="absolute inset-[3px] border border-dashed border-neon-cyan/20 rounded-full"
            />
            <MessageSquare className="w-5.5 h-5.5 group-hover:scale-110 transition-transform duration-300" />
            
            {/* Visual notification beep indicator */}
            <span className="absolute top-3.5 right-3.5 flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-neon-pink opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-neon-pink" />
            </span>
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.9 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            id="helpdesk-chat-panel"
            className="w-80 md:w-96 h-[510px] rounded-3xl bg-cyber-black/95 border border-white/10 shadow-[0_15px_40px_rgba(0,0,0,0.85)] flex flex-col backdrop-blur-2xl overflow-hidden"
          >
            {/* Header Area banner with holographic cyan theme */}
            <div className="p-4 border-b border-white/5 bg-white/[0.02]/30 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-neon-cyan/10 border border-neon-cyan/20 flex items-center justify-center">
                  <BrainCircuit className="w-4.5 h-4.5 text-neon-cyan animate-pulse" />
                </div>
                <div className="text-left">
                  <span className="font-mono text-[8px] text-neon-cyan tracking-widest font-black uppercase">// CORE HELPDESK AI</span>
                  <h4 className="font-sans text-xs font-black text-white uppercase">DRINKVERSE CONSULTANT</h4>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="w-7 h-7 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center border border-white/5 hover:border-white/25 transition-colors cursor-pointer"
                id="close-helpdesk"
              >
                <X className="w-4 h-4 text-gray-400 hover:text-white" />
              </button>
            </div>

            {/* Chat Messages scroll area */}
            <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3.5 relative">
              {messages.map((msg) => {
                const isUser = msg.sender === "user";
                return (
                  <div
                    key={msg.id}
                    className={`flex items-start gap-2.5 max-w-[85%] ${
                      isUser ? "self-end flex-row-reverse" : "self-start"
                    }`}
                  >
                    <div className={`w-6 h-6 rounded-lg float-left flex items-center justify-center border shrink-0 ${
                      isUser 
                        ? "bg-neon-pink/10 border-neon-pink/20 text-neon-pink" 
                        : "bg-neon-cyan/10 border-neon-cyan/20 text-neon-cyan"
                    }`}>
                      {isUser ? <User className="w-3.5 h-3.5" /> : <Bot className="w-3.5 h-3.5" />}
                    </div>

                    <div className="flex flex-col">
                      <div className={`px-4 py-2.5 rounded-2xl text-[11px] font-sans text-left leading-relaxed ${
                        isUser 
                          ? "bg-gradient-to-r from-pink-500/10 to-purple-500/10 border border-neon-pink/20 text-white rounded-tr-none" 
                          : "bg-white/[0.02]/30 border border-white/5 text-gray-300 rounded-tl-none font-medium"
                      }`}>
                        {msg.text}
                      </div>
                      <span className="font-mono text-[7px] text-gray-600 mt-1 uppercase text-right leading-none">
                        {msg.timestamp}
                      </span>
                    </div>
                  </div>
                );
              })}

              {isTyping && (
                <div className="self-start flex items-start gap-2.5 max-w-[85%]">
                  <div className="w-6 h-6 rounded-lg bg-neon-cyan/10 border border-neon-cyan/20 flex items-center justify-center text-neon-cyan shrink-0">
                    <Bot className="w-3.5 h-3.5 animate-pulse" />
                  </div>
                  <div className="px-4 py-2.5 rounded-2xl bg-white/[0.02]/30 border border-white/5 text-gray-500 rounded-tl-none flex gap-1 items-center h-8.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-neon-cyan/80 animate-bounce" style={{ animationDelay: "0ms" }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-neon-cyan/80 animate-bounce" style={{ animationDelay: "150ms" }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-neon-cyan/80 animate-bounce" style={{ animationDelay: "300ms" }} />
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Quick Presets tabs */}
            <div className="px-3.5 py-2 border-t border-white/5 bg-black/40 flex flex-wrap gap-1.5 items-center">
              {presets.map((preset, idx) => (
                <button
                  key={idx}
                  onClick={() => handleQuery(preset.value)}
                  className="px-2.5 py-1 rounded-full bg-white/5 hover:bg-white/10 hover:border-white/15 border border-white/5 font-mono text-[8px] font-black text-gray-400 hover:text-white uppercase tracking-wider transition-all cursor-pointer"
                >
                  {preset.label}
                </button>
              ))}
            </div>

            {/* Message input footer area */}
            <form onSubmit={handleFormSubmit} className="p-3 border-t border-white/5 bg-white/[0.01] flex items-center gap-2">
              <input
                type="text"
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                placeholder="Query state, formula code, dispatch parameters..."
                className="flex-1 h-10 rounded-xl bg-black/50 border border-white/5 px-4 font-sans text-xs text-white placeholder-gray-600 focus:outline-none focus:border-neon-cyan/30 focus:shadow-[0_0_15px_rgba(0,242,255,0.05)] transition-all"
              />
              <button
                type="submit"
                className="w-10 h-10 rounded-xl bg-white text-black hover:bg-neon-cyan hover:shadow-[0_0_18px_rgba(0,242,255,0.4)] flex items-center justify-center transition-all cursor-pointer"
                id="send-helpdesk-text"
              >
                <SendHorizontal className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
