import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  ShieldCheck, 
  Send, 
  Cpu, 
  ChevronRight, 
  TrendingUp, 
  Fingerprint, 
  Smartphone,
  CheckCircle2,
  Lock
} from "lucide-react";

interface OnboardingProps {
  onLoginSuccess: (username: string) => void;
}

export default function OnboardingViews({ onLoginSuccess }: OnboardingProps) {
  const [screen, setScreen] = useState<"splash" | "auth" | "otp">("splash");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otpCode, setOtpCode] = useState(["", "", "", ""]);
  const [isLoading, setIsLoading] = useState(false);
  const [smsCode, setSmsCode] = useState("");
  const [showSmsAlert, setShowSmsAlert] = useState(false);
  
  // Custom states to address 'clegal disclaimer acceptance and risk awareness confirm' issue
  const [disclaimerChecked, setDisclaimerChecked] = useState(false);
  const [riskChecked, setRiskChecked] = useState(false);

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phoneNumber) return;
    setIsLoading(true);

    const generated = Math.floor(1000 + Math.random() * 9000).toString();
    setSmsCode(generated);

    setTimeout(() => {
      setIsLoading(false);
      setOtpSent(true);
      setScreen("otp");

      // Slide down simulated incoming SMS after 800ms
      setTimeout(() => {
        setShowSmsAlert(true);
      }, 800);
    }, 1200);
  };

  const handleAutoFill = () => {
    if (smsCode) {
      setOtpCode(smsCode.split(""));
      setShowSmsAlert(false);
    }
  };

  const handleOtpChange = (index: number, val: string) => {
    if (isNaN(Number(val))) return;
    const nextOtp = [...otpCode];
    nextOtp[index] = val.substring(val.length - 1);
    setOtpCode(nextOtp);

    // Auto-focus next input
    if (val && index < 3) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      nextInput?.focus();
    }
  };

  const handleVerifyOtp = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      // Persist disclaimer acceptance states securely in local storage
      localStorage.setItem("shrivatsa_disclaimer_accepted", "true");
      localStorage.setItem("shrivatsa_notice_accepted", "true");
      onLoginSuccess(phoneNumber || "VatsaTrader");
    }, 1500);
  };

  const handleSocialLogin = (platform: string) => {
    if (!disclaimerChecked || !riskChecked) {
      alert("Please review and accept all Regulatory Covenants and Risk Notices before linking OAuth Nodes.");
      return;
    }
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      localStorage.setItem("shrivatsa_disclaimer_accepted", "true");
      localStorage.setItem("shrivatsa_notice_accepted", "true");
      onLoginSuccess(`${platform}Trader`);
    }, 1200);
  };

  return (
    <div className="flex-1 flex flex-col justify-between p-6 bg-gradient-to-b from-neutral-950 via-neutral-900 to-black relative overflow-hidden min-h-full">
      
      {/* Absolute floating cyber stars */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px] opacity-20" />
      <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-amber-500/5 rounded-full blur-[60px]" />
      <div className="absolute bottom-1/4 right-1/4 w-32 h-32 bg-purple-600/5 rounded-full blur-[60px]" />

      {/* Simulated top SMS Notification slide-down tray */}
      <AnimatePresence>
        {showSmsAlert && (
          <motion.div
            initial={{ y: -120, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -120, opacity: 0 }}
            transition={{ type: "spring", stiffness: 120, damping: 14 }}
            className="absolute top-4 left-4 right-4 bg-neutral-900/95 border border-[#D4AF37]/50 rounded-2xl p-4 shadow-[0_12px_30px_rgba(0,0,0,0.85)] z-50 backdrop-blur-md flex flex-col gap-2.5 cursor-pointer"
            onClick={handleAutoFill}
          >
            <div className="flex justify-between items-center text-[10px]">
              <div className="flex items-center gap-2 text-[#D4AF37]">
                <span className="w-5 h-5 bg-gradient-to-br from-[#D4AF37] to-[#A855F7] rounded-md flex items-center justify-center text-[10px]">💬</span>
                <span className="font-bold uppercase tracking-wider font-mono text-[9px]">Incoming OTP SMS Alert</span>
              </div>
              <span className="text-[8px] font-mono text-gray-500 uppercase tracking-widest">Just now</span>
            </div>
            
            <div className="text-left">
              <p className="text-[11px] font-semibold text-gray-200 leading-normal">
                ShriVatsa Algo: <span className="text-[#D4AF37] font-black text-xs px-1.5 py-0.5 bg-[#D4AF37]/10 rounded border border-[#D4AF37]/20 tracking-wider inline-block">{smsCode}</span> is your secure verification handshake. Valid for 5 mins.
              </p>
            </div>
            
            <div className="flex justify-between items-center border-t border-neutral-800/60 pt-2.5 mt-1">
              <span className="text-[8px] font-mono text-neutral-500 uppercase tracking-widest pl-0.5">Click banner to auto-fill</span>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleAutoFill();
                }}
                className="px-3 py-1 bg-[#D4AF37] hover:bg-amber-400 text-black text-[9px] font-black rounded-lg uppercase tracking-wider transition-colors cursor-pointer shadow-md"
              >
                Auto-fill
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        
        {/* -------------------- 1. SPLASH VIEW -------------------- */}
        {screen === "splash" && (
          <motion.div
            key="splash-screen"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="flex-1 flex flex-col items-center justify-center text-center py-8 relative"
            id="splash-view-container"
          >
            {/* Holographic Glowing Golden Candlesticks Silhouette */}
            <div className="relative mb-12 flex items-center justify-center">
              {/* Golden Outer Radial Glow */}
              <div className="absolute w-44 h-44 bg-gradient-to-r from-[#D4AF37]/10 to-transparent rounded-full blur-3xl pointer-events-none" />
              
              {/* Animated candlestick chart outline */}
              <div className="relative w-36 h-36 border border-neutral-900 bg-neutral-950/40 rounded-3xl flex items-center justify-center gap-4 shadow-[0_10px_40px_rgba(0,0,0,0.9)] overflow-hidden">
                {/* Horizontal gridlines */}
                <div className="absolute inset-x-0 h-[1px] bg-neutral-900/40 top-1/4" />
                <div className="absolute inset-x-0 h-[1px] bg-neutral-900/40 top-2/4" />
                <div className="absolute inset-x-0 h-[1px] bg-neutral-900/40 top-3/4" />

                {/* Bullish Glowing Gold Candlestick */}
                <div className="flex flex-col items-center relative h-20 justify-center">
                  {/* Wick */}
                  <motion.div 
                    animate={{ height: [35, 55, 35] }}
                    transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                    className="w-[2px] bg-[#D4AF37]/50" 
                  />
                  {/* Body */}
                  <motion.div 
                    animate={{ height: [25, 45, 25] }}
                    transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                    className="w-3.5 bg-gradient-to-b from-[#D4AF37] to-amber-600 rounded-[3px] absolute shadow-[0_0_20px_rgba(212,175,55,0.7)] border border-amber-400/40" 
                  />
                </div>

                {/* Bearish Recovery Glowing Gold Candlestick */}
                <div className="flex flex-col items-center relative h-20 justify-center">
                  {/* Wick */}
                  <motion.div 
                    animate={{ height: [60, 40, 60] }}
                    transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                    className="w-[2px] bg-amber-500/30" 
                  />
                  {/* Body */}
                  <motion.div 
                    animate={{ height: [45, 20, 45] }}
                    transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                    className="w-3.5 bg-gradient-to-b from-[#D4AF37]/20 to-[#D4AF37] rounded-[3px] absolute shadow-[0_0_15px_rgba(212,175,55,0.4)] border border-amber-500/50" 
                  />
                </div>

                {/* Mini Speed Ring Orbit */}
                <motion.div 
                  animate={{ rotate: 360 }}
                  transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
                  className="w-28 h-28 border border-dashed border-[#D4AF37]/25 rounded-full absolute pointer-events-none"
                />
              </div>

              {/* Dynamic blinking luxury tag */}
              <span className="absolute -top-3.5 px-3 py-0.5 rounded-full bg-black border border-[#D4AF37]/40 text-[8px] font-mono text-[#D4AF37] font-black uppercase tracking-widest shadow-md">
                ShriVatsa Core
              </span>
            </div>

            {/* Title Block */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              <h1 className="text-3xl font-extrabold tracking-tight text-white uppercase text-center font-sans">
                ShriVatsa <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] via-amber-200 to-amber-500 drop-shadow-[0_0_8px_rgba(212,175,55,0.4)]">Algo</span>
              </h1>
            </motion.div>

            <motion.p 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-[#D4AF37] text-[10px] font-mono font-bold tracking-widest uppercase mt-2.5"
            >
              “Smart Algorithms. Consistent Results.”
            </motion.p>

            <motion.p 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 0.7 }}
              transition={{ delay: 0.4 }}
              className="text-neutral-400 text-xs tracking-wide max-w-xs mt-6 px-4 leading-relaxed"
            >
              Institutional HFT grid strategy built for elite gold traders. Seamless Vantage brokerage handshake.
            </motion.p>

            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-14 w-full px-2"
            >
              <button
                id="splash-get-started-btn"
                onClick={() => setScreen("auth")}
                className="w-full py-4 rounded-xl font-bold bg-[#D4AF37] text-black hover:bg-amber-400 active:scale-98 transition-all flex items-center justify-center gap-2 relative group overflow-hidden shadow-[0_0_25px_rgba(212,175,55,0.35)] cursor-pointer"
              >
                {/* Glossy swipe layer */}
                <div className="absolute inset-0 w-1/2 bg-white/10 -skew-x-12 -translate-x-full group-hover:animate-shine" />
                <span className="font-sans uppercase tracking-widest font-black text-xs">CONNECT QUANT TERMINAL</span>
                <ChevronRight size={14} strokeWidth={3} />
              </button>
              
              <p className="text-[9px] font-mono text-neutral-500 mt-3.5 uppercase tracking-widest">
                Trade Smart. Achieve Consistency.
              </p>
            </motion.div>
          </motion.div>
        )}

        {/* -------------------- 2. AUTH SELECTION VIEW -------------------- */}
        {screen === "auth" && (
          <motion.div
            key="auth-screen"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="flex-1 flex flex-col justify-center py-6"
            id="auth-view-container"
          >
            {/* Short logo banner */}
            <div className="text-center mb-8">
              <Cpu size={24} className="text-amber-500 mx-auto mb-2 drop-shadow-[0_0_6px_rgba(245,158,11,0.3)]" />
              <h2 className="text-xl font-bold text-white tracking-tight uppercase">SECURE INTEGRATION</h2>
              <p className="text-[10px] font-mono text-neutral-400 mt-1 uppercase">Select algorithmic connection hub</p>
            </div>

            {/* Custom Phone Auth Form */}
            <div className="bg-neutral-900/60 border border-neutral-800/80 backdrop-blur-md rounded-2xl p-5 mb-6 shadow-[0_0_30px_rgba(0,0,0,0.5)]">
              <form onSubmit={handleSendOtp} className="space-y-4">
                <div>
                  <label className="block text-[10px] font-mono text-neutral-400 uppercase tracking-widest mb-2 pl-1">
                    Mobile Direct Access
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400 font-mono text-xs border-r border-neutral-800 pr-2">
                      +91
                    </span>
                    <input
                      type="tel"
                      required
                      placeholder="Enter 10 Digit Number"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, "").slice(0, 10))}
                      className="w-full pl-15 pr-4 py-3 bg-neutral-950 border border-neutral-800 focus:border-amber-500 rounded-xl text-sm font-mono text-white placeholder-neutral-600 focus:outline-none focus:ring-1 focus:ring-amber-500"
                      id="phone-number-field"
                    />
                  </div>
                </div>

                {/* REGULATORY CONSENT PROTOCOL (MANDATORY CHECKS) */}
                <div className="space-y-3.5 pt-3 border-t border-neutral-900 select-none">
                  <div className="flex items-start gap-2.5 text-left cursor-pointer">
                    <input 
                      type="checkbox" 
                      id="compliance-disclaimer-check"
                      checked={disclaimerChecked}
                      onChange={(e) => setDisclaimerChecked(e.target.checked)}
                      className="w-4.5 h-4.5 rounded text-[#D4AF37] bg-neutral-950 border-neutral-800 focus:ring-0 focus:outline-none focus:ring-offset-0 shrink-0 cursor-pointer mt-0.5"
                    />
                    <label 
                      htmlFor="compliance-disclaimer-check"
                      className="text-[9px] text-neutral-400 leading-normal pl-0.5 text-left cursor-pointer hover:text-white transition-colors block font-sans"
                    >
                      I accept the <strong className="text-amber-200">Regulatory Disclosures</strong> and certify awareness that ShriVatsa Algo is a <strong className="text-[#D4AF37]">Non-SEBI registered</strong> generic digital license developer.
                    </label>
                  </div>

                  <div className="flex items-start gap-2.5 text-left cursor-pointer">
                    <input 
                      type="checkbox" 
                      id="compliance-risk-check"
                      checked={riskChecked}
                      onChange={(e) => setRiskChecked(e.target.checked)}
                      className="w-4.5 h-4.5 rounded text-[#D4AF37] bg-neutral-950 border-neutral-800 focus:ring-0 focus:outline-none focus:ring-offset-0 shrink-0 cursor-pointer mt-0.5"
                    />
                    <label 
                      htmlFor="compliance-risk-check"
                      className="text-[9px] text-neutral-400 leading-normal pl-0.5 text-left cursor-pointer hover:text-white transition-colors block font-sans"
                    >
                      I confirm the <strong className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-yellow-500">$300 USD minimum balance standard</strong> and acknowledge there is zero automated stop loss in high frequency hedging cycles.
                    </label>
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isLoading || phoneNumber.length < 10 || !disclaimerChecked || !riskChecked}
                    className="w-full py-3.5 rounded-xl bg-[#D4AF37] hover:bg-amber-400 disabled:bg-neutral-800 disabled:text-neutral-500 text-black font-black text-[10px] font-mono transition-colors tracking-widest uppercase flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {isLoading ? (
                      <span className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <>
                        <span>TRANSMIT OTP CODE</span>
                        <Send size={12} className="mt-[-2px]" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>

            {/* Social Connect Selections */}
            <div className="space-y-3">
              <div className="relative flex py-2 items-center">
                <div className="flex-grow border-t border-neutral-900/60"></div>
                <span className="flex-shrink mx-4 text-[9px] font-mono text-neutral-500 uppercase tracking-widest">
                  Secure OAuth Nodes
                </span>
                <div className="flex-grow border-t border-neutral-900/60"></div>
              </div>

              {/* Telegram Secure Gateway */}
              <button
                type="button"
                onClick={() => handleSocialLogin("Telegram")}
                className="w-full py-3.5 bg-neutral-900 hover:bg-neutral-850 border border-neutral-800/80 rounded-xl px-4 flex items-center justify-between transition-colors cursor-pointer text-slate-200"
                id="telegram-login-btn"
              >
                <div className="flex items-center gap-3">
                  <div className="w-7 h-7 rounded-lg bg-sky-500/10 flex items-center justify-center text-sky-400 text-xs">
                    ✈️
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold leading-none text-left">Connect with Telegram</h4>
                    <p className="text-[9px] text-neutral-500 text-left font-mono">Instant MT5 Telemetry Link</p>
                  </div>
                </div>
                <ChevronRight size={13} className="text-neutral-500" />
              </button>

              {/* Google Secure Gateway */}
              <button
                type="button"
                onClick={() => handleSocialLogin("Google")}
                className="w-full py-3.5 bg-neutral-900 hover:bg-neutral-850 border border-neutral-800/80 rounded-xl px-4 flex items-center justify-between transition-colors cursor-pointer text-slate-200"
                id="google-login-btn"
              >
                <div className="flex items-center gap-3">
                  <div className="w-7 h-7 rounded-lg bg-rose-500/10 flex items-center justify-center text-rose-400 text-sm">
                    🌐
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold leading-none text-left">Connect with Google Workspace</h4>
                    <p className="text-[9px] text-neutral-500 text-left font-mono">Secure Cloud Authorization</p>
                  </div>
                </div>
                <ChevronRight size={13} className="text-neutral-500" />
              </button>
            </div>

            {/* Back to intro indicator */}
            <button 
              onClick={() => setScreen("splash")}
              className="text-center mt-8 text-[11px] font-mono text-amber-500/70 hover:text-amber-400 transition-colors"
            >
              ← Back to splash node
            </button>
          </motion.div>
        )}

        {/* -------------------- 3. OTP VERIFICATION VIEW -------------------- */}
        {screen === "otp" && (
          <motion.div
            key="otp-screen"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="flex-1 flex flex-col justify-center py-6"
            id="otp-view-container"
          >
            <div className="text-center mb-6">
              <ShieldCheck size={32} className="text-purple-400 mx-auto mb-3 drop-shadow-[0_0_10px_rgba(168,85,247,0.3)] animate-pulse" />
              <h2 className="text-xl font-bold text-white uppercase tracking-tight">AUTHSENT GATEWAY</h2>
              <p className="text-[10px] font-mono text-neutral-400 mt-1 uppercase max-w-xs mx-auto">
                Sent OTP code to <span className="text-purple-400 font-bold">+91 {phoneNumber}</span>
              </p>
            </div>

            <div className="bg-neutral-900/60 border border-neutral-800/80 backdrop-blur-md rounded-2xl p-6 mb-6 shadow-[0_0_30px_rgba(0,0,0,0.5)]">
              <div className="flex justify-center gap-3 mb-6">
                {otpCode.map((val, idx) => (
                  <input
                    key={idx}
                    id={`otp-${idx}`}
                    type="text"
                    maxLength={1}
                    value={val}
                    onChange={(e) => handleOtpChange(idx, e.target.value)}
                    className="w-12 h-14 bg-neutral-950 border border-neutral-800 focus:border-purple-400 text-center text-lg font-bold text-[#D4AF37] rounded-xl focus:outline-none focus:ring-1 focus:ring-purple-400 font-mono"
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={handleVerifyOtp}
                disabled={isLoading || otpCode.some(c => !c)}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-purple-600 hover:opacity-95 disabled:from-neutral-800 disabled:to-neutral-900 disabled:text-neutral-500 text-black font-bold text-xs tracking-widest uppercase transition-opacity flex items-center justify-center gap-2 cursor-pointer"
                id="verify-otp-btn"
              >
                {isLoading ? (
                  <span className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    <Lock size={12} />
                    <span>AUTHORIZE ENGINE HANDSHAKE</span>
                  </>
                )}
              </button>
            </div>

            <div className="text-center space-y-3">
              <span className="text-[10px] font-mono text-neutral-500 block uppercase">
                Didn't receive numerical transmission?
              </span>
              <button 
                onClick={() => {setOtpCode(["", "", "", ""]); setOtpSent(false); setScreen("auth");}}
                className="text-xs font-mono text-purple-400 hover:text-purple-300 font-bold underline"
              >
                Resend OTP node or change phone
              </button>
            </div>
          </motion.div>
        )}

      </AnimatePresence>

      {/* Persistent global security guidelines bar (looks super luxury) */}
      <footer className="text-center pt-4 border-t border-neutral-900/40">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-neutral-950/80 border border-neutral-900/60 text-[9px] text-neutral-500 font-mono tracking-widest">
          <Fingerprint size={10} className="text-amber-500" />
          <span>MILITARY-GRADE 256-BIT SSL TERMINAL SECURITY</span>
        </div>
      </footer>

    </div>
  );
}
