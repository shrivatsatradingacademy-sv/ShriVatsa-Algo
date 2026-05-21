import React, { useState } from "react";
import { 
  Settings, 
  User, 
  HelpCircle, 
  Sliders, 
  ChevronRight, 
  LogOut, 
  FileText, 
  ShieldAlert, 
  Scale, 
  Activity, 
  Volume2, 
  Bell, 
  Languages 
} from "lucide-react";

interface SettingsProps {
  username: string;
  onLogout: () => void;
  onNavigate: (tab: string) => void;
}

export default function SettingsView({
  username,
  onLogout,
  onNavigate
}: SettingsProps) {
  
  // Settings toggle configurations
  const [toggleTelegram, setToggleTelegram] = useState(true);
  const [toggleSynth, setToggleSynth] = useState(false);
  const [toggleVipLatency, setToggleVipLatency] = useState(true);

  const infoLinks = [
    { id: "strategic", label: "Strategic Deliverables", icon: Activity, desc: "Detailed grid & lot algorithms", color: "text-[#D4AF37] bg-[#D4AF37]/5" },
    { id: "notice", label: "Important Notice", icon: ShieldAlert, desc: "No stop loss & risk parameters", color: "text-rose-500 bg-rose-500/5" },
    { id: "disclaimer", label: "Legal Disclaimer", icon: Scale, desc: "Non-SEBI advisory disclosures", color: "text-amber-500 bg-amber-500/5" },
    { id: "privacy", label: "Privacy Policy", icon: FileText, desc: "Credential isolation, database info", color: "text-purple-400 bg-purple-400/5" }
  ];

  return (
    <div className="flex-1 flex flex-col p-5 bg-[#050505] text-slate-100 overflow-x-hidden" id="control-settings-view">
      
      {/* Title */}
      <div className="mb-4">
        <span className="text-[9px] font-mono text-[#D4AF37] uppercase tracking-widest font-bold">
          SECURE SECTOR MODULE
        </span>
        <h2 className="text-xl font-bold text-white tracking-tight uppercase leading-none mt-1">
          SETTINGS PORTAL
        </h2>
      </div>

      {/* PARTNER PROFILE CARD */}
      <div className="bg-gradient-to-b from-neutral-900 to-black border border-neutral-850 p-4.5 rounded-2xl flex items-center gap-3.5 mb-5 text-left relative overflow-hidden select-text shadow-2xl">
        <div className="w-12 h-12 rounded-xl bg-[#D4AF37]/10 flex items-center justify-center border border-[#D4AF37]/20 relative">
          <User className="text-[#D4AF37]" size={18} />
          <span className="absolute bottom-[-1px] right-[-1px] w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse border border-neutral-900" />
        </div>
        <div>
          <h4 className="text-xs font-black text-white uppercase tracking-wider">
            {username || "Sovereign Partner"}
          </h4>
          <span className="text-[8.5px] font-mono text-neutral-500 uppercase block mt-0.5">
            Security pod: SG-Singapore Pod 04
          </span>
          <span className="text-[9px] font-mono text-emerald-400 font-bold block mt-1 uppercase">
            STATUS: SECURELY ACTIVE
          </span>
        </div>
      </div>

      {/* QUICK SYSTEM TOGGLES */}
      <div className="bg-neutral-900/40 border border-neutral-900 rounded-2xl p-4.5 space-y-4 text-left">
        <h4 className="text-[9.5px] font-mono text-neutral-500 uppercase tracking-widest font-bold">
          OPERATIONAL PREFERENCES
        </h4>

        {/* Sync Signals */}
        <div className="flex justify-between items-center text-xs">
          <div className="flex gap-2.5 items-center">
            <Bell size={13} className="text-purple-400" />
            <div>
              <span className="text-slate-100 block font-semibold leading-none">Telegram Signals Sync</span>
              <span className="text-[9.5px] text-neutral-500 mt-1 block font-sans">Real-time alerts broadcast</span>
            </div>
          </div>
          <button 
            onClick={() => setToggleTelegram(!toggleTelegram)}
            className={`w-9.5 h-6 rounded-full p-0.5 transition-colors cursor-pointer select-none ${toggleTelegram ? 'bg-[#D4AF37]' : 'bg-neutral-800'}`}
          >
            <div className={`w-5 h-5 bg-black rounded-full transition-transform ${toggleTelegram ? 'translate-x-[14px]' : 'translate-x-0'}`} />
          </button>
        </div>

        {/* Sound synthesizer loops */}
        <div className="flex justify-between items-center text-xs">
          <div className="flex gap-2.5 items-center">
            <Volume2 size={13} className="text-[#D4AF37]" />
            <div>
              <span className="text-slate-100 block font-semibold leading-none">Synthesizer Sound Loops</span>
              <span className="text-[9.5px] text-neutral-500 mt-1 block font-sans">Acoustic waveform speech assist</span>
            </div>
          </div>
          <button 
            onClick={() => setToggleSynth(!toggleSynth)}
            className={`w-9.5 h-6 rounded-full p-0.5 transition-colors cursor-pointer select-none ${toggleSynth ? 'bg-[#D4AF37]' : 'bg-neutral-800'}`}
          >
            <div className={`w-5 h-5 bg-black rounded-full transition-transform ${toggleSynth ? 'translate-x-[14px]' : 'translate-x-0'}`} />
          </button>
        </div>

        {/* VPS VIP Speed */}
        <div className="flex justify-between items-center text-xs">
          <div className="flex gap-2.5 items-center">
            <Activity size={13} className="text-emerald-400" />
            <div>
              <span className="text-slate-100 block font-semibold leading-none">Co-Location Server Speed</span>
              <span className="text-[9.5px] text-neutral-500 mt-1 block font-sans">新加坡 direct 3.8ms latency</span>
            </div>
          </div>
          <button 
            onClick={() => setToggleVipLatency(!toggleVipLatency)}
            className={`w-9.5 h-6 rounded-full p-0.5 transition-colors cursor-pointer select-none ${toggleVipLatency ? 'bg-[#D4AF37]' : 'bg-neutral-800'}`}
          >
            <div className={`w-5 h-5 bg-black rounded-full transition-transform ${toggleVipLatency ? 'translate-x-[14px]' : 'translate-x-0'}`} />
          </button>
        </div>
      </div>

      {/* INFO LINK DIRECTORIES */}
      <div className="mt-5 select-none">
        <h4 className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest pl-1 mb-2.5 font-bold text-left">
          DETAILED INFORMATION COVENANTS
        </h4>

        <div className="space-y-2">
          {infoLinks.map((link) => {
            const LinkIcon = link.icon;
            return (
              <button
                key={link.id}
                onClick={() => onNavigate(link.id)}
                className="select-none cursor-pointer w-full p-4 bg-neutral-950 hover:bg-neutral-900 border border-neutral-900 rounded-xl flex items-center justify-between text-left transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className={`w-7.5 h-7.5 rounded-lg flex items-center justify-center shrink-0 border border-neutral-900/60 ${link.color}`}>
                    <LinkIcon size={12} className="shrink-0" />
                  </div>
                  <div>
                    <h5 className="text-xs font-bold text-white uppercase tracking-tight font-sans">
                      {link.label}
                    </h5>
                    <p className="text-[9px] text-neutral-500 font-sans mt-0.5 leading-none">
                      {link.desc}
                    </p>
                  </div>
                </div>
                <ChevronRight size={12} className="text-neutral-500" />
              </button>
            );
          })}
        </div>
      </div>

      {/* DISCONNECT/LOGOUT ACCOUNT ROW BUTTON */}
      <div className="pt-6 pb-8 text-center select-none">
        <button
          onClick={onLogout}
          className="cursor-pointer inline-flex items-center gap-2 px-6 py-3 border border-rose-950/40 bg-rose-950/5 hover:bg-rose-950/15 rounded-xl text-rose-400 hover:text-rose-350 text-[10.5px] font-mono font-bold uppercase tracking-wider transition-colors"
        >
          <LogOut size={12} />
          <span>EXIT QUANT SESSION 🔌</span>
        </button>
      </div>

    </div>
  );
}
