import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Home, 
  Cpu, 
  Activity, 
  TrendingUp, 
  ShieldAlert, 
  MessageSquare,
  DollarSign,
  Wifi,
  Battery,
  AlertTriangle,
  ChevronRight,
  Layers,
  Send,
  Sliders,
  Terminal,
  Sun,
  Moon
} from "lucide-react";

export default function App() {
  const [activeTab, setActiveTab] = useState("home");
  const [wavePhase, setWavePhase] = useState(0);
  const [currentTime, setCurrentTime] = useState("");
  const [isAlgoArmed, setIsAlgoArmed] = useState(true);
  const [hftProfit, setHftProfit] = useState(248.40);

  // High fidelity chatbot states
  const [chatMessages, setChatMessages] = useState<Array<{ role: "user" | "model"; content: string }>>([
    { role: "model", content: "Hello. I am the Shrivatsa Quant Core. I synchronize high-speed gold grids across Singapore Vantage latency lines. Select a topic to inspect or ask me any custom query!" }
  ]);
  const [chatInputValue, setChatInputValue] = useState("");
  const [isChatLoading, setIsChatLoading] = useState(false);
  const chatEndRef = React.useRef<HTMLDivElement>(null);

  // Auto scroll chat to the bottom
  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [chatMessages, activeTab]);

  const handleSendMessage = async (userText: string) => {
    if (!userText.trim() || isChatLoading) return;

    const nextMessages = [...chatMessages, { role: "user" as const, content: userText }];
    setChatMessages(nextMessages);
    setChatInputValue("");
    setIsChatLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: nextMessages }),
      });

      if (!response.ok) {
        throw new Error("Chat api failed");
      }

      const data = await response.json();
      setChatMessages(prev => [...prev, { role: "model", content: data.content }]);
    } catch (err) {
      console.error("AI node communication error:", err);
      // Premium offline fallback response
      setChatMessages(prev => [
        ...prev,
        { 
          role: "model", 
          content: "**System Offline Buffer Mode**\n\nThe AI network node is currently busy or refreshing. Here is my programmed expert knowledge base:\n\n* **Setups**: Minimum deposit is strictly **$300** on your trading account.\n* **Risk**: No Stop Loss is utilized; trade with micro lots (0.01 standard recommended).\n* **Pricing**: Vantage VIP Plan starts at ₹6,499 (One-Time), while non-Vantage MT5 starts at ₹12,999." 
        }
      ]);
    } finally {
      setIsChatLoading(false);
    }
  };
  
  // Clean theme state with safe initial hydration from localStorage
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("theme");
      return saved !== "light";
    }
    return true;
  });

  // Track the change of theme preference
  useEffect(() => {
    localStorage.setItem("theme", isDarkMode ? "dark" : "light");
  }, [isDarkMode]);

  // Set physical system live clock tick
  useEffect(() => {
    const clock = setInterval(() => {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }));
    }, 1000);
    setCurrentTime(new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }));
    return () => clearInterval(clock);
  }, []);

  // Set system background wave fluctuations 
  useEffect(() => {
    const frame = setInterval(() => {
      setWavePhase((p) => (p + 0.08) % (Math.PI * 2));
      if (isAlgoArmed) {
        setHftProfit((p) => p + (Math.random() * 0.08));
      }
    }, 1000);
    return () => clearInterval(frame);
  }, [isAlgoArmed]);

  // Generate responsive charts with real SVG lines
  const drawWavePath = (phase: number, amp: number, freq: number, offset: number) => {
    const points = [];
    for (let i = 0; i <= 24; i++) {
      const x = (i / 24) * 320;
      const angle = (i / 24) * Math.PI * freq + phase;
      const y = Math.sin(angle) * amp + offset;
      points.push(`${x},${y}`);
    }
    return `M ${points.join(" L ")}`;
  };

  const chartLine = drawWavePath(wavePhase, 15, 3.5, 45);

  // Dynamic style parameters mapped cleanly to satisfy Light and Dark Mode UI with perfect readability
  const theme = {
    bgApp: isDarkMode ? "bg-[#020202] text-slate-100" : "bg-slate-200 text-slate-900",
    bgDevice: isDarkMode ? "bg-[#050505] border-neutral-900" : "bg-slate-50 border-slate-300 shadow-[0_23px_60px_rgba(15,23,42,0.15)]",
    bgNotch: isDarkMode ? "bg-neutral-900" : "bg-slate-300",
    bgStatus: isDarkMode ? "bg-black/90 text-neutral-400" : "bg-slate-100/90 text-slate-600",
    bgViewport: isDarkMode ? "bg-[#030303]" : "bg-slate-100/50",
    
    // Core text states
    textLight: isDarkMode ? "text-white" : "text-slate-900",
    textMuted: isDarkMode ? "text-neutral-400" : "text-slate-600",
    textSub: isDarkMode ? "text-neutral-500" : "text-slate-500",
    textDesc: isDarkMode ? "text-neutral-300" : "text-slate-700",
    
    // Cards container styles
    bgCard: isDarkMode 
      ? "bg-neutral-950/85 border border-neutral-900" 
      : "bg-white border border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.02)]",
    bgCardActive: isDarkMode 
      ? "bg-neutral-950 border border-emerald-500/20" 
      : "bg-white border border-emerald-500/30 shadow-[0_3px_10px_rgba(16,185,129,0.04)]",
    bgCardCyan: isDarkMode 
      ? "bg-neutral-950 border border-cyan-500/20" 
      : "bg-white border border-cyan-500/30 shadow-[0_3px_10px_rgba(34,211,238,0.04)]",
    
    // Accents & borders
    borderCard: isDarkMode ? "border-neutral-900" : "border-slate-200",
    borderLine: isDarkMode ? "border-neutral-900" : "border-slate-200/80",
    borderHeavy: isDarkMode ? "border-neutral-850" : "border-slate-200",
    
    // Text labels colors
    glowGreen: isDarkMode ? "text-emerald-400" : "text-emerald-600",
    glowCyan: isDarkMode ? "text-cyan-400" : "text-cyan-600",
    glowAmber: isDarkMode ? "text-amber-500" : "text-amber-600",
    
    // Navigation bar styles
    navBg: isDarkMode ? "bg-black/95 border-t border-neutral-900/90" : "bg-white border-t border-slate-200 shadow-[0_-2px_15px_rgba(0,0,0,0.03)]",
  };

  return (
    <div className={`min-h-screen ${theme.bgApp} transition-colors duration-500 flex items-center justify-center p-0 sm:p-6 md:p-8 font-sans overflow-x-hidden selection:bg-emerald-500/30 selection:text-emerald-400`}>
      
      {/* 9:16 PREMIUM PHYSICAL MOBILE DEVICE WRAPPER */}
      <div className={`w-full max-w-[400px] h-screen sm:h-[840px] sm:rounded-[38px] ${theme.bgDevice} border-0 sm:border-[8px] overflow-hidden relative flex flex-col transition-colors duration-500`}>
        
        {/* PHYSICAL SPEAKER NOTCH (Visible only on desktop scale wrapper) */}
        <div className={`hidden sm:block absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 ${theme.bgNotch} rounded-b-2xl z-50 transition-colors duration-500`}>
          <div className="w-12 h-1 bg-black/60 rounded-full mx-auto mt-1" />
        </div>

        {/* MOBILE TOP STATUS BAR */}
        <div className={`w-full h-11 ${theme.bgStatus} px-6 pt-2.5 flex items-center justify-between text-[11px] font-mono tracking-widest z-40 relative transition-colors duration-500`}>
          <span className="font-extrabold select-none">{currentTime || "07:55 AM"}</span>
          <div className="flex items-center gap-1.5 select-none text-[9px]">
            <span className={`border px-1.5 rounded scale-90 ${isDarkMode ? "bg-emerald-500/15 text-emerald-400 border-emerald-500/20" : "bg-emerald-500/10 text-emerald-600 border-emerald-500/20"}`}>HFT</span>
            <Wifi size={10} className={`${theme.glowGreen} animate-pulse`} />
            <span className="text-[8px] font-bold">5G</span>
            <Battery size={11} className={isDarkMode ? "text-neutral-400" : "text-slate-600"} />
          </div>
        </div>

        {/* MAIN DISPLAY PORT WITH OPTIMIZED SPACER FOR NO NAVIGATION OVERLAP */}
        <div className={`flex-1 overflow-y-auto no-scrollbar pb-3 relative ${theme.bgViewport} flex flex-col scroll-smooth transition-colors duration-500`}>
          
          <AnimatePresence mode="wait">
            
            {/* TAB CONTENT: HOME SCREEN */}
            {activeTab === "home" && (
              <motion.div
                key="home"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.35 }}
                className="p-5 space-y-6 text-left"
              >
                {/* BRAND HEADER MODULE WITH LIGHT MODE SWITCH */}
                <div className={`flex items-center justify-between pb-3 border-b ${theme.borderLine} transition-colors duration-500`}>
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-emerald-500 to-cyan-500 flex items-center justify-center text-xs font-black text-black">
                      SV
                    </div>
                    <div>
                      <h1 className={`text-xs font-black tracking-widest uppercase pr-2 ${theme.textLight}`}>
                        SHRIVATSA ALGO
                      </h1>
                      <span className={`text-[7.5px] font-mono tracking-widest block uppercase leading-none mt-0.5 ${theme.glowGreen}`}>
                        AUTOMATED TRADING NETWORK
                      </span>
                    </div>
                  </div>

                  {/* ACTIVE INDICATOR + NEW HIGH RESOLUTION THEME TOGGLE SWITCH */}
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setIsDarkMode(!isDarkMode)}
                      className={`p-1.5 rounded-lg border flex items-center justify-center transition-all ${
                        isDarkMode 
                          ? "bg-neutral-900 border-neutral-800 text-amber-400 hover:bg-neutral-850" 
                          : "bg-white border-slate-300 text-indigo-600 hover:bg-slate-100 shadow-xs"
                      }`}
                      title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
                    >
                      {isDarkMode ? <Sun size={12} /> : <Moon size={12} />}
                    </button>
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shrink-0" />
                  </div>
                </div>

                {/* APP HERO BANNER */}
                <div className={`${theme.bgCard} p-5 relative overflow-hidden rounded-2xl transition-all duration-300`}>
                  
                  {/* Subtle animated chart lines inside the hero card */}
                  <div className="absolute inset-0 opacity-15 pointer-events-none">
                    <svg className="w-full h-full" viewBox="0 0 320 100" preserveAspectRatio="none">
                      <path d={chartLine} fill="none" stroke={isDarkMode ? "#10b981" : "#059669"} strokeWidth="1.2" />
                    </svg>
                  </div>

                  <span className={`text-[7.5px] font-mono uppercase tracking-widest px-2 py-0.5 rounded border block w-max font-bold mb-3 ${
                    isDarkMode ? "bg-emerald-950/45 text-emerald-400 border-emerald-900" : "bg-emerald-50 text-emerald-600 border-emerald-250"
                  }`}>
                    CORE COGNITIVE MODULE
                  </span>
                  
                  <h2 className={`text-xl font-black uppercase tracking-tight leading-none ${theme.textLight}`}>
                    ALGO TRADING
                  </h2>
                  <p className={`text-xs italic font-mono tracking-wider mt-1 mb-5 ${theme.textMuted}`}>
                    “Smart Algorithms. Consistent Results.”
                  </p>

                  {/* HIGH FIDELITY ROBOT DIAGRAM */}
                  <div className={`relative p-4 border rounded-xl flex flex-col items-center justify-center ${
                    isDarkMode ? "border-neutral-900 bg-black/60" : "border-slate-200 bg-slate-50"
                  }`}>
                    <div className="absolute -inset-0.5 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-xl blur-[12px] opacity-10" />
                    
                    <svg className={`w-20 h-20 ${isDarkMode ? "text-emerald-400" : "text-emerald-600"} drop-shadow-[0_0_8px_rgba(16,185,129,0.15)] relative`} viewBox="0 0 100 100" fill="none">
                      <path d="M50 15V5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                      <circle cx="50" cy="4" r="1.5" fill={isDarkMode ? "#22d3ee" : "#0891b2"} className="animate-ping" />
                      
                      {/* Ears */}
                      <rect x="18" y="38" width="4" height="20" rx="2" fill="currentColor" opacity="0.8" />
                      <rect x="78" y="38" width="4" height="20" rx="2" fill="currentColor" opacity="0.8" />

                      {/* Head base */}
                      <rect x="24" y="24" width="52" height="52" rx="12" stroke="currentColor" strokeWidth="2.5" fill={isDarkMode ? "black" : "#f1f5f9"} />
                      <rect x="29" y="29" width="42" height="42" rx="8" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2" opacity="0.4" />
                      
                      {/* Scanner HUD Eye Group */}
                      <g className="animate-pulse">
                        <circle cx="40" cy="45" r="5" stroke={isDarkMode ? "#10b981" : "#059669"} strokeWidth="2" fill="none" />
                        <circle cx="40" cy="45" r="1.5" fill={isDarkMode ? "#10b981" : "#059669"} />
                        <circle cx="60" cy="45" r="5" stroke={isDarkMode ? "#10b981" : "#059669"} strokeWidth="2" fill="none" />
                        <circle cx="60" cy="45" r="1.5" fill={isDarkMode ? "#10b981" : "#059669"} />
                        <line x1="33" y1="45" x2="67" y2="45" stroke={isDarkMode ? "#22d3ee" : "#0891b2"} strokeWidth="1" opacity="0.4" />
                      </g>

                      {/* Equaliser equalizer display mouth */}
                      <g transform="translate(38, 59)">
                        <rect x="0" y="2" width="2" height="6" fill={isDarkMode ? "#10b981" : "#059669"} className="animate-bounce" style={{ animationDelay: "0.1s" }} />
                        <rect x="4" y="0" width="2" height="10" fill={isDarkMode ? "#22d3ee" : "#0891b2"} className="animate-bounce" style={{ animationDelay: "0.3s" }} />
                        <rect x="8" y="4" width="2" height="4" fill={isDarkMode ? "#10b981" : "#059669"} className="animate-bounce" style={{ animationDelay: "0.2s" }} />
                        <rect x="12" y="1" width="2" height="8" fill={isDarkMode ? "#22d3ee" : "#0891b2"} className="animate-bounce" style={{ animationDelay: "0.4s" }} />
                        <rect x="16" y="3" width="2" height="5" fill={isDarkMode ? "#10b981" : "#059669"} className="animate-bounce" style={{ animationDelay: "0.15s" }} />
                      </g>
                    </svg>

                    <span className={`text-[7.5px] font-mono uppercase mt-2 select-none tracking-widest block font-bold ${theme.textSub}`}>
                      ACTIVE SCANNERS HANDSHAKING
                    </span>
                  </div>
                </div>

                {/* 4. STATS SECTION */}
                <div className="space-y-3">
                  <span className={`text-[8.5px] font-mono block uppercase font-bold tracking-widest pl-1 ${theme.textSub}`}>
                    SYSTEM PERFORMANCE METRICS
                  </span>
                  
                  <div className="grid grid-cols-2 gap-3">
                    {/* Minimum Deposit */}
                    <div className={`${theme.bgCard} p-4 text-left transition-all duration-300`}>
                      <span className={`text-[7.5px] font-mono uppercase block tracking-wider font-extrabold ${theme.textSub}`}>MINIMUM DEPOSIT</span>
                      <span className={`text-base font-black font-mono block mt-1 ${theme.textLight}`}>$300</span>
                      <span className={`text-[7.5px] font-mono uppercase mt-0.5 block font-black ${theme.glowGreen}`}>(Mandatory)</span>
                    </div>

                    {/* Profit Share */}
                    <div className={`${theme.bgCard} p-4 text-left transition-all duration-300`}>
                      <span className={`text-[7.5px] font-mono uppercase block tracking-wider font-extrabold ${theme.textSub}`}>PROFIT SHARE</span>
                      <span className={`text-[12px] font-black font-sans block mt-1 leading-tight ${theme.glowGreen}`}>20% of Net Profit</span>
                      <span className="text-[7.5px] font-mono text-rose-500 uppercase mt-0.5 block font-black leading-normal">(Only on Withdrawal)</span>
                    </div>

                    {/* Proven Win Rate */}
                    <div className={`${theme.bgCard} p-4 text-left transition-all duration-300`}>
                      <span className={`text-[7.5px] font-mono uppercase block tracking-wider font-extrabold ${theme.textSub}`}>PROVEN WIN RATE</span>
                      <span className={`text-base font-black font-mono block mt-1 ${theme.glowGreen}`}>99.20%</span>
                      <span className={`text-[7.5px] font-mono uppercase mt-0.5 block font-black ${theme.textSub}`}>(Till Now)</span>
                    </div>

                    {/* Drawdowns Possible */}
                    <div className={`${theme.bgCard} p-4 text-left transition-all duration-300`}>
                      <span className={`text-[7.5px] font-mono uppercase block tracking-wider font-extrabold ${theme.textSub}`}>STRATEGY RISK</span>
                      <span className="text-[10px] font-black uppercase text-rose-500 block mt-1.5">Drawdowns Possible</span>
                      <span className={`text-[7.5px] font-mono uppercase mt-0.5 block leading-normal ${theme.textSub}`}>Grids open relative to cycles</span>
                    </div>
                  </div>
                </div>

                {/* 5. IMPORTANT NOTICE SECTION */}
                <div className="space-y-3">
                  <span className={`text-[8.5px] font-mono block uppercase font-bold tracking-widest pl-1 ${theme.textSub}`}>
                    SYSTEM DISCLOSURE & SAFEGUARDS
                  </span>

                  <div className={`p-4 border rounded-2xl relative overflow-hidden transition-all duration-300 ${
                    isDarkMode ? "bg-rose-950/15 border-rose-500/20" : "bg-rose-50/50 border-rose-300"
                  }`} id="mobile-notice-home">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-rose-500/5 rounded-full blur-2xl pointer-events-none" />
                    
                    <div className="flex items-center gap-2 mb-2 relative z-10">
                      <ShieldAlert size={14} className="text-rose-500 shrink-0" />
                      <h4 className="text-xs font-black uppercase tracking-tight text-rose-600 font-sans">
                        IMPORTANT: NO STOP LOSS
                      </h4>
                    </div>
                    
                    <div className="text-[10px] leading-relaxed relative z-10 space-y-1.5 font-sans text-left">
                      <p className={`font-semibold ${isDarkMode ? "text-neutral-200" : "text-neutral-850"}`}>
                        This algorithm does not use automatic stop loss.
                      </p>
                      <p className={isDarkMode ? "text-neutral-400" : "text-neutral-600"}>
                        You have to manage your trades as per your own risk appetite.
                      </p>
                      <p className={isDarkMode ? "text-neutral-400" : "text-neutral-600"}>
                        We will provide the lot size and all the setup details, but trade management is 100% your responsibility.
                      </p>
                    </div>
                  </div>
                </div>

                {/* FAST TAB ACTION CHANNELS */}
                <div className="grid grid-cols-2 gap-2.5 pt-1">
                  <button 
                    onClick={() => setActiveTab("plans")}
                    className={`${theme.bgCard} p-3 hover:opacity-85 text-left flex items-center justify-between group transition-all rounded-xl`}
                  >
                    <div>
                      <span className={`text-[9px] font-black uppercase tracking-tight block ${theme.textLight}`}>VIEW LICENSES</span>
                      <span className={`text-[7px] font-mono block ${theme.textSub}`}>Pricing from ₹6,499</span>
                    </div>
                    <ChevronRight size={12} className={theme.glowGreen} />
                  </button>

                  <button 
                    onClick={() => setActiveTab("control")}
                    className={`${theme.bgCard} p-3 hover:opacity-85 text-left flex items-center justify-between group transition-all rounded-xl`}
                  >
                    <div>
                      <span className={`text-[9px] font-black uppercase tracking-tight block ${theme.textLight}`}>HFT CONTROL</span>
                      <span className={`text-[7px] font-mono block ${theme.textSub}`}>Setup deposit & lot</span>
                    </div>
                    <ChevronRight size={12} className={theme.glowGreen} />
                  </button>
                </div>

                {/* COGNITIVE REGULATORY FOOTER DISCLAIMER */}
                <div className={`p-4 border mt-2 rounded-2xl select-text text-left transition-colors duration-500 ${theme.bgCard}`}>
                  <span className="text-[8px] font-mono text-rose-500 uppercase tracking-widest font-black block mb-2">
                    7. DISCLAIMER SECTION
                  </span>
                  <div className={`text-[9px] font-mono leading-relaxed space-y-1.5 p-3 rounded-xl ${
                    isDarkMode ? "bg-black/60 border border-neutral-900" : "bg-slate-50 border border-slate-200"
                  }`}>
                    <p>Trading in financial markets involves substantial risk.</p>
                    <p>Past performance is not guarantee of future results.</p>
                    <p>This service is for educational and informational purposes only.</p>
                    <p>We are not SEBI registered.</p>
                    <p className={`font-semibold border-t pt-1.5 mt-1.5 ${isDarkMode ? "text-neutral-300 border-neutral-900" : "text-neutral-950 border-slate-200"}`}>
                      Users are solely responsible for their profits, losses, and trading decisions.
                    </p>
                  </div>
                </div>

                {/* EMPTY VIEWPORT SPACER TO PREVENT BOTTOM NAV OVERLAPS */}
                <div className="h-16 shrink-0" />

              </motion.div>
            )}

            {/* TAB CONTENT: PLANS SECTION */}
            {activeTab === "plans" && (
              <motion.div
                key="plans"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.35 }}
                className="p-5 space-y-5 text-left"
              >
                <div className={`pb-2 border-b ${theme.borderLine} transition-colors duration-500`}>
                  <div className="flex items-center justify-between">
                    <div>
                      <span className={`text-[7.5px] font-mono tracking-wider block uppercase font-black ${theme.glowCyan}`}>
                        SELECT THE OPTIMAL SUITE
                      </span>
                      <h3 className={`text-lg font-black uppercase tracking-tight ${theme.textLight}`}>
                        VIP SUBSCRIPTION PLANS
                      </h3>
                    </div>
                    
                    {/* Mini Theme Switch */}
                    <button
                      onClick={() => setIsDarkMode(!isDarkMode)}
                      className={`p-1.5 rounded-lg border transition-all ${
                        isDarkMode ? "bg-neutral-900 border-neutral-800 text-amber-400" : "bg-white border-slate-300 text-indigo-600 shadow-xs"
                      }`}
                    >
                      {isDarkMode ? <Sun size={12} /> : <Moon size={12} />}
                    </button>
                  </div>
                </div>

                {/* CARD 1: FOR VANTAGE LINK USERS */}
                <div className={`${theme.bgCardActive} p-5 relative overflow-hidden rounded-2xl transition-all duration-300`} id="mobile-card-vantage">
                  <div className={`absolute top-0 right-0 px-2 py-0.5 border-l border-b rounded-bl-[10px] text-[7.5px] font-mono uppercase font-black ${
                    isDarkMode ? "bg-emerald-500/15 border-emerald-500/20 text-emerald-400" : "bg-emerald-100 border-emerald-250 text-emerald-700"
                  }`}>
                    AFFILIATE
                  </div>
                  
                  <span className={`text-[9px] font-mono tracking-widest uppercase font-black block ${theme.glowGreen}`}>
                    VANTAGE EXCHANGE PARTNER
                  </span>
                  <h4 className={`text-base font-black uppercase tracking-tight mt-1 ${theme.textLight}`}>
                    FOR VANTAGE LINK USERS
                  </h4>

                  <div className="my-4 flex items-baseline gap-2">
                    <span className={`text-3xl font-black font-mono ${theme.textLight}`}>₹6499</span>
                    <span className={`text-[9px] font-mono tracking-wider uppercase block ${theme.textSub}`}>One Time Payment</span>
                  </div>

                  <div className={`space-y-2 mb-5 border-t pt-3 text-xs leading-normal ${theme.borderLine}`}>
                    <div className="flex items-center gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                      <span className={theme.textDesc}>No Monthly Fee</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                      <span className={theme.textDesc}>No Hidden Charges</span>
                    </div>
                  </div>

                  {/* RESTYLED WHATSAPP CTA - NO ANIMATION, NO GLOW, PURE SOLID FOR ALL SCREENS */}
                  <a 
                    href="https://wa.me/919724808035?text=Hi%20I%20want%20to%20buy%20the%20Vantage%20Algo%20Trading%2520Plan"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full h-12 rounded-xl bg-[#25D366] text-white font-black text-xs font-mono tracking-widest uppercase flex items-center justify-center gap-2 transition duration-150 hover:bg-[#128C7E] active:bg-[#075E54] z-10 relative cursor-pointer shadow-md select-none text-center leading-none"
                  >
                    <MessageSquare size={14} className="text-white shrink-0" />
                    <span>Buy on WhatsApp</span>
                  </a>
                </div>

                {/* CARD 2: FOR NON VANTAGE LINK USERS */}
                <div className={`${theme.bgCardCyan} p-5 relative overflow-hidden rounded-2xl transition-all duration-300`} id="mobile-card-nonvantage">
                  <div className={`absolute top-0 right-0 px-2 py-0.5 border-l border-b rounded-bl-[10px] text-[7.5px] font-mono uppercase font-black ${
                    isDarkMode ? "bg-cyan-500/15 border-cyan-500/20 text-cyan-400" : "bg-cyan-100 border-cyan-250 text-cyan-700"
                  }`}>
                    INDEPENDENT
                  </div>
                  
                  <span className={`text-[9px] font-mono tracking-widest uppercase font-black block ${theme.glowCyan}`}>
                    INDEPENDENT EXCHANGE ROUTER
                  </span>
                  <h4 className={`text-base font-black uppercase tracking-tight mt-1 ${theme.textLight}`}>
                    FOR NON VANTAGE LINK USERS
                  </h4>

                  <div className="my-4 flex items-baseline gap-2">
                    <span className={`text-3xl font-black font-mono ${theme.textLight}`}>₹12999</span>
                    <span className={`text-[9px] font-mono tracking-wider uppercase block ${theme.textSub}`}>One Time Payment</span>
                  </div>

                  <div className={`space-y-2 mb-5 border-t pt-3 text-xs leading-normal ${theme.borderLine}`}>
                    <div className="flex items-center gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 shrink-0" />
                      <span className={theme.textDesc}>No Monthly Fee</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 shrink-0" />
                      <span className={theme.textDesc}>No Hidden Charges</span>
                    </div>
                  </div>

                  {/* RESTYLED WHATSAPP CTA - NO ANIMATION, NO GLOW, PURE SOLID FOR ALL SCREENS */}
                  <a 
                    href="https://wa.me/919724808035?text=Hi%20I%20want%20to%20buy%20the%20Non-Vantage%20Algo%20Trading%20Plan"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full h-12 rounded-xl bg-[#25D366] text-white font-black text-xs font-mono tracking-widest uppercase flex items-center justify-center gap-2 transition duration-150 hover:bg-[#128C7E] active:bg-[#075E54] z-10 relative cursor-pointer shadow-md select-none text-center leading-none"
                  >
                    <MessageSquare size={14} className="text-white shrink-0" />
                    <span>Buy on WhatsApp</span>
                  </a>
                </div>

                {/* EMPTY VIEWPORT SPACER */}
                <div className="h-16 shrink-0" />

              </motion.div>
            )}

            {/* TAB CONTENT: FEATURES SECTION */}
            {activeTab === "features" && (
              <motion.div
                key="features"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.35 }}
                className="p-5 space-y-5 text-left"
              >
                <div className={`pb-2 border-b ${theme.borderLine} transition-colors duration-500`}>
                  <div className="flex items-center justify-between">
                    <div>
                      <span className={`text-[7.5px] font-mono tracking-wider block uppercase font-black ${theme.glowCyan}`}>
                        SYSTEM CAPABILITIES MATRIX
                      </span>
                      <h3 className={`text-lg font-black uppercase tracking-tight ${theme.textLight}`}>
                        FEATURES & CORE SPECS
                      </h3>
                    </div>
                    
                    {/* Mini Theme Switch */}
                    <button
                      onClick={() => setIsDarkMode(!isDarkMode)}
                      className={`p-1.5 rounded-lg border transition-all ${
                        isDarkMode ? "bg-neutral-900 border-neutral-800 text-amber-400" : "bg-white border-slate-300 text-indigo-600 shadow-xs"
                      }`}
                    >
                      {isDarkMode ? <Sun size={12} /> : <Moon size={12} />}
                    </button>
                  </div>
                </div>

                {/* THE MINI SWIPE CARDS (VERTICAL MOBILE STACK) */}
                <div className="space-y-4">
                  
                  {/* Advanced Technology Card */}
                  <div className={`${theme.bgCard} p-4 relative overflow-hidden transition-all duration-300`}>
                    <div className="absolute top-0 left-0 w-1.5 h-full bg-emerald-500" />
                    <h4 className={`text-xs font-black uppercase tracking-tight flex items-center gap-1.5 pl-2 ${theme.textLight}`}>
                      <Cpu size={12} className={theme.glowGreen} />
                      Advanced Technology
                    </h4>
                    <p className={`text-[10px] mt-1 font-sans leading-relaxed pl-2 ${theme.textDesc}`}>
                      Leverages lightning-fast Singapore cloud structures to map spot metrics dynamically within millisecond ratios.
                    </p>
                  </div>

                  {/* Disciplined Execution Card */}
                  <div className={`${theme.bgCard} p-4 relative overflow-hidden transition-all duration-300`}>
                    <div className="absolute top-0 left-0 w-1.5 h-full bg-cyan-500" />
                    <h4 className={`text-xs font-black uppercase tracking-tight flex items-center gap-1.5 pl-2 ${theme.textLight}`}>
                      <Activity size={12} className={theme.glowCyan} />
                      Disciplined Execution
                    </h4>
                    <p className={`text-[10px] mt-1 font-sans leading-relaxed pl-2 ${theme.textDesc}`}>
                      Completely eliminates human hesitation, taking precision high priority layout levels without variance or greed.
                    </p>
                  </div>

                  {/* Proven Performance Card */}
                  <div className={`${theme.bgCard} p-4 relative overflow-hidden transition-all duration-300`}>
                    <div className="absolute top-0 left-0 w-1.5 h-full bg-[#D4AF37]" />
                    <h4 className={`text-xs font-black uppercase tracking-tight flex items-center gap-1.5 pl-2 ${theme.textLight}`}>
                      <TrendingUp size={12} className={theme.glowAmber} />
                      Proven Performance
                    </h4>
                    <p className={`text-[10px] mt-1 font-sans leading-relaxed pl-2 ${theme.textDesc}`}>
                      Backed by intensive high frequency datasets, certifying optimized drawdown parameters inside real conditions.
                    </p>
                  </div>

                </div>

                {/* WHAT YOU WILL GET GRID IN LAYOUT DESIGNS */}
                <div className="space-y-3">
                  <span className={`text-[8px] font-mono block uppercase font-bold tracking-widest pl-1 ${theme.textSub}`}>
                    DELIVERY SPECIFICATIONS MATRIX
                  </span>

                  <div className="grid grid-cols-2 gap-2.5">
                    {[
                      { t: "High Probability Algo Strategy", d: "Breakout Parameters" },
                      { t: "Accurate Sell Signals", d: "Locked Supplies" },
                      { t: "Optimized Lot Size Guidance", d: "Equity Limits Routing" },
                      { t: "Regular Updates & Support", d: "Continuous Upgrades" },
                      { t: "Works in All Conditions", d: "High Elasticity Engine" },
                      { t: "No Martingale No Hedging", d: "Isolate Static Exposure" },
                      { t: "Low Drawdown Strategy", d: "Balance Guard Covenants" },
                      { t: "Tested & Proven Results", d: "Log Audit trails verified" }
                    ].map((item, idx) => (
                      <div key={idx} className={`${theme.bgCard} p-3.5 flex flex-col justify-between rounded-xl relative transition-all`}>
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mb-2 shrink-0" />
                        <div>
                          <span className={`text-[9px] font-black uppercase tracking-tight block leading-tight ${theme.textLight}`}>{item.t}</span>
                          <span className={`text-[7.5px] font-mono block leading-none mt-1 uppercase ${theme.textSub}`}>{item.d}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* EMPTY VIEWPORT SPACER */}
                <div className="h-16 shrink-0" />

              </motion.div>
            )}

            {/* TAB CONTENT: ADVISOR TAB (INTERACTIVE CONSOLE CHATBOT) */}
            {activeTab === "advisor" && (
              <motion.div
                key="advisor"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.35 }}
                className="p-5 space-y-4 text-left flex flex-col h-[670px]"
              >
                <div className={`pb-2 border-b ${theme.borderLine} transition-colors duration-500 shrink-0`}>
                  <div className="flex items-center justify-between">
                    <div>
                      <span className={`text-[7.5px] font-mono tracking-wider block uppercase font-black ${theme.glowGreen}`}>
                        KORE INTERPRETIVE NLP SYSTEM
                      </span>
                      <h3 className={`text-lg font-black uppercase tracking-tight ${theme.textLight}`}>
                        AI QUANT ADVISOR
                      </h3>
                    </div>
                    
                    {/* Theme Switch */}
                    <button
                      onClick={() => setIsDarkMode(!isDarkMode)}
                      className={`p-1.5 rounded-lg border transition-all ${
                        isDarkMode ? "bg-neutral-900 border-neutral-800 text-amber-400" : "bg-white border-slate-300 text-indigo-600 shadow-xs"
                      }`}
                    >
                      {isDarkMode ? <Sun size={12} /> : <Moon size={12} />}
                    </button>
                  </div>
                </div>

                {/* Simulated AI Assistant Viewport */}
                <div className={`flex-1 rounded-xl p-3.5 space-y-3 overflow-y-auto no-scrollbar font-mono text-[9.5px] leading-relaxed flex flex-col ${
                  isDarkMode ? "bg-neutral-950 border border-neutral-900" : "bg-white border border-slate-200 shadow-inner"
                }`}>
                  {chatMessages.map((msg, idx) => (
                    <div 
                      key={idx} 
                      className={`p-2.5 rounded-xl border max-w-[85%] ${
                        msg.role === "model" 
                          ? isDarkMode 
                            ? "bg-neutral-900/60 border-neutral-800 text-neutral-200 self-start" 
                            : "bg-slate-50 border-slate-200 text-slate-805 text-slate-800 self-start shadow-xs"
                          : isDarkMode
                            ? "bg-emerald-950/40 border-emerald-900/50 text-emerald-300 self-end"
                            : "bg-emerald-55 bg-emerald-50 border-emerald-200 text-emerald-800 self-end shadow-xs"
                      }`}
                    >
                      <span className={`block font-black text-[7.5px] mb-1 tracking-wider uppercase ${
                        msg.role === "model" ? theme.glowGreen : "text-emerald-500"
                      }`}>
                        {msg.role === "model" ? "KORE QUANT BOT >" : "USER TRANSACTIONAL QUERY >"}
                      </span>
                      <div className="whitespace-pre-wrap">{msg.content}</div>
                    </div>
                  ))}

                  {isChatLoading && (
                    <div className={`p-2.5 rounded-xl border max-w-[85%] self-start animate-pulse ${
                      isDarkMode ? "bg-neutral-900/60 border-neutral-800 text-neutral-400" : "bg-slate-50 border-slate-200 text-slate-500"
                    }`}>
                      <span className={`block font-black text-[7.5px] mb-1 tracking-wider uppercase ${theme.glowGreen}`}>
                        KORE QUANT BOT &gt;
                      </span>
                      Connecting to singapore high frequency nodes...
                    </div>
                  )}

                  <div ref={chatEndRef} />
                </div>

                {/* Quick suggestions */}
                <div className="flex flex-col gap-2 shrink-0">
                  <span className={`text-[7.5px] font-mono tracking-wider block uppercase font-black ${theme.textSub}`}>
                    QUICK TELEMETRY TOPICS
                  </span>
                  
                  <div className="grid grid-cols-3 gap-1.5">
                    <button 
                      onClick={() => handleSendMessage("Tell me about the required Setup Parameters for standard HFT")}
                      disabled={isChatLoading}
                      className={`p-2 border rounded-lg hover:opacity-85 active:opacity-75 cursor-pointer text-[8.5px] font-mono font-bold text-left transition-all ${
                        isDarkMode ? "bg-neutral-900/40 border-neutral-850 text-neutral-300" : "bg-slate-50 border-slate-200 text-slate-700 shadow-xs"
                      }`}
                    >
                      Setup Specs
                    </button>

                    <button 
                      onClick={() => handleSendMessage("What are the Backtested Win Rates of the gold grid model?")}
                      disabled={isChatLoading}
                      className={`p-2 border rounded-lg hover:opacity-85 active:opacity-75 cursor-pointer text-[8.5px] font-mono font-bold text-left transition-all ${
                        isDarkMode ? "bg-neutral-900/40 border-neutral-850 text-neutral-300" : "bg-slate-50 border-slate-200 text-slate-700 shadow-xs"
                      }`}
                    >
                      Win Rates
                    </button>

                    <button 
                      onClick={() => handleSendMessage("Disclose the exact Risk and No Stop Loss metrics")}
                      disabled={isChatLoading}
                      className={`p-2 border rounded-lg hover:opacity-85 active:opacity-75 cursor-pointer text-[8.5px] font-mono font-bold text-left transition-all ${
                        isDarkMode ? "bg-neutral-900/40 border-neutral-850 text-rose-500" : "bg-slate-50 border-slate-200 text-rose-600 shadow-xs"
                      }`}
                    >
                      Stop Loss Info
                    </button>
                  </div>
                </div>

                <form 
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleSendMessage(chatInputValue);
                  }}
                  className="flex items-center gap-2 shrink-0"
                >
                  <input 
                    type="text" 
                    value={chatInputValue}
                    onChange={(e) => setChatInputValue(e.target.value)}
                    placeholder={isChatLoading ? "Generating portfolio answers..." : "Ask SV Algo engine..."} 
                    disabled={isChatLoading}
                    className={`flex-1 border rounded-xl px-3 py-2.5 text-[9.5px] font-mono focus:outline-none focus:ring-1 ${
                      isDarkMode 
                        ? "bg-neutral-950 border-neutral-900 text-white focus:ring-emerald-500" 
                        : "bg-white border-slate-300 text-slate-800 focus:ring-emerald-600"
                    }`}
                  />
                  <button 
                    type="submit"
                    disabled={isChatLoading || !chatInputValue.trim()}
                    className={`p-2.5 rounded-xl border shrink-0 cursor-pointer transition-all ${
                      isChatLoading || !chatInputValue.trim()
                        ? isDarkMode 
                          ? "bg-neutral-900 border-neutral-800 text-neutral-500" 
                          : "bg-slate-100 border-slate-200 text-slate-400"
                        : "bg-emerald-500 border-emerald-600 text-white hover:bg-emerald-600 animate-pulse"
                    }`}
                  >
                    <Send size={12} />
                  </button>
                </form>
              </motion.div>
            )}

            {/* TAB CONTENT: CONTROL TAB (ACTIVE ENGAGEMENT PILOT COCKPIT) */}
            {activeTab === "control" && (
              <motion.div
                key="control"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.35 }}
                className="p-5 space-y-4 text-left"
              >
                <div className={`pb-2 border-b ${theme.borderLine} transition-colors duration-500`}>
                  <div className="flex items-center justify-between">
                    <div>
                      <span className={`text-[7.5px] font-mono tracking-wider block uppercase font-black ${theme.glowGreen}`}>
                        SECURE CONSOLE GATEWAY
                      </span>
                      <h3 className={`text-lg font-black uppercase tracking-tight ${theme.textLight}`}>
                        HFT CONTROL PANEL
                      </h3>
                    </div>
                    
                    {/* Theme Switch */}
                    <button
                      onClick={() => setIsDarkMode(!isDarkMode)}
                      className={`p-1.5 rounded-lg border transition-all ${
                        isDarkMode ? "bg-neutral-900 border-neutral-800 text-amber-400" : "bg-white border-slate-300 text-indigo-600 shadow-xs"
                      }`}
                    >
                      {isDarkMode ? <Sun size={12} /> : <Moon size={12} />}
                    </button>
                  </div>
                </div>

                {/* THE TOGGLE BUTTON FOR GRID */}
                <div className={`${theme.bgCard} p-4 flex items-center justify-between transition-colors duration-300`}>
                  <div>
                    <h4 className={`text-xs font-black uppercase tracking-tight ${theme.textLight}`}>GRID TELEMETRY RUNNER</h4>
                    <span className={`text-[7.5px] font-mono uppercase mt-0.5 block ${theme.textSub}`}>STATUS: {isAlgoArmed ? "ACTIVE" : "ARMED STANDBY"}</span>
                  </div>

                  {/* High Quality toggle switch */}
                  <button 
                    onClick={() => setIsAlgoArmed(!isAlgoArmed)}
                    className={`w-12 h-6.5 rounded-full p-0.5 cursor-pointer transition-colors duration-200 flex items-center ${
                      isAlgoArmed ? "bg-emerald-500" : isDarkMode ? "bg-neutral-800 border border-neutral-700" : "bg-slate-200 border border-slate-350"
                    }`}
                  >
                    <div className={`w-5.5 h-5.5 bg-white rounded-full shadow transition-transform ${isAlgoArmed ? "translate-x-5.5" : "translate-x-0"}`} />
                  </button>
                </div>

                {/* STATS PANEL COCKPIT */}
                <div className="grid grid-cols-2 gap-3">
                  
                  {/* Min Deposit stat */}
                  <div className={`${theme.bgCard} p-3.5 transition-colors duration-300`}>
                    <span className={`text-[7.5px] font-mono uppercase tracking-wider block leading-none mb-1.5 ${theme.textSub}`}>Min Deposit</span>
                    <span className={`text-sm font-black font-mono block ${theme.textLight}`}>$300</span>
                    <span className={`text-[7px] uppercase font-mono block mt-1 tracking-wider ${theme.glowGreen}`}>MANDATORY SECTOR</span>
                  </div>

                  {/* Win rate stat */}
                  <div className={`${theme.bgCard} p-3.5 transition-colors duration-300`}>
                    <span className={`text-[7.5px] font-mono uppercase tracking-wider block leading-none mb-1.5 ${theme.textSub}`}>Win Rate</span>
                    <span className={`text-sm font-black font-mono block ${theme.glowGreen}`}>99.20%</span>
                    <span className={`text-[7px] uppercase font-mono block mt-1 tracking-wider ${theme.textSub}`}>HISTORIC TRACK</span>
                  </div>

                  {/* Share rate stat */}
                  <div className={`${theme.bgCard} p-3.5 transition-colors duration-300`}>
                    <span className={`text-[7.5px] font-mono uppercase tracking-wider block leading-none mb-1.5 ${theme.textSub}`}>Profit Share</span>
                    <span className={`text-sm font-black font-mono block ${theme.glowGreen}`}>20%</span>
                    <span className={`text-[7px] uppercase font-mono block mt-1 tracking-wider text-rose-500`}>WITHDRAWAL ONLY</span>
                  </div>

                  {/* Drawdown possible */}
                  <div className={`${theme.bgCard} p-3.5 transition-colors duration-300`}>
                    <span className={`text-[7.5px] font-mono uppercase tracking-wider block leading-none mb-1.5 ${theme.textSub}`}>Risk Volatility</span>
                    <span className="text-[10px] font-black font-mono text-rose-550 text-rose-500 uppercase block mt-1">Possible</span>
                    <span className={`text-[7.5px] uppercase font-mono block mt-1 tracking-wider ${theme.textSub}`}>NO CLOSED HEDGES</span>
                  </div>

                </div>

                {/* EXHAUSTIVE DISCLOSURES BOX */}
                <div className={`p-4 border rounded-2xl relative overflow-hidden transition-all duration-300 ${
                  isDarkMode ? "bg-rose-950/15 border-rose-500/20" : "bg-rose-50/50 border-rose-300"
                }`}>
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-rose-500/5 rounded-full blur-2xl pointer-events-none" />
                  
                  <div className="flex items-center gap-2 mb-2">
                    <AlertTriangle size={14} className="text-rose-500 shrink-0" />
                    <h5 className="text-xs font-black uppercase tracking-tight text-rose-600 font-sans">
                      IMPORTANT: NO STOP LOSS
                    </h5>
                  </div>
                  
                  <p className={`text-[9.5px] leading-relaxed font-sans ${isDarkMode ? "text-neutral-300" : "text-slate-800"}`}>
                    This algorithm does not use automatic stop loss. You have to manage your trades as per your own risk appetite. We will provide the lot size and setup, but management is 100% your responsibility.
                  </p>
                </div>

                {/* REAL-TIME CONSOLE TELEMETRY */}
                <div className={`${theme.bgCard} p-4 text-left font-mono transition-colors duration-500`}>
                  <div className={`flex justify-between items-center pb-2 border-b mb-2.5 text-[8px] ${theme.borderLine}`}>
                    <span className={`font-black uppercase tracking-widest flex items-center gap-1 ${theme.glowAmber}`}>
                      🛰️ SESSION TELEMETRY CONSOLE
                    </span>
                    <span className={`${theme.glowGreen} font-bold uppercase block animate-pulse`}>• LIVE</span>
                  </div>
                  
                  <div className={`space-y-1 text-[8.5px] ${theme.textMuted}`}>
                    <div>&gt; Bridge: VantageMarkets Singapore node authorized.</div>
                    <div>&gt; Live HFT session profits: <span className={`${theme.glowGreen} font-bold`}>${hftProfit.toFixed(2)} USD</span></div>
                    <div>&gt; Safety lot recommendation is locked at 0.01 standard.</div>
                  </div>
                </div>

                {/* EMPTY SPACER */}
                <div className="h-16 shrink-0" />

              </motion.div>
            )}

          </AnimatePresence>

        </div>

        {/* STICKY BOTTOM MOBILE MENU BUTTONS */}
        <div className={`absolute bottom-0 inset-x-0 h-20 px-6 flex items-center justify-between z-50 transition-all duration-300 ${theme.navBg}`}>
          
          {/* Menu Item 1: Home */}
          <button 
            onClick={() => setActiveTab("home")}
            className="flex flex-col items-center gap-1.5 transition duration-200 cursor-pointer focus:outline-none"
            type="button"
          >
            <Home size={15} className={`transition duration-300 ${activeTab === "home" ? "text-emerald-500 drop-shadow-[0_0_8px_rgba(16,185,129,0.5)]" : isDarkMode ? "text-neutral-500" : "text-slate-400"}`} />
            <span className={`text-[8.5px] font-mono tracking-wider font-extrabold uppercase ${activeTab === "home" ? "text-emerald-500" : isDarkMode ? "text-neutral-500" : "text-slate-400"}`}>Home</span>
          </button>

          {/* Menu Item 2: Plans */}
          <button 
            onClick={() => setActiveTab("plans")}
            className="flex flex-col items-center gap-1.5 transition duration-200 cursor-pointer focus:outline-none"
            type="button"
          >
            <DollarSign size={15} className={`transition duration-300 ${activeTab === "plans" ? "text-emerald-500 drop-shadow-[0_0_8px_rgba(16,185,129,0.5)]" : isDarkMode ? "text-neutral-500" : "text-slate-400"}`} />
            <span className={`text-[8.5px] font-mono tracking-wider font-extrabold uppercase ${activeTab === "plans" ? "text-emerald-500" : isDarkMode ? "text-neutral-500" : "text-slate-400"}`}>Plans</span>
          </button>

          {/* Menu Item 3: Features */}
          <button 
            onClick={() => setActiveTab("features")}
            className="flex flex-col items-center gap-1.5 transition duration-200 cursor-pointer focus:outline-none"
            type="button"
          >
            <Layers size={15} className={`transition duration-300 ${activeTab === "features" ? "text-emerald-500 drop-shadow-[0_0_8px_rgba(16,185,129,0.5)]" : isDarkMode ? "text-neutral-500" : "text-slate-400"}`} />
            <span className={`text-[8.5px] font-mono tracking-wider font-extrabold uppercase ${activeTab === "features" ? "text-emerald-500" : isDarkMode ? "text-neutral-500" : "text-slate-400"}`}>Features</span>
          </button>

          {/* Menu Item 4: Advisor */}
          <button 
            onClick={() => setActiveTab("advisor")}
            className="flex flex-col items-center gap-1.5 transition duration-200 cursor-pointer focus:outline-none"
            type="button"
          >
            <Cpu size={15} className={`transition duration-300 ${activeTab === "advisor" ? "text-emerald-500 drop-shadow-[0_0_8px_rgba(16,185,129,0.5)]" : isDarkMode ? "text-neutral-500" : "text-slate-400"}`} />
            <span className={`text-[8.5px] font-mono tracking-wider font-extrabold uppercase ${activeTab === "advisor" ? "text-emerald-500" : isDarkMode ? "text-neutral-500" : "text-slate-400"}`}>Advisor</span>
          </button>

          {/* Menu Item 5: Control */}
          <button 
            onClick={() => setActiveTab("control")}
            className="flex flex-col items-center gap-1.5 transition duration-200 cursor-pointer focus:outline-none"
            type="button"
          >
            <Sliders size={15} className={`transition duration-300 ${activeTab === "control" ? "text-emerald-500 drop-shadow-[0_0_8px_rgba(16,185,129,0.5)]" : isDarkMode ? "text-neutral-500" : "text-slate-400"}`} />
            <span className={`text-[8.5px] font-mono tracking-wider font-extrabold uppercase ${activeTab === "control" ? "text-emerald-500" : isDarkMode ? "text-neutral-500" : "text-slate-400"}`}>Control</span>
          </button>

        </div>

      </div>

    </div>
  );
}
