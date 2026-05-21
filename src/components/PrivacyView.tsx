import React from "react";
import { 
  Lock, 
  HelpCircle, 
  ShieldCheck, 
  Database, 
  Layers, 
  FileText, 
  UserPlus, 
  Mail,
  HelpCircle as QuestionIcon
} from "lucide-react";

export default function PrivacyView() {
  const sections = [
    {
      title: "1. User Cryptographic Data Collection",
      icon: Database,
      desc: "Our high-speed terminal aggregates only necessary credentials (specifically numeric MT5 login bounds and server hosts) required to bridge with Singapore-based HFT VPS nodes. We never read underlying user biometric indicators, credit numbers, or individual payment profiles."
    },
    {
      title: "2. Isolation Account Security Credentials",
      icon: Lock,
      desc: "To guarantee absolute secure shielding, master passcodes submitted during handshake phases are protected with ECC-256 and client-side btoa isolation structures. Private keys are never stored on public caches and remain isolated inside secured server partitions."
    },
    {
      title: "3. Third-Party API Platforms Integration",
      icon: Layers,
      desc: "Our real-time rates endpoint aggregates live pricing ticks from official financial providers (including Open Exchange Rates and Binance API services). While bridging, zero partner identifiers or account structures are sent or shared with external platforms."
    },
    {
      title: "4. Dynamic Cookies & Client Storage Policies",
      icon: ShieldCheck,
      desc: "This platform utilizes browser-native `localStorage` caches to retain user session authorization states, custom theme toggles, and secure credential keys. This allows rapid cold-start capabilities, preventing re-authentication loops."
    },
    {
      title: "5. Sovereign Partner Rights & Purging",
      icon: UserPlus,
      desc: "Every partner maintains absolute control. You can permanently wipe linked MT5 credential tokens instantly on our Settings screen, which completely releases our Singapore server tunnel."
    }
  ];

  return (
    <div className="flex-1 flex flex-col p-5 bg-[#050505] text-slate-100 overflow-x-hidden" id="privacy-policy-section">
      
      {/* Title */}
      <div className="mb-4">
        <span className="text-[9px] font-mono text-[#D4AF37] uppercase tracking-widest font-bold flex items-center gap-1">
          <FileText size={12} className="text-[#D4AF37]" />
          PRIVACY & TRUST TELEMETRY
        </span>
        <h2 className="text-xl font-bold text-white tracking-tight uppercase leading-none mt-1">
          PRIVACY POLICY
        </h2>
      </div>

      <p className="text-[11px] text-neutral-400 font-sans leading-relaxed text-left mb-6">
        This platform represents an elite, sandboxed quantitative workspace. Review how client-side cookies, broker logins, and Singapore host networks handle active data.
      </p>

      {/* Scrollable Policy Layout Container */}
      <div className="space-y-4 max-h-[400px] overflow-y-auto no-scrollbar pr-1 select-text scroll-smooth mb-6">
        {sections.map((sect, idx) => {
          const SectionIcon = sect.icon;
          return (
            <div 
              key={idx} 
              className="p-4 bg-neutral-950 border border-neutral-900 rounded-xl text-left space-y-2"
            >
              <div className="flex items-center gap-2 border-b border-neutral-900 pb-2">
                <SectionIcon size={13} className="text-[#D4AF37]" />
                <h3 className="text-[11px] font-bold text-white uppercase tracking-tight">
                  {sect.title}
                </h3>
              </div>
              <p className="text-[10px] text-neutral-400 leading-relaxed font-sans mt-1">
                {sect.desc}
              </p>
            </div>
          );
        })}

        {/* Support Contact Section */}
        <div className="p-4 rounded-xl bg-purple-950/10 border border-purple-500/20 text-left space-y-2.5">
          <div className="flex items-center gap-2 border-b border-purple-900/40 pb-2">
            <Mail size={13} className="text-purple-400 animate-pulse" />
            <h3 className="text-[11px] font-bold text-white uppercase tracking-tight">
              6. Controller Information & Support
            </h3>
          </div>
          <p className="text-[10px] text-neutral-300 leading-relaxed font-sans mt-1">
            Should you have pending privacy questions or wish to request custom server auditing details, contact our specialized compliance desk directly:
          </p>
          <div className="p-2.5 bg-black/80 rounded border border-neutral-900 text-[10px] font-mono text-slate-200">
            <p className="select-text">📧 compliance@shrivatsa.algo</p>
            <p className="select-text mt-1">🕒 Response window: 24h UTC</p>
          </div>
        </div>
      </div>

      {/* Verification footer */}
      <div className="text-center p-4 bg-neutral-950 border border-neutral-900 rounded-xl mb-8">
        <span className="text-[8px] font-mono text-neutral-350 block uppercase tracking-wider">
          PRIVACY CORE DIRECTIVE MAPPING
        </span>
        <span className="text-[9px] font-mono text-emerald-400 font-bold block mt-1 uppercase">
          SECURE CLIENT-SIDE PORT PASS
        </span>
      </div>

    </div>
  );
}
