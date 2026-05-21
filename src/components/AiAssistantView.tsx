import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Send, 
  HelpCircle, 
  Cpu, 
  Sparkles, 
  Mic, 
  MicOff, 
  HelpCircle as FaqIcon,
  BookOpen,
  Info,
  ShieldCheck,
  Zap,
  Coins
} from "lucide-react";
import { ChatMessage } from "../types";

export default function AiAssistantView() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "init-1",
      role: "model",
      content: "**Greetings Sovereign Partner.**\n\nI am **Kore**, your high-frequency automated portfolio intelligence. I monitor dynamic Gold (XAUUSD) and currency clusters globally.\n\nAsk me about linking brokerage servers, margins, the 20% split system, or how we achieve an average **99.20% win rate** without standard Stop Losses.",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);

  const [inputMessage, setInputMessage] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [voiceActive, setVoiceActive] = useState(false);
  const [activeFaqCategory, setActiveFaqCategory] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const faqCategories = [
    { id: "setup", label: "Setup Guidance", icon: BookOpen, query: "How do I set up and link my brokerage account to ShriVatsa Algo?" },
    { id: "risk", label: "Risk Management", icon: ShieldCheck, query: "Why is there No Stop Loss and how does the algorithm protect capital?" },
    { id: "withdrawal", label: "Withdrawal Help", icon: Coins, query: "How does the 20% profit share split on withdrawal work?" },
    { id: "faqs", label: "Trading FAQs", icon: FaqIcon, query: "Is the $300 minimum mandatory and can drawdowns occur?" }
  ];

  // Auto-scroll to lowest chats
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const handleSendMessage = async (userText: string) => {
    if (!userText.trim()) return;

    const userMessage: ChatMessage = {
      id: `m-user-${Date.now()}`,
      role: "user",
      content: userText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputMessage("");
    setIsTyping(true);

    try {
      const payloadMessages = [...messages, userMessage].map((m) => ({
        role: m.role,
        content: m.content
      }));

      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: payloadMessages })
      });

      if (!response.ok) {
        throw new Error("Handshake timeout");
      }

      const data = await response.json();
      
      const botMessage: ChatMessage = {
        id: `m-bot-${Date.now()}`,
        role: "model",
        content: data.content,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages((prev) => [...prev, botMessage]);

    } catch (err: any) {
      console.error(err);
      const botFallback: ChatMessage = {
        id: `m-bot-err-${Date.now()}`,
        role: "model",
        content: "My primary telemetry signal has experienced high security firewall blocks. Let me check the core algorithms:\n\n*   **Minimum Deposit:** $300 minimum is strictly mandatory for grid buffer margins.\n*   **Stop Loss:** None. We manage equity fluctuations auto-hedging.\n*   **Profit Split:** Simple 20% profit share, split ONLY on withdrawal.\n*   **Packages:** Vantage plan ₹6,499. Non-Vantage plan ₹12,999.\n\nLet me know if you would like automated lot guidance details!",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, botFallback]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleSampleVoiceCommand = () => {
    const active = !voiceActive;
    setVoiceActive(active);
    if (active) {
      setTimeout(() => {
        handleSendMessage("Please give me setup lot size boundaries.");
        setVoiceActive(false);
      }, 3500);
    }
  };

  return (
    <div className="flex-1 flex flex-col bg-[#050505] text-slate-100 overflow-hidden relative h-full max-h-[710px]" id="ai-assistant-chatbot-view">
      
      {/* Holographic glowing matrix blur nodes */}
      <div className="absolute top-[10%] left-1/2 -translate-x-1/2 w-48 h-48 bg-[#D4AF37]/5 rounded-full blur-[70px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[10%] w-36 h-36 bg-purple-500/5 rounded-full blur-2xl pointer-events-none" />

      {/* ==================== FUTURISTIC HOLOGRAPHIC AI ORB BANNER ==================== */}
      <div className="bg-neutral-950/90 border-b border-neutral-900 px-5 py-4 flex flex-col items-center justify-center relative z-10 text-center">
        
        {/* Pulsing Glowing Golden AI Orb */}
        <div className="relative mb-3 flex items-center justify-center">
          {/* External golden pulse waves */}
          <motion.div 
            animate={{ scale: [1, 1.25, 1], opacity: [0.3, 0, 0.3] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="absolute w-20 h-20 rounded-full border border-[#D4AF37] pointer-events-none"
          />
          <motion.div 
            animate={{ scale: [1, 1.45, 1], opacity: [0.15, 0, 0.15] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
            className="absolute w-24 h-24 rounded-full border border-purple-500/50 pointer-events-none"
          />
          
          {/* Solid Glowing Core Orb */}
          <motion.div 
            animate={{ 
              boxShadow: [
                "0 0 15px rgba(212,175,55,0.4)", 
                "0 0 35px rgba(212,175,55,0.85)", 
                "0 0 15px rgba(212,175,55,0.4)"
              ] 
            }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-14 h-14 rounded-full bg-gradient-to-tr from-[#D4AF37] via-amber-400 to-[#050505] p-[1.5px] relative z-10 flex items-center justify-center"
          >
            <div className="w-full h-full bg-neutral-950 rounded-full flex items-center justify-center relative overflow-hidden">
              {/* Spinning particle stars inside the orb container */}
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                className="w-10 h-10 border-t border-[#D4AF37]/50 rounded-full absolute"
              />
              <Sparkles size={16} className="text-[#D4AF37]" />
            </div>
          </motion.div>
        </div>

        <div className="flex items-center gap-1.5 justify-center">
          <h3 className="text-xs font-black uppercase tracking-widest text-white">Kore Portfolio Intelligence</h3>
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
        </div>
        <p className="text-[8px] font-mono text-neutral-500 uppercase tracking-widest mt-1">
          Hedge-Fund Support Grid Active
        </p>
      </div>

      {/* ==================== CONVERSATIONAL SHORTCUTS CAROUSEL ==================== */}
      <div className="py-3 px-4 bg-neutral-950 border-b border-neutral-900 flex gap-2.5 overflow-x-auto no-scrollbar scroll-smooth z-10 shrink-0">
        {faqCategories.map((faq) => {
          const Icon = faq.icon;
          return (
            <button
              key={faq.id}
              onClick={() => handleSendMessage(faq.query)}
              className="cursor-pointer flex items-center gap-2 px-3.5 py-1.5 bg-neutral-900/60 border border-neutral-850 hover:border-[#D4AF37]/35 rounded-full text-[9px] font-bold text-neutral-300 hover:text-white shrink-0 uppercase tracking-wide transition-all active:scale-95 shadow-sm"
            >
              <Icon size={11} className="text-[#D4AF37]" />
              <span>{faq.label}</span>
            </button>
          );
        })}
      </div>

      {/* ==================== CHAT FEED TIMELINE BOX ==================== */}
      <div className="flex-1 overflow-y-auto p-5 space-y-4.5 no-scrollbar min-h-[220px]">
        {messages.map((m) => {
          const isModel = m.role === "model";
          return (
            <div 
              key={m.id}
              className={`flex items-start gap-2.5 ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {isModel && (
                <div className="w-7 h-7 rounded-lg bg-neutral-900 border border-neutral-800 flex items-center justify-center text-[10px] text-[#D4AF37] shrink-0 mt-0.5">
                  🤖
                </div>
              )}
              
              <div className="max-w-[82%]">
                <div className={`p-4 rounded-2xl text-[11px] leading-relaxed relative ${
                  isModel 
                    ? "bg-neutral-900/60 border border-neutral-850 text-neutral-200 rounded-tl-none shadow-md shadow-black/40" 
                    : "bg-gradient-to-r from-[#D4AF37] to-amber-600 text-black font-semibold rounded-tr-none shadow-lg shadow-amber-500/5"
                }`}>
                  <p className="whitespace-pre-line tracking-wide">
                    {m.content}
                  </p>
                </div>
                <span className="text-[8px] font-mono text-neutral-600 uppercase block mt-1.5 pr-1 text-right">
                  {m.timestamp}
                </span>
              </div>
            </div>
          );
        })}

        {isTyping && (
          <div className="flex items-start gap-2.5 justify-start">
            <div className="w-7 h-7 rounded-lg bg-neutral-950 border border-neutral-900 flex items-center justify-center text-[10px] text-[#D4AF37] shrink-0 mt-0.5 animate-bounce">
              🤖
            </div>
            <div className="p-3 bg-neutral-900/30 border border-neutral-900 rounded-xl rounded-tl-none flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]/70 animate-bounce" />
              <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]/70 animate-bounce delay-100" />
              <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]/70 animate-bounce delay-200" />
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* ==================== VOICE WAVEFORM VISUALIZER ==================== */}
      <AnimatePresence>
        {voiceActive && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="px-5 py-4 bg-neutral-950 border-t border-neutral-900 flex flex-col items-center justify-center gap-2.5 z-10"
          >
            {/* Animated Golden Voice Wave */}
            <div className="flex items-end gap-[4px] h-8 text-amber-500 select-none">
              <span className="w-0.5 bg-[#D4AF37] rounded-full animate-wave h-4" />
              <span className="w-0.5 bg-[#D4AF37]/80 rounded-full animate-wave delay-75 h-7" />
              <span className="w-0.5 bg-amber-600 rounded-full animate-wave delay-150 h-5" />
              <span className="w-0.5 bg-[#D4AF37] rounded-full animate-wave delay-225 h-8" />
              <span className="w-0.5 bg-amber-500 rounded-full animate-wave delay-300 h-6" />
              <span className="w-0.5 bg-[#D4AF37]/40 rounded-full animate-wave delay-75 h-3" />
              <span className="w-0.5 bg-[#D4AF37] rounded-full animate-wave delay-155 h-5" />
            </div>
            <span className="text-[8px] font-mono uppercase text-[#D4AF37] tracking-wider font-extrabold flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#D4AF37] animate-ping" />
              <span>Voice Core Handshake Connected • Speak Now</span>
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ==================== CHAT INPUT / FOOTER CONTROLS ==================== */}
      <div className="p-4 bg-neutral-950 border-t border-neutral-900 z-10 flex gap-2">
        {/* Micro Voice assistant button */}
        <button
          onClick={handleSampleVoiceCommand}
          className={`cursor-pointer w-11 h-11 rounded-xl flex items-center justify-center border transition-all shrink-0 ${
            voiceActive 
              ? "bg-[#D4AF37]/10 border-[#D4AF37] text-[#D4AF37] shadow-[0_0_15px_rgba(212,175,55,0.3)]" 
              : "bg-neutral-900 border-neutral-850 text-neutral-450 hover:text-white"
          }`}
          title="Talk with Voice Node"
          id="voice-activation-btn"
        >
          {voiceActive ? <Mic size={16} className="animate-pulse" /> : <MicOff size={16} />}
        </button>

        <input 
          type="text"
          placeholder="Formulate portfolio question..."
          value={inputMessage}
          onChange={(e) => setInputMessage(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSendMessage(inputMessage)}
          className="flex-1 px-4 py-3 bg-neutral-900 border border-neutral-850 focus:border-[#D4AF37] rounded-xl text-xs text-white placeholder-neutral-600 focus:outline-none focus:ring-1 focus:ring-[#D4AF37]"
          id="chat-message-input-field"
        />

        <button
          onClick={() => handleSendMessage(inputMessage)}
          className="cursor-pointer w-11 h-11 bg-gradient-to-tr from-[#D4AF37] to-amber-600 rounded-xl flex items-center justify-center text-black font-bold active:scale-95 transition-transform shrink-0"
          id="chat-send-btn"
        >
          <Send size={15} />
        </button>
      </div>

    </div>
  );
}
