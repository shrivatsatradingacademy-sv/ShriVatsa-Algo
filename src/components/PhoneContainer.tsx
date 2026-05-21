import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Home, 
  Cpu,
  LogOut,
  Sparkles,
  Bell,
  X,
  Check,
  Info,
  AlertTriangle,
  Activity,
  Server,
  Crown,
  Settings
} from "lucide-react";

interface PhoneContainerProps {
  children: React.ReactNode;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  showOnboarding: boolean;
  setShowOnboarding: (show: boolean) => void;
  isLoggedIn: boolean;
  handleLogout: () => void;
}

export default function PhoneContainer({
  children,
  activeTab,
  setActiveTab,
  showOnboarding,
  setShowOnboarding,
  isLoggedIn,
  handleLogout,
}: PhoneContainerProps) {
  const [time, setTime] = useState("");
  const [logoutModalOpen, setLogoutModalOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [notifications, setNotifications] = useState([
    { id: 1, title: "Vantage MT5 Connected", message: "Singapore VIP latency optimization bridged successfully at 4.2ms.", time: "Just now", type: "success", unread: true },
    { id: 2, title: "XAUUSD Grid Setup", message: "HFT algorithm targeting Gold grid limits with No Stop Loss.", time: "45m ago", type: "info", unread: true },
    { id: 3, title: "WhatsApp Action Required", message: "Please contact support on WhatsApp to authorize Singapore servers.", time: "2h ago", type: "warning", unread: true }
  ]);

  const unreadCount = notifications.filter(n => n.unread).length;

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      let hrs = now.getHours();
      let mins = now.getMinutes().toString().padStart(2, "0");
      let ampm = hrs >= 12 ? "PM" : "AM";
      hrs = hrs % 12;
      hrs = hrs ? hrs : 12; // safety for 0
      setTime(`${hrs}:${mins} ${ampm}`);
    };
    updateTime();
    const interval = setInterval(updateTime, 10000);
    return () => clearInterval(interval);
  }, []);

  const markAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, unread: false })));
  };

  const removeNotification = (id: number) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const navItems = [
    { id: "home", label: "Home", icon: Home },
    { id: "mt5", label: "MT5 Setup", icon: Server },
    { id: "vip", label: "VIP Plans", icon: Crown },
    { id: "chatbot", label: "AI Advisor", icon: Cpu },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  return (
    <div id="applet-viewport" className="min-h-screen bg-[#050505] text-gray-200 flex flex-col items-center justify-center py-4 px-2 md:py-10 overflow-x-hidden selection:bg-[#D4AF37] selection:text-black">
      
      {/* Decorative luxury glowing orbs in outer canvas with authentic premium glow values */}
      <div className="absolute top-[5%] left-[10%] w-80 h-80 bg-gradient-to-br from-[#D4AF37]/10 to-[#A855F7]/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[10%] right-[10%] w-96 h-96 bg-purple-500/5 rounded-full blur-[120px] pointer-events-none" />
      
      {/* Upper Marketing Title for Desktop Layout matching the Elegant Design HTML */}
      <div className="hidden md:flex flex-col items-center mb-6 text-center max-w-xl">
        <div className="flex items-center gap-3 mb-2 animate-pulse">
          <div className="w-10 h-10 bg-gradient-to-br from-[#D4AF37] to-[#A855F7] rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(212,175,55,0.4)]">
            <span className="text-black font-extrabold text-xl font-sans">S</span>
          </div>
          <div>
            <h1 className="text-[#D4AF37] font-bold tracking-widest uppercase text-2xl leading-none font-sans">ShriVatsa Algo</h1>
            <p className="text-[10px] text-gray-500 uppercase tracking-widest mt-1 font-mono">Institutional Grade AI Trading</p>
          </div>
        </div>
        <p className="text-xs text-neutral-400 mt-1 italic">
          “Smart Algorithms. Consistent Results.”
        </p>
      </div>

      {/* Main Smartphone Mockup Frame */}
      <div 
        id="phone-frame" 
        className="w-full max-w-[410px] h-[820px] bg-black md:border-[10px] md:border-neutral-900 rounded-[48px] shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9),_0_0_50px_rgba(212,175,55,0.08),_0_0_0_1px_rgba(212,175,55,0.06)] relative flex flex-col overflow-hidden leading-relaxed text-slate-100 font-sans select-none"
      >
        
        {/* Dynamic Island / Status Bar Area */}
        <div className="bg-neutral-950 px-6 pt-3 pb-2 flex justify-between items-center text-[11px] font-mono tracking-wider text-neutral-400 z-50">
          <span className="font-semibold text-[#D4AF37]">{time || "12:00 PM"}</span>
          
          {/* Dynamic Island Notch */}
          <div className="absolute left-1/2 -translate-x-1/2 top-2.5 w-28 h-5.5 bg-neutral-900 border border-neutral-850 rounded-full flex items-center justify-center gap-1 z-50 shadow-[inset_0_1px_3px_rgba(0,0,0,0.8)] overflow-hidden">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
            <span className="text-[8px] font-mono text-[#D4AF37] font-extrabold uppercase tracking-widest scale-90">LIVE TERMINAL</span>
          </div>

          <div className="flex items-center gap-1.5">
            <span className="text-neutral-400 scale-90">5G</span>
            {/* Cell signals */}
            <div className="flex items-end gap-0.5 h-2.5">
              <span className="w-0.5 h-1 bg-[#D4AF37] rounded-sm" />
              <span className="w-0.5 h-1.5 bg-[#D4AF37] rounded-sm" />
              <span className="w-0.5 h-2 bg-[#D4AF37] rounded-sm" />
              <span className="w-0.5 h-2.5 bg-neutral-600 rounded-sm" />
            </div>
            {/* Battery */}
            <div className="w-5 h-2.5 border border-neutral-600 rounded-sm p-0.5 flex items-center leading-none">
              <div className="h-full w-[90%] bg-[#D4AF37] rounded-2xs" />
            </div>
          </div>
        </div>

        {/* Global Floating Header (Shown if Logged in) */}
        {isLoggedIn && !showOnboarding && (
          <header className="bg-neutral-950/90 backdrop-blur-xl border-b border-neutral-900/60 py-3.5 px-5 flex items-center justify-between z-40">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#D4AF37] to-purple-600 p-[1px] flex items-center justify-center relative text-white">
                <div className="w-full h-full rounded-[7px] bg-neutral-950 flex items-center justify-center text-[11px] font-bold">
                  S
                </div>
              </div>
              <div>
                <h2 className="text-xs font-bold text-white leading-none uppercase tracking-wider">ShriVatsa</h2>
                <span className="text-[9px] font-mono text-[#D4AF37] tracking-widest uppercase font-bold">ALGO TRADING</span>
              </div>
            </div>

            {/* Micro Connection, Notification Bell, & Disconnect Button */}
            <div className="flex items-center gap-2">
              <button 
                onClick={() => setNotificationsOpen(true)}
                className="w-7 h-7 rounded-md bg-neutral-900 border border-neutral-850 flex items-center justify-center text-neutral-400 hover:text-[#D4AF37] relative transition-all cursor-pointer"
                title="View Notifications"
                id="header-notification-center-btn"
              >
                <Bell size={12} />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-amber-500 text-black text-[8px] font-black rounded-full flex items-center justify-center font-mono animate-bounce">
                    {unreadCount}
                  </span>
                )}
              </button>

              <div className="flex items-center gap-1 bg-neutral-900 px-2 py-1 rounded-md border border-emerald-500/10">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-[8px] font-mono text-emerald-400 font-bold uppercase tracking-widest">ONLINE</span>
              </div>
              
              <button 
                onClick={() => setLogoutModalOpen(true)}
                className="w-7 h-7 rounded-md bg-neutral-900 border border-neutral-850 flex items-center justify-center text-neutral-450 hover:text-rose-400 hover:border-rose-950 transition-all cursor-pointer"
                title="Disconnect from algorithm session"
              >
                <LogOut size={12} />
              </button>
            </div>
          </header>
        )}

        {/* Immersive App Body Container */}
        <div className="flex-1 overflow-y-auto bg-[#050505] relative flex flex-col no-scrollbar">
          {children}

          {/* Interactive Slide-down Notification Center */}
          <AnimatePresence>
            {notificationsOpen && (
              <>
                {/* Backdrop overlay */}
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.6 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setNotificationsOpen(false)}
                  className="absolute inset-0 bg-black/70 z-45 backdrop-blur-xs cursor-pointer"
                />
                
                {/* Drawer Container */}
                <motion.div 
                  initial={{ y: "-100%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: "-100%", opacity: 0 }}
                  transition={{ type: "spring", damping: 25, stiffness: 220 }}
                  className="absolute top-0 inset-x-0 bg-neutral-950/95 border-b border-neutral-850 p-5 z-50 flex flex-col shadow-[0_15px_40px_rgba(0,0,0,0.95)] max-h-[420px] overflow-y-auto no-scrollbar"
                  id="notifications-center-drawer"
                >
                  <div className="flex items-center justify-between border-b border-neutral-900 pb-3 mb-4">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded bg-[#D4AF37]/10 flex items-center justify-center text-[#D4AF37]">
                        <Bell size={12} />
                      </div>
                      <h3 className="font-bold text-xs uppercase tracking-wider text-white">System Notifications</h3>
                    </div>
                    
                    <div className="flex items-center gap-2.5">
                      {unreadCount > 0 && (
                        <button 
                          onClick={markAllRead}
                          className="text-[9px] font-mono text-[#D4AF37] hover:text-white uppercase font-bold tracking-wider cursor-pointer transition-colors"
                        >
                          Mark all read
                        </button>
                      )}
                      <button 
                        onClick={() => setNotificationsOpen(false)}
                        className="w-6 h-6 rounded bg-neutral-900 flex items-center justify-center text-neutral-400 hover:text-white cursor-pointer"
                      >
                        <X size={11} />
                      </button>
                    </div>
                  </div>

                  {notifications.length === 0 ? (
                    <div className="py-8 text-center flex flex-col items-center justify-center">
                      <p className="text-xs text-neutral-500 font-medium">No system notifications found.</p>
                      <p className="text-[9px] font-mono text-neutral-600 mt-1">ShriVatsa HFT nodes operating cleanly.</p>
                    </div>
                  ) : (
                    <div className="space-y-2.5">
                      {notifications.map((notif) => {
                        return (
                          <div 
                            key={notif.id}
                            className={`p-3 rounded-xl border relative flex gap-2.5 transition-all ${
                              notif.unread 
                                ? "bg-neutral-900/80 border-[#D4AF37]/25" 
                                : "bg-neutral-900/30 border-neutral-900 opacity-60"
                            }`}
                          >
                            {notif.unread && (
                              <span className="absolute top-3 right-3 w-1.5 h-1.5 bg-[#D4AF37] rounded-full animate-ping" />
                            )}
                            
                            <div className="mt-0.5 shrink-0">
                              {notif.type === "success" && <Check size={13} className="text-emerald-400" />}
                              {notif.type === "warning" && <AlertTriangle size={13} className="text-amber-500" />}
                              {notif.type === "info" && <Info size={13} className="text-[#D4AF37]" />}
                            </div>

                            <div className="flex-1">
                              <h4 className="font-bold text-[11px] text-white uppercase tracking-wide leading-none select-text">
                                {notif.title}
                              </h4>
                              <p className="text-[10px] text-neutral-400 mt-1 leading-relaxed select-text">
                                {notif.message}
                              </p>
                              <span className="text-[8px] font-mono text-neutral-600 uppercase block mt-1">
                                {notif.time}
                              </span>
                            </div>

                            <button 
                              onClick={() => removeNotification(notif.id)}
                              className="text-[10px] text-neutral-500 hover:text-rose-450 self-start cursor-pointer p-0.5"
                              title="Dismiss"
                            >
                              <X size={10} />
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  <div className="mt-4 pt-3 border-t border-neutral-900 flex justify-between items-center text-[9px] font-mono text-neutral-500">
                    <span>IP MAPPED: 172.58.94.21</span>
                    <span>HFT LATENCY: 4.2ms</span>
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>

        {/* Dynamic Nav Bar Footer – CUSTOM 2-TAB LUXURY OPTION */}
        {isLoggedIn && !showOnboarding && (
          <nav 
            id="mobile-bottom-navbar"
            className="bg-neutral-950 border-t border-neutral-900 relative z-30 py-1.5 px-1.5 flex justify-around items-center"
          >
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id || (item.id === "settings" && ["strategic", "notice", "disclaimer", "privacy"].includes(activeTab));
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex flex-col items-center flex-1 py-0.5 relative transition-colors ${isActive ? "text-[#D4AF37]" : "text-neutral-500 hover:text-neutral-300"}`}
                >
                  {/* Subtle top indicator glow bar */}
                  {isActive && (
                    <motion.span 
                      layoutId="activeBottomTabBar"
                      className="absolute top-[-8px] left-[10%] right-[10%] h-[2px] bg-gradient-to-r from-[#D4AF37] to-purple-550 shadow-[0_0_8px_rgba(212,175,55,0.6)]"
                    />
                  )}
                  <Icon size={15} className={`mb-0.5 transition-transform ${isActive ? "scale-105 text-[#D4AF37]" : "scale-100 text-neutral-500"}`} />
                  <span className="text-[8px] font-sans font-bold tracking-tight text-center uppercase block truncate max-w-full leading-none mt-0.5">
                    {item.id === "chatbot" ? "Advisor" : item.id === "settings" ? "Control" : item.label}
                  </span>
                </button>
              );
            })}
          </nav>
        )}

        {/* iOS bottom swipe indicator */}
        <div className="h-4.5 bg-neutral-950 flex items-center justify-center w-full z-10 select-none pointer-events-none">
          <div className="w-28 h-1 bg-neutral-800 rounded-full" />
        </div>

      </div>

      {/* Disconnect Warning popup modal */}
      <AnimatePresence>
        {logoutModalOpen && (
          <div className="absolute inset-0 bg-black/80 z-50 flex items-center justify-center p-6 backdrop-blur-sm">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-neutral-900 border border-neutral-800 p-5 rounded-2xl max-w-xs text-center shadow-[0_20px_50px_rgba(0,0,0,0.9)]"
            >
              <div className="w-12 h-12 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-450 flex items-center justify-center mx-auto mb-3.5">
                🔌
              </div>
              <h3 className="text-white font-bold text-sm uppercase tracking-wide">Disconnect Terminal?</h3>
              <p className="text-xs text-neutral-400 mt-2 leading-relaxed">
                This will temporarily sever your HFT bridge server node. Real-time automatic trades will pause.
              </p>
              <div className="mt-5 flex gap-2">
                <button 
                  onClick={() => setLogoutModalOpen(false)}
                  className="flex-1 py-2 rounded-xl bg-neutral-800 text-xs font-bold text-neutral-300 hover:bg-neutral-750 cursor-pointer"
                >
                  Cancel
                </button>
                <button 
                  onClick={() => {
                    setLogoutModalOpen(false);
                    handleLogout();
                  }}
                  className="flex-1 py-2 rounded-xl bg-rose-600 text-xs font-bold text-white hover:bg-rose-500 cursor-pointer"
                >
                  Disconnect
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Under-phone layout indicators / Details matching the Elegant Design HTML */}
      <footer className="mt-5 w-full max-w-[410px] flex justify-between items-center py-2 px-1 text-[9px] text-gray-500 font-mono tracking-widest uppercase select-none">
        <div className="flex space-x-3.5">
          <span>SYSTEM: OPTIMIZED</span>
          <span>NETWORK: SECURED</span>
          <span>V: 4.8.2-A</span>
        </div>
        <div className="flex space-x-3 text-neutral-600">
          <span>ShriVatsa AI Node Simulator</span>
        </div>
      </footer>

    </div>
  );
}

