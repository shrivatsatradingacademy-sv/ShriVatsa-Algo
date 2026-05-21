import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Sparkles, 
  Check, 
  HelpCircle, 
  ExternalLink,
  Crown,
  ChevronDown,
  ChevronUp,
  MessageSquare,
  ShieldCheck,
  Zap,
  Star
} from "lucide-react";

export default function VipView() {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const plans = [
    {
      id: "vantage-link",
      name: "Vantage Affiliate Plan",
      subtitle: "EXCLUSIVELY FOR VANTAGE ROUTE ACCOUNTS",
      price: "₹6,499",
      period: "One-Time License Fee",
      badge: "MOST POPULAR",
      whatsappMsg: "https://wa.me/919724808035?text=Hello%20Shrivatsa%20Algo%20Team%2C%20I%20want%20to%20activate%20a%20VIP%20trading%20plan.",
      features: [
        "Zero monthly server maintenance fees",
        "Asia South (Singapore) HFT broker proxy link",
        "Standard lot allocation guide matrix",
        "Complete 20% split system integration",
        "Direct system update patches forever",
        "1-on-1 Vantage server setup assistance"
      ],
      recommended: true,
      color: "from-amber-600/20 via-amber-950/20 to-black",
      borderColor: "border-[#D4AF37]/50 shadow-[0_4px_30px_rgba(212,175,55,0.12)]"
    },
    {
      id: "universal-link",
      name: "Universal Merchant Plan",
      subtitle: "COMPATIBLE WITH ALL GLOBAL MT5 BROKERS",
      price: "₹12,999",
      period: "One-Time License Fee",
      badge: "UNIVERSAL FREEDOM",
      whatsappMsg: "https://wa.me/919724808035?text=Hello%20Shrivatsa%20Algo%20Team%2C%20I%20want%20to%20activate%20a%20VIP%20trading%20plan.",
      features: [
        "Link with Pepperstone, IC Markets, Tickmill, etc.",
        "Use configuration templates across any interface",
        "Standard grid execution speed (8.2ms latency)",
        "Lifetime license access with zero recurrings",
        "Dedicated remote credentials verification",
        "Access to elite community and global leaderboards"
      ],
      recommended: false,
      color: "from-purple-950/20 via-neutral-900 to-black",
      borderColor: "border-purple-500/25 shadow-sm"
    }
  ];

  const tableRows = [
    { key: "Price", vantage: "₹6,499", universal: "₹12,999" },
    { key: "Broker Lock-In", vantage: "Vantage Only", universal: "Any MT5 Broker" },
    { key: "Asia Host Latency", vantage: "4.2ms (Asia Singapore)", universal: "8.2ms Standard" },
    { key: "Server Cost", vantage: "Free Lifetime Hosting", universal: "Free Lifetime Hosting" },
    { key: "Active Lot Calibrators", vantage: "Pre-Configured", universal: "Manual Configuration" },
    { key: "24/7 WhatsApp Admin Check", vantage: "Immediate Priority", universal: "Standard Response" }
  ];

  const faqs = [
    { q: "Is the licensing fee really a one-time charge?", a: "Yes. Once you pay the ₹6,499 or ₹12,999 fee, your terminal license and singapore hosting remains active for life. There are absolutely no monthly subscription charges." },
    { q: "How does the split system collect the 20% slice?", a: "The split system only triggers when you successfully make and withdraw profits from your brokerage. You pay the 20% system share manually to continue server access." },
    { q: "What is the brokerage accounts minimum balance limit?", a: "To guarantee proper mathematical grid margin, a minimum deposit of $300 USD is strictly required in your brokerage account during activation." }
  ];

  return (
    <div className="flex-1 flex flex-col p-5 bg-[#050505] text-slate-100 overflow-x-hidden" id="vip-packages-section">
      
      {/* Title */}
      <div className="mb-4">
        <span className="text-[9px] font-mono text-[#D4AF37] uppercase tracking-widest font-bold flex items-center gap-1">
          <Crown size={12} className="text-[#D4AF37] animate-pulse" />
          SOVEREIGN MEMBERSHIP
        </span>
        <h2 className="text-xl font-bold text-white tracking-tight uppercase leading-none mt-1">
          VIP LICENSE NODES
        </h2>
      </div>

      {/* Intro Notice */}
      <p className="text-[11px] text-neutral-400 font-sans leading-relaxed text-left mb-6">
        Select a lifetime licensing tier below. Connect your brokerage terminal today and activate immediate automated grid allocations.
      </p>

      {/* Cards Slider/Stack */}
      <div className="space-y-5">
        {plans.map((p) => (
          <div 
            key={p.id}
            className={`p-6 rounded-2xl border bg-gradient-to-b ${p.color} ${p.borderColor} transition-transform hover:scale-[1.01] duration-300 relative overflow-hidden`}
          >
            {p.recommended && (
              <div className="absolute top-[14px] right-[14px] bg-gradient-to-r from-amber-400 to-[#D4AF37] text-black font-extrabold text-[8px] px-2 py-0.5 rounded font-mono tracking-wider select-none shadow-[0_0_10px_rgba(212,175,55,0.4)]">
                {p.badge}
              </div>
            )}
            {!p.recommended && (
              <div className="absolute top-[14px] right-[14px] bg-neutral-900 border border-neutral-800 text-neutral-450 font-bold text-[8.5px] px-2 py-0.5 rounded font-mono tracking-wider select-none">
                {p.badge}
              </div>
            )}

            <div className="text-left">
              <span className="text-[8px] font-mono text-neutral-500 uppercase tracking-widest block font-bold">
                {p.subtitle}
              </span>
              <h3 className="text-base font-black text-white uppercase mt-1 leading-tight">
                {p.name}
              </h3>

              <div className="mt-4 pb-4.5 border-b border-neutral-900/60 flex items-baseline gap-2.5">
                <span className="text-3xl font-black font-mono text-amber-400 tracking-tight">
                  {p.price}
                </span>
                <span className="text-[10px] text-neutral-500 font-mono uppercase tracking-wide">
                  {p.period}
                </span>
              </div>

              {/* Lists of core features */}
              <ul className="space-y-2.5 mt-4 text-[10.5px] text-neutral-300 font-medium">
                {p.features.map((f, i) => (
                  <li key={i} className="flex items-start gap-2 text-left">
                    <Check size={11} className="text-emerald-400 shrink-0 mt-0.5" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              {/* Contact Admin via WA Trigger */}
              <a 
                href={p.whatsappMsg}
                target="_blank"
                rel="noreferrer"
                className="select-none flex items-center justify-center gap-2 w-full py-3.5 mt-5.5 rounded-xl text-[10px] font-mono font-black uppercase tracking-wider text-black bg-gradient-to-r from-amber-400   to-amber-500 hover:opacity-95 shadow-[0_4px_15px_rgba(212,175,55,0.25)] transition-all active:scale-[0.98]"
              >
                <MessageSquare size={12} className="fill-black" />
                <span>CONTACT ADMIN VIA WHATSAPP 💬</span>
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* COMPARISON PROTOCOL TITLE */}
      <div className="mt-8 mb-4">
        <h3 className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest font-bold text-left px-1">
          LICENSE COMPARISON MATRIX
        </h3>
      </div>

      {/* Highly readable modern comparison table */}
      <div className="overflow-hidden border border-neutral-900 bg-neutral-950 rounded-xl mb-6">
        <table className="w-full text-[10.5px] font-mono leading-relaxed text-slate-350">
          <thead>
            <tr className="bg-neutral-900/40 text-[9px] text-neutral-500 uppercase border-b border-neutral-900">
              <th className="py-2.5 px-3.5 text-left font-bold">FACTOR</th>
              <th className="py-2.5 px-3 text-center font-bold text-[#D4AF37]">VANTAGE</th>
              <th className="py-2.5 px-3.5 text-center font-bold text-purple-400">UNIVERSAL</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-900 select-text">
            {tableRows.map((row) => (
              <tr key={row.key} className="hover:bg-neutral-900/10">
                <td className="py-3 px-3.5 text-left font-bold text-neutral-300 font-sans">{row.key}</td>
                <td className="py-3 px-3 text-center text-[#D4AF37] font-semibold">{row.vantage}</td>
                <td className="py-3 px-3.5 text-center text-slate-100">{row.universal}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* AGREEMENT BOX */}
      <div className="p-4 rounded-xl bg-purple-950/10 border border-purple-500/20 text-center relative overflow-hidden shadow-[inset_0_1px_3px_rgba(0,0,0,0.8)] mb-6">
        <span className="text-[9px] font-mono text-purple-400 font-bold uppercase tracking-wider block mb-1">
          PROFIT SPLIT AGREEMENT
        </span>
        <p className="text-[10.5px] font-medium leading-relaxed text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-white to-purple-400">
          “Only when you successfully withdraw profits from your brokerage, the 20% system profit share is credited.”
        </p>
      </div>

      {/* Accordion FAQs */}
      <div className="mb-8">
        <h4 className="text-[10px] font-mono text-neutral-550 uppercase tracking-widest pl-1 mb-3 text-left">
          LIFETIME LICENSING SYSTEM FAQS
        </h4>
        <div className="space-y-2">
          {faqs.map((f, i) => {
            const isOpen = activeFaq === i;
            return (
              <div 
                key={i} 
                className="border border-neutral-900 rounded-xl bg-neutral-950/60 overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setActiveFaq(isOpen ? null : i)}
                  className="w-full px-4 py-3 text-left text-[11px] font-bold text-white flex justify-between items-center bg-transparent cursor-pointer hover:bg-neutral-900/10 transition-colors"
                >
                  <span>{f.q}</span>
                  {isOpen ? <ChevronUp size={12} className="text-amber-500" /> : <ChevronDown size={12} className="text-neutral-500" />}
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: "auto" }}
                      exit={{ height: 0 }}
                      className="overflow-hidden"
                    >
                      <p className="px-4 pb-3.5 pt-1.5 text-[10px] text-neutral-400 leading-relaxed text-left font-sans select-text border-t border-neutral-900/30">
                        {f.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}
