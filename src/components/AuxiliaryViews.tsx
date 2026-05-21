import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  AlertTriangle, 
  ShieldCheck, 
  Globe, 
  Send, 
  MessageSquare, 
  Settings, 
  HelpCircle, 
  Server, 
  Lock, 
  RefreshCcw, 
  CheckCircle2, 
  Sliders,
  Bell,
  Languages
} from "lucide-react";
import { LEADERBOARD_TRADERS, SYSTEM_ALERTS } from "../mockData";

interface AuxiliaryProps {
  viewMode: "disclaimer" | "terms" | "community" | "settings";
  isNotificationsOpen: boolean;
  setNotificationsOpen: (open: boolean) => void;
  isProfileOpen: boolean;
  setProfileOpen: (open: boolean) => void;
}

export default function AuxiliaryViews({
  viewMode,
  isNotificationsOpen,
  setNotificationsOpen,
  isProfileOpen,
  setProfileOpen,
}: AuxiliaryProps) {
  
  // Settings and connection states
  const [mt5Server, setMt5Server] = useState("VantageMarkets-Live-04");
  const [mt5Login, setMt5Login] = useState("");
  const [mt5Password, setMt5Password] = useState("");
  const [isConnectingMt5, setIsConnectingMt5] = useState(false);
  const [mt5Status, setMt5Status] = useState<"disconnected" | "connected">("disconnected");
  
  // Toggle states
  const [darkToggle, setDarkToggle] = useState(true);
  const [notifyToggle, setNotifyToggle] = useState(true);
  const [soundToggle, setSoundToggle] = useState(true);

  // Leaderboard trader filter
  const [leaderboardTerm, setLeaderboardTerm] = useState("Sovereign");

  const handleMt5Connect = (e: React.FormEvent) => {
    e.preventDefault();
    if (!mt5Login) return;
    setIsConnectingMt5(true);
    setTimeout(() => {
      setIsConnectingMt5(false);
      setMt5Status("connected");
    }, 2000);
  };

  return (
    <div className="flex-1 flex flex-col p-5 bg-neutral-950 text-slate-100 overflow-x-hidden" id="auxiliary-views-module">
      
      {/* ----------------- PAGE 8: IMPORTANT DISCLAIMER ----------------- */}
      {viewMode === "disclaimer" && (
        <div className="space-y-6" id="disclaimer-view-page">
          <div className="text-center">
            <span className="text-[10px] font-mono text-rose-500 uppercase tracking-widest font-bold">LEGACY PROTOCOL</span>
            <h2 className="text-xl font-bold text-white uppercase mt-1">IMPORTANT DISCLAIMER</h2>
            <p className="text-xs text-neutral-400 mt-1">Understand institutional risk and active variables.</p>
          </div>

          <div className="p-5 rounded-2xl bg-neutral-900/30 border border-rose-500/30 relative overflow-hidden space-y-4">
            {/* Warning Glow Grid */}
            <div className="absolute top-0 left-0 w-32 h-32 bg-rose-500/5 rounded-full blur-2xl pointer-events-none" />
            
            <div className="flex gap-2.5 items-center">
              <AlertTriangle className="text-rose-500 animate-pulse shrink-0" size={18} />
              <h3 className="text-xs font-black text-white uppercase tracking-wider">CRITICAL RISK AGREEMENT</h3>
            </div>

            <div className="space-y-3.5 text-[11px] text-neutral-300 leading-relaxed font-sans">
              
              {/* Point 1: No Stop Loss */}
              <div className="p-3 bg-black/40 border-l-2 border-rose-500 rounded-r-lg space-y-1">
                <span className="text-[9px] font-mono text-purple-400 font-bold uppercase">Strategy Specifics</span>
                <p className="font-bold text-white">There is NO Stop Loss configured in this algorithmic system.</p>
                <p className="text-neutral-400 text-[10px]">
                  The algorithm relies on multi-correlative high-speed hedging loops. Do not manually intervene or override MT5 lot distributions.
                </p>
              </div>

              {/* Point 2: Risk limits */}
              <div className="p-3 bg-black/40 border-l-2 border-amber-500 rounded-r-lg space-y-1">
                <span className="text-[9px] font-mono text-amber-500 font-bold uppercase">Margin Control</span>
                <p className="font-semibold text-white">Users must configure and manage floating risk filters themselves.</p>
                <p className="text-neutral-400 text-[10px]">
                  Drawdowns may occur sometimes during extreme liquidity shifts. Standard historic peak drawdowns settle under 12%.
                </p>
              </div>

              {/* Point 3: Non-SEBI */}
              <div className="p-3 bg-black/40 border-l-2 border-neutral-700 rounded-r-lg space-y-1">
                <span className="text-[9px] font-mono text-neutral-500 font-bold uppercase">Regulatory Disclosure</span>
                <p className="font-semibold text-white">We are NOT SEBI Registered advisors.</p>
                <p className="text-neutral-400 text-[10px]">
                  This application simulates algorithmic handshakes and offers general setup licenses. Past performance does not guarantee future results.
                </p>
              </div>

            </div>
          </div>

          {/* Legal Acknowledgement badge */}
          <div className="p-4 bg-neutral-900 border border-neutral-900 rounded-2xl text-center text-[10px] text-neutral-400 leading-normal">
            By connecting credentials and utilizing our license, you certify complete maturity and responsibility for personal capital configurations.
          </div>
        </div>
      )}


      {/* ----------------- PAGE 9: TERMS & CONDITIONS ----------------- */}
      {viewMode === "terms" && (
        <div className="space-y-6" id="terms-view-page">
          <div className="text-center">
            <span className="text-[10px] font-mono text-purple-400 uppercase tracking-widest font-bold">COMPLIANCE STATUTE</span>
            <h2 className="text-xl font-bold text-white uppercase mt-1">TERMS & CONDITIONS</h2>
            <p className="text-xs text-neutral-400 mt-1">Review legal structures bounding server software use.</p>
          </div>

          {/* Scrollable Terms panels */}
          <div className="space-y-3 font-sans text-[11px] text-neutral-300">
            
            {/* Clause 1 */}
            <div className="p-4 bg-neutral-900/40 border border-neutral-900 rounded-xl space-y-1.5">
              <h4 className="font-bold text-white uppercase text-[10px] tracking-wider text-amber-500">
                1. User Account Responsibilities
              </h4>
              <p className="leading-relaxed">
                You are solely responsible for securing and maintaining the credentials of your individual MT5 trading terminal. ShriVatsa Algo never holds custodian assets or directs deposit transfers.
              </p>
            </div>

            {/* Clause 2 */}
            <div className="p-4 bg-neutral-900/40 border border-neutral-900 rounded-xl space-y-1.5">
              <h4 className="font-bold text-white uppercase text-[10px] tracking-wider text-purple-400">
                2. Non-Refundable License Policy
              </h4>
              <p className="leading-relaxed">
                Our licensing modules (Vantage or Universal plans) operate entirely on digital key allocations. As such, once activation keys settle on cloud partitions, all sales remain strictly non-refundable.
              </p>
            </div>

            {/* Clause 3 */}
            <div className="p-4 bg-neutral-900/40 border border-neutral-900 rounded-xl space-y-1.5">
              <h4 className="font-bold text-white uppercase text-[10px] tracking-wider text-amber-500">
                3. Profit Sharing Protocol
              </h4>
              <p className="leading-relaxed">
                A standard 20% system profit share is credited upon withdrawal initialization. Failure to credit ShriVatsa Node allocations releases server bonding triggers and may lead to automated account pause.
              </p>
            </div>

            {/* Clause 4 */}
            <div className="p-4 bg-neutral-900/50 border border-neutral-900 rounded-xl space-y-1.5">
              <h4 className="font-bold text-neutral-500 uppercase text-[10px] tracking-wider">
                4. Account Suspension Policies
              </h4>
              <p className="leading-relaxed">
                We reserve complete rights to revoke node access if toxic latency optimizations, unauthorized reverse engineering, or brokerage manipulation strategies are detected on active server ports.
              </p>
            </div>

          </div>
        </div>
      )}


      {/* ----------------- PAGE 10: COMMUNITY & LEADERBOARD ----------------- */}
      {viewMode === "community" && (
        <div className="space-y-6" id="community-view-page">
          <div className="text-center">
            <span className="text-[10px] font-mono text-purple-400 uppercase tracking-widest font-bold">SOVEREIGN NETWORK</span>
            <h2 className="text-xl font-bold text-white uppercase mt-1">TRADING ECOSYSTEM</h2>
            <p className="text-xs text-neutral-400 mt-1">Join top traders and track node success indexes.</p>
          </div>

          {/* Social Community Join Blocks */}
          <div className="grid grid-cols-2 gap-3">
            <a 
              href="https://t.me" 
              target="_blank" 
              rel="noreferrer"
              className="p-4 bg-neutral-900/60 hover:bg-neutral-850 border border-neutral-800 rounded-2xl flex flex-col items-center justify-center text-center space-y-2 cursor-pointer pointer-events-none text-slate-200"
            >
              <div className="w-9 h-9 bg-sky-500/10 rounded-xl flex items-center justify-center text-sky-400 text-sm">
                ✈️
              </div>
              <h4 className="text-xs font-bold leading-none">Telegram Feed</h4>
              <span className="text-[8px] font-mono text-neutral-500">LIVE CHANNELS</span>
            </a>

            <a 
              href="https://whatsapp.com" 
              target="_blank" 
              rel="noreferrer"
              className="p-4 bg-neutral-900/60 hover:bg-neutral-850 border border-neutral-800 rounded-2xl flex flex-col items-center justify-center text-center space-y-2 cursor-pointer pointer-events-none text-slate-200"
            >
              <div className="w-9 h-9 bg-emerald-500/10 rounded-xl flex items-center justify-center text-emerald-450 text-base">
                💬
              </div>
              <h4 className="text-xs font-bold leading-none">WhatsApp VIP</h4>
              <span className="text-[8px] font-mono text-neutral-500">VIP DIRECT</span>
            </a>
          </div>

          {/* Elite trader Leaderboard list */}
          <div>
            <div className="flex justify-between items-center mb-3">
              <h4 className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest pl-1">
                Active Trader Leaderboard
              </h4>
              <span className="text-[8px] font-mono text-amber-500 uppercase">MONTHLY ROSTER</span>
            </div>

            <div className="space-y-2">
              {LEADERBOARD_TRADERS.map((trader) => (
                <div 
                  key={trader.rank}
                  className="p-3.5 bg-neutral-900/35 border border-neutral-900 rounded-xl flex items-center justify-between"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-mono font-bold text-neutral-500 w-4">
                      #{trader.rank}
                    </span>
                    <div className="w-8 h-8 rounded-full bg-neutral-950 flex items-center justify-center text-sm border border-neutral-800">
                      {trader.avatar}
                    </div>
                    <div>
                      <h5 className="text-xs font-bold text-white">{trader.name}</h5>
                      <span className="text-[8px] font-mono text-neutral-500 uppercase block mt-0.5">
                        Linked: {trader.activeSince}
                      </span>
                    </div>
                  </div>

                  <div className="text-right">
                    <span className="text-xs font-extrabold text-amber-400 font-mono block">
                      {trader.profit}
                    </span>
                    <span className="text-[8.5px] font-mono text-purple-400 font-bold">
                      Win: {trader.winRate}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}


      {/* ----------------- PAGE 12: SETTINGS & MT5 HANDSHAKE ----------------- */}
      {viewMode === "settings" && (
        <div className="space-y-6" id="settings-view-page">
          <div className="text-center">
            <span className="text-[10px] font-mono text-amber-500 uppercase tracking-widest font-bold">Quant Settings</span>
            <h2 className="text-xl font-bold text-white uppercase mt-1">Server Setup Profile</h2>
            <p className="text-xs text-neutral-400 mt-1">Link credentials across secure isolated partitions.</p>
          </div>

          {/* MT5 LINKAGE CARD */}
          <div className="bg-gradient-to-b from-neutral-900 to-black border border-neutral-900 rounded-2xl p-5 mb-1.5 relative">
            <div className="flex items-center gap-2 mb-4">
              <Server size={14} className="text-purple-400" />
              <h4 className="text-xs font-bold text-white uppercase">MT5 Broker Account Linkage</h4>
            </div>

            <AnimatePresence mode="wait">
              {mt5Status === "disconnected" ? (
                <form onSubmit={handleMt5Connect} className="space-y-3.5" id="mt5-credentials-form">
                  <div>
                    <label className="block text-[8px] font-mono text-neutral-500 uppercase tracking-wider mb-1.5 pl-1">
                      MT5 SERVER IP ADDRESS
                    </label>
                    <input 
                      type="text"
                      required
                      placeholder="e.g. VantageMarkets-Live-04"
                      value={mt5Server}
                      onChange={(e) => setMt5Server(e.target.value)}
                      className="w-full px-3 py-2.5 bg-neutral-950 border border-neutral-800 focus:border-purple-500 rounded-xl text-xs text-white placeholder-neutral-700 font-mono focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[8px] font-mono text-neutral-500 uppercase tracking-wider mb-1.5 pl-1">
                      MT5 ACCOUNT LOGIN ID
                    </label>
                    <input 
                      type="text"
                      required
                      placeholder="e.g. 994215"
                      value={mt5Login}
                      onChange={(e) => setMt5Login(e.target.value.replace(/\D/g, ""))}
                      className="w-full px-3 py-2.5 bg-neutral-950 border border-neutral-800 focus:border-purple-500 rounded-xl text-xs text-white placeholder-neutral-700 font-mono focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[8px] font-mono text-neutral-500 uppercase tracking-wider mb-1.5 pl-1">
                      MT5 MASTER PASSCODE (UNIFIED PORT SECURE)
                    </label>
                    <input 
                      type="password"
                      required
                      placeholder="Master Trading Password"
                      value={mt5Password}
                      onChange={(e) => setMt5Password(e.target.value)}
                      className="w-full px-3 py-2.5 bg-neutral-950 border border-neutral-800 focus:border-purple-500 rounded-xl text-xs text-white placeholder-neutral-700 font-mono focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isConnectingMt5 || !mt5Login}
                    className="w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:opacity-95 text-black font-extrabold text-[10px] uppercase font-mono tracking-widest transition-opacity cursor-pointer flex items-center justify-center gap-1.5"
                    id="mt5-connect-submit-btn"
                  >
                    {isConnectingMt5 ? (
                      <>
                        <RefreshCcw size={12} className="animate-spin" />
                        <span>TESTING CLOUD HANDSHAKE...</span>
                      </>
                    ) : (
                      <span>TEST BROKER HANDSHAKE ⚡</span>
                    )}
                  </button>
                </form>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-4 bg-emerald-500/10 border border-emerald-500/35 rounded-xl text-center space-y-3"
                  id="mt5-connected-profile"
                >
                  <span className="text-emerald-400 text-2xl">✓</span>
                  <h4 className="text-xs font-bold text-white uppercase leading-none">Live Handshake Confirmed</h4>
                  <div className="p-3 bg-black/60 rounded-xl text-left text-[10px] font-mono space-y-1">
                    <p><span className="text-neutral-500">Broker Server:</span> <span className="text-slate-200">{mt5Server}</span></p>
                    <p><span className="text-neutral-500">Account Linked:</span> <span className="text-purple-400">ID #{mt5Login} (Live)</span></p>
                    <p><span className="text-neutral-500">Latency Peak:</span> <span className="text-emerald-400">3.8ms</span></p>
                  </div>
                  <button 
                    onClick={() => { setMt5Status("disconnected"); setMt5Login(""); setMt5Password(""); }}
                    className="text-[9.5px] text-rose-400 font-bold block mx-auto underline pt-1 bg-transparent border-0 cursor-pointer"
                  >
                    Disconnect and reset credentials
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Quick toggle list settings */}
          <div className="bg-neutral-900/40 border border-neutral-900 rounded-2xl p-4.5 space-y-4">
            <h4 className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest">
              Notification & Aesthetics
            </h4>

            {/* Dark/light config */}
            <div className="flex justify-between items-center text-xs">
              <div>
                <span className="text-slate-100 block font-semibold leading-none">Space Dark Mode Overrides</span>
                <span className="text-[10px] text-neutral-500 mt-1 block">Luxury high-contrast dark palette</span>
              </div>
              <button 
                onClick={() => setDarkToggle(!darkToggle)}
                className={`w-10 h-6.5 rounded-full p-1 transition-colors cursor-pointer ${darkToggle ? 'bg-amber-500' : 'bg-neutral-800'}`}
              >
                <div className={`w-4.5 h-4.5 bg-black rounded-full transition-transform ${darkToggle ? 'translate-x-[14px]' : 'translate-x-0'}`} />
              </button>
            </div>

            {/* Notifications config */}
            <div className="flex justify-between items-center text-xs">
              <div>
                <span className="text-slate-100 block font-semibold leading-none">Instant Telegram Alerts</span>
                <span className="text-[10px] text-neutral-500 mt-1 block">Trade signal ping notifications</span>
              </div>
              <button 
                onClick={() => setNotifyToggle(!notifyToggle)}
                className={`w-10 h-6.5 rounded-full p-1 transition-colors cursor-pointer ${notifyToggle ? 'bg-amber-500' : 'bg-neutral-800'}`}
              >
                <div className={`w-4.5 h-4.5 bg-black rounded-full transition-transform ${notifyToggle ? 'translate-x-[14px]' : 'translate-x-0'}`} />
              </button>
            </div>

            {/* Audio alerts */}
            <div className="flex justify-between items-center text-xs">
              <div>
                <span className="text-slate-100 block font-semibold leading-none">Synthesizer Sound Loops</span>
                <span className="text-[10px] text-neutral-500 mt-1 block">Audible voice assistance grids</span>
              </div>
              <button 
                onClick={() => setSoundToggle(!soundToggle)}
                className={`w-10 h-6.5 rounded-full p-1 transition-colors cursor-pointer ${soundToggle ? 'bg-amber-500' : 'bg-neutral-800'}`}
              >
                <div className={`w-4.5 h-4.5 bg-black rounded-full transition-transform ${soundToggle ? 'translate-x-[14px]' : 'translate-x-0'}`} />
              </button>
            </div>
          </div>
        </div>
      )}


      {/* ----------------- GLOBAL NOTIFICATION PANEL (MODAL INTERACTIVE) ----------------- */}
      <AnimatePresence>
        {isNotificationsOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setNotificationsOpen(false)}
              className="absolute inset-0 bg-black/80 z-[100]"
            />
            
            <motion.div 
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 220 }}
              className="absolute bottom-0 left-0 right-0 h-[65%] rounded-t-[32px] bg-neutral-950 border-t border-neutral-900 p-6 z-[101] flex flex-col justify-between"
              id="notifications-modal-slider"
            >
              <div>
                <div className="flex justify-between items-center pb-4 border-b border-neutral-900 mb-4">
                  <div className="flex items-center gap-2">
                    <Bell className="text-amber-500 animate-bounce" size={14} />
                    <h3 className="font-extrabold text-sm text-white uppercase tracking-wider">SYSTEM ALERT CORE</h3>
                  </div>
                  <button 
                    onClick={() => setNotificationsOpen(false)}
                    className="w-7 h-7 bg-neutral-900 border border-neutral-800 rounded-lg flex items-center justify-center text-xs text-neutral-400 hover:text-white"
                  >
                    ✕
                  </button>
                </div>

                <div className="space-y-3 overflow-y-auto max-h-[300px] pr-1 no-scrollbar">
                  {SYSTEM_ALERTS.map((alert) => (
                    <div 
                      key={alert.id}
                      className="p-4 rounded-xl border border-neutral-900 bg-neutral-900/20 text-left relative space-y-1.5"
                    >
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold text-white tracking-tight">{alert.title}</span>
                        <span className="text-[8px] font-mono text-neutral-500 uppercase">{alert.time}</span>
                      </div>
                      <p className="text-[10px] text-neutral-400 leading-normal">{alert.message}</p>
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={() => setNotificationsOpen(false)}
                className="w-full py-3.5 bg-neutral-900 hover:bg-neutral-850 border border-neutral-850 rounded-xl font-bold text-xs uppercase text-slate-300 font-mono tracking-widest mt-4"
              >
                DISMISS TRANSMISSIONS
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>


      {/* ----------------- GLOBAL PROFILE MANAGE MENU (MODAL INTERACTIVE) ----------------- */}
      <AnimatePresence>
        {isProfileOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setProfileOpen(false)}
              className="absolute inset-0 bg-black/80 z-[100]"
            />
            
            <motion.div 
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 220 }}
              className="absolute bottom-0 left-0 right-0 h-[50%] rounded-t-[32px] bg-neutral-950 border-t border-neutral-900 p-6 z-[101] flex flex-col justify-between"
              id="profile-modal-slider"
            >
              <div className="space-y-4">
                <div className="flex justify-between items-center pb-4 border-b border-neutral-900">
                  <h3 className="font-extrabold text-sm text-white uppercase tracking-wider">PARTNER IDENTITY</h3>
                  <button 
                    onClick={() => setProfileOpen(false)}
                    className="w-7 h-7 bg-neutral-900 border border-neutral-800 rounded-lg flex items-center justify-center text-xs text-neutral-400 hover:text-white"
                  >
                    ✕
                  </button>
                </div>

                <div className="flex items-center gap-4 py-2">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-amber-500 to-purple-600 flex items-center justify-center text-2xl font-bold">
                    🦁
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">Sovereign Algo Trader</h4>
                    <p className="text-[10px] font-mono text-neutral-500 uppercase">License Tier: Universal Elite</p>
                    <p className="text-[9.5px] font-mono text-amber-500 mt-1">STATUS: SECURELY ACTIVE</p>
                  </div>
                </div>

                <div className="p-3 bg-neutral-900/30 border border-neutral-900 rounded-xl text-[10px] font-mono space-y-1">
                  <p><span className="text-neutral-500">Security Partition:</span> <span className="text-slate-300">Isolated Cloud Pod SG-04</span></p>
                  <p><span className="text-neutral-500">Connected Nodes:</span> <span className="text-purple-400">Vavage-MT5 Terminal</span></p>
                  <p><span className="text-neutral-500">Total Profit Splited:</span> <span className="text-emerald-400">$3,420.00 Credit</span></p>
                </div>
              </div>

              <div className="flex gap-2 mt-4">
                <button
                  onClick={() => setProfileOpen(false)}
                  className="flex-1 py-3 bg-neutral-900 hover:bg-neutral-850 rounded-xl font-bold text-xs uppercase text-slate-300 font-mono"
                >
                  DISMISS
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

    </div>
  );
}
