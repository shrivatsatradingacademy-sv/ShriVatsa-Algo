import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Zap, 
  Activity, 
  ShieldCheck, 
  Layers, 
  TrendingUp, 
  Cpu, 
  Plus, 
  Minus,
  CheckCircle2,
  Lock,
  Globe,
  Settings
} from "lucide-react";

interface StrategyItem {
  id: number;
  title: string;
  shortDesc: string;
  glowingIcon: any;
  color: string;
  specs: {
    label: string;
    value: string;
  }[];
  detailedBody: string;
}

export default function StrategicView() {
  const [openStrategy, setOpenStrategy] = useState<number | null>(0);

  const stratChecklist: StrategyItem[] = [
    {
      id: 0,
      title: "Dynamic High-Frequency Gold Grid Arrays",
      shortDesc: "Automated correlative spacing to target XAUUSD movements.",
      glowingIcon: Layers,
      color: "text-amber-400 border-amber-500/20 bg-amber-500/5",
      specs: [
        { label: "Asset Scope", value: "Primary XAUUSD (Live Spot Gold)" },
        { label: "Spacing Index", value: "Adaptive 15-35 Pips Grid" },
        { label: "Trade Layer Limit", value: "12 Parallel Correlators" }
      ],
      detailedBody: "Instead of risking capital in a single entry with wide stops, our proprietary Grid arrays distribute lots across strategic mathematical steps. Should price flux downward, the algorithm scales buy grids, taking prompt, cumulative profits instantly upon a minor 2.4-pip rebound."
    },
    {
      id: 1,
      title: "Macroeconomic Volatility Safety Calibrators",
      shortDesc: "Real-time auto-tuning during high NFP, CPI, and FOMC events.",
      glowingIcon: Zap,
      color: "text-purple-400 border-purple-500/20 bg-purple-500/5",
      specs: [
        { label: "Event Buffers", value: "Automated News Filter" },
        { label: "Max Deviation Adjust", value: "Dynamic Grid Spiky Protection" },
        { label: "Slippage Prevention", value: "3.2ms Direct Sing Core" }
      ],
      detailedBody: "During volatile macro news releases where brokers widen spreads, our Singapore system automatically scales down entry sizes. We replace active grid levels with high-resistance wide-buffers to avoid slippage or stop-hunt traps common on retail MT5 terminals."
    },
    {
      id: 2,
      title: "Pre-Configured Safe Static Lot Ratios",
      shortDesc: "Strict risk limits. No dangerous retail Martingale compounding.",
      glowingIcon: ShieldCheck,
      color: "text-emerald-400 border-emerald-500/20 bg-emerald-500/5",
      specs: [
        { label: "Recommended Buffer", value: "0.01 Lots per $300 Balance" },
        { label: "Drawdown Target", value: "Strictly < 12.8% Average" },
        { label: "Compounding Rules", value: "Sub-linear Static Multiplier" }
      ],
      detailedBody: "We prevent capital ruin by avoiding geometric lot compounding. Our algorithm allocates static lot distributions proportionate to active equity margins. A strict $300 minimum deposit safeguards your linked account from uncalibrated drawdowns."
    },
    {
      id: 3,
      title: "Co-Location Proxy HFT Routing",
      shortDesc: "Singapore VPS cluster integration providing ultra-fast speeds.",
      glowingIcon: Cpu,
      color: "text-blue-400 border-blue-500/20 bg-blue-500/5",
      specs: [
        { label: "Server Node Port", value: "HFT Singapore SG-04" },
        { label: "Handshake Speed", value: "Average 4.2ms Telemetry" },
        { label: "API Tunnel", value: "Unified Port Secure SSL" }
      ],
      detailedBody: "Every trade propagation occurs in microseconds. By routing data directly from our dedicated high-speed server pods to your broker's nearest live liquidity engine, execution errors, requotes, and connection drops are completely mitigated."
    },
    {
      id: 4,
      title: "Dual-Swaps Multi-Pair Hedging Cluster",
      shortDesc: "Simultaneous correlative forex offsets (EUR/GBP/USD swaps).",
      glowingIcon: TrendingUp,
      color: "text-indigo-400 border-indigo-500/10 bg-indigo-500/5",
      specs: [
        { label: "Hedge Offset", value: "Symmetric Directional Swap File" },
        { label: "Pairs Mapped", value: "BTCUSD, EURUSD, GBPUSD, USDJPY" },
        { label: "Swap Valuation", value: "Positive Swap Arbitrage Filter" }
      ],
      detailedBody: "To protect outstanding assets from long-term trends, the system establishes correlative currency clusters. When XAUUSD grids are exposed to structural trends, currency hedges offset outstanding floating values, preserving absolute account equity status."
    }
  ];

  return (
    <div className="flex-1 flex flex-col p-5 bg-[#050505] text-slate-100 overflow-x-hidden" id="strategic-deliverables-section">
      
      {/* Title */}
      <div className="mb-4">
        <span className="text-[9px] font-mono text-[#D4AF37] uppercase tracking-widest font-bold flex items-center gap-1">
          <Activity size={12} className="text-[#D4AF37] animate-pulse" />
          QUANT BACKTEST STANDARDS
        </span>
        <h2 className="text-xl font-bold text-white tracking-tight uppercase leading-none mt-1">
          STRATEGIC PARAMETERS
        </h2>
      </div>

      <p className="text-[11px] text-neutral-400 font-sans leading-relaxed text-left mb-6">
        Review our institutional high-frequency algorithmic components. Select any strategy below to inspect grid specifications, execution speeds, and lot parameters.
      </p>

      {/* Accordion List */}
      <div className="space-y-3 pb-8">
        {stratChecklist.map((strat, index) => {
          const IconComponent = strat.glowingIcon;
          const isOpen = openStrategy === index;

          return (
            <motion.div 
              key={strat.id}
              className={`border border-neutral-900 rounded-2xl overflow-hidden bg-neutral-950/40 transition-all ${
                isOpen ? "border-[#D4AF37]/30 shadow-[inset_0_1px_3px_rgba(212,175,55,0.06)]" : ""
              }`}
            >
              {/* Header Button Trigger */}
              <button
                type="button"
                onClick={() => setOpenStrategy(isOpen ? null : index)}
                className="w-full p-4 flex items-center justify-between text-left transition-colors cursor-pointer hover:bg-neutral-900/10"
              >
                <div className="flex items-center gap-3.5 pr-2">
                  <div className={`w-8.5 h-8.5 rounded-xl border flex items-center justify-center shrink-0 ${strat.color}`}>
                    <IconComponent size={14} className="animate-pulse" />
                  </div>
                  <div>
                    <h3 className="text-xs font-bold text-white font-sans uppercase tracking-tight leading-snug">
                      {strat.title}
                    </h3>
                    <p className="text-[10px] text-neutral-400 font-sans mt-0.5 leading-tight">
                      {strat.shortDesc}
                    </p>
                  </div>
                </div>

                <div className="shrink-0 flex items-center justify-center text-[#D4AF37]">
                  {isOpen ? (
                    <div className="w-5 h-5 rounded-full bg-[#D4AF37]/10 flex items-center justify-center font-bold text-xs">
                      <Minus size={11} className="text-[#D4AF37]" />
                    </div>
                  ) : (
                    <div className="w-5 h-5 rounded-full bg-neutral-900 flex items-center justify-center font-bold text-xs text-neutral-500">
                      <Plus size={11} />
                    </div>
                  )}
                </div>
              </button>

              {/* Collapsible Content */}
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="overflow-hidden border-t border-neutral-900/40"
                  >
                    <div className="p-4 bg-neutral-950 text-left space-y-4">
                      
                      {/* Interactive Specification Chips Grid */}
                      <div className="grid grid-cols-3 gap-2">
                        {strat.specs.map((s, specIdx) => (
                          <div 
                            key={specIdx}
                            className="bg-neutral-900/40 border border-neutral-900 p-2 rounded-xl text-center"
                          >
                            <span className="text-[7.5px] font-mono text-neutral-500 uppercase block leading-none">
                              {s.label}
                            </span>
                            <span className="text-[9.5px] font-mono text-[#D4AF37] font-black block mt-1.5 leading-tight truncate">
                              {s.value}
                            </span>
                          </div>
                        ))}
                      </div>

                      {/* Paragraph Details */}
                      <div className="space-y-3 font-sans text-[11px] text-neutral-350 leading-relaxed leading-normal">
                        <p>{strat.detailedBody}</p>

                        {/* Animated checklist verification badge */}
                        <div className="flex items-center gap-2 text-emerald-400 select-none bg-emerald-500/5 p-2 rounded-lg border border-emerald-500/10 mt-1">
                          <CheckCircle2 size={12} className="shrink-0 animate-bounce" />
                          <span className="text-[8.5px] font-mono font-bold tracking-wider uppercase">
                            Singapore Grid Safety Node Verified & Loaded
                          </span>
                        </div>
                      </div>

                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>

    </div>
  );
}
