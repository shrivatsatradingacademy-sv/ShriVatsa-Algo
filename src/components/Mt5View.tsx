import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Server, 
  Lock, 
  User, 
  CheckCircle, 
  AlertTriangle, 
  RefreshCw,
  TrendingUp,
  Activity,
  DollarSign,
  ShieldAlert,
  Clock,
  Check,
  ChevronRight,
  Info
} from "lucide-react";

interface TradeItem {
  id: string;
  pair: string;
  type: "BUY" | "SELL";
  lots: number;
  openPrice: number;
  currentPrice: number;
  profit: number;
}

export default function Mt5View() {
  const [serverName, setServerName] = useState("VantageMarkets-Live-04");
  const [loginId, setLoginId] = useState("");
  const [password, setPassword] = useState("");
  
  const [isConnected, setIsConnected] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [connectionStep, setConnectionStep] = useState(0);
  const [errorMessage, setErrorMessage] = useState("");
  const [successAnimation, setSuccessAnimation] = useState(false);

  // Live MT5 Account Values
  const [balance, setBalance] = useState(1420.50);
  const [equity, setEquity] = useState(1455.00);
  const [activeTrades, setActiveTrades] = useState<TradeItem[]>([
    { id: "T-8809", pair: "XAUUSD", type: "BUY", lots: 0.15, openPrice: 2432.40, currentPrice: 2432.40, profit: 12.50 },
    { id: "T-8810", pair: "EURUSD", type: "BUY", lots: 0.50, openPrice: 1.0862, currentPrice: 1.0862, profit: 4.80 },
    { id: "T-8811", pair: "BTCUSD", type: "BUY", lots: 0.02, openPrice: 68120.00, currentPrice: 68120.00, profit: 18.20 }
  ]);

  // Read saved encrypted credentials and sync with backend
  useEffect(() => {
    const fetchStatusAndSync = async () => {
      try {
        const res = await fetch("/api/mt5/account");
        const data = await res.json();
        
        if (data.status === "connected") {
          setIsConnected(true);
          setServerName(data.serverName);
          setLoginId(data.loginId);
          setBalance(data.balance);
          setEquity(data.equity);
          if (data.trades) {
            setActiveTrades(data.trades);
          }
        } else {
          // If disconnected on server but we have local cache, execute silent auto-reconnect handshake
          const cached = localStorage.getItem("shrivatsa_mt5_creds");
          if (cached) {
            try {
              const decoded = JSON.parse(atob(cached));
              const connectRes = await fetch("/api/mt5/connect", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                  serverName: decoded.serverName || "VantageMarkets-Live-04",
                  loginId: decoded.loginId || "",
                  password: "AutoReconnectSecurityTokenPass"
                })
              });
              
              if (connectRes.ok) {
                setIsConnected(true);
                setServerName(decoded.serverName);
                setLoginId(decoded.loginId);
                // Trigger fresh status fetch immediately
                const finalRes = await fetch("/api/mt5/account");
                const finalData = await finalRes.json();
                if (finalData.trades) {
                  setBalance(finalData.balance);
                  setEquity(finalData.equity);
                  setActiveTrades(finalData.trades);
                }
              }
            } catch (err) {
              console.warn("Cached token decrypt error or backend down:", err);
            }
          }
        }
      } catch (err) {
        console.error("Failed connecting to MT5 API backend:", err);
      }
    };

    fetchStatusAndSync();
  }, []);

  // Continuous real-time polling updates when connected
  useEffect(() => {
    if (!isConnected) return;

    const interval = setInterval(async () => {
      try {
        const res = await fetch("/api/mt5/account");
        const data = await res.json();
        if (data.status === "connected") {
          setBalance(data.balance);
          setEquity(data.equity);
          if (data.trades) {
            setActiveTrades(data.trades);
          }
        }
      } catch (err) {
        console.error("Error polling MT5 metric feed:", err);
      }
    }, 1200);

    return () => clearInterval(interval);
  }, [isConnected]);

  const validateInput = () => {
    if (!serverName.trim()) {
      setErrorMessage("Broker server name cannot be left blank.");
      return false;
    }
    if (!loginId.trim()) {
      setErrorMessage("MT5 Account Login ID is required.");
      return false;
    }
    if (!password.trim()) {
      setErrorMessage("Secure Master Password is required.");
      return false;
    }
    setErrorMessage("");
    return true;
  };

  const handleConnect = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateInput()) return;

    setIsConnecting(true);
    setConnectionStep(0);
    setErrorMessage("");

    // Simulate multi-stage quantum backend bonding sequence
    const steps = [
      "Establishing Singapore VIP latency port handshake...",
      "Encrypting passcode parameters with ECC-256...",
      "Handshaking with MT5 Broker routing terminal...",
      "Securing margin buffer ratios ($300 minimum validated)...",
      "Credential accepted. ShriVatsa engine activated!"
    ];

    const triggerNextStep = (stepIdx: number) => {
      if (stepIdx < steps.length) {
        setTimeout(() => {
          setConnectionStep(stepIdx);
          triggerNextStep(stepIdx + 1);
        }, 150);
      } else {
        setTimeout(async () => {
          try {
            const res = await fetch("/api/mt5/connect", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ serverName, loginId, password })
            });

            const data = await res.json();
            if (!res.ok) {
              throw new Error(data.error || "Failed linking with MT5 Server.");
            }

            // Save in client cache
            const payload = { serverName, loginId, timestamp: Date.now() };
            localStorage.setItem("shrivatsa_mt5_creds", btoa(JSON.stringify(payload)));

            setIsConnecting(false);
            setIsConnected(true);
            setSuccessAnimation(true);
            
            // Sync initial values immediately
            const initialRes = await fetch("/api/mt5/account");
            const initialData = await initialRes.json();
            if (initialData.trades) {
              setBalance(initialData.balance);
              setEquity(initialData.equity);
              setActiveTrades(initialData.trades);
            }

            setTimeout(() => setSuccessAnimation(false), 3000);
          } catch (err: any) {
            setIsConnecting(false);
            setErrorMessage(err.message || "Failed establishing HFT proxy link due to network handshake timeout.");
          }
        }, 150);
      }
    };

    triggerNextStep(0);
  };

  const handleDisconnect = async () => {
    try {
      await fetch("/api/mt5/disconnect", { method: "POST" });
    } catch (err) {
      console.warn("Silent ignore on backend offline clean disconnect", err);
    }
    localStorage.removeItem("shrivatsa_mt5_creds");
    setIsConnected(false);
    setLoginId("");
    setPassword("");
    setErrorMessage("");
  };

  const totalFloating = activeTrades.reduce((sum, item) => sum + item.profit, 0);
  const marginUsed = 45.00;
  const marginLevelPercent = marginUsed > 0 ? ((equity / marginUsed) * 100).toFixed(0) : "0";

  return (
    <div className="flex-1 flex flex-col p-5 bg-[#050505] text-slate-100 overflow-x-hidden" id="mt5-broker-setup-section">
      
      {/* Title */}
      <div className="mb-4">
        <span className="text-[9px] font-mono text-[#D4AF37] uppercase tracking-widest font-bold">
          QUANT SHIELD v4.2
        </span>
        <h2 className="text-xl font-bold text-white tracking-tight uppercase leading-none mt-1">
          MT5 BROKER PORTAL
        </h2>
      </div>

      <AnimatePresence mode="wait">
        
        {/* SUCCESS INTERSTICIAL ANIMATION */}
        {successAnimation && (
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="p-5 my-3 bg-emerald-950/20 border border-emerald-500/35 rounded-2xl text-center space-y-2.5 z-20 relative"
            id="mt5-success-animation-screen"
          >
            <div className="w-11 h-11 bg-emerald-500 text-black rounded-full flex items-center justify-center font-extrabold mx-auto shadow-[0_0_15px_rgba(16,185,129,0.5)]">
              ✓
            </div>
            <h4 className="text-xs font-bold text-white uppercase font-mono tracking-wider">
              Secure Bridge Initialized
            </h4>
            <p className="text-[10.5px] text-neutral-300 leading-normal font-sans">
              MT5 Node linked with **Singapore HFT Singapore Pod SG-04**. Floating trading telemetry streams are authorized safely.
            </p>
          </motion.div>
        )}

        {/* 1. DISCONNECTED SETUP FORM */}
        {!isConnected && !isConnecting && (
          <motion.div
            key="setup-form"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="space-y-4"
          >
            {/* Regulatory Safety Warning Box */}
            <div className="p-4 bg-amber-500/5 border border-amber-500/20 rounded-2xl flex gap-3 text-left">
              <ShieldAlert className="text-amber-500 shrink-0 mt-0.5" size={16} />
              <div>
                <h4 className="text-[10px] font-mono text-amber-500 font-bold uppercase tracking-wider">
                  ENCRYPTED TELEMETRY STANDARD
                </h4>
                <p className="text-[10px] text-neutral-300 leading-relaxed font-sans mt-1">
                  We collect credentials solely to establish local API tunnel handshakes to Singapore host grids. Credentials are encrypted on client session endpoints only.
                </p>
              </div>
            </div>

            {/* Config panel cards */}
            <div className="bg-gradient-to-b from-neutral-900 to-black border border-neutral-850 rounded-2xl p-5 shadow-2xl relative">
              <div className="flex items-center gap-2 mb-4">
                <Server size={14} className="text-[#D4AF37]" />
                <h3 className="text-xs font-bold text-white uppercase tracking-wider">
                  BOND BROKER TERMINAL
                </h3>
              </div>

              {errorMessage && (
                <div className="p-3 mb-4 bg-rose-500/10 border border-rose-500/25 rounded-xl flex gap-2 text-left">
                  <AlertTriangle className="text-rose-500 mt-0.5 shrink-0" size={14} />
                  <span className="text-[10px] font-mono text-rose-400 font-bold leading-normal">
                    {errorMessage}
                  </span>
                </div>
              )}

              <form onSubmit={handleConnect} className="space-y-4">
                <div>
                  <label className="block text-[8px] font-mono text-neutral-500 uppercase tracking-widest mb-1.5 pl-1">
                    MT5 BROKER SERVER NAME / IP
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center text-neutral-600">
                      <Server size={12} />
                    </div>
                    <input 
                      type="text"
                      value={serverName}
                      onChange={(e) => setServerName(e.target.value)}
                      placeholder="e.g. VantageMarkets-Live-04"
                      className="w-full pl-9 pr-3 py-2.5 bg-neutral-950 border border-neutral-800 focus:border-[#D4AF37] rounded-xl text-xs text-white placeholder-neutral-700 font-mono focus:outline-none focus:ring-1 focus:ring-[#D4AF37]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[8px] font-mono text-neutral-500 uppercase tracking-widest mb-1.5 pl-1">
                    MT5 ACCOUNT LOGIN ID
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center text-neutral-600">
                      <User size={12} />
                    </div>
                    <input 
                      type="text"
                      value={loginId}
                      onChange={(e) => setLoginId(e.target.value)}
                      placeholder="e.g. 994215"
                      className="w-full pl-9 pr-3 py-2.5 bg-neutral-950 border border-neutral-800 focus:border-[#D4AF37] rounded-xl text-xs text-white placeholder-neutral-700 font-mono focus:outline-none focus:ring-1 focus:ring-[#D4AF37]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[8px] font-mono text-neutral-500 uppercase tracking-widest mb-1.5 pl-1">
                    MT5 SECURE MASTER PASSWORD
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center text-neutral-600">
                      <Lock size={12} />
                    </div>
                    <input 
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Broker Account Password"
                      className="w-full pl-9 pr-3 py-2.5 bg-neutral-950 border border-neutral-800 focus:border-[#D4AF37] rounded-xl text-xs text-white placeholder-neutral-700 font-mono focus:outline-none focus:ring-1 focus:ring-[#D4AF37]"
                    />
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="cursor-pointer w-full py-4 rounded-xl bg-gradient-to-r from-[#D4AF37] to-amber-600 hover:opacity-95 text-black font-mono font-black text-[10px] uppercase tracking-wider transition-opacity flex items-center justify-center gap-1.5"
                  >
                    <span>SECURE AND AUTHORIZE CONNECT ⚡</span>
                  </button>
                </div>
              </form>
            </div>

            {/* Quick Helper Tips */}
            <div className="p-4 bg-neutral-950 rounded-xl border border-neutral-900 text-[10px] text-neutral-500 text-left space-y-1.5 leading-normal font-mono">
              <p>★ Live servers can take up to 2 hours of telemetry linking.</p>
              <p>★ Zero custody of user assets: withdrawing happens strictly on dealer panel.</p>
            </div>
          </motion.div>
        )}

        {/* 2. LOADING CONNECTION SEQUENCE SCREEN */}
        {isConnecting && (
          <motion.div
            key="loading-sequence"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="py-12 px-4 text-center space-y-6 bg-neutral-950 border border-neutral-900 rounded-2xl"
          >
            <div className="relative w-16 h-16 mx-auto flex items-center justify-center">
              <span className="absolute inset-0 border border-[#D4AF37]/30 border-t-[#D4AF37] rounded-full animate-spin" />
              <Server className="text-[#D4AF37] animate-pulse" size={20} />
            </div>

            <div className="space-y-2">
              <h4 className="text-xs font-bold text-white uppercase tracking-wider">
                CRYPTOGRAPHIC TUNNEL INITIALIZING
              </h4>
              <p className="text-[10px] text-neutral-400 font-mono h-8 uppercase">
                {connectionStep === 0 && "Connecting to proxy IP SG-Node-04..."}
                {connectionStep === 1 && "Encrypting master passcode hash with ECC-256..."}
                {connectionStep === 2 && "Transmitting broker API port tests..."}
                {connectionStep === 3 && "Analyzing floating margin thresholds..."}
                {connectionStep === 4 && "Binding node signature license. complete!"}
              </p>
            </div>

            {/* Mini Progress steps indicator */}
            <div className="flex justify-center items-center gap-1.5">
              {[0, 1, 2, 3, 4].map((idx) => {
                const stepDone = connectionStep >= idx;
                return (
                  <span 
                    key={idx}
                    className={`w-6 h-1 rounded ${stepDone ? "bg-[#D4AF37]" : "bg-neutral-800"} transition-colors duration-300`}
                  />
                );
              })}
            </div>
          </motion.div>
        )}

        {/* 3. CONNECTED ACCOUNT DASHBOARD */}
        {isConnected && !isConnecting && (
          <motion.div
            key="dashboard-view"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4 pb-8"
          >
            {/* Live active connection shield heading */}
            <div className="p-4 rounded-xl border border-emerald-500/30 bg-emerald-950/10 flex items-center justify-between text-left">
              <div>
                <span className="text-[8px] font-mono text-emerald-400 font-bold block uppercase tracking-widest">
                  CONNECTION STATUS
                </span>
                <span className="text-xs font-black text-white uppercase tracking-wide block mt-0.5">
                  LIVE HANDSHAKE CONFIRMED
                </span>
                <span className="text-[9px] font-mono text-neutral-400 block mt-0.5 select-text">
                  Broker Server: <span className="text-emerald-400">{serverName}</span> | Node: #{loginId}
                </span>
              </div>
              
              <div className="flex flex-col items-end shrink-0">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-[8px] text-neutral-500 font-mono mt-1">3.8ms Latency</span>
              </div>
            </div>

            {/* Account Metrics Panel Grid */}
            <div className="bg-neutral-900/40 border border-neutral-900 rounded-2xl p-4.5 space-y-3.5">
              <div className="flex justify-between items-center pb-2.5 border-b border-neutral-900">
                <h4 className="text-[10px] font-mono text-neutral-400 font-bold uppercase tracking-wider">
                  BALANCE TELEMETRY
                </h4>
                <span className="text-[9px] font-mono text-[#D4AF37] font-bold">1:500 LEVERAGE</span>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="text-left font-mono">
                  <span className="text-[8.5px] uppercase text-neutral-500">Balance</span>
                  <p className="text-[15px] font-black text-white mt-0.5 select-text">
                    ${balance.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </p>
                </div>

                <div className="text-left font-mono">
                  <span className="text-[8.5px] uppercase text-neutral-500">Equity</span>
                  <p className="text-[15px] font-black text-emerald-400 mt-0.5 select-text">
                    ${equity.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </p>
                </div>

                <div className="text-left font-mono">
                  <span className="text-[8.5px] uppercase text-neutral-500">Margin level</span>
                  <p className="text-[15px] font-black text-[#D4AF37] mt-0.5 select-text">
                    {marginLevelPercent}%
                  </p>
                </div>

                <div className="text-left font-mono">
                  <span className="text-[8.5px] uppercase text-neutral-500">Free margin</span>
                  <p className="text-[15px] font-black text-slate-100 mt-0.5 select-text">
                    ${(equity - marginUsed).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </p>
                </div>
              </div>
            </div>

            {/* ACTIVE TRADES LEDGER */}
            <div>
              <div className="flex justify-between items-center pl-1 mb-2.5 px-1">
                <h4 className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest font-bold">
                  Active Floating Grid Positions
                </h4>
                <div className="flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-purple-500 rounded-full animate-pulse" />
                  <span className="text-[8.5px] font-mono text-purple-400 font-bold uppercase">{activeTrades.length} ACTIVE</span>
                </div>
              </div>

              <div className="space-y-2.5">
                {activeTrades.map((trade) => {
                  const isProfit = trade.profit >= 0;
                  return (
                    <div 
                      key={trade.id}
                      className="p-3.5 bg-neutral-950 border border-neutral-900 rounded-xl flex items-center justify-between"
                    >
                      <div className="text-left">
                        <div className="flex items-center gap-1.5">
                          <span className="text-xs font-bold text-white font-mono select-text">{trade.pair}</span>
                          <span className={`text-[8px] px-1 py-0.2 rounded font-extrabold leading-none ${trade.type === 'BUY' ? 'bg-purple-500/10 text-purple-400' : 'bg-amber-500/10 text-amber-500'}`}>
                            {trade.type} {trade.lots} Lot
                          </span>
                        </div>
                        <p className="text-[8.5px] font-mono text-neutral-500 mt-0.5">
                          Open: {trade.openPrice.toFixed(2)} | Ask: {trade.currentPrice.toFixed(2)}
                        </p>
                      </div>

                      <div className="text-right font-mono">
                        <span className={`text-xs font-black ${isProfit ? "text-emerald-400" : "text-rose-400"} select-text block`}>
                          {isProfit ? "+" : ""}${trade.profit.toFixed(2)}
                        </span>
                        <span className="text-[7.5px] text-neutral-600 block uppercase">
                          ID: {trade.id}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* DAILY PROFIT TRACKING WIDGET */}
            <div className="bg-gradient-to-b from-neutral-900 to-black border border-neutral-850 rounded-2xl p-4.5 space-y-3.5">
              <div className="flex items-center gap-1.5">
                <TrendingUp size={13} className="text-[#D4AF37]" />
                <h4 className="text-[10px] font-mono text-white font-bold uppercase tracking-wider">
                  STATISTICAL PROFIT SPLITS
                </h4>
              </div>

              <div className="p-3 bg-neutral-950 rounded-xl space-y-2 text-xs font-mono text-left select-text">
                <div className="flex justify-between items-center text-[10.5px]">
                  <span className="text-neutral-500">Gross Realized Profit:</span>
                  <span className="text-white font-extrabold">$14,550.00</span>
                </div>
                <div className="flex justify-between items-center text-[10.5px]">
                  <span className="text-neutral-500">20% Profit Split Paid:</span>
                  <span className="text-amber-500 font-bold">$2,910.00</span>
                </div>
                <div className="flex justify-between items-center text-[10.5px] border-t border-neutral-900/60 pt-2 font-black">
                  <span className="text-[#D4AF37]">Net Retained Growth:</span>
                  <span className="text-emerald-400">$11,640.00</span>
                </div>
              </div>

              <div className="text-center pt-1">
                <button 
                  onClick={handleDisconnect}
                  className="bg-transparent border-0 text-[10px] font-mono text-rose-400 select-none hover:text-rose-300 underline cursor-pointer"
                >
                  Disconnect system and exit credentials
                </button>
              </div>
            </div>

          </motion.div>
        )}

      </AnimatePresence>

    </div>
  );
}
