import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  FileText, 
  HelpCircle, 
  ShieldCheck, 
  Layers, 
  Globe, 
  Scale, 
  CheckSquare,
  AlertTriangle,
  ArrowRight,
  Shield
} from "lucide-react";

interface DisclaimerViewProps {
  onNavigate?: (tab: string) => void;
}

export default function DisclaimerView({ onNavigate }: DisclaimerViewProps) {
  const [signed, setSigned] = useState(false);
  const [isAccepted, setIsAccepted] = useState(false);

  // Check on mount if already accepted
  useEffect(() => {
    const hasAccepted = localStorage.getItem("shrivatsa_disclaimer_accepted");
    if (hasAccepted === "true") {
      setIsAccepted(true);
      setSigned(true);
    }
  }, []);

  const handleAcceptance = () => {
    if (!signed) return;
    localStorage.setItem("shrivatsa_disclaimer_accepted", "true");
    setIsAccepted(true);
    
    // Auto-navigate to home/settings after 1.8 seconds for premium modern UX feel
    if (onNavigate) {
      setTimeout(() => {
        onNavigate("home");
      }, 1800);
    }
  };

  const handleRevoke = () => {
    localStorage.removeItem("shrivatsa_disclaimer_accepted");
    setIsAccepted(false);
    setSigned(false);
  };

  return (
    <div className="flex-1 flex flex-col p-5 bg-[#050505] text-slate-100 overflow-x-hidden" id="legal-disclaimer-section">
      
      {/* Title */}
      <div className="mb-4">
        <span className="text-[9px] font-mono text-[#D4AF37] uppercase tracking-widest font-bold flex items-center gap-1">
          <Scale size={13} className="text-[#D4AF37]" />
          REGULATORY DISCLOSURES & COVENANTS
        </span>
        <h2 className="text-xl font-bold text-white tracking-tight uppercase leading-none mt-1">
          LEGAL DISCLAIMER
        </h2>
      </div>

      <AnimatePresence mode="wait">
        {isAccepted ? (
          <motion.div
            key="accepted-state"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="p-6 bg-neutral-950 border border-emerald-500/20 rounded-2xl text-center space-y-4 my-auto flex flex-col items-center justify-center min-h-[300px]"
            id="legal-disclaimer-success-viewport"
          >
            <div className="relative flex items-center justify-center">
              {/* Outer glowing ripple ring */}
              <span className="absolute w-16 h-16 rounded-full border border-emerald-500/30 animate-ping" />
              <div className="w-14 h-14 bg-gradient-to-tr from-emerald-500 to-teal-600 text-black rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(16,185,129,0.35)]">
                <ShieldCheck size={28} className="text-white" />
              </div>
            </div>

            <div className="space-y-1.5">
              <span className="text-[10px] font-mono text-emerald-400 font-extrabold uppercase tracking-widest">
                TREATY BOUND & APPROVED
              </span>
              <h3 className="text-base font-black text-white uppercase tracking-tight font-sans">
                DISCLAIMER ACCEPTANCE SIGNED
              </h3>
              <p className="text-[10.5px] text-neutral-400 font-sans leading-relaxed max-w-xs mx-auto">
                Your acknowledgement of our non-SEBI advisor status and automated algorithmic licensing terms has been securely mapped to your regional client node.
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
                className="text-[9px] font-mono text-neutral-600 hover:text-rose-400 hover:underline transition-colors block mx-auto py-1"
              >
                REVOKE ACCEPTANCE & SIGN OUT
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="treaty-state"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-4"
          >
            {/* Main Treaty Scroll Box */}
            <div className="bg-neutral-950 border border-neutral-900 rounded-2xl p-5 space-y-4 text-left select-text max-h-[340px] overflow-y-auto no-scrollbar scroll-smooth">
              
              {/* Article 1 */}
              <div className="space-y-1">
                <h4 className="text-[10px] font-mono text-[#D4AF37] uppercase tracking-wider font-extrabold pb-1 border-b border-neutral-900">
                  ARTICLE I: NATURE OF ALGORITHMIC LICENSING
                </h4>
                <p className="text-[10px] text-neutral-300 leading-normal font-sans">
                  This application and its associated software packages (specifically the Vantage Affiliate and Universal Merchant licenses) represent a digital tool license only. The system initializes pre-programmed, automated mathematical grid systems within our hosted cloud nodes. We do not maintain custody of pools, provide client asset accounts, or accept deposits.
                </p>
              </div>

              {/* Article 2 */}
              <div className="space-y-1">
                <h4 className="text-[10px] font-mono text-purple-400 uppercase tracking-wider font-extrabold pb-1 border-b border-neutral-900">
                  ARTICLE II: INDIAN REGULATORY NON-SEBI DECLARATION
                </h4>
                <p className="text-[10px] text-neutral-300 leading-normal font-sans">
                  Please note: **We are NOT SEBI-registered investment advisors** under the Securities and Exchange Board of India. We do not provide personalized portfolio advisory, tax consultations, or financial investment advice. All trading models are fully generic and represent rule-based mechanical systems. Use of the system constitutes custom lot inputs directed strictly by the client.
                </p>
              </div>

              {/* Article 3 */}
              <div className="space-y-1">
                <h4 className="text-[10px] font-mono text-amber-500 uppercase tracking-wider font-extrabold pb-1 border-b border-neutral-900">
                  ARTICLE III: TRADING RISKS AND ZERO GUARANTEES
                </h4>
                <p className="text-[10px] text-neutral-300 leading-normal font-sans">
                  High-frequency leverage accounts on spot gold (XAUUSD) or major currencies involve extremely high degrees of speculative risk. Drawdowns, swaps, and broker execution slippage are native facets of international currency markets. **ShriVatsa Algo holds absolutely zero liability for capital drawdowns or losses.** Past positive performance does not guarantee future results.
                </p>
              </div>

              {/* Article 4 */}
              <div className="space-y-1">
                <h4 className="text-[10px] font-mono text-rose-500 uppercase tracking-wider font-extrabold pb-1 border-b border-neutral-900">
                  ARTICLE IV: INTELLECTUAL PROPERTY & DECRYPTION RIGHTS
                </h4>
                <p className="text-[10px] text-neutral-300 leading-normal font-sans">
                  Any attempt to reverse engineer, decompile, or copy outstanding API route handshakes, Singapore pod routing addresses, or underlying grid code leads to immediate digital license suspension without refund, and potential litigation.
                </p>
              </div>

            </div>

            {/* Spacing Divider */}
            <div className="my-3 font-mono text-[8px] text-[#A3A3A3] tracking-widest text-center">
              • COVENANT CODE Mapped: SV-LEGAL-REG-04 •
            </div>

            {/* Terms confirmation */}
            <div className="p-4 bg-neutral-950 rounded-xl border border-neutral-900 space-y-4 select-none mb-8">
              <div className="flex items-start gap-3">
                <input 
                  type="checkbox" 
                  id="acknowledge-disclaimer-check"
                  checked={signed}
                  onChange={(e) => setSigned(e.target.checked)}
                  className="w-4.5 h-4.5 rounded text-[#D4AF37] bg-neutral-900 border-neutral-800 focus:ring-0 focus:outline-none focus:ring-offset-0 shrink-0 cursor-pointer mt-0.5"
                />
                <label 
                  htmlFor="acknowledge-disclaimer-check"
                  className="text-[9.5px] text-neutral-400 leading-normal pl-0.5 text-left cursor-pointer hover:text-white transition-colors block font-sans"
                >
                  I acknowledge this SEBI non-advised status disclosure and certify my mature capability in linking automated lot multipliers on our MT5 account.
                </label>
              </div>

              <button
                type="button"
                onClick={handleAcceptance}
                disabled={!signed}
                className={`w-full py-3.5 border font-mono text-[9px] font-extrabold uppercase tracking-widest transition-all rounded-xl cursor-pointer ${
                  signed 
                    ? "border-[#D4AF37] text-black bg-[#D4AF37] font-black shadow-[0_0_12px_rgba(212,175,55,0.15)]" 
                    : "border-neutral-800 text-neutral-600 cursor-not-allowed bg-transparent"
                }`}
                id="accept-terms-and-covenants-btn"
              >
                {signed ? "CONFIRM ACCEPTANCE DECREE ✓" : "CONFIRM ACCEPTANCE DECREE"}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
