import { 
  ForexTicker, 
  TradingSignal, 
  TradingPlan, 
  LeaderboardTrader, 
  TradeHistoryItem, 
  DepositStep, 
  SystemNotification 
} from "./types";

export const INITIAL_TICKERS: ForexTicker[] = [
  { symbol: "XAUUSD (Gold)", price: "2441.75", change: "+1.86%", isPositive: true },
  { symbol: "EURUSD", price: "1.0872", change: "+0.12%", isPositive: true },
  { symbol: "GBPUSD", price: "1.2745", change: "-0.08%", isPositive: false },
  { symbol: "BTCUSD", price: "68,432.50", change: "+4.12%", isPositive: true },
  { symbol: "US30", price: "39,810.10", change: "+0.45%", isPositive: true },
];

export const LIVE_SIGNALS: TradingSignal[] = [
  { id: "SIG-809", symbol: "XAUUSD", type: "BUY", price: "2435.50", tp: "2445.00", sl: "No SL (Grid Active)", time: "05:10 UTC", status: "ACTIVE", gain: "+$420.50" },
  { id: "SIG-808", symbol: "EURUSD", type: "BUY", price: "1.0862", tp: "1.0885", sl: "No SL (Hedged)", time: "04:30 UTC", status: "COMPLETED", gain: "+$180.00" },
  { id: "SIG-807", symbol: "BTCUSD", type: "SELL", price: "67,950.00", tp: "67,200.00", sl: "No SL (Hedged)", time: "02:15 UTC", status: "COMPLETED", gain: "+$750.00" },
  { id: "SIG-806", symbol: "GBPUSD", type: "BUY", price: "1.2720", tp: "1.2760", sl: "No SL (Grid Active)", time: "Yesterday", status: "COMPLETED", gain: "+$340.00" },
];

export const PRICING_PLANS: TradingPlan[] = [
  {
    id: "vantage-link",
    title: "Vantage Affiliate Plan",
    subtitle: "For Our Vantage Link Users",
    price: "₹6,499",
    badge: "Most Popular",
    features: [
      "Zero monthly license fees",
      "High-speed server hosting included",
      "Full ShriVatsa Algo node access",
      "Lifetime system updates",
      "24/7 dedicated support priority",
      "Trade setup & risk guidance",
      "Direct integration tutorial"
    ],
    recommended: true
  },
  {
    id: "non-vantage",
    title: "Universal Merchant Plan",
    subtitle: "For Non Vantage Link Users",
    price: "₹12,999",
    badge: "Universal Connection",
    features: [
      "No broker specific lock-in",
      "Use with ANY MT5 compliant broker",
      "High-speed server hosting included",
      "Full ShriVatsa Algo node access",
      "Lifetime updates & patches",
      "Standard setup guidance",
      "In-app analytics dashboard"
    ],
    recommended: false
  }
];

export const LEADERBOARD_TRADERS: LeaderboardTrader[] = [
  { rank: 1, name: "Suresh K. (Vantage Gold AI)", profit: "$142,500", winRate: "99.20%", avatar: "🏆", activeSince: "18 months" },
  { rank: 2, name: "Elena Rostova (LMAX Crypto)", profit: "$98,420", winRate: "99.20%", avatar: "💎", activeSince: "12 months" },
  { rank: 3, name: "Pranav Shah (Vantage Elite)", profit: "$74,100", winRate: "99.20%", avatar: "💰", activeSince: "9 months" },
  { rank: 4, name: "Yuki Tanaka (Forex Scalp Node)", profit: "$52,800", winRate: "99.20%", avatar: "⚡", activeSince: "6 months" },
  { rank: 5, name: "Marcus Aurelius (BTC Grid)", profit: "$31,900", winRate: "99.20%", avatar: "🦁", activeSince: "4 months" }
];

export const RECENT_TRADES: TradeHistoryItem[] = [
  { id: "T-9921", pair: "XAUUSD", type: "BUY", lots: 2.0, openPrice: 2432.10, closePrice: 2441.50, profit: "+$1,880.00", isProfit: true, time: "05:14 UTC" },
  { id: "T-9920", pair: "EURUSD", type: "BUY", lots: 5.0, openPrice: 1.0864, closePrice: 1.0872, profit: "+$400.00", isProfit: true, time: "04:58 UTC" },
  { id: "T-9919", pair: "US30", type: "BUY", lots: 1.0, openPrice: 39780.0, closePrice: 39810.0, profit: "+$300.00", isProfit: true, time: "04:12 UTC" },
  { id: "T-9918", pair: "GBPUSD", type: "SELL", lots: 3.0, openPrice: 1.2755, closePrice: 1.2741, profit: "+$420.00", isProfit: true, time: "02:30 UTC" },
  { id: "T-9917", pair: "XAUUSD", type: "BUY", lots: 1.5, openPrice: 2420.00, closePrice: 2435.00, profit: "+$2,250.00", isProfit: true, time: "Yesterday" },
  { id: "T-9916", pair: "BTCUSD", type: "BUY", lots: 0.5, openPrice: 67320.0, closePrice: 68120.0, profit: "+$400.00", isProfit: true, time: "Yesterday" }
];

export const DEPOSIT_STEPS: DepositStep[] = [
  {
    number: 1,
    title: "Create Broker Account",
    badge: "Step 01",
    description: "Open an MT5-compatible account on Vantage or your choice of international brokers. We highly recommend Vantage for lower spreads, instant pricing feeds, and higher integration latency optimization."
  },
  {
    number: 2,
    title: "Mandatory Fund Account ($300)",
    badge: "Step 02",
    description: "Submit custom verification checks (KYC) and fund your newly activated live MT5 brokerage account with a minimum deposit of $300 USD. This is strict risk margin coverage required by the underlying neural grid strategy."
  },
  {
    number: 3,
    title: "Configure MT5 Credentials",
    badge: "Step 03",
    description: "Gather your MT5 Server Address, Login ID, and Master Password. You can safely connect them on the Connection section under Settings here. We host this in isolated secure server pods."
  },
  {
    number: 4,
    title: "Server Authentication",
    badge: "Step 04",
    description: "Upon credentials saving, our dedicated cloud servers attempt bonding handshake with your broker. Server activation takes between 30 minutes to 2 hours of telemetry verification."
  },
  {
    number: 5,
    title: "Activate Trading Engine",
    badge: "Step 05",
    description: "Ensure 'Auto Trade' state stays toggled ON inside the ShriVatsa app dashboard. The system then automatically tracks correlative pairs and starts trade propagation quietly on your MT5 terminal!"
  }
];

export const SUGGESTED_QUESTIONS = [
  "How do I link my Vantage MT5?",
  "What is the average drawdown?",
  "Tell me about the 20% profit split",
  "Is the $300 minimum mandatory?",
  "How does No Stop Loss protect capital?"
];

export const SYSTEM_ALERTS: SystemNotification[] = [
  { id: "N-1", title: "Server Handshake Stable", message: "Dedicated Singapore HFT server connected successfully to Vantage SG-MT5-Live-04 Node. Latency: 4.8ms.", time: "10 mins ago", read: false, type: "success" },
  { id: "N-2", title: "XAUUSD Grid Target Rebuilt", message: "Auto-rebalancing grid node updated at market shift. High liquidity resistance detected at $2450.", time: "2 hours ago", read: false, type: "info" },
  { id: "N-3", title: "Withdrawal Pending Verification", message: "Withdrawal code W-2026 requested. Ensure 20% system profit share is credited to continue node execution.", time: "1 day ago", read: false, type: "info" }
];
