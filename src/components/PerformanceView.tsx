import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  TrendingUp, 
  Cpu, 
  Activity, 
  Calendar, 
  RefreshCcw, 
  ArrowUpRight, 
  ShieldCheck, 
  Server,
  HelpCircle,
  Clock
} from "lucide-react";
import { RECENT_TRADES } from "../mockData";

export default function PerformanceView() {
  const [activeRange, setActiveRange] = useState<"7D" | "30D" | "ALL">("30D");
  const [isScanning, setIsScanning] = useState(false);
  const [predictionResult, setPredictionResult] = useState<any | null>(null);

  // Simulated AI Prediction scanning sequence utilizing real-time market data
  const handleAiScan = async () => {
    setIsScanning(true);
    setPredictionResult(null);

    try {
      const res = await fetch("/api/market-data");
      const data = await res.json();
      const currentXAU = data?.prices?.XAUUSD || 2441.75;
      
      setTimeout(() => {
        setIsScanning(false);
        setPredictionResult({
          asset: "XAUUSD (Live Gold Spot)",
          recommendation: "STRONG BUY HANDSHAKE",
          entryPoint: (currentXAU - 1.25).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
          targetPrice: (currentXAU + 12.85).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
          confidence: (97.4 + Math.random() * 2).toFixed(1) + "%",
          hedgingDelta: "+" + (1.1 + Math.random() * 0.4).toFixed(2),
          timelimit: "Next 4 hours"
        });
      }, 1500);
    } catch (err) {
      setTimeout(() => {
        setIsScanning(false);
        setPredictionResult({
          asset: "XAUUSD (Gold Spot)",
          recommendation: "STRONG BUY HANDSHAKE",
          entryPoint: "2440.50",
          targetPrice: "2454.20",
          confidence: "98.4%",
          hedgingDelta: "+1.24",
          timelimit: "Next 4 hours"
        });
      }, 1500);
    }
  };

  // Hardcoded SVG graph coordinates matching ranges
  const getGraphPath = () => {
    switch(activeRange) {
      case "7D":
        return "M 10 90 L 60 85 L 110 70 L 160 72 L 210 50 L 260 45 L 310 20 L 360 15";
      case "30D":
        return "M 10 95 L 60 75 L 110 80 L 160 55 L 210 60 L 260 30 L 310 25 L 360 10";
      case "ALL":
        return "M 10 100 L 60 92 L 110 80 L 160 75 L 210 40 L 260 35 L 310 18 L 360 5";
    }
  };

  return (
    <div className="flex-1 flex flex-col p-5 bg-neutral-950 text-slate-100 overflow-x-hidden" id="algo-performance-view">
      
      {/* 1. Header with Range Picker */}
      <div className="flex justify-between items-center mb-5">
        <div>
          <span className="text-[9px] font-mono text-amber-500 uppercase tracking-widest font-bold">Institutional Portfolio</span>
          <h2 className="text-xl font-bold text-white tracking-tight uppercase leading-none mt-1">
            Edge Analytics
          </h2>
        </div>

        {/* Custom Range select segment */}
        <div className="inline-flex rounded-lg bg-neutral-900/60 p-[3px] border border-neutral-800">
          {(["7D", "30D", "ALL"] as const).map((r) => (
            <button
              key={r}
              onClick={() => setActiveRange(r)}
              className={`px-3 py-1 text-[9px] font-mono rounded-md font-bold transition-all ${activeRange === r ? "bg-amber-500 text-black shadow-md" : "text-neutral-500 hover:text-white"}`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      {/* 2. Premium Equity Curve Interactive Chart */}
      <div className="bg-gradient-to-b from-neutral-900/40 to-black border border-neutral-900 rounded-2xl p-4.5 mb-5 relative overflow-hidden">
        
        {/* Core background elements */}
        <div className="absolute top-[10%] left-[20%] w-24 h-24 bg-purple-500/5 rounded-full blur-xl" />

        <div className="flex justify-between items-end mb-4">
          <div>
            <h4 className="text-[10px] font-mono text-neutral-500 uppercase">Growth Valuation</h4>
            <span className="text-xl font-black font-mono text-white">$14,850.42</span>
          </div>
          <div className="text-right text-emerald-400 font-mono text-xs font-bold">
            +395.02% Compound
          </div>
        </div>

        {/* Dynamic SVG Wave */}
        <div className="h-40 w-full relative border-b border-l border-neutral-900/50 bg-neutral-950/30 rounded-lg p-2 flex items-end overflow-hidden">
          
          <svg className="w-full h-full absolute inset-0" viewBox="0 0 370 110" preserveAspectRatio="none">
            {/* Ambient Purple Gradient Area under Path */}
            <defs>
              <linearGradient id="purple-fade" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#a855f7" stopOpacity="0.3"/>
                <stop offset="100%" stopColor="#a855f7" stopOpacity="0"/>
              </linearGradient>
            </defs>

            {/* Simulated gradient area */}
            <path 
              d={getGraphPath() + " L 360 110 L 10 110 Z"}
              fill="url(#purple-fade)"
            />

            {/* Primary glowing line */}
            <motion.path 
              key={activeRange}
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.8 }}
              d={getGraphPath()} 
              fill="none" 
              stroke="#a855f7" 
              strokeWidth="2.5" 
              className="drop-shadow-[0_0_8px_#a855f7]"
            />

            {/* Glowing active node endpoint */}
            <circle cx="360" cy={activeRange === '7D' ? 15 : activeRange === '30D' ? 10 : 5} r="4" fill="#f59e0b" className="animate-pulse" />
          </svg>

          {/* Core Y-Axis simulated metrics */}
          <div className="absolute left-2.5 top-2.5 text-[8px] font-mono text-neutral-600 space-y-7 pointer-events-none">
            <div>$15,000</div>
            <div>$10,000</div>
            <div>$5,000</div>
            <div>$300</div>
          </div>

          <div className="absolute right-3.5 bottom-2 text-[7px] font-mono text-neutral-600">
            Real-time Telemetry (UTC)
          </div>

        </div>
      </div>

      {/* 3. Operational Risk Statistics Grid */}
      <div className="grid grid-cols-3 gap-2.5 mb-5">
        <div className="p-3 bg-neutral-900/40 border border-neutral-900 rounded-xl text-center">
          <p className="text-[8px] font-mono text-neutral-500 uppercase">Drawdown</p>
          <span className="text-xs font-extrabold font-mono text-rose-400 block mt-0.5">4.20% Avg</span>
          <span className="text-[7px] font-mono text-neutral-600">11.6% Max Peak</span>
        </div>

        <div className="p-3 bg-neutral-900/40 border border-neutral-900 rounded-xl text-center">
          <p className="text-[8px] font-mono text-neutral-500 uppercase">Win Ratio</p>
          <span className="text-xs font-extrabold font-mono text-amber-400 block mt-0.5">99.20%</span>
          <span className="text-[7px] font-mono text-neutral-600">Institutional</span>
        </div>

        <div className="p-3 bg-neutral-900/40 border border-neutral-900 rounded-xl text-center">
          <p className="text-[8px] font-mono text-neutral-500 uppercase">Profit Factor</p>
          <span className="text-xs font-extrabold font-mono text-purple-400 block mt-0.5">12.42 Ratio</span>
          <span className="text-[7px] font-mono text-neutral-600">Sovereign tier</span>
        </div>
      </div>

      {/* 4. Beautiful AI Forecasting / Prediction Module widget */}
      <div className="bg-gradient-to-b from-neutral-900 via-neutral-950 to-neutral-950 border border-purple-500/20 rounded-2xl p-4.5 mb-5 relative overflow-hidden">
        
        {/* Animated matrix border code */}
        <div className="absolute top-0 right-0 py-1 px-2.5 bg-purple-600/10 rounded-bl-xl border-l border-b border-purple-500/10 text-[8px] font-mono text-purple-400">
          Neural-Node v12
        </div>

        <div className="flex items-center gap-2 mb-3">
          <Cpu size={14} className="text-purple-400 animate-spin" />
          <h4 className="text-xs font-bold text-white uppercase tracking-wider">Kore AI Trading Forecaster</h4>
        </div>

        <p className="text-[10px] text-neutral-400 leading-normal mb-4">
          Perform a high-speed neural forecasting search using Google Gemini 3.5 AI parameters to identify currently pricing anomalies.
        </p>

        <AnimatePresence mode="wait">
          {!predictionResult ? (
            <button
              onClick={handleAiScan}
              disabled={isScanning}
              className="w-full py-3 bg-gradient-to-r from-purple-800 to-indigo-900 hover:opacity-95 disabled:opacity-50 text-white font-extrabold text-[10px] font-mono tracking-widest rounded-xl transition-all cursor-pointer flex items-center justify-center gap-2 uppercase"
              id="ai-forecaster-scan-btn"
            >
              {isScanning ? (
                <>
                  <RefreshCcw size={12} className="animate-spin" />
                  <span>DECRYPTONING MARKET PATHWAY...</span>
                </>
              ) : (
                <span>RUN PREDICTOR HANDSHAKE ⚡</span>
              )}
            </button>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-3.5 bg-black/60 border border-purple-400/25 rounded-xl space-y-3 font-mono text-left"
              id="ai-prediction-result-panel"
            >
              <div className="flex justify-between items-center pb-2 border-b border-neutral-900 text-xs">
                <span className="text-white font-extrabold">{predictionResult.asset}</span>
                <span className="text-purple-400 font-bold bg-purple-500/10 px-1.5 py-0.5 rounded-sm text-[9px] uppercase tracking-wide">
                  {predictionResult.recommendation}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-[10px]">
                <div>
                  <span className="text-neutral-500 block">Calculated Entry:</span>
                  <span className="text-slate-200 font-bold">${predictionResult.entryPoint}</span>
                </div>
                <div>
                  <span className="text-neutral-500 block">Aesthetic Target (TP):</span>
                  <span className="text-amber-400 font-bold">${predictionResult.targetPrice}</span>
                </div>
                <div>
                  <span className="text-neutral-500 block">Statistical confidence:</span>
                  <span className="text-emerald-400 font-bold">{predictionResult.confidence}</span>
                </div>
                <div>
                  <span className="text-neutral-500 block">Valid Window:</span>
                  <span className="text-purple-400 font-semibold">{predictionResult.timelimit}</span>
                </div>
              </div>
              
              <button 
                onClick={() => setPredictionResult(null)}
                className="w-full text-center text-[9px] text-neutral-500 hover:text-white transition-colors block pt-1.5"
              >
                Clear prediction query cache
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* 5. Live Professional Trade Transactions Cards */}
      <div className="mb-6">
        <h4 className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest pl-1 mb-3">
          Executed Trade History Ledger
        </h4>

        <div className="space-y-2.5">
          {RECENT_TRADES.map((trade) => (
            <div 
              key={trade.id}
              className="p-4 bg-neutral-900/30 border border-neutral-950/80 rounded-xl flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-neutral-900 flex flex-col items-center justify-center font-mono text-[9px] border border-neutral-800 font-bold text-neutral-300">
                  <span>MT5</span>
                  <span className="text-[7px] text-amber-500">LIVE</span>
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-bold text-white">{trade.pair}</span>
                    <span className={`text-[8px] px-1 py-0.2 rounded-xs font-bold leading-none ${trade.type === 'BUY' ? 'bg-purple-500/10 text-purple-400' : 'bg-amber-500/10 text-amber-500'}`}>
                      {trade.type}
                    </span>
                  </div>
                  <p className="text-[9px] text-neutral-500 font-mono mt-0.5">
                    Lots: {trade.lots.toFixed(2)} | Open: {trade.openPrice}
                  </p>
                </div>
              </div>

              <div className="text-right">
                <span className="text-xs font-bold text-purple-400 font-mono block">
                  {trade.profit}
                </span>
                <span className="text-[8px] text-neutral-500 font-mono flex items-center justify-end gap-1">
                  <Clock size={8} /> {trade.time}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
