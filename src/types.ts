export type Lang = 'zh' | 'en';
export type Theme = 'dark' | 'light';

export interface UserSession {
  authenticated: boolean;
  username: string | null;
  liveReady: boolean;
  currentStage: string;
}

// Global System Status
export interface SystemStatus {
  systemHealth: 'normal' | 'warning' | 'critical';
  accountHealth: 'normal' | 'warning' | 'critical';
  executionPermission: 'enabled' | 'disabled';
  serverTime: string;
  uptime: string;
}

// Dashboard States
export interface DashboardKPIs {
  activeStrategies: number;
  activeStrategiesChange: number;
  openOrders: number;
  openOrdersDetails: { buy: number; sell: number; hanging: number };
  unrealizedPnL: number;
  unrealizedPnLPercent: number;
  realizedPnLToday: number;
  realizedPnLPercentToday: number;
  accumulatedPnLPercent: number;
  marketSentiment: number; // 0-100
  fundingRateBTC: number;
  premiumBTC: number;
}

export interface EquityCurvePoint {
  date: string;
  equity: number;
  drawdown: number;
}

export interface RecentAction {
  id: string;
  time: string;
  symbol: string;
  action: string; // e.g. 开多, 减仓, 平仓, 止损, 止盈
  strategyGroup: string;
  executionChannel: string;
  amount: string;
}

export interface AlertSummary {
  id: string;
  priority: 'high' | 'medium' | 'low';
  message: string;
  time: string;
}

export interface MarketWatchItem {
  symbol: string;
  price: number;
  change24h: number;
  sparkline: number[];
}

export interface DashboardState {
  kpis: DashboardKPIs;
  equityHistory: EquityCurvePoint[];
  recentActions: RecentAction[];
  alerts: AlertSummary[];
  marketWatch: MarketWatchItem[];
}

// Account Risk States
export interface PositionRisk {
  symbol: string;
  direction: 'long' | 'short';
  exposure: number;
  leverage: number;
  concentration: number; // percentage of total
  unrealizedPnL: number;
}

export interface BudgetFacts {
  totalBudget: number;
  reservedBudget: number;
  usedBudget: number;
  maxLeverage: number;
  maxPositions: number;
  currentAvailable: number;
}

export interface ProtectionCheck {
  id: string;
  name: string;
  status: 'passed' | 'warning' | 'failed';
  detail: string;
}

export interface AccountRiskState {
  equity: number;
  availableMargin: number;
  riskRate: number;
  protectionCoverage: number;
  positions: PositionRisk[];
  budget: BudgetFacts;
  protectionChecks: ProtectionCheck[];
  riskAlerts: AlertSummary[];
}

// Order Ledger States
export interface OrderItem {
  id: string;
  time: string;
  symbol: string;
  direction: 'BUY' | 'SELL';
  type: string;
  price: number | null; // null for market order in some cases
  quantity: number;
  notionalValue: number;
  status: 'FILLED' | 'PARTIALLY_FILLED' | 'TRIGGERED' | 'REJECTED' | 'HANGING';
  isProtected: boolean;
  strategyGroup: string;
  executionChannel: string;
}

export interface OrderAuditStep {
  title: string;
  time: string;
  status: 'completed' | 'current' | 'pending' | 'failed';
  detail: string;
}

export interface OrderDetailTimeline {
  id: string;
  symbol: string;
  direction: string;
  strategyGroup: string;
  exchange: string;
  time: string;
  steps: OrderAuditStep[];
}

export interface ExecutionMetrics {
  delayP50: number;
  delayP95: number;
  delayP99: number;
  slipBps: number;
  slipP95: number;
  slipP99: number;
  successRate: number;
  failRate: number;
  cancelRate: number;
  rejectRate: number;
}

export interface OrderLedgerState {
  todayOrdersCount: number;
  todayOrdersChange: number;
  fillRate: number;
  fillRateChange: number;
  hangingOrdersCount: number;
  hangingOrdersChange: number;
  abnormalOrdersCount: number;
  abnormalOrdersChange: number;
  orders: OrderItem[];
  metrics: ExecutionMetrics;
}

// Strategy Group States
export interface StrategyGroupCard {
  id: string;
  status: 'running' | 'watching' | 'paused';
  tradeability: 'tradable_now' | 'not_tradable_market_wait' | 'not_tradable_asset_admission' | 'not_tradable_policy' | 'not_tradable_facts' | 'not_tradable_execution_gate' | 'not_tradable_strategy_quality' | 'not_tradable_safety_stop';
  purpose: string;
  direction: 'long_only' | 'short_only' | 'dual';
  symbols: string[];
  freshEvent: string;
  freshEventAge: string;
  healthScore: number;
  actionsToday: number;
}

export interface CandidatePoolItem {
  id: string;
  opportunity: string;
  triggerTime: string;
  symbol: string;
  strategyGroup: string;
  strength: number; // 0-1
  promotionPath: 'promote_to_active' | 'watching_only' | 'add_to_pool';
}

export interface EventStatusSummary {
  freshSignals: number;
  processingActions: number;
  cooldownSignals: number;
  completedSignalsToday: number;
}

export interface StrategyDetailPanel {
  id: string;
  status: string;
  tradeability: string;
  direction: string;
  symbols: string[];
  timeframe: string;
  marketType: string;
  requiredFacts: { name: string; status: 'satisfied' | 'failed' | 'missing' }[];
  freshSignal: {
    event: string;
    symbol: string;
    time: string;
    strength: number;
  } | null;
  metrics: {
    healthScore: number;
    delay: number;
    errorRate: number;
    coverage: number;
  };
  recentActions: {
    time: string;
    symbol: string;
    direction: string;
    action: string;
    strength: number;
    status: string;
  }[];
}

export interface StrategyGroupsState {
  totalCount: number;
  runningCount: number;
  watchingCount: number;
  pausedCount: number;
  cards: StrategyGroupCard[];
  candidates: CandidatePoolItem[];
  eventsSummary: EventStatusSummary;
  healthDistribution: { name: string; count: number; color: string }[];
}

// Exception States
export interface ExceptionItem {
  id: string;
  priority: 'HIGH' | 'MEDIUM' | 'LOW';
  exchange: string;
  type: string;
  symbol: string;
  time: string;
  impactValue: number;
  status: 'UNRESOLVED' | 'IN_PROGRESS' | 'RESOLVED';
}

export interface GateInterceptLog {
  id: string;
  time: string;
  gateName: string;
  symbol: string;
  strategyGroup: string;
  reason: string;
}

export interface OperatorAuditLog {
  id: string;
  time: string;
  operator: string;
  action: string;
  reason: string;
  status: string;
}

export interface ExceptionState {
  unresolvedCount: number;
  resolvedCount: number;
  totalImpactValue: number;
  gateInterceptsCount: number;
  exceptions: ExceptionItem[];
  gateLogs: GateInterceptLog[];
  auditLogs: OperatorAuditLog[];
}
