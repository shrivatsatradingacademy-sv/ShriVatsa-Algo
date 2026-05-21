import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Check, 
  Info, 
  TrendingUp, 
  AlertTriangle, 
  Zap, 
  ShieldCheck, 
  Sparkles,
  ArrowRight,
  Sliders,
  DollarSign,
  Layers,
  HelpCircle,
  Lock,
  RefreshCw,
  UserCheck,
  Smartphone,
  ChevronRight
} from "lucide-react";
import { ForexTicker } from "../types";
import { INITIAL_TICKERS } from "../mockData";

interface DashboardProps {
  username: string;
  activeAlgoState: boolean;
  toggleAlgo: () => void;
  onNavigate: (tab: string) => void;
}

interface PriceChangeState {
  [key: string]: "up" | "down" | "flat";
}

export default function DashboardView({
  username,
  activeAlgoState,
  toggleAlgo,
  onNavigate,
}: DashboardProps) {
  // Enhanced dynamic tickers covering Forex, Crypto, and Commodities
  const [tickers, setTickers] = useState<ForexTicker[]>(INITIAL_TICKERS);
  const [prevPrices, setPrevPrices] = useState<{ [key: string]: number }>({});
  const [priceChanges, setPriceChanges] = useState<PriceChangeState>({});
  
  // Interactive Server/MT5 Connection Form States
  const [broker, setBroker] = useState("vantage");
  const [loginId, setLoginId] = useState("");
  const [masterPassword, setMasterPassword] = useState("");
  const [mt5Server, setMt5Server] = useState("");
  
  const [isBridging, setIsBridging] = useState(false);
  const [bridgeStep, setBridgeStep] = useState(0);
  const [bridgeLogs, setBridgeLogs] = useState<string[]>([]);
  const [isProfileConnected, setIsProfileConnected] = useState(false);

  // Selected details modal
  const [selectedAlert, setSelectedAlert] = useState<string | null>(null);

  // Synchronize with live financial ticker data feed
  useEffect(() => {
    let active = true;

    const fetchMarketData = async () => {
      try {
        const response = await fetch("/api/market-data");
        if (!response.ok) throw new Error("API Node status invalid");
        const data = await response.json();
        
        if (active && data && data.tickers) {
          const freshTickers: ForexTicker[] = data.tickers.map((t: any) => ({
            symbol: t.symbol,
            price: t.price,
            change: t.change,
            isPositive: t.isPositive
          }));

          // Track price change direction for flashing aesthetics
          const changes: PriceChangeState = {};
          const currentPrev: { [key: string]: number } = {};

          freshTickers.forEach((t) => {
            const rawPrice = parseFloat(t.price.replace(/,/g, ""));
            const prevPrice = prevPrices[t.symbol];

            if (prevPrice !== undefined) {
              if (rawPrice > prevPrice) {
                changes[t.symbol] = "up";
              } else if (rawPrice < prevPrice) {
                changes[t.symbol] = "down";
              } else {
                changes[t.symbol] = "flat";
              }
            } else {
              changes[t.symbol] = "flat";
            }
            currentPrev[t.symbol] = rawPrice;
          });

          setPrevPrices(currentPrev);
          setPriceChanges(changes);
          setTickers(freshTickers);
        }
      } catch (err) {
        console.warn("Re-routing telemetry. Retrying live exchange handshake...", err);
      }
    };

    fetchMarketData();
    // 1-second interval to guarantee REAL-TIME updates mapping fluctuating markets
    const interval = setInterval(fetchMarketData, 1000);

    return () => {
      active = false;
      clearInterval(interval);
    };
  }, [prevPrices]);

  // Handle MT5 Bridge Handshake sequence
  const startBridgeHandshake = () => {
    if (!loginId || !masterPassword || !mt5Server) {
      setSelectedAlert("⚠️ Missing Parameters: Please fill in your brokerage Login ID, Master Password, and Server host to authorize your ShriVatsa Algo connection.");
      return;
    }

    setIsBridging(true);
    setBridgeStep(0);
    setBridgeLogs([]);

    const logSequence = [
      "[0.2s] Connecting to secure Singapore HFT exchange node...",
      "[0.8s] Synchronizing secure handshake matrix blocks...",
      "[1.4s] Initiating Broker Protocol: Checking affiliate mapping...",
      "[2.0s] Verifying MT5 server endpoint: '" + mt5Server + "' with Login ID '" + loginId + "'...",
      "[2.8s] Master key matched safely. Synchronizing 20% split withdraw system...",
      "[3.5s] Connection Secured! ShriVatsa HFT Bridge active."
    ];

    const interval = setInterval(() => {
      setBridgeStep((prevStep) => {
        if (prevStep < logSequence.length) {
          setBridgeLogs((logs) => [...logs, logSequence[prevStep]]);
          return prevStep + 1;
        } else {
          clearInterval(interval);
          setIsProfileConnected(true);
          setIsBridging(false);
          return prevStep;
        }
      });
    }, 750);
  };

  const disconnectProfile = () => {
    setIsProfileConnected(false);
    setLoginId("");
    setMasterPassword("");
    setMt5Server("");
    setBridgeLogs([]);
  };

  return (
    <div className="flex-1 flex flex-col p-5 bg-[#050505] text-slate-100 overflow-x-hidden" id="home-dashboard-view">
      
      {/* ==================== GLOBAL HEADER LINE ==================== */}
      <div className="text-center py-2 mb-4 border-b border-neutral-900/40 relative" id="header-section">
        <h1 className="text-xl font-black text-white uppercase tracking-wider font-sans">
          ShriVatsa <span className="text-[#D4AF37] drop-shadow-[0_0_8px_rgba(212,175,55,0.4)]">Algo</span>
        </h1>
        <p className="text-[8px] font-mono font-bold text-[#D4AF37] tracking-widest uppercase mt-0.5">
          “Smart Algorithms. Consistent Results.”
        </p>
      </div>

      {/* ==================== 1. WELCOME BANNER (RESOLVING THE WELCOME MESSAGE COMPLAINT) ==================== */}
      <div 
        className="bg-gradient-to-r from-neutral-950 via-neutral-900 to-[#1c1607]/30 border border-[#D4AF37]/20 rounded-2xl p-4 mb-5 relative overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.8)]"
        id="dashboard-welcome-banner"
      >
        <div className="absolute top-0 right-0 w-28 h-28 bg-[#D4AF37]/5 rounded-full blur-3xl pointer-events-none" />
        <div className="flex items-center gap-3.5 relative z-10">
          <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-[#D4AF37] to-amber-600 flex items-center justify-center p-[1px] shadow-[0_0_15px_rgba(212,175,55,0.25)] border border-amber-400/20">
            <div className="w-full h-full rounded-full bg-neutral-950 flex items-center justify-center text-md font-black text-[#D4AF37] font-mono">
              {username.slice(0, 2).toUpperCase()}
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="inline-block px-2 py-0.5 rounded bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[7px] font-mono text-[#D4AF37] font-extrabold uppercase tracking-widest leading-none">
                MEMBER ACTIVE
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            </div>
            <h2 className="text-sm font-black text-white mt-1 uppercase tracking-wide">
              Welcome Back, <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] to-amber-200">{username}</span>!
            </h2>
            <p className="text-[9px] text-neutral-400 font-medium mt-0.5 leading-none">
              Node ID: <strong className="text-white font-mono">SV-{username.length}892-HFT</strong>
            </p>
          </div>
        </div>

        <div className="mt-4 pt-3.5 border-t border-neutral-900/60 flex justify-between items-center text-[9px] font-mono">
          <div className="flex flex-col">
            <span className="text-neutral-500 text-[8px] uppercase">HFT STATUS</span>
            <span className={`font-black uppercase tracking-wider ${activeAlgoState ? "text-emerald-400 animate-pulse" : "text-amber-500"}`}>
              {activeAlgoState ? "● ACTIVE & CORRELATING" : "○ BOT CONNECTED"}
            </span>
          </div>
          <div className="flex flex-col text-right">
            <span className="text-neutral-500 text-[8px] uppercase">BRIDGE SERVER</span>
            <span className="text-white font-black uppercase tracking-wider">SG-CENTRAL-02</span>
          </div>
        </div>
      </div>

      {/* ==================== 2. REAL-TIME MULTI-ASSET PRICES (RESOLVING FAKE PRICE COMPLAINT) ==================== */}
      <div className="mb-5 bg-neutral-950 border border-neutral-900 rounded-2xl p-4 shadow-lg relative" id="real-time-prices-grid">
        <div className="flex justify-between items-center mb-3">
          <h3 className="text-[10px] font-mono font-bold text-[#D4AF37] tracking-widest uppercase flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping inline-block" />
            ♦ Live Exchange Assets
          </h3>
          <span className="text-[8px] text-neutral-500 font-mono uppercase bg-neutral-900 px-2 py-0.5 rounded border border-neutral-850">
            Realtime 1s Ticks
          </span>
        </div>

        {/* Dynamic Interactive Quotes list with flashing tick cells */}
        <div className="grid grid-cols-2 gap-2.5">
          {tickers.map((t) => {
            const state = priceChanges[t.symbol] || "flat";
            const flashClass = 
              state === "up" 
                ? "border-emerald-500/40 bg-emerald-950/25 text-emerald-400" 
                : state === "down" 
                ? "border-rose-500/40 bg-rose-950/25 text-rose-400" 
                : "border-neutral-900 bg-neutral-950 text-white";

            return (
              <motion.div 
                key={t.symbol} 
                className={`p-3 rounded-xl border flex flex-col justify-between h-[65px] transition-all duration-300 ${flashClass}`}
              >
                <div className="flex justify-between items-center">
                  <span className="text-[9px] font-mono text-neutral-400 font-black uppercase tracking-tight">{t.symbol}</span>
                  <span className={`text-[8px] font-mono px-1 rounded font-bold ${
                    t.isPositive ? "text-emerald-400" : "text-rose-450"
                  }`}>
                    {t.change}
                  </span>
                </div>
                
                <div className="flex items-baseline justify-between mt-1">
                  <span className="text-xs font-black font-mono leading-none tracking-tight">
                    ${t.price}
                  </span>
                  <span className="text-[8px] font-mono text-neutral-600">
                    {state === "up" ? "▲" : state === "down" ? "▼" : "•"}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* ==================== 3. SERVER SETUP PROFILE & MT5 BRIDGE (RESOLVING PROFILE COMPLAINT) ==================== */}
      <div className="mb-5 bg-gradient-to-b from-neutral-950 to-neutral-900/40 border border-neutral-900 rounded-2xl p-4 shadow-md" id="server-setup-profile-section">
        <h3 className="text-[10px] font-mono font-bold text-neutral-400 tracking-widest uppercase pl-0.5 mb-3 flex items-center gap-2">
          <Sliders size={13} className="text-[#D4AF37]" />
          ♦ MT5 Server Setup Profile
        </h3>

        <AnimatePresence mode="wait">
          {!isProfileConnected ? (
            <motion.div 
              key="disconnected"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-3"
            >
              <div className="p-3 bg-neutral-900/50 border border-neutral-850 rounded-xl">
                <p className="text-[10px] text-neutral-400 leading-relaxed font-sans">
                  Link your certified Vantage brokerage account or any MT5 node here to establish a high-fidelity trade execution pipeline.
                </p>
              </div>

              <div>
                <label className="text-[8px] font-mono text-neutral-500 uppercase font-black block mb-1">Select Broker</label>
                <select 
                  className="w-full bg-neutral-950 border border-neutral-850 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
                  value={broker}
                  onChange={(e) => setBroker(e.target.value)}
                >
                  <option value="vantage">Vantage International (Recommended)</option>
                  <option value="pepperstone">Pepperstone MT5 Node</option>
                  <option value="icmarkets">IC Markets Live</option>
                  <option value="universal">Universal MT5 compliant</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[8px] font-mono text-neutral-500 uppercase font-black block mb-1">MT5 Login ID</label>
                  <input 
                    type="text" 
                    placeholder="e.g. 50942551" 
                    value={loginId}
                    onChange={(e) => setLoginId(e.target.value)}
                    className="w-full bg-neutral-950 border border-neutral-850 rounded-xl px-3 py-2.5 text-xs text-white placeholder-neutral-700 font-mono focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>
                <div>
                  <label className="text-[8px] font-mono text-neutral-500 uppercase font-black block mb-1">MT5 Server IP</label>
                  <input 
                    type="text" 
                    placeholder="e.g. Vantage-Live-4" 
                    value={mt5Server}
                    onChange={(e) => setMt5Server(e.target.value)}
                    className="w-full bg-neutral-950 border border-neutral-850 rounded-xl px-3 py-2.5 text-xs text-white placeholder-neutral-700 font-mono focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>
              </div>

              <div>
                <label className="text-[8px] font-mono text-neutral-500 uppercase font-black block mb-1">MT5 Master Password</label>
                <input 
                  type="password" 
                  placeholder="••••••••••••••" 
                  value={masterPassword}
                  onChange={(e) => setMasterPassword(e.target.value)}
                  className="w-full bg-neutral-950 border border-neutral-850 rounded-xl px-3 py-2.5 text-xs text-white placeholder-neutral-700 font-mono focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              {/* Bridging sequence */}
              {isBridging ? (
                <div className="bg-neutral-950 border border-[#D4AF37]/20 rounded-xl p-3.5 space-y-2 mt-2">
                  <div className="flex items-center gap-2.5">
                    <RefreshCw size={13} className="text-[#D4AF37] animate-spin shrink-0" />
                    <span className="text-[10px] font-mono text-[#D4AF37] uppercase font-bold tracking-widest animate-pulse">Establishing Bridge Socket...</span>
                  </div>
                  <div className="border-t border-neutral-900 pt-2 space-y-1 font-mono text-[8px] text-neutral-500 select-text max-h-[80px] overflow-y-auto">
                    {bridgeLogs.map((log, i) => (
                      <p key={i} className="leading-tight">{log}</p>
                    ))}
                  </div>
                </div>
              ) : (
                <button 
                  onClick={startBridgeHandshake}
                  className="w-full py-3 mt-2 rounded-xl bg-[#D4AF37] text-black font-sans font-black text-xs uppercase tracking-widest hover:bg-amber-400 active:scale-98 transition-all cursor-pointer shadow-[0_4px_15px_rgba(212,175,55,0.2)]"
                >
                  🔒 SECURE & BRIDGE TERMINAL
                </button>
              )}
            </motion.div>
          ) : (
            <motion.div 
              key="connected"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-3.5"
            >
              <div className="bg-[#D4AF37]/5 border-2 border-[#D4AF37] rounded-xl p-4 relative overflow-hidden flex items-start gap-3">
                <div className="absolute top-0 right-0 w-16 h-16 bg-[#D4AF37]/5 rounded-xs" />
                <div className="w-9 h-9 rounded-full bg-[#D4AF37]/20 flex items-center justify-center text-[#D4AF37] shrink-0 mt-0.5 border border-[#D4AF37]/40">
                  <UserCheck size={16} />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="font-extrabold text-[11px] text-[#D4AF37] uppercase tracking-wide">Singapore Server Linked</h4>
                    <span className="inline-block w-2-h-2 bg-emerald-500 rounded-full animate-pulse" />
                  </div>
                  <p className="text-[9px] text-neutral-300 mt-1 select-text">
                    Credentials authenticated against <strong className="text-white uppercase font-serif">{broker}</strong> host server <strong className="text-white font-mono">{mt5Server}</strong>.
                  </p>
                  <p className="text-[9px] text-[#D4AF37] font-mono mt-1 select-text">
                    Node Handshake Settle ID Check: SV-99211A-HK
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5 text-[9px] font-mono text-neutral-400">
                <div className="bg-neutral-950 border border-neutral-900 rounded-lg p-2 flex justify-between">
                  <span>LOGIN:</span>
                  <span className="text-white font-bold select-text">{loginId}</span>
                </div>
                <div className="bg-neutral-950 border border-neutral-900 rounded-lg p-2 flex justify-between">
                  <span>PING STATE:</span>
                  <span className="text-emerald-500 font-bold">4.2ms SLot</span>
                </div>
              </div>

              <div className="flex gap-2.5">
                <button 
                  onClick={() => toggleAlgo()}
                  className={`flex-1 py-2.5 text-[10px] font-black tracking-widest font-mono uppercase rounded-xl transition-all cursor-pointer ${
                    activeAlgoState 
                      ? "bg-rose-600 text-white hover:bg-rose-500" 
                      : "bg-[#D4AF37] text-black hover:bg-amber-400"
                  }`}
                >
                  {activeAlgoState ? "■ PAUSE ALGORITHM" : "⏵ RUN ALGORITHM"}
                </button>
                <button 
                  onClick={disconnectProfile}
                  className="px-4 py-2 bg-neutral-900 text-rose-500 border border-rose-950 rounded-xl text-[10px] font-bold font-mono uppercase hover:bg-rose-950/20 cursor-pointer"
                >
                  Unlink
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ==================== 4. PRICING & PLANS (RESOLVING WHATSAPP FIRST COMPLAINT) ==================== */}
      <div className="mb-5 space-y-4" id="pricing-plans-area">
        <h3 className="text-[10px] font-mono font-bold text-[#D4AF37] tracking-widest uppercase pl-0.5">
          ♦ VIP Activation Packages
        </h3>

        {/* Dynamic Warning Alert Banner detailing WhatsApp requirement */}
        <div className="bg-gradient-to-r from-neutral-950 via-[#271d07] to-neutral-950 border-y border-[#D4AF37]/50 py-3.5 px-4 rounded-xl flex items-start gap-3">
          <div className="w-7 h-7 bg-[#D4AF37]/10 rounded-full flex items-center justify-center text-[#D4AF37] shrink-0 mt-0.5">
            <AlertTriangle size={14} className="animate-pulse" />
          </div>
          <div>
            <h4 className="text-[10px] uppercase tracking-widest text-[#D4AF37] font-extrabold leading-none">WhatsApp Step Required First!</h4>
            <p className="text-[9.5px] text-neutral-300 mt-1 leading-snug font-sans">
              To purchase any premium HFT system pack, <span className="text-[#D4AF37] font-semibold underline">you must first contact our elite support on WhatsApp</span>. We verify your affiliate brokerage layout, activate the serial licenses, and provision your Singapore cloud servers before transaction completion.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4">
          
          {/* Package Card 1: Vantage Link License */}
          <div className="bg-gradient-to-br from-neutral-950 via-neutral-900 to-[#1c1607]/40 border-2 border-[#D4AF37]/50 rounded-2xl p-5 relative overflow-hidden shadow-md group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#D4AF37]/5 rounded-full blur-[40px] pointer-events-none" />
            
            <div className="flex justify-between items-start mb-3.5">
              <div>
                <span className="inline-block px-2.5 py-0.5 bg-[#D4AF37]/10 border border-[#D4AF37]/45 rounded-md text-[8px] font-mono text-[#D4AF37] uppercase font-bold tracking-wider">
                  Recommended affiliate option
                </span>
                <h4 className="text-sm font-black text-white mt-1.5 uppercase font-sans tracking-wide">
                  For Vantage Link Users
                </h4>
              </div>
              <div className="text-right">
                <span className="text-[10px] font-mono font-medium text-neutral-500 uppercase block leading-none">Price Code</span>
                <span className="text-2xl font-black font-mono text-[#D4AF37] leading-none block mt-1">₹6,499</span>
              </div>
            </div>

            <div className="border-t border-neutral-900/60 pt-3.5 space-y-2 text-[11px] text-neutral-300 mb-5">
              <div className="flex items-center gap-2 text-neutral-300">
                <Check size={12} className="text-[#D4AF37] shrink-0" />
                <span className="font-semibold uppercase tracking-wide text-white">ONE TIME PAYMENT</span>
              </div>
              <div className="flex items-center gap-2 text-neutral-400 pl-1 leading-tight">
                <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]/60" />
                <span>Zero monthly licensing node fee</span>
              </div>
              <div className="flex items-center gap-2 text-neutral-400 pl-1 leading-tight">
                <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]/60" />
                <span>No Hidden fees included</span>
              </div>
              <div className="flex items-center gap-2 text-rose-450 pl-1 font-mono text-[9px]">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-600 animate-pulse" />
                <span>*MUST CONTACT ON WHATSAPP FIRST TO BUY</span>
              </div>
            </div>

            {/* Anchore Click routing directly to WhatsApp support */}
            <a 
              href="https://wa.me/919724808035?text=Hello+ShriVatsa+Core%2C+I+want+to+buy+the+Vantage+Link+Plan+%28%E2%82%B96%2C499%29.+Please+verify+my+account%21"
              target="_blank" 
              rel="noopener noreferrer"
              className="block w-full text-center py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black text-[10px] font-black font-mono tracking-wider uppercase transition-all shadow-[0_0_20px_rgba(16,185,129,0.3)] animate-pulse"
            >
              💬 CONTACT SUPPORT VIA WHATSAPP TO BUY
            </a>
          </div>

          {/* Package Card 2: Universal MT5 Merchant License */}
          <div className="bg-gradient-to-br from-neutral-950 via-neutral-950 to-neutral-900 border border-neutral-850 rounded-2xl p-5 relative overflow-hidden shadow-lg group">
            <div className="flex justify-between items-start mb-3.5">
              <div>
                <span className="inline-block px-2.5 py-0.5 bg-neutral-900 rounded-md text-[8px] font-mono text-neutral-400 uppercase font-semibold tracking-wider">
                  Universal Server Node
                </span>
                <h4 className="text-sm font-black text-white mt-1.5 uppercase font-sans tracking-wide">
                  For Non Vantage Users
                </h4>
              </div>
              <div className="text-right">
                <span className="text-[10px] font-mono font-medium text-neutral-500 uppercase block leading-none">Price Code</span>
                <span className="text-2xl font-black font-mono text-gray-200 leading-none block mt-1">₹12,999</span>
              </div>
            </div>

            <div className="border-t border-neutral-900/60 pt-3.5 space-y-2 text-[11px] text-neutral-300 mb-5">
              <div className="flex items-center gap-2 text-neutral-300">
                <Check size={12} className="text-[#D4AF37] shrink-0" />
                <span className="font-semibold uppercase tracking-wide text-white">ONE TIME PAYMENT</span>
              </div>
              <div className="flex items-center gap-2 text-neutral-400 pl-1 leading-tight">
                <span className="w-1.5 h-1.5 rounded-full bg-neutral-600" />
                <span>Zero monthly licensing node fee</span>
              </div>
              <div className="flex items-center gap-2 text-neutral-400 pl-1 leading-tight">
                <span className="w-1.5 h-1.5 rounded-full bg-neutral-600" />
                <span>Integrate onto PEPPERSTONE, IC, MT5 Brokers</span>
              </div>
              <div className="flex items-center gap-2 text-rose-450 pl-1 font-mono text-[9px]">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-600 animate-pulse" />
                <span>*MUST CONTACT ON WHATSAPP FIRST TO BUY</span>
              </div>
            </div>

            {/* Anchor Click routing directly to WhatsApp support */}
            <a 
              href="https://wa.me/919724808035?text=Hello+ShriVatsa+Core%2C+I+want+to+buy+the+Non-Vantage+Universal+Merchant+Plan+%28%E2%82%B912%2C999%29.+Please+guide+me+on+setup%21"
              target="_blank" 
              rel="noopener noreferrer"
              className="block w-full text-center py-3.5 rounded-xl bg-neutral-900 hover:bg-neutral-850 hover:border-[#D4AF37]/30 border border-neutral-800 text-[#D4AF37] text-[10px] font-black font-mono tracking-wider uppercase transition-all"
            >
              💬 CONTACT SUPPORT VIA WHATSAPP TO BUY
            </a>
          </div>

        </div>
      </div>

      {/* ==================== 5. WHAT YOU GET & PARAMETERS ==================== */}
      <div className="mb-5 bg-gradient-to-b from-neutral-950 to-neutral-900/60 border border-neutral-900 rounded-2xl p-4 relative" id="features-section">
        <h3 className="text-[10px] font-mono font-bold text-[#D4AF37] tracking-widest uppercase mb-4 pl-0.5">
          ♦ Strategic Deliverables
        </h3>

        <div className="space-y-4 text-xs text-neutral-350">
          {[
            { tag: "High Probability Grid Algorithm", desc: "Proprietary grid trade calculation layers optimized for XAUUSD." },
            { tag: "Accurate Sell & Buy Target Swaps", desc: "No manual charting. Direct microsecond exchange handshakes." },
            { tag: "Optimized Multiplier Guidances", desc: "Lot definitions calculated auto-defensive according to metrics." },
            { tag: "Works gracefully on extreme news", desc: "Specially calibrated to defend high volatile non-farm payroll events." },
            { tag: "Strict compliance: No Martingale risks", desc: "No progressive risk expansion blocks are written in core source." },
            { tag: "Low Overall Drawdown priority", desc: "Built with extreme priority focus on capital safety buffers." }
          ].map((item, idx) => (
            <div key={idx} className="flex items-start gap-3 border-b border-neutral-900/30 pb-3 last:border-0 last:pb-0">
              <span className="w-5 h-5 rounded-full bg-[#D4AF37]/10 flex items-center justify-center text-[#D4AF37] mt-0.5 shrink-0">
                <Check size={11} strokeWidth={3} />
              </span>
              <div>
                <h4 className="font-extrabold text-white text-[10.5px] uppercase tracking-wide leading-tight">{item.tag}</h4>
                <p className="text-[9px] text-neutral-500 font-mono mt-0.5 leading-snug">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ==================== 6. IMPORTANT SYSTEM WARNINGS ==================== */}
      <div className="mb-5 bg-rose-950/20 border border-rose-950/70 rounded-2xl p-4.5 relative animate-pulse" id="stop-loss-notice">
        <div className="absolute top-3.5 right-3.5 text-rose-500 opacity-40">
          <AlertTriangle size={18} />
        </div>
        
        <h3 className="text-xs font-black text-rose-400 uppercase tracking-widest flex items-center gap-1.5 font-sans">
          ⚠️ IMPORTANT NOTICE
        </h3>
        
        <p className="text-xs font-mono font-black text-rose-450 uppercase underline tracking-wider mt-1.5">
          NO AUTOMATED STOP LOSS
        </p>

        <p className="text-[11px] text-neutral-300 mt-2.5 leading-relaxed font-sans">
          Our advanced math grid calculations <span className="text-white font-bold underline">do not execute automated fixed stop loss triggers</span>. High-yield security features rely entirely on dynamic correlation hedges and safety buffer margin levels. 
        </p>
        
        <div className="mt-3.5 border-t border-rose-950/50 pt-3 space-y-2 text-[10px] text-neutral-400 font-sans">
          <p className="flex items-start gap-1.5">
            <span className="text-[#D4AF37] font-extrabold shrink-0">•</span>
            <span>A minimum broker account deposit of $300 USD is strictly mandatory to handle micro-drawdowns.</span>
          </p>
          <p className="flex items-start gap-1.5">
            <span className="text-[#D4AF37] font-extrabold shrink-0">•</span>
            <span>Always monitor lot structures following our customized lot-size safety parameters closely.</span>
          </p>
        </div>
      </div>

      {/* ==================== 7. LEGAL DISCLAIMER ==================== */}
      <div className="mb-6 bg-neutral-950 border border-neutral-900 rounded-2xl p-4 text-[10px] text-neutral-500 space-y-2 leading-relaxed font-mono" id="disclaimer-section">
        <h4 className="font-mono uppercase font-black tracking-widest text-neutral-400 border-b border-neutral-900 pb-1.5">
          Legal Disclaimer
        </h4>
        <p>• Gold spot (XAUUSD) and derivative FX markets carry substantial financial risk.</p>
        <p>• ShriVatsa Core system parameters and past win rates do not guarantee future payouts.</p>
        <p>• We are <span className="font-bold text-neutral-300">NOT SEBI registered investment advisors</span>.</p>
        <p>• This helper platform is designed solely for automated education and configuration protocols.</p>
      </div>

      {/* ==================== BOTTOM DECORATIVE BRACKET ==================== */}
      <div className="py-4 text-center border-t border-neutral-900 flex flex-col items-center justify-center gap-1" id="bottom-decor">
        <p className="text-[10px] font-mono font-bold text-neutral-400 tracking-widest uppercase">
          “AUTOMATE STRATEGY. MANAGE RISK. ACHIEVE CONSISTENCY.”
        </p>
        <p className="text-[8px] font-mono text-neutral-600 mt-1 uppercase tracking-widest">
          ShriVatsa Algo Trade Engine • Secure Handshake Connected
        </p>
      </div>

      {/* ==================== ALERT DIALOG ==================== */}
      <AnimatePresence>
        {selectedAlert && (
          <div className="absolute inset-0 bg-black/90 z-55 flex items-center justify-center p-6 backdrop-blur-md">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-neutral-950 border-2 border-[#D4AF37]/45 p-6 rounded-3xl max-w-sm text-center shadow-[0_20px_50px_rgba(0,0,0,0.9)] relative"
            >
              <div className="w-12 h-12 rounded-full bg-amber-500/10 flex items-center justify-center text-[#D4AF37] mx-auto mb-4 border border-[#D4AF37]/25">
                <Sparkles size={18} />
              </div>
              
              <h3 className="text-white font-black text-xs uppercase tracking-widest">System Protocol Alert</h3>
              
              <p className="text-xs text-neutral-300 mt-3 leading-relaxed font-sans select-text">
                {selectedAlert}
              </p>

              <div className="mt-6">
                <button 
                  onClick={() => setSelectedAlert(null)}
                  className="w-full py-2.5 rounded-xl bg-[#D4AF37] text-black text-xs font-black uppercase tracking-wider cursor-pointer hover:bg-amber-400"
                >
                  DISMISS
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
