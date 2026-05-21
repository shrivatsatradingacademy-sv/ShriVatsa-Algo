import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  AlertOctagon, 
  HelpCircle, 
  ShieldAlert, 
  Coins, 
  Trash2, 
  CheckCircle,
  HelpCircle as QuestionIcon,
  Info,
  Sliders,
  AlertTriangle,
  ArrowRight,
  ShieldCheck
} from "lucide-react";

interface NoticeViewProps {
  onNavigate?: (tab: string) => void;
}

export default function NoticeView({ onNavigate }: NoticeViewProps) {
  const [acknowledged, setAcknowledged] = useState(false);
  const [isAccepted, setIsAccepted] = useState(false);

  // Check on mount if compliance already accepted
  useEffect(() => {
    const hasAccepted = localStorage.getItem("shrivatsa_notice_accepted");
    if (hasAccepted === "true") {
      setIsAccepted(true);
      setAcknowledged(true);
    }
  }, []);

  const handleAcceptance = () => {
    if (!acknowledged) return;
    localStorage.setItem("shrivatsa_notice_accepted", "true");
    setIsAccepted(true);
    
    // Auto-navigate to home after 1.5 seconds for sleek premium modern UX
    if (onNavigate) {
      setTimeout(() => {
        onNavigate("home");
      }, 1500);
    }
  };

  const handleRevoke = () => {
    localStorage.removeItem("shrivatsa_notice_accepted");
    setIsAccepted(false);
    setAcknowledged(false);
  };

  const warnings = [
    {
      id: "no-sl",
      title: "No Standard Stop Loss Configured",
      badge: "ALGO LIMITATION",
      icon: AlertTriangle,
      color: "border-rose-500/35 bg-rose-500/5 text-rose-450",
      accent: "border-l-rose-500",
      points: [
        "The underlying high-speed algorithm operates entirely WITHOUT static stop loss checks on linked accounts.",
        "Crucial safety is managed via symmetrical dual-direction hedging loops that handle volatility shifts autonomously.",
        "Manual intervention on active MT5 accounts will throw grid calibrations out of bounds and is strictly forbidden."
      ]
    },
    {
      id: "risk-warning",
      title: "Active Forex & Precious Metal Volatility Risks",
      badge: "MARKET DISCOVERY",
      icon: ShieldAlert,
      color: "border-amber-500/25 bg-amber-500/5 text-amber-500",
      accent: "border-l-amber-500",
      points: [
        "Past positive backtests yielding regular monthly gains do not predict future live results.",
        "Sovereign partners are exposed to floating drawdown margin variations during extreme liquidity shifts (e.g. CPI/NFP).",
        "Never allocate life savings or emergency capital. Spot-market gold and margin trading carries absolute high-risk coefficients."
      ]
    },
    {
      id: "deposit-reqs",
      title: "Mandatory Core Balance Requirement ($300 USD)",
      badge: "SYSTEM COMPLIANCE",
      icon: Coins,
      color: "border-blue-500/25 bg-blue-500/5 text-blue-400",
      accent: "border-l-blue-500",
      points: [
        "A strict, non-negotiable threshold of $300 is mandatory to support initial grid levels.",
        "Accounts funded below $300 will experience immediate margin stopout limits if outstanding trends extend.",
        "ShriVatsa HFT Singapore hosts will automatically shut down credential links if balances stay depleted."
      ]
    },
    {
      id: "lot-safety",
      title: "Standard Lot Size Compliance",
      badge: "RISK ENVELOPE",
      icon: Sliders,
      color: "border-purple-500/25 bg-purple-500/5 text-purple-400",
      accent: "border-l-purple-500",
      points: [
        "We strongly advise a static starting size of 0.01 Lots for every $300 USD funded.",
        "Increasing lot multipliers manually on MT5 or using unapproved broker setups void license warranties.",
        "Contact central WhatsApp support to customize lot size safety filters for accounts over $5,000 USD."
      ]
    }
  ];

  return (
    <div className="flex-1 flex flex-col p-5 bg-[#050505] text-slate-100 overflow-x-hidden" id="important-notice-section">
      
      {/* Title */}
      <div className="mb-4">
        <span className="text-[9px] font-mono text-rose-500 uppercase tracking-widest font-bold flex items-center gap-1">
          <AlertOctagon size={12} className="text-rose-500 animate-pulse" />
          SECURED RISK STATUTE
        </span>
        <h2 className="text-xl font-bold text-white tracking-tight uppercase leading-none mt-1">
          IMPORTANT NOTICE
        </h2>
      </div>

      <AnimatePresence mode="wait">
        {isAccepted ? (
          <motion.div
            key="notice-accepted-state"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="p-6 bg-neutral-950 border border-emerald-500/20 rounded-2xl text-center space-y-4 my-auto flex flex-col items-center justify-center min-h-[300px]"
            id="notice-compliance-success-viewport"
          >
            <div className="relative flex items-center justify-center">
              <span className="absolute w-16 h-16 rounded-full border border-emerald-500/30 animate-ping" />
              <div className="w-14 h-14 bg-gradient-to-tr from-emerald-500 to-teal-600 text-black rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(16,185,129,0.35)]">
                <ShieldCheck size={28} className="text-white" />
              </div>
            </div>

            <div className="space-y-1.5">
              <span className="text-[10px] font-mono text-emerald-400 font-extrabold uppercase tracking-widest">
                VERIFIED & REGISTERED
              </span>
              <h3 className="text-base font-black text-white uppercase tracking-tight font-sans">
                RISK COMPLIANCE SIGNED
              </h3>
              <p className="text-[10.5px] text-neutral-400 font-sans leading-relaxed max-w-xs mx-auto">
                Your acceptance of the $300 minimum balance compliance, standard lot size controls, and No Stop Loss hedging disclosure has been securely registered.
              </p>
            </div>

            <div className="w-full pt-4 space-y-3">
              <button
                type="button"
                onClick={() => onNavigate && onNavigate("home")}
                className="w-full py-4 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-xl text-[10px] font-mono font-black uppercase tracking-wider text-white shadow-[0_4px_15px_rgba(16,185,129,0.2)] transition-transform hover:scale-[1.01] active:scale-[0.98] cursor-pointer flex items-center justify-center gap-2"
              >
                <span>ENTER ALGO COCKPIT</span>
                <ArrowRight size={12} />
              </button>

              <button
                type="button"
                onClick={handleRevoke}
                className="text-[9px] font-mono text-neutral-600 hover:text-rose-450 hover:underline transition-colors block mx-auto py-1"
              >
                REVOKE COMPLIANCE & SIGN OUT
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="notice-sign-state"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-4"
          >
            <p className="text-[11px] text-neutral-400 font-sans leading-relaxed text-left mb-1">
              Please read and verify the operational parameters below before linking live funds. Algorithmic spot trading requires absolute maturity and technical compliance.
            </p>

            {/* Warning Cards List Grid */}
            <div className="space-y-4 mb-2">
              {warnings.map((w) => {
                const Icon = w.icon;
                return (
                  <div 
                    key={w.id}
                    className={`p-4 rounded-xl border-l-[3.5px] border ${w.accent} ${w.color} text-left space-y-3 shadow-md`}
                  >
                    <div className="flex items-center gap-2.5">
                      <Icon size={14} className="shrink-0 animate-pulse" />
                      <div className="flex-1">
                        <span className="text-[7.5px] font-mono opacity-60 uppercase font-extrabold block tracking-wider leading-none">
                          {w.badge}
                        </span>
                        <h3 className="text-[11.5px] font-extrabold text-white uppercase mt-0.5 tracking-tight font-sans">
                          {w.title}
                        </h3>
                      </div>
                    </div>

                    <ul className="space-y-1.5 text-[9.5px] text-neutral-300 font-medium leading-relaxed font-sans list-none pl-0">
                      {w.points.map((p, idx) => (
                        <li key={idx} className="flex gap-1.5 items-start">
                          <span className="text-rose-500 select-none block mt-0.5">•</span>
                          <span className="select-text">{p}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>

            {/* INTERACTIVE ACKNOWLEDGEMENT SIGN-OFF */}
            <div className="p-4 bg-neutral-950 rounded-xl border border-neutral-900 space-y-4 select-none mb-4">
              <div className="flex items-start gap-3">
                <input 
                  type="checkbox" 
                  id="acknowledge-notice-check"
                  checked={acknowledged}
                  onChange={(e) => setAcknowledged(e.target.checked)}
                  className="w-4.5 h-4.5 rounded text-amber-500 bg-neutral-900 border-neutral-800 focus:ring-0 focus:outline-none focus:ring-offset-0 shrink-0 cursor-pointer mt-0.5"
                />
                <label 
                  htmlFor="acknowledge-notice-check"
                  className="text-[10px] text-neutral-400 leading-normal pl-0.5 text-left cursor-pointer hover:text-white transition-colors block font-sans"
                >
                  I certify that I have read and acknowledged the lack of an automated static stop loss, the $300 minimum balance compliance, and safe lot multipliers.
                </label>
              </div>

              <button
                type="button"
                onClick={handleAcceptance}
                disabled={!acknowledged}
                className={`w-full py-4 rounded-xl font-mono text-[10px] font-black uppercase tracking-widest transition-all cursor-pointer ${
                  acknowledged 
                    ? "bg-gradient-to-r from-emerald-500 to-teal-600 text-black shadow-[0_4px_15px_rgba(16,185,129,0.3)]" 
                    : "bg-neutral-900 text-neutral-600 cursor-not-allowed border border-neutral-850"
                }`}
                id="acknowledge-risks-btn"
              >
                {acknowledged ? "COMPLIANCE AGREED ✓" : "SIGN COMPLIANCE SHEET"}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
