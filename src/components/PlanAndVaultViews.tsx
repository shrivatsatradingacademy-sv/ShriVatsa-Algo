import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Check, 
  HelpCircle, 
  ArrowRight, 
  Server, 
  Coins, 
  Calculator, 
  TrendingUp, 
  AlertCircle, 
  ChevronDown, 
  ExternalLink,
  DollarSign
} from "lucide-react";
import { PRICING_PLANS, DEPOSIT_STEPS } from "../mockData";

interface PlanAndVaultProps {
  viewMode: "pricing" | "withdrawal" | "deposit";
  onNavigate: (tab: string) => void;
}

export default function PlanAndVaultViews({ viewMode, onNavigate }: PlanAndVaultProps) {
  
  // States for Withdrawal / Profit Split Calculator
  const [withdrawAmount, setWithdrawAmount] = useState<number>(1000);
  const [withdrawSuccess, setWithdrawSuccess] = useState(false);
  const [withdrawPincode, setWithdrawPincode] = useState("");
  const [isRequesting, setIsRequesting] = useState(false);

  // States for step-by-step Accordion on Deposit Page
  const [openStep, setOpenStep] = useState<number | null>(1);

  // Simulated withdrawal transaction lists
  const [withdrawHistory, setWithdrawHistory] = useState([
    { id: "W-8002", amt: "$2,400.00", split: "$480.00", target: "crypto-wallet", date: "May 14, 2026", status: "SETTLED" },
    { id: "W-8001", amt: "$1,500.00", split: "$300.00", target: "Vantage SG", date: "Apr 28, 2026", status: "SETTLED" }
  ]);

  const calculateSplit = (total: number) => {
    const split20 = total * 0.2;
    const client80 = total * 0.8;
    return { client80, split20 };
  };

  const handleWithdrawRequest = (e: React.FormEvent) => {
    e.preventDefault();
    if (withdrawAmount <= 50) return;
    setIsRequesting(true);
    setTimeout(() => {
      setIsRequesting(false);
      setWithdrawSuccess(true);
      
      const newTx = {
        id: `W-800${withdrawHistory.length + 1}`,
        amt: `$${withdrawAmount.toFixed(2)}`,
        split: `$${(withdrawAmount * 0.2).toFixed(2)}`,
        target: "Linked Broker Vault",
        date: "Just now",
        status: "SETTLED"
      };

      setWithdrawHistory([newTx, ...withdrawHistory]);
    }, 1800);
  };

  const { client80, split20 } = calculateSplit(withdrawAmount);

  return (
    <div className="flex-1 flex flex-col p-5 bg-neutral-950 text-slate-100 overflow-x-hidden" id="plan-and-vault-views">
      
      {/* ------------------ MODULE 1: PRICING PLANS SCREEN ------------------ */}
      {viewMode === "pricing" && (
        <div className="space-y-6" id="pricing-plan-view-module">
          <div className="text-center">
            <span className="text-[10px] font-mono text-amber-500 uppercase tracking-widest font-bold">HIGH SPEED NODES</span>
            <h2 className="text-xl font-bold text-white uppercase mt-1">Algorithmic License Plans</h2>
            <p className="text-xs text-neutral-400 mt-1">Acquire lifetime access. Simple one-time licensing fee.</p>
          </div>

          {/* Pricing cards grid */}
          <div className="space-y-4">
            {PRICING_PLANS.map((plan) => (
              <div 
                key={plan.id}
                className={`p-6 rounded-2xl border bg-gradient-to-b relative overflow-hidden transition-all ${
                  plan.recommended 
                    ? "border-amber-500/50 from-neutral-900 to-amber-950/10 shadow-[0_5px_30px_-5px_rgba(245,158,11,0.15)]" 
                    : "border-neutral-900 from-neutral-900 via-neutral-950 to-neutral-950"
                }`}
              >
                {plan.recommended && (
                  <div className="absolute top-3 right-3 px-2 py-0.5 bg-amber-500 text-black font-semibold font-mono text-[8px] uppercase rounded-xs tracking-wider">
                    RECOMMENDED VALUE
                  </div>
                )}

                <span className="text-[10px] font-mono text-neutral-450 uppercase block">{plan.subtitle}</span>
                <h3 className="text-base font-black text-white uppercase mt-1">{plan.title}</h3>
                
                <div className="mt-3 flex items-baseline gap-1.5 border-b border-neutral-900 pb-4">
                  <span className="text-3xl font-black font-mono text-amber-400">{plan.price}</span>
                  <span className="text-[10px] font-mono text-neutral-400">ONE TIME LICENSE</span>
                </div>

                <ul className="space-y-2 mt-4 text-[11px] text-neutral-300 font-sans">
                  {plan.features.map((f, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <Check size={12} className="text-amber-500" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>

                <button 
                  onClick={() => onNavigate("deposit")}
                  className={`w-full py-3 rounded-xl font-bold text-xs mt-6 uppercase tracking-wider transition-colors cursor-pointer flex items-center justify-center gap-1 ${
                    plan.recommended
                      ? "bg-amber-500 hover:bg-amber-400 text-black text-xs"
                      : "bg-neutral-800 hover:bg-neutral-700 text-slate-100 text-xs"
                  }`}
                  id={`purchase-license-btn-${plan.id}`}
                >
                  <span>INITIALIZE SETUP MODULE</span>
                  <ArrowRight size={12} />
                </button>
              </div>
            ))}
          </div>

          {/* CRITICAL PROFIT SPLIT NOTICE CARD (MANDATORY IN SPEC) */}
          <div className="p-4 rounded-xl bg-purple-950/10 border border-purple-500/20 text-center relative overflow-hidden shadow-[inset_0_1px_3px_rgba(0,0,0,0.8)]">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-12 bg-purple-600/5 rounded-full blur-xl pointer-events-none" />
            <span className="text-[10px] font-mono text-purple-400 font-bold uppercase tracking-wider block mb-1">
              PROFIT SPLIT AGREEMENT
            </span>
            <p className="text-xs font-bold leading-normal text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-white to-purple-400">
              “Only when you withdraw profits, 20% profit split will be applicable.”
            </p>
          </div>
        </div>
      )}


      {/* ------------------ MODULE 2: WITHDRAWAL & PROFIT SPLIT CALCULATOR ------------------ */}
      {viewMode === "withdrawal" && (
        <div className="space-y-6" id="withdrawal-split-view-module">
          <div className="text-center">
            <span className="text-[10px] font-mono text-purple-400 uppercase tracking-widest font-bold">SECURED LEDGER</span>
            <h2 className="text-xl font-bold text-white uppercase mt-1">WITHDRAWALS & VAULT</h2>
            <p className="text-xs text-neutral-400 mt-1">Audit broker balance and claim profits securely.</p>
          </div>

          {/* Wallet Balance Cards Grid */}
          <div className="grid grid-cols-2 gap-3 mb-4">
            <div className="bg-neutral-900/40 border border-neutral-900 rounded-xl p-4 text-left">
              <span className="text-[8px] font-mono text-neutral-500 uppercase">Broker Balance</span>
              <h3 className="text-base font-extrabold font-mono text-slate-100 mt-1">$14,850.42</h3>
              <p className="text-[8px] text-emerald-400 font-mono">+$240.20 live gold edge</p>
            </div>
            <div className="bg-neutral-900/40 border border-neutral-900 rounded-xl p-4 text-left">
              <span className="text-[8px] font-mono text-neutral-500 uppercase">Net Realized Profit</span>
              <h3 className="text-base font-extrabold font-mono text-amber-400 mt-1">$14,550.42</h3>
              <p className="text-[8px] text-neutral-400 font-mono">From initial $300 deposit</p>
            </div>
          </div>

          {/* Interactive sliding calculator */}
          <div className="bg-gradient-to-b from-neutral-900 to-neutral-950 border border-neutral-900 rounded-2xl p-5 relative">
            <div className="flex items-center gap-1.5 mb-2.5">
              <Calculator size={13} className="text-amber-500" />
              <h4 className="text-xs font-bold text-white uppercase tracking-wider">Dynamic 20% Split Calculator</h4>
            </div>

            <p className="text-[9px] text-neutral-450 leading-normal mb-5 uppercase font-mono">
              ★ 20% profit split applicable on every withdrawal
            </p>

            <div className="space-y-4 font-mono">
              <div>
                <div className="flex justify-between items-center text-xs mb-1.5">
                  <span className="text-neutral-400">Target Withdrawal</span>
                  <span className="text-white font-extrabold text-sm">${withdrawAmount} USD</span>
                </div>
                
                {/* Simulated slider Range */}
                <input 
                  type="range"
                  min="100"
                  max="5000"
                  step="100"
                  value={withdrawAmount}
                  onChange={(e) => setWithdrawAmount(Number(e.target.value))}
                  className="w-full h-1 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-amber-500"
                />
              </div>

              {/* Split distribution results */}
              <div className="grid grid-cols-2 gap-3 bg-black/40 border border-neutral-900 p-3 rounded-xl text-[11px]">
                <div className="border-r border-neutral-900 pr-1">
                  <span className="text-neutral-500 block">Your Pocket (80%):</span>
                  <span className="text-emerald-400 font-bold font-mono text-sm">
                    ${client80.toFixed(2)}
                  </span>
                </div>
                <div className="pl-1">
                  <span className="text-neutral-500 block">Algo Service (20%):</span>
                  <span className="text-amber-500 font-bold font-mono text-sm">
                    ${split20.toFixed(2)}
                  </span>
                </div>
              </div>

              {/* Secure withdraw action container */}
              <AnimatePresence mode="wait">
                {!withdrawSuccess ? (
                  <form onSubmit={handleWithdrawRequest} className="space-y-2 mt-4 pt-2">
                    <input 
                      type="text"
                      required
                      placeholder="Enter Vault Pin Code"
                      value={withdrawPincode}
                      onChange={(e) => setWithdrawPincode(e.target.value)}
                      className="w-full px-3 py-2 bg-neutral-950 border border-neutral-800 focus:border-amber-500 rounded-xl text-xs text-white placeholder-neutral-600 focus:outline-none"
                    />
                    <button
                      type="submit"
                      disabled={isRequesting}
                      className="w-full py-3.5 bg-amber-500 hover:bg-amber-400 font-bold text-black text-xs uppercase tracking-widest rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1"
                      id="submit-withdraw-calculation-btn"
                    >
                      {isRequesting ? (
                        <span className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                      ) : (
                        <span>REQUEST SECURE WITHDRAWAL VIA MT5</span>
                      )}
                    </button>
                  </form>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-xl space-y-2 text-center"
                    id="withdrawal-success-banner"
                  >
                    <span className="text-emerald-400 text-lg">✓</span>
                    <h5 className="text-xs font-bold text-white uppercase">Withdrawal Request Transmitted</h5>
                    <p className="text-[10px] text-neutral-400 leading-tight">
                      Withdrawal node configured successfully. MT5 balance will update shortly upon 20% system credit transfer.
                    </p>
                    <button 
                      onClick={() => { setWithdrawSuccess(false); setWithdrawPincode(""); }}
                      className="text-[9px] text-purple-400 font-bold block mx-auto underline pt-1"
                    >
                      Process another simulation
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Withdrawal History List */}
          <div>
            <h4 className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest pl-1 mb-3">
              Vault Payout Ledger
            </h4>
            <div className="space-y-2.5">
              {withdrawHistory.map((w, i) => (
                <div key={i} className="p-4 bg-neutral-900/20 border border-neutral-900/60 rounded-xl flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="w-7 h-7 bg-purple-500/10 rounded-lg flex items-center justify-center text-[10px] text-purple-400 font-bold font-mono">
                      W
                    </div>
                    <div>
                      <div className="text-xs font-bold text-white">{w.id} • {w.target}</div>
                      <span className="text-[8px] font-mono text-neutral-500 block uppercase">
                        20% Service fee split: {w.split}
                      </span>
                    </div>
                  </div>
                  <div className="text-right font-mono">
                    <span className="text-xs font-extrabold text-amber-400 block">{w.amt}</span>
                    <span className="text-[7.5px] font-bold text-emerald-400 bg-emerald-400/10 px-1 py-0.2 rounded-xs">
                      {w.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}


      {/* ------------------ MODULE 3: MINIMUM DEPOSIT & STEP GUIDE ------------------ */}
      {viewMode === "deposit" && (
        <div className="space-y-6" id="deposit-guide-view-module">
          <div className="text-center">
            <span className="text-[10px] font-mono text-amber-500 uppercase tracking-widest font-bold">MANDATORY FUNDING</span>
            <h2 className="text-xl font-bold text-white uppercase mt-1">Minimum Deposit Guide</h2>
            <p className="text-xs text-neutral-400 mt-1">Link your brokerage portfolio to active server nodes.</p>
          </div>

          {/* $300 MINT DEPOSIT CALLOUT */}
          <div className="p-5 rounded-2xl bg-gradient-to-r from-red-950/20 via-neutral-900 to-amber-950/20 border border-red-500/25 relative overflow-hidden shadow-2xl text-center">
            <div className="absolute top-2 right-3 text-red-500/10 font-bold font-mono text-xs select-none">
              SV-RISK-NOTICE
            </div>
            <span className="text-rose-400 text-lg block animate-pulse">⚠️</span>
            <span className="text-[10px] font-mono text-red-400 tracking-wider font-bold block mt-1.5 uppercase">
              MANDATORY REQUIREMENT
            </span>
            <div className="text-3xl font-black font-mono text-white mt-1">
              $300 USD <span className="text-xs text-neutral-400 font-sans font-medium">Minimum</span>
            </div>
            <p className="text-[11px] text-neutral-300 leading-normal max-w-sm mx-auto mt-2.5">
              To guarantee functional grid buffers and protect floating margins against automated volatility, a strict deposit of **$300** is mandatory on your linked brokerage account.
            </p>
          </div>

          {/* Expandable Step Accordions */}
          <div>
            <h4 className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest pl-1 mb-3">
              Server Activation Checklist ({DEPOSIT_STEPS.length} Stages)
            </h4>

            <div className="space-y-2.5">
              {DEPOSIT_STEPS.map((s) => {
                const isOpen = openStep === s.number;
                return (
                  <div 
                    key={s.number}
                    className="border border-neutral-900 rounded-xl overflow-hidden bg-neutral-900/20 transition-all"
                  >
                    <button
                      onClick={() => setOpenStep(isOpen ? null : s.number)}
                      className="w-full p-4 flex items-center justify-between text-left text-xs font-bold text-white hover:bg-neutral-900/60 transition-colors cursor-pointer"
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-[9px] font-mono bg-amber-400/10 border border-amber-500/10 text-amber-500 px-1.5 py-0.5 rounded-sm">
                          {s.badge}
                        </span>
                        <span>{s.title}</span>
                      </div>
                      <ChevronDown 
                        size={14} 
                        className={`text-neutral-500 transition-transform duration-300 ${isOpen ? "rotate-180 text-amber-400" : ""}`} 
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0 }}
                          animate={{ height: "auto" }}
                          exit={{ height: 0 }}
                          transition={{ duration: 0.25 }}
                          className="overflow-hidden"
                        >
                          <div className="px-4 pb-4.5 text-[11px] text-neutral-400 leading-relaxed pt-1 border-t border-neutral-900/40 space-y-3 font-sans">
                            <p>{s.description}</p>
                            {s.number === 1 && (
                              <a 
                                href="https://www.vantagemarkets.com" 
                                target="_blank" 
                                rel="noreferrer"
                                className="inline-flex items-center gap-1 px-3 py-1 bg-amber-500 rounded-lg text-[10px] text-black font-extrabold font-mono uppercase mt-1 pointer-events-none"
                              >
                                <span>Brokerage Partner URL (Link Placeholder)</span>
                                <ExternalLink size={10} />
                              </a>
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Connect settings link CTA shortcut */}
          <div className="pt-4 mb-4">
            <button
              onClick={() => onNavigate("settings")}
              className="w-full py-4 rounded-xl border border-dashed border-amber-500/30 hover:border-amber-400/80 transition-all font-bold text-xs uppercase tracking-widest text-amber-400 font-mono flex items-center justify-center gap-1.5 cursor-pointer"
              id="deposit-goto-link-credentials-btn"
            >
              <span>CONNECT MT5 CREDS IN SETTINGS →</span>
            </button>
          </div>

        </div>
      )}

    </div>
  );
}
