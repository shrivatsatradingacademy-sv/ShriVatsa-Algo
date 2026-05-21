export interface ChatMessage {
  id: string;
  role: "user" | "model";
  content: string;
  timestamp: string;
}

export interface TradingSignal {
  id: string;
  symbol: string;
  type: "BUY" | "SELL";
  price: string;
  tp: string;
  sl: string;
  time: string;
  status: "ACTIVE" | "COMPLETED" | "PENDING";
  gain: string;
}

export interface TradingPlan {
  id: string;
  title: string;
  subtitle: string;
  price: string;
  badge: string;
  features: string[];
  recommended: boolean;
}

export interface LeaderboardTrader {
  rank: number;
  name: string;
  profit: string;
  winRate: string;
  avatar: string;
  activeSince: string;
}

export interface TradeHistoryItem {
  id: string;
  pair: string;
  type: "BUY" | "SELL";
  lots: number;
  openPrice: number;
  closePrice: number;
  profit: string;
  isProfit: boolean;
  time: string;
}

export interface DepositStep {
  number: number;
  title: string;
  badge: string;
  description: string;
}

export interface SystemNotification {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
  type: "critical" | "success" | "info";
}

export interface ForexTicker {
  symbol: string;
  price: string;
  change: string;
  isPositive: boolean;
}
