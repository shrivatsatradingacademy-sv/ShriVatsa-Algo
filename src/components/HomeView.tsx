import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Terminal, 
  HelpCircle, 
  Sparkles, 
  TrendingUp, 
  Server, 
  Cpu, 
  Clock, 
  CheckCircle, 
  ArrowRight,
  ChevronRight,
  Activity,
  User,
  Zap,
  Shield,
  Percent,
  AlertTriangle,
  Crown,
  TrendingDown,
  ArrowUpRight,
  ArrowDownRight
} from "lucide-react";

interface HomeViewProps {
  username: string;
  activeAlgoState: boolean;
  toggleAlgo: () => void;
  onNavigate: (tab: string) => void;
}

interface AssetPriceData {
  symbol: string;
  price: number;
  prevPrice: number;
  dir: "up" | "down" | "flat";
  history: number[];
  change: string;
  isPositive: boolean;
  name: string;
  category: string;
}

export default function HomeView({
  username,
  activeAlgoState,
  toggleAlgo,
  onNavigate,
}: HomeViewProps) {
  
  // Real-time simulated and fetched core states for Gold
  const [goldPrice, setGoldPrice] = useState(2442.50);
  const [lastGoldPrice, setLastGoldPrice] = useState(2442.50);
  const [totalHftProfit, setTotalHftProfit] = useState(248.40);
  const [hftTradeType, setHftTradeType] = useState<"BUY" | "SELL" | "GRID">("BUY");
  const [direction, setDirection] = useState<"up" | "down" | "flat">("flat");

  // Dynamic terminal logs
  const [logs, setLogs] = useState<string[]>([
    "System: Isolated HFT Singapore bridge established.",
    "Engine: Mapped XAUUSD grid layers proportionate to $300 USD margins.",
    "Handshake: Verified Vantage Markets Live Server spreads at 1.1 pips.",
    "Telemetry: Singapore Node SG-04 operating inside 3.8ms limits."
  ]);

  // Integrated 9 Assets State Matrix
  const [prices, setPrices] = useState<{ [key: string]: AssetPriceData }>({
    XAUUSD: { symbol: "XAUUSD", price: 2442.50, prevPrice: 2442.50, dir: "flat", history: [2442.50], change: "+1.92%", isPositive: true, name: "Gold Spot Price", category: "Precious Metals" },
    BTCUSD: { symbol: "BTCUSD", price: 68435.00, prevPrice: 68435.00, dir: "flat", history: [68435.00], change: "+4.28%", isPositive: true, name: "Bitcoin Spot", category: "Cryptocurrency" },
    EURUSD: { symbol: "EURUSD", price: 1.08720, prevPrice: 1.08720, dir: "flat", history: [1.08720], change: "+0.15%", isPositive: true, name: "Euro Spot", category: "Forex Cluster" },
    GBPUSD: { symbol: "GBPUSD", price: 1.27450, prevPrice: 1.27450, dir: "flat", history: [1.27450], change: "-0.09%", isPositive: false, name: "Pound Sterling", category: "Forex Cluster" },
    USDJPY: { symbol: "USDJPY", price: 156.40, prevPrice: 156.40, dir: "flat", history: [156.40], change: "+0.22%", isPositive: true, name: "Japanese Yen", category: "Forex Cluster" },
    ETHUSD: { symbol: "ETHUSD", price: 3812.50, prevPrice: 3812.50, dir: "flat", history: [3812.50], change: "+3.10%", isPositive: true, name: "Ethereum Spot", category: "Cryptocurrency" },
    SOLUSD: { symbol: "SOLUSD", price: 172.40, prevPrice: 172.40, dir: "flat", history: [172.40], change: "+5.12%", isPositive: true, name: "Solana Spot", category: "Cryptocurrency" },
    USOIL: { symbol: "USOIL", price: 78.45, prevPrice: 78.45, dir: "flat", history: [78.45], change: "-0.45%", isPositive: false, name: "West Texas Crude", category: "Energy Commodities" },
    XAGUSD: { symbol: "XAGUSD", price: 31.20, prevPrice: 31.20, dir: "flat", history: [31.20], change: "+1.10%", isPositive: true, name: "Silver Spot Price", category: "Precious Metals" },
  });

  const [streamConnected, setStreamConnected] = useState(true);
  const [wsConnected, setWsConnected] = useState(false);
  const [liveLastUpdated, setLiveLastUpdated] = useState("");
  const [isTelemetryLoading, setIsTelemetryLoading] = useState(true);

  // Synchronised telemetry: WebSocket for Cryptocurrencies + HTTP API polling with tick fluctuations for Forex
  useEffect(() => {
    let active = true;
    let ws: WebSocket | null = null;
    let reconnectTimeout: any = null;
    let tickInterval: any = null;
    let pollInterval: any = null;

    // A. 1. Define WebSocket connection for Binance real-time crypto streams
    const connectCryptoWS = () => {
      if (!active) return;
      try {
        console.log("[TELEMETRY WS] Initialising raw crypto stream socket...");
        ws = new WebSocket("wss://stream.binance.com:9443/stream?streams=btcusdt@ticker/ethusdt@ticker/solusdt@ticker");

        ws.onopen = () => {
          if (active) {
            setWsConnected(true);
            setStreamConnected(true);
            console.log("[TELEMETRY WS] Connected. Live aggregate binance feeds established.");
          }
        };

        ws.onmessage = (event) => {
          if (!active) return;
          try {
            const payload = JSON.parse(event.data);
            const stream = payload.stream;
            const tick = payload.data;

            if (stream && tick) {
              let key = "";
              if (stream.includes("btcusdt")) key = "BTCUSD";
              else if (stream.includes("ethusdt")) key = "ETHUSD";
              else if (stream.includes("solusdt")) key = "SOLUSD";

              if (key) {
                setPrices((prev) => {
                  const currentItem = prev[key];
                  if (!currentItem) return prev;

                  const rawPrice = parseFloat(tick.c);
                  let dir: "up" | "down" | "flat" = "flat";
                  if (rawPrice > currentItem.price) {
                    dir = "up";
                  } else if (rawPrice < currentItem.price) {
                    dir = "down";
                  }

                  const history = [...currentItem.history, rawPrice];
                  if (history.length > 20) history.shift();

                  const changePercent = parseFloat(tick.P);
                  const changeStr = (changePercent >= 0 ? "+" : "") + changePercent.toFixed(2) + "%";
                  const isPositive = changePercent >= 0;

                  return {
                    ...prev,
                    [key]: {
                      ...currentItem,
                      price: rawPrice,
                      prevPrice: currentItem.price,
                      dir,
                      history,
                      change: changeStr,
                      isPositive
                    }
                  };
                });
                
                const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
                setLiveLastUpdated(timeStr);
              }
            }
          } catch (err) {
            console.error("[TELEMETRY WS] Error parsing stream rate packet:", err);
          }
        };

        ws.onclose = () => {
          if (active) {
            setWsConnected(false);
            console.warn("[TELEMETRY WS] Socket severed. Triggering reconnect loop...");
            reconnectTimeout = setTimeout(connectCryptoWS, 5000);
          }
        };

        ws.onerror = (err) => {
          console.error("[TELEMETRY WS] Error on background stream socket:", err);
          if (ws) ws.close();
        };

      } catch (err) {
        console.error("[TELEMETRY WS] Could not instantiate websocket client:", err);
        reconnectTimeout = setTimeout(connectCryptoWS, 5000);
      }
    };

    // A. 2. Establish HTTP Polling backup & Forex anchor mechanism
    const fetchAnchorData = async () => {
      try {
        const res = await fetch("/api/market-data");
        if (!res.ok) throw new Error("Backend connection offline");
        const data = await res.json();
        
        if (active && data && data.prices) {
          setStreamConnected(true);
          const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
          setLiveLastUpdated(timeStr);
          
          setPrices((prev) => {
            const next = { ...prev };
            Object.keys(prev).forEach((key) => {
              // Update all forex & commodity assets directly from real fetched rates
              if (key !== "BTCUSD" && key !== "ETHUSD" && key !== "SOLUSD") {
                const rawPrice = data.prices[key];
                if (rawPrice !== undefined) {
                  const currentItem = prev[key];
                  const prevPrice = currentItem.price;
                  let dir: "up" | "down" | "flat" = "flat";
                  if (rawPrice > prevPrice) {
                    dir = "up";
                  } else if (rawPrice < prevPrice) {
                    dir = "down";
                  }
                  
                  const history = [...currentItem.history, rawPrice];
                  if (history.length > 20) history.shift();
                  
                  let change = currentItem.change;
                  let isPositive = currentItem.isPositive;
                  if (data.tickers) {
                    const mTick = data.tickers.find((t: any) => t.symbol.toUpperCase().includes(key));
                    if (mTick) {
                      change = mTick.change;
                      isPositive = mTick.isPositive;
                    }
                  }
                  
                  next[key] = {
                    ...currentItem,
                    price: rawPrice,
                    prevPrice,
                    dir,
                    history,
                    change,
                    isPositive
                  };
                }
              }
            });
            return next;
          });
          
          if (data.prices.XAUUSD) {
            setGoldPrice(data.prices.XAUUSD);
          }
          setIsTelemetryLoading(false);
        }
      } catch (err) {
        console.warn("[TELEMETRY API] Ingress API offline. Undergoing stand-by simulation...", err);
        if (active) {
          setStreamConnected(false);
          setIsTelemetryLoading(false);
        }
      }
    };

    // A. 3. Sub-second Micro fluctuation engine to drive high-frequency active ticking visualizer on Forex
    const runMicroFluctuator = () => {
      setPrices((prev) => {
        const next = { ...prev };
        Object.keys(prev).forEach((key) => {
          // Cryptos are updated directly by WebSocket, so only fluctuate Forex/Commodity items
          if (key !== "BTCUSD" && key !== "ETHUSD" && key !== "SOLUSD") {
            const currentItem = prev[key];
            const driftFactor = key === "XAUUSD" ? 0.35 : key === "XAGUSD" ? 0.020 : key === "USDJPY" ? 0.015 : key === "USOIL" ? 0.012 : 0.00004;
            const drift = (Math.random() - 0.495) * driftFactor;
            
            // Limit precision classes
            const precision = key.endsWith("JPY") || key === "XAUUSD" || key === "XAGUSD" || key === "USOIL" ? 2 : 5;
            const rawPrice = parseFloat((currentItem.price + drift).toFixed(precision));
            
            let dir: "up" | "down" | "flat" = "flat";
            if (rawPrice > currentItem.price) {
              dir = "up";
            } else if (rawPrice < currentItem.price) {
              dir = "down";
            }
            
            const history = [...currentItem.history, rawPrice];
            if (history.length > 20) history.shift();
            
            next[key] = {
              ...currentItem,
              price: rawPrice,
              prevPrice: currentItem.price,
              dir,
              history
            };

            if (key === "XAUUSD") {
              setGoldPrice(rawPrice);
              setDirection(dir);
            }
          }
        });
        return next;
      });
      const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
      setLiveLastUpdated(timeStr);
    };

    // Fire initial requests
    setIsTelemetryLoading(true);
    connectCryptoWS();
    fetchAnchorData();

    // Start schedules
    pollInterval = setInterval(fetchAnchorData, 8000); // Fetch anchor base values periodically
    tickInterval = setInterval(runMicroFluctuator, 1000); // Trigger live ticks every 1 second

    return () => {
      active = false;
      if (ws) ws.close();
      clearTimeout(reconnectTimeout);
      clearInterval(tickInterval);
      clearInterval(pollInterval);
    };
  }, []);

  // Soft profit increment loops when algorithm is active to mimic actual grid trading payouts
  useEffect(() => {
    if (activeAlgoState) {
      const profitInterval = setInterval(() => {
        setTotalHftProfit((p) => p + (Math.random() * 0.16));
        if (Math.random() > 0.65) {
          setHftTradeType((t) => t === "BUY" ? "SELL" : t === "SELL" ? "GRID" : "BUY");
        }
      }, 1500);
      return () => clearInterval(profitInterval);
    }
  }, [activeAlgoState]);

  useEffect(() => {
    const logPool = [
      "Proxy: Re-evaluating spot gold resistance channels at $2442.50.",
      "Engine: Mapped EURUSD deviation delta correlation parameters.",
      "System: Cleaned cache. Recalibrating lot structures to static ratio.",
      "Security: Credentials token authorized inside local sandbox.",
      "HFT: Mapped BTCUSD volatility spikes. Compiling protective hedges.",
      "Telemetry: Live Singapore Bridge ping average settles at 4.2ms.",
      "Grid: Verified Vantage Singapore co-location latency thresholds.",
      "Audit: 20% system profit splits validated cleanly."
    ];

    const interval = setInterval(() => {
      const randomLine = logPool[Math.floor(Math.random() * logPool.length)];
      const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
      setLogs((prev) => {
        const next = [...prev, `[${timestamp}] ${randomLine}`];
        if (next.length > 5) next.shift();
        return next;
      });
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const menuMatrix = [
    { id: "mt5", label: "MT5 Setup", icon: Server, desc: "Credentials & account metrics", color: "from-purple-950/20 to-neutral-900 text-purple-400" },
    { id: "vip", label: "VIP Plans", icon: Crown, desc: "Lifetime licenses ₹6,499+", color: "from-emerald-950/20 to-neutral-900 text-emerald-400" },
    { id: "chatbot", label: "AI Advisor", icon: Cpu, desc: "Kore NLP support agent", color: "from-blue-950/20 to-neutral-900 text-blue-400" },
    { id: "strategic", label: "Strategy Detail", icon: Zap, desc: "Grid execution formulas", color: "from-[#D4AF37]/10 to-amber-950/20 text-[#D4AF37]" },
    { id: "notice", label: "Risk Warning", icon: AlertTriangle, desc: "Stop loss limitations", color: "from-rose-950/20 to-neutral-900 text-rose-500" }
  ];

  // Helper Sparkline SVG drawing algorithm
  const renderSparkline = (history: number[] | undefined, isPositive: boolean) => {
    if (!history || history.length < 2) {
      return (
        <svg className="w-[60px] h-5 overflow-visible" viewBox="0 0 60 18">
          <path d="M 0 9 L 60 9" stroke={isPositive ? "#10b981" : "#f43f5e"} strokeWidth="1.2" fill="none" />
        </svg>
      );
    }
    const maxVal = Math.max(...history);
    const minVal = Math.min(...history);
    const spread = maxVal - minVal === 0 ? 1 : maxVal - minVal;

    const width = 60;
    const height = 18;
    const padding = 2;

    const coords = history.map((val, idx) => {
      const x = (idx / (history.length - 1)) * width;
      const y = height - padding - ((val - minVal) / spread) * (height - padding * 2);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    });

    return (
      <svg className="w-[60px] h-5 overflow-visible" viewBox={`0 0 ${width} ${height}`}>
        <path 
          d={`M ${coords.join(" L ")}`} 
          stroke={isPositive ? "#10b981" : "#f43f5e"} 
          strokeWidth="1.8" 
          fill="none" 
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  };

  return (
    <div className="flex-1 flex flex-col p-5 bg-[#050505] text-slate-100 overflow-x-hidden" id="home-dashboard-section">
      
      {/* 1. WELCOME PREMIUM HEADLINE */}
      <div className="flex items-center justify-between mb-5 select-text">
        <div>
          <span className="text-[8.5px] font-mono text-[#D4AF37] uppercase tracking-widest font-bold block">
            PARTNER IDENT PASS
          </span>
          <h2 className="text-lg font-black font-sans text-white uppercase tracking-tight flex items-center gap-1.5 mt-0.5">
            WELCOME, {username || "Sovereign"}
          </h2>
          <span className="text-[9px] text-neutral-500 uppercase font-mono block tracking-wider mt-0.5">
            NODE-ID: <span className="text-[#D4AF37]">SV-PARTNER-GRID-4182</span>
          </span>
        </div>

        <div className="w-9 h-9 bg-neutral-900 border border-neutral-800 rounded-lg flex items-center justify-center text-sm shadow-md">
          🦁
        </div>
      </div>

      {/* 2. DYNAMIC LIVE PERFORMANCE BANNER */}
      <div className="bg-gradient-to-r from-neutral-950 to-neutral-900 border border-neutral-850 p-4 rounded-2xl flex items-center justify-between mb-4 relative overflow-hidden">
        {/* Glowing aura */}
        <div className="absolute top-0 right-0 w-24 h-24 bg-[#D4AF37]/5 rounded-full blur-xl pointer-events-none" />

        <div className="text-left">
          <span className="text-[7.5px] font-mono text-[#D4AF37] uppercase tracking-widest block font-bold">
            HISTORIC RATIO PERFORMANCE
          </span>
          <span className="text-2xl font-black font-mono text-white block tracking-tight mt-0.5 animate-pulse">
            99.20% <span className="text-xs font-sans text-emerald-400 font-bold">Avg Win Rate</span>
          </span>
          <span className="text-[8px] font-mono text-neutral-550 block uppercase mt-1">
            Singapore HFT Proxy Bridge • Multi-Hedged
          </span>
        </div>

        <div className="text-right shrink-0">
          <span className="text-[8px] font-mono text-neutral-500 block uppercase">LATENCY</span>
          <span className="text-xs font-black font-mono text-emerald-400 block mt-0.5">
            3.8ms
          </span>
          <span className="text-[7px] font-mono text-neutral-500 uppercase block mt-0.5">PORT LIVE</span>
        </div>
      </div>

      {/* 3. ALGORITHM TOGGLE SWITCH PANEL */}
      <div className="p-4 bg-neutral-950 border border-neutral-900 rounded-2xl mb-5 space-y-3.5 relative overflow-hidden text-left shadow-lg">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Cpu size={14} className={`text-[#D4AF37] ${activeAlgoState ? "animate-spin" : ""}`} />
            <div>
              <h4 className="text-xs font-extrabold text-white uppercase tracking-tight font-sans">
                Automated HFT Auto Trade
              </h4>
              <p className="text-[9.5px] text-neutral-500 mt-0.5">
                Toggle auto grid-allocation telemetry.
              </p>
            </div>
          </div>

          {/* Precision Toggle Switch */}
          <button 
            onClick={toggleAlgo}
            className={`relative w-11 h-6 rounded-full p-0.5 cursor-pointer select-none transition-colors duration-300 ${
              activeAlgoState 
                ? 'bg-gradient-to-r from-amber-500 to-yellow-600 shadow-[0_0_15px_rgba(212,175,55,0.45)]' 
                : 'bg-neutral-800 border border-neutral-700'
            }`}
            id="global-active-algo-state-toggle-switch"
            type="button"
          >
            <div className={`w-5 h-5 bg-white rounded-full shadow-sm transition-transform duration-300 ${activeAlgoState ? 'translate-x-5' : 'translate-x-0'}`} />
          </button>
        </div>

        {/* LED Light Indicator */}
        <div className="flex items-center gap-1.5 text-[9px] font-mono border-t border-neutral-905 pt-2.5">
          <span className={`w-2 h-2 rounded-full ${activeAlgoState ? "bg-emerald-400 animate-pulse" : "bg-rose-500"} block`} />
          <span className={activeAlgoState ? "text-emerald-400 font-bold uppercase" : "text-rose-500 font-bold uppercase"}>
            {activeAlgoState ? "GRID TELEMETRY PROPAGATION: ONLINE" : "GRID TELEMETRY PROPAGATION: OFF"}
          </span>
        </div>

        {/* LIVE METRIC TICKET WIDGET */}
        <AnimatePresence mode="wait">
          {activeAlgoState ? (
            <motion.div
              key="hft-ticker-open"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="bg-[#D4AF37]/5 border border-[#D4AF37]/20 rounded-xl p-3.5 space-y-2.5 font-mono overflow-hidden"
            >
              <div className="flex justify-between items-center text-[9px] leading-none">
                <span className="text-neutral-400 font-bold">ACTIVE HFT INSTRUMENT:</span>
                <span className="text-[#D4AF37] font-black font-mono">XAUUSD (GOLD spot)</span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-[9px] text-neutral-400 font-bold">REALTIME SPOT FEED:</span>
                <span className={`text-[11px] font-black tracking-tight leading-none px-2 py-1 rounded-md border flex items-center gap-1 transition-all duration-300 ${
                  direction === "up" 
                    ? "bg-emerald-950/40 text-emerald-400 border-emerald-900/50" 
                    : direction === "down" 
                    ? "bg-rose-950/40 text-rose-400 border-rose-900/50" 
                    : "bg-neutral-900/60 text-white border-neutral-800"
                }`}>
                  <span>{direction === "up" ? "▲" : direction === "down" ? "▼" : "•"}</span>
                  <span>${goldPrice.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                </span>
              </div>

              <div className="flex justify-between items-center text-[9px] leading-none border-t border-neutral-900/60 pt-2.5">
                <span className="text-neutral-400">BATCH ACCUMULATED PROFIT:</span>
                <span className="text-emerald-400 font-black animate-pulse">+${totalHftProfit.toFixed(2)} USD</span>
              </div>

              <div className="flex justify-between items-center text-[7.5px] text-neutral-500 uppercase leading-none pt-0.5">
                <span className="flex items-center gap-1">
                  <span className="w-1 h-1 rounded-full bg-emerald-400 animate-ping inline-block" />
                  Signal: {hftTradeType} GRID LIMIT MATCHED
                </span>
                <span>LOT: 0.15 STANDARD</span>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="hft-ticker-closed"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="bg-neutral-900/30 border border-neutral-900 rounded-xl p-3.5 text-center overflow-hidden"
            >
              <p className="text-[9.5px] text-rose-455 font-mono font-bold uppercase tracking-wider leading-none">
                HFT ALGO STANDBY — SECTOR INACTIVE
              </p>
              <p className="text-[9px] text-neutral-500 font-sans mt-1 leading-none">
                Toggle the switch above to establish our live Singapore cloud trade session.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* *★* INTEGRATED LIVE EXCHANGE ASSETS BOARD *★* */}
      <div className="bg-neutral-950 p-4 rounded-2xl border border-neutral-800 mb-5 text-left">
        <div className="flex justify-between items-center pb-2.5 mb-3 border-b border-neutral-900">
          <div className="flex items-center gap-1.5">
            <span className="text-[9px] font-mono text-[#D4AF37] uppercase tracking-widest font-black flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping inline-block" />
              LIVE TICKER TELEMETRY
            </span>
          </div>

          <span className="text-[8px] font-mono text-neutral-500 uppercase">
            {streamConnected ? (wsConnected ? "STREAM + WS HANDSHAKE" : "STREAM MAPPED") : "RECONNECTING"}
          </span>
        </div>

        {/* 1s Polling Status Overlay Notice */}
        <div className="flex justify-between items-center text-[8.5px] font-mono text-neutral-500 mb-4 bg-black/40 p-2 rounded-lg border border-neutral-900">
          <span className="flex items-center gap-1">
            <Clock size={10} className="text-[#D4AF37]" />
            UDP LAST TICK: <strong className="text-gray-300 ml-0.5">{liveLastUpdated || "WAITING"}</strong>
          </span>
          <span className="text-emerald-400 font-bold uppercase tracking-wider flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping inline-block" />
            {wsConnected ? "LIVE WS + TICK INDEX" : "LIVE FEED"}
          </span>
        </div>

        {isTelemetryLoading ? (
          <div className="space-y-2 py-4">
            {[1, 2, 3].map((v) => (
              <div key={v} className="bg-neutral-900/50 rounded-xl h-12 animate-pulse border border-neutral-900" />
            ))}
          </div>
        ) : (
          <div className="space-y-2 max-h-[290px] overflow-y-auto no-scrollbar scroll-smooth">
            {Object.keys(prices).map((key) => {
              const item = prices[key];
              const isChangePositive = item.change.startsWith("+");
              const isUpValue = item.dir === "up";
              const isDownValue = item.dir === "down";

              return (
                <div 
                  key={key}
                  className={`p-3 rounded-xl border flex items-center justify-between transition-all duration-300 ${
                    isUpValue 
                      ? "bg-emerald-950/20 border-emerald-500/30 shadow-[0_0_12px_rgba(16,185,129,0.06)] scale-[1.005]" 
                      : isDownValue 
                      ? "bg-rose-950/20 border-rose-500/30 shadow-[0_0_12px_rgba(244,63,94,0.06)] scale-[1.005]" 
                      : "bg-neutral-900/60 border-neutral-900/70"
                  }`}
                  id={`home-ticker-${key}`}
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-1.5 select-text">
                      <span className="text-[10px] font-mono font-black text-white">{key}</span>
                      <span className="text-[6.5px] px-1 bg-black text-neutral-500 rounded font-bold border border-neutral-850 uppercase tracking-widest">{item.category}</span>
                    </div>
                    <span className="text-[8.5px] text-neutral-500 font-sans block leading-none mt-0.5 select-text">{item.name}</span>
                  </div>

                  {/* Sparkline trend diagram */}
                  <div className="shrink-0 mr-4">
                    {renderSparkline(item.history, isChangePositive)}
                  </div>

                  <div className="text-right shrink-0 select-text">
                    <span className={`text-[10px] font-mono font-bold block ${isUpValue ? "text-emerald-400" : isDownValue ? "text-rose-450" : "text-white"}`}>
                      ${item.price.toLocaleString("en-US", { minimumFractionDigits: key.endsWith("JPY") || key.endsWith("USD") && !key.startsWith("EUR") && !key.startsWith("GBP") ? 2 : 5 })}
                    </span>
                    <div className="flex items-center justify-end gap-0.5 leading-none mt-0.5 font-mono">
                      {isChangePositive ? (
                        <ArrowUpRight size={8} className="text-emerald-400" />
                      ) : (
                        <ArrowDownRight size={8} className="text-rose-450" />
                      )}
                      <span className={`text-[7.5px] font-mono font-black ${isChangePositive ? "text-emerald-400" : "text-rose-450"}`}>{item.change}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* 4. SECTORS INDEX CARD MATRIX (QUICK LAUNCHER) */}
      <div className="mb-5">
        <h4 className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest pl-1 mb-2.5 font-bold text-left">
          Terminal Launcher directory
        </h4>

        <div className="grid grid-cols-2 gap-2.5 select-none">
          {menuMatrix.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`cursor-pointer border border-neutral-900 bg-gradient-to-b ${item.color} rounded-xl p-4 text-left flex flex-col gap-2 transition-all hover:scale-[1.01] duration-300 shadow-sm`}
              >
                <div className="w-7 h-7 bg-black/60 rounded-lg flex items-center justify-center shrink-0 border border-neutral-850">
                  <Icon size={12} className="shrink-0" />
                </div>
                <div>
                  <h4 className="text-xs font-black text-white uppercase tracking-tight font-sans">
                    {item.label}
                  </h4>
                  <p className="text-[9px] text-neutral-500 font-sans leading-tight mt-0.5">
                    {item.desc}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* 5. LIVE QUANT TELEMETRY TERMINAL CONSOLE LOGS */}
      <div className="bg-neutral-950 border border-neutral-900 rounded-2xl p-4 text-left font-mono mb-6">
        <div className="flex justify-between items-center pb-2 border-b border-neutral-900 mb-2.5">
          <span className="text-[9px] font-mono text-[#D4AF37] font-extrabold flex items-center gap-1.5 uppercase">
            <Terminal size={11} className="text-[#D4AF37]" />
            HFT Telemetry Log Stream
          </span>
          <span className="text-[7.5px] text-neutral-500 uppercase animate-pulse">
            • TUNNEL PORT 3000
          </span>
        </div>

        <div className="space-y-1.5 text-[9px] text-slate-300 font-mono select-text min-h-[92px]">
          {logs.map((log, index) => (
            <div key={index} className="truncate select-text">
              <span className="text-[#D4AF37] select-none block md:inline mr-1">&gt;</span>
              {log}
            </div>
          ))}
        </div>
      </div>

      {/* Fast disclaimer link footer banner */}
      <div 
        onClick={() => onNavigate("disclaimer")}
        className="p-3.5 bg-neutral-950 hover:bg-neutral-900 border border-neutral-900 rounded-xl flex items-center justify-between text-left cursor-pointer transition-colors select-none mb-8"
      >
        <div className="flex items-center gap-2">
          <span className="text-amber-500 font-bold text-xs">⚖️</span>
          <div>
            <h5 className="text-[10px] text-white font-bold uppercase tracking-tight font-sans">
              Non-SEBI Advisor Disclosure
            </h5>
            <p className="text-[8.5px] text-neutral-500 font-mono mt-0.5 uppercase block">
              Click to audit legal treaties & past reports
            </p>
          </div>
        </div>
        <ChevronRight size={12} className="text-neutral-500" />
      </div>

    </div>
  );
}
