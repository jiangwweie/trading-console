import {
  SystemStatus,
  DashboardState,
  AccountRiskState,
  OrderLedgerState,
  StrategyGroupsState,
  ExceptionState,
  OrderDetailTimeline,
  StrategyDetailPanel
} from './types';

export const mockSystemStatus: SystemStatus = {
  systemHealth: 'normal',
  accountHealth: 'normal',
  executionPermission: 'enabled',
  serverTime: '10:24:36 (UTC+8)',
  uptime: '7天 14:23:11'
};

export const mockDashboard: DashboardState = {
  kpis: {
    activeStrategies: 12,
    activeStrategiesChange: 1,
    openOrders: 38,
    openOrdersDetails: { buy: 24, sell: 14, hanging: 6 },
    unrealizedPnL: 8246.37,
    unrealizedPnLPercent: 2.35,
    realizedPnLToday: 1432.54,
    realizedPnLPercentToday: 0.45,
    accumulatedPnLPercent: 18.72,
    marketSentiment: 52,
    fundingRateBTC: 0.0001,
    premiumBTC: 0.0032
  },
  equityHistory: [
    { date: '05-08', equity: 322000, drawdown: 1.5 },
    { date: '05-09', equity: 320500, drawdown: 1.96 },
    { date: '05-10', equity: 326800, drawdown: 0.5 },
    { date: '05-11', equity: 325400, drawdown: 0.93 },
    { date: '05-12', equity: 334000, drawdown: 0.2 },
    { date: '05-13', equity: 338500, drawdown: 0.1 },
    { date: '05-14', equity: 346200, drawdown: 0.0 },
    { date: '05-15', equity: 358246.37, drawdown: 0.0 }
  ],
  recentActions: [
    {
      id: 'RA-001',
      time: '10:23:41',
      symbol: 'BTCUSDT 永续',
      action: '开多',
      strategyGroup: '趋势突破_01',
      executionChannel: 'Binance',
      amount: '+0.48 BTC'
    },
    {
      id: 'RA-002',
      time: '10:22:17',
      symbol: 'ETHUSDT 永续',
      action: '减仓',
      strategyGroup: '趋势跟踪_02',
      executionChannel: 'OKX',
      amount: '-2.00 ETH'
    },
    {
      id: 'RA-003',
      time: '10:19:03',
      symbol: 'SOLUSDT 永续',
      action: '平仓',
      strategyGroup: '波段捕捉_03',
      executionChannel: 'Bybit',
      amount: '+1.35 SOL'
    },
    {
      id: 'RA-004',
      time: '10:15:44',
      symbol: 'ARBUSDT 永续',
      action: '开空',
      strategyGroup: '套利对冲_01',
      executionChannel: 'Gate.io',
      amount: '-5,000 ARB'
    },
    {
      id: 'RA-005',
      time: '10:12:31',
      symbol: 'BTCUSDT 永续',
      action: '止盈',
      strategyGroup: '趋势突破_01',
      executionChannel: 'Binance',
      amount: '+1.12 BTC'
    }
  ],
  alerts: [
    {
      id: 'AL-001',
      priority: 'high',
      message: 'BTC 资金费率 0.020% 超阈值',
      time: '10:18:05'
    },
    {
      id: 'AL-002',
      priority: 'medium',
      message: 'ETH 波动率 3H > 2.34% 异常上升',
      time: '10:12:44'
    },
    {
      id: 'AL-003',
      priority: 'low',
      message: 'API 延迟 (Bybit) 185ms',
      time: '10:02:31'
    }
  ],
  marketWatch: [
    { symbol: 'BTCUSDT', price: 65218.4, change24h: 1.28, sparkline: [64200, 64500, 64100, 64800, 65000, 65100, 65218.4] },
    { symbol: 'ETHUSDT', price: 3142.7, change24h: 1.85, sparkline: [3080, 3110, 3090, 3120, 3115, 3130, 3142.7] },
    { symbol: 'SOLUSDT', price: 152.36, change24h: -0.72, sparkline: [154.2, 153.5, 155.0, 151.8, 152.9, 151.2, 152.36] },
    { symbol: 'BNBUSDT', price: 598.2, change24h: 0.96, sparkline: [590, 592, 588, 595, 596, 594, 598.2] }
  ]
};

export const mockAccountRisk: AccountRiskState = {
  equity: 358246.37,
  availableMargin: 126842.19,
  riskRate: 42,
  protectionCoverage: 87,
  positions: [
    { symbol: 'BTC/USDT', direction: 'long', exposure: 265218.4, leverage: 3.12, concentration: 38.5, unrealizedPnL: 5412.30 },
    { symbol: 'ETH/USDT', direction: 'long', exposure: 89672.1, leverage: 2.34, concentration: 13.0, unrealizedPnL: 2145.20 },
    { symbol: 'SOL/USDT', direction: 'short', exposure: 32450.6, leverage: 1.85, concentration: 4.7, unrealizedPnL: -682.40 },
    { symbol: 'BNB/USDT', direction: 'long', exposure: 21880.2, leverage: 1.92, concentration: 3.2, unrealizedPnL: 423.80 },
    { symbol: 'ARB/USDT', direction: 'long', exposure: 12304.5, leverage: 1.41, concentration: 1.8, unrealizedPnL: 947.47 }
  ],
  budget: {
    totalBudget: 500000.00,
    reservedBudget: 60000.00,
    usedBudget: 421525.80,
    maxLeverage: 5.0,
    maxPositions: 20,
    currentAvailable: 78474.20
  },
  protectionChecks: [
    { id: 'PC-001', name: 'TP/SL 覆盖率', status: 'passed', detail: '98 / 100 (98%) - 优秀' },
    { id: 'PC-002', name: '孤儿单检查', status: 'passed', detail: '0 孤儿保护 - 正常' },
    { id: 'PC-003', name: '保护延迟 (中位数)', status: 'passed', detail: '183ms - 优秀' },
    { id: 'PC-004', name: '最后对账结果', status: 'passed', detail: '对账一致 - 成功' },
    { id: 'PC-005', name: '最后对账时间', status: 'passed', detail: '2025-05-16 10:22:44 (刚刚)' }
  ],
  riskAlerts: [
    { id: 'RA-A01', priority: 'medium', message: 'ETH/USDT 杠杆接近上限 (2.34x / 3.00x)', time: '10:23:41' },
    { id: 'RA-A02', priority: 'high', message: 'BTC/USDT 集中度偏高 (38.5% > 35.0%)', time: '10:22:17' },
    { id: 'RA-A03', priority: 'medium', message: 'SOL/USDT 回撤接近阈值 (7.8% / 10.0%)', time: '10:21:05' },
    { id: 'RA-A04', priority: 'low', message: '保护延迟短暂上升 (183ms > 150ms)', time: '10:18:32' },
    { id: 'RA-A05', priority: 'low', message: '新资金入账 50,000 USDT，已计入可用保证金', time: '10:17:09' }
  ]
};

export const mockOrderLedger: OrderLedgerState = {
  todayOrdersCount: 1248,
  todayOrdersChange: 73,
  fillRate: 93.42,
  fillRateChange: 2.24,
  hangingOrdersCount: 186,
  hangingOrdersChange: 14,
  abnormalOrdersCount: 7,
  abnormalOrdersChange: 2,
  orders: [
    {
      id: 'OID-20250506-102231-001',
      time: '10:22:31',
      symbol: 'BTCUSDT',
      direction: 'BUY',
      type: '开仓限价',
      price: 65218.4,
      quantity: 0.200,
      notionalValue: 13043.68,
      status: 'FILLED',
      isProtected: true,
      strategyGroup: '趋势突破_01',
      executionChannel: 'Binance'
    },
    {
      id: 'OID-20250506-102109-015',
      time: '10:21:09',
      symbol: 'ETHUSDT',
      direction: 'SELL',
      type: '平仓限价',
      price: 3142.7,
      quantity: 1.600,
      notionalValue: 5028.32,
      status: 'FILLED',
      isProtected: true,
      strategyGroup: '均值回归_02',
      executionChannel: 'OKX'
    },
    {
      id: 'OID-20250506-102054-008',
      time: '10:20:54',
      symbol: 'SOLUSDT',
      direction: 'BUY',
      type: '保护止损',
      price: 152.36,
      quantity: 50.00,
      notionalValue: 7618.00,
      status: 'TRIGGERED',
      isProtected: true,
      strategyGroup: '动量追踪_03',
      executionChannel: 'Bybit'
    },
    {
      id: 'OID-20250506-101933-003',
      time: '10:19:33',
      symbol: 'ETHUSDT',
      direction: 'BUY',
      type: '开仓限价',
      price: 3138.2,
      quantity: 0.800,
      notionalValue: 2510.56,
      status: 'PARTIALLY_FILLED',
      isProtected: false,
      strategyGroup: '趋势突破_01',
      executionChannel: 'Binance'
    },
    {
      id: 'OID-20250506-101758-011',
      time: '10:17:58',
      symbol: 'BTCUSDT',
      direction: 'SELL',
      type: '平仓市价',
      price: null,
      quantity: 0.150,
      notionalValue: 9782.15,
      status: 'FILLED',
      isProtected: true,
      strategyGroup: '波段择时_01',
      executionChannel: 'Binance'
    },
    {
      id: 'OID-20250506-101642-007',
      time: '10:16:42',
      symbol: 'ARBUSDT',
      direction: 'SELL',
      type: '保护止盈',
      price: 0.9483,
      quantity: 5000,
      notionalValue: 4741.50,
      status: 'TRIGGERED',
      isProtected: true,
      strategyGroup: '套利对冲_01',
      executionChannel: 'Gate.io'
    },
    {
      id: 'OID-20250506-101529-004',
      time: '10:15:29',
      symbol: 'SOLUSDT',
      direction: 'SELL',
      type: '开仓限价',
      price: 151.92,
      quantity: 20.00,
      notionalValue: 3038.40,
      status: 'REJECTED',
      isProtected: false,
      strategyGroup: '动量追踪_03',
      executionChannel: 'OKX'
    },
    {
      id: 'OID-20250506-101311-009',
      time: '10:13:11',
      symbol: 'ETHUSDT',
      direction: 'BUY',
      type: '开仓限价',
      price: 3137.0,
      quantity: 0.500,
      notionalValue: 1568.50,
      status: 'HANGING',
      isProtected: false,
      strategyGroup: '均值回归_02',
      executionChannel: 'Bybit'
    }
  ],
  metrics: {
    delayP50: 186,
    delayP95: 412,
    delayP99: 836,
    slipBps: -1.7,
    slipP95: -1.2,
    slipP99: -3.6,
    successRate: 96.32,
    failRate: 2.41,
    cancelRate: 0.86,
    rejectRate: 1.27
  }
};

export const mockOrderDetailTimelines: Record<string, OrderDetailTimeline> = {
  'OID-20250506-102231-001': {
    id: 'OID-20250506-102231-001',
    symbol: 'BTCUSDT',
    direction: '买入 · 开仓限价',
    strategyGroup: '趋势突破_01',
    exchange: 'Binance',
    time: '10:22:31',
    steps: [
      { title: '信号事件 (Signal Event)', time: '10:21:45', status: 'completed', detail: '策略组 [趋势突破_01] 检测到突破信号 (SIG-20250506-102145-887), 强度 82/100' },
      { title: '候选晋升 (Candidate Promote)', time: '10:21:46', status: 'completed', detail: '候选 ID [CND-20250506-102146-221], 晋升理由: 突破确认 & 量能放大, 预期胜率 63%' },
      { title: '动作票据 (Action Ticket)', time: '10:21:47', status: 'completed', detail: '创建动作凭证 ACT-20250506-102147-331. 限价 65,218.4, 数量 0.200 BTC, 有效期 GTC' },
      { title: '最终门控结果 (Final Gate)', time: '10:22:20', status: 'completed', detail: '风控评估: 通过; 风险敞口: +0.23% / 5.00%; 限额校验: 通过' },
      { title: '执行层反馈 (Execution Result)', time: '10:22:31', status: 'completed', detail: '完全成交 (Filled). 成交均价: 65,218.4, 成交数量: 0.200 BTC, 渠道: Binance' },
      { title: '保护单状态 (Protection State)', time: '10:22:32', status: 'completed', detail: '双向保护单已创建 (OCO). 止损价: 63,900.0 (-2.02%), 止盈价: 67,280.0 (+3.15%)' }
    ]
  },
  'OID-20250506-102109-015': {
    id: 'OID-20250506-102109-015',
    symbol: 'ETHUSDT',
    direction: '卖出 · 平仓限价',
    strategyGroup: '均值回归_02',
    exchange: 'OKX',
    time: '10:21:09',
    steps: [
      { title: '信号事件 (Signal Event)', time: '10:20:12', status: 'completed', detail: '检测到均值偏离修复信号, 偏离度 -1.8σ' },
      { title: '候选晋升 (Candidate Promote)', time: '10:20:15', status: 'completed', detail: '晋升为开仓候选' },
      { title: '执行层反馈 (Execution Result)', time: '10:21:09', status: 'completed', detail: '完全成交, 均价: 3,142.7, 数量: 1.600 ETH' }
    ]
  },
  'OID-20250506-102054-008': {
    id: 'OID-20250506-102054-008',
    symbol: 'SOLUSDT',
    direction: '买入 · 保护止损',
    strategyGroup: '动量追踪_03',
    exchange: 'Bybit',
    time: '10:20:54',
    steps: [
      { title: '信号事件 (Signal Event)', time: '10:19:10', status: 'completed', detail: '止损触发事件检测成功' },
      { title: '保护单激活 (Protection Triggered)', time: '10:20:54', status: 'completed', detail: '保护止损单已触发! 止损价格 152.36 已被交易所完全吃单' }
    ]
  }
};

export const mockStrategyGroups: StrategyGroupsState = {
  totalCount: 5,
  runningCount: 3,
  watchingCount: 1,
  pausedCount: 1,
  cards: [
    {
      id: 'CPM-RO-001',
      status: 'running',
      tradeability: 'tradable_now',
      purpose: '趋势跟随 / 突破动量 (回调后重新走强)',
      direction: 'long_only',
      symbols: ['BTCUSDT', 'ETHUSDT', 'SOLUSDT', 'AVAXUSDT'],
      freshEvent: '突破上轨 + 量能放大',
      freshEventAge: '2 分钟前',
      healthScore: 98,
      actionsToday: 8
    },
    {
      id: 'MPG-001',
      status: 'running',
      tradeability: 'tradable_now',
      purpose: '均值回归 / 价格偏离修复',
      direction: 'dual',
      symbols: ['BTCUSDT', 'ETHUSDT', 'SOLUSDT'],
      freshEvent: '均值偏离-1.8σ',
      freshEventAge: '5 分钟前',
      healthScore: 94,
      actionsToday: 12
    },
    {
      id: 'MI-001',
      status: 'watching',
      tradeability: 'not_tradable_market_wait',
      purpose: '微结构不平衡捕捉',
      direction: 'dual',
      symbols: ['AVAXUSDT', 'SOLUSDT'],
      freshEvent: '资金费率突变',
      freshEventAge: '8 分钟前',
      healthScore: 79,
      actionsToday: 0
    },
    {
      id: 'SOR-001',
      status: 'running',
      tradeability: 'tradable_now',
      purpose: '智能委托路由 / 最优成交',
      direction: 'dual',
      symbols: ['BTCUSDT', 'ETHUSDT', 'SOLUSDT'],
      freshEvent: '交易时段区间突破',
      freshEventAge: '1 分钟前',
      healthScore: 96,
      actionsToday: 236
    },
    {
      id: 'BRF2-001',
      status: 'paused',
      tradeability: 'not_tradable_policy',
      purpose: '事件驱动 / 基本面催化',
      direction: 'long_only',
      symbols: ['BTCUSDT'],
      freshEvent: '—',
      freshEventAge: '—',
      healthScore: 0,
      actionsToday: 0
    }
  ],
  candidates: [
    {
      id: 'CAN-001',
      opportunity: '突破上轨 + 量能放大',
      triggerTime: '2 分钟前',
      symbol: 'BTCUSDT',
      strategyGroup: 'CPM-RO-001',
      strength: 0.87,
      promotionPath: 'promote_to_active'
    },
    {
      id: 'CAN-002',
      opportunity: '均值偏离-1.8σ',
      triggerTime: '4 分钟前',
      symbol: 'ETHUSDT',
      strategyGroup: 'MPG-001',
      strength: 0.63,
      promotionPath: 'promote_to_active'
    },
    {
      id: 'CAN-003',
      opportunity: '资金费率突变',
      triggerTime: '7 分钟前',
      symbol: 'SOLUSDT',
      strategyGroup: 'MI-001',
      strength: 0.58,
      promotionPath: 'watching_only'
    }
  ],
  eventsSummary: {
    freshSignals: 7,
    processingActions: 18,
    cooldownSignals: 4,
    completedSignalsToday: 56
  },
  healthDistribution: [
    { name: '优秀 (90-100)', count: 2, color: '#10B981' },
    { name: '良好 (70-90)', count: 2, color: '#3B82F6' },
    { name: '一般 (50-70)', count: 1, color: '#F59E0B' },
    { name: '较差 (<50)', count: 0, color: '#EF4444' }
  ]
};

export const mockStrategyDetails: Record<string, StrategyDetailPanel> = {
  'CPM-RO-001': {
    id: 'CPM-RO-001',
    status: 'running',
    tradeability: 'tradable_now',
    direction: '仅做多 (Long Only)',
    symbols: ['BTCUSDT', 'ETHUSDT', 'SOLUSDT', 'AVAXUSDT'],
    timeframe: '5m / 15m / 1h',
    marketType: '现货, 永续合约',
    requiredFacts: [
      { name: '趋势强度 (ADX)', status: 'satisfied' },
      { name: '突破确认 (收盘 > 阻力)', status: 'satisfied' },
      { name: '成交量扩张', status: 'satisfied' },
      { name: '资金费率中性', status: 'satisfied' },
      { name: '波动率不过热', status: 'satisfied' }
    ],
    freshSignal: {
      event: '突破上轨 + 量能放大',
      symbol: 'BTCUSDT',
      time: '5m 前',
      strength: 0.87
    },
    metrics: {
      healthScore: 98,
      delay: 186,
      errorRate: 0.02,
      coverage: 99.1
    },
    recentActions: [
      { time: '10:21:14', symbol: 'BTCUSDT', direction: '做多', action: '开仓', strength: 0.89, status: '已成交' },
      { time: '10:17:03', symbol: 'ETHUSDT', direction: '做多', action: '加仓', strength: 0.76, status: '已成交' },
      { time: '10:13:28', symbol: 'BTCUSDT', direction: '做多', action: '止盈', strength: 0.72, status: '已成交' }
    ]
  },
  'MPG-001': {
    id: 'MPG-001',
    status: 'running',
    tradeability: 'tradable_now',
    direction: '双向 (Dual)',
    symbols: ['BTCUSDT', 'ETHUSDT', 'SOLUSDT'],
    timeframe: '15m / 4h',
    marketType: '永续合约',
    requiredFacts: [
      { name: '价格偏离度超过 1.5σ', status: 'satisfied' },
      { name: 'RSI 指标极端超买/超卖', status: 'satisfied' },
      { name: '成交量柱线见顶缩量', status: 'satisfied' }
    ],
    freshSignal: {
      event: '均值偏离-1.8σ',
      symbol: 'ETHUSDT',
      time: '4m 前',
      strength: 0.63
    },
    metrics: {
      healthScore: 94,
      delay: 195,
      errorRate: 0.04,
      coverage: 98.2
    },
    recentActions: [
      { time: '10:21:09', symbol: 'ETHUSDT', direction: '做多', action: '开仓', strength: 0.63, status: '已成交' },
      { time: '10:12:11', symbol: 'SOLUSDT', direction: '做空', action: '止损', strength: 0.81, status: '已成交' }
    ]
  },
  'MI-001': {
    id: 'MI-001',
    status: 'watching',
    tradeability: 'not_tradable_market_wait',
    direction: '双向 (Dual)',
    symbols: ['AVAXUSDT', 'SOLUSDT'],
    timeframe: '1m / 5m',
    marketType: '永续合约',
    requiredFacts: [
      { name: '深度不平衡度 > 65%', status: 'satisfied' },
      { name: '瞬时订单流失衡', status: 'satisfied' },
      { name: '盘口价差稳定', status: 'failed' }
    ],
    freshSignal: null,
    metrics: {
      healthScore: 79,
      delay: 154,
      errorRate: 0.12,
      coverage: 85.4
    },
    recentActions: []
  },
  'SOR-001': {
    id: 'SOR-001',
    status: 'running',
    tradeability: 'tradable_now',
    direction: '双向 (Dual)',
    symbols: ['BTCUSDT', 'ETHUSDT', 'SOLUSDT'],
    timeframe: '实时 (Real-time)',
    marketType: '跨市场路由',
    requiredFacts: [
      { name: '各交易所深度数据完整', status: 'satisfied' },
      { name: '网络延迟 < 100ms', status: 'satisfied' }
    ],
    freshSignal: {
      event: '交易时段区间突破',
      symbol: 'SOLUSDT',
      time: '1m 前',
      strength: 0.92
    },
    metrics: {
      healthScore: 96,
      delay: 45,
      errorRate: 0.01,
      coverage: 99.8
    },
    recentActions: [
      { time: '10:23:10', symbol: 'BTCUSDT', direction: '买入', action: '成交', strength: 0.95, status: '已成交' }
    ]
  },
  'BRF2-001': {
    id: 'BRF2-001',
    status: 'paused',
    tradeability: 'not_tradable_policy',
    direction: '仅做多 (Long Only)',
    symbols: ['BTCUSDT'],
    timeframe: '1h',
    marketType: '现货',
    requiredFacts: [
      { name: '基本面催化事件成立', status: 'missing' },
      { name: '账户净资产限额校验', status: 'failed' }
    ],
    freshSignal: null,
    metrics: {
      healthScore: 0,
      delay: 0,
      errorRate: 1.0,
      coverage: 0
    },
    recentActions: []
  }
};

export const mockExceptionState: ExceptionState = {
  unresolvedCount: 3,
  resolvedCount: 2,
  totalImpactValue: 10822.11,
  gateInterceptsCount: 14,
  exceptions: [
    { id: 'EX-20250516-01', priority: 'HIGH', exchange: 'Binance', type: '保护缺失', symbol: 'BTCUSDT', time: '10:24:12', impactValue: 8372.11, status: 'UNRESOLVED' },
    { id: 'EX-20250516-02', priority: 'HIGH', exchange: 'Binance', type: '对账不一致', symbol: 'ETHUSDT', time: '10:21:03', impactValue: 2450.00, status: 'UNRESOLVED' },
    { id: 'EX-20250516-03', priority: 'MEDIUM', exchange: 'Binance', type: '信号陈旧', symbol: 'SOLUSDT', time: '10:18:55', impactValue: 0, status: 'IN_PROGRESS' },
    { id: 'EX-20250516-04', priority: 'MEDIUM', exchange: 'Binance', type: 'API 延迟尖峰', symbol: 'Binance', time: '10:16:37', impactValue: 0, status: 'RESOLVED' },
    { id: 'EX-20250516-05', priority: 'LOW', exchange: 'Binance', type: '订单状态不一致', symbol: 'ARBUSDT', time: '10:12:41', impactValue: 120.00, status: 'RESOLVED' }
  ],
  gateLogs: [
    { id: 'GAT-1002', time: '10:24:12', gateName: 'MaxLeverageGate', symbol: 'BTCUSDT', strategyGroup: 'CPM-RO-001', reason: '超出账户最大安全杠杆限额 (3.0x)' },
    { id: 'GAT-1001', time: '10:18:55', gateName: 'SignalFreshnessGate', symbol: 'SOLUSDT', strategyGroup: 'MI-001', reason: '信号时间差为 124秒，超出新鲜度阈值 (60秒)' }
  ],
  auditLogs: [
    { id: 'AUD-0098', time: '10:15:32', operator: 'quant_master', action: '一键对账平仓', reason: '对账差异人工介入平账 SOL 0.5 ETH', status: 'SUCCESS' },
    { id: 'AUD-0097', time: '09:44:11', operator: 'quant_master', action: '暂停策略组 BRF2-001', reason: 'Owner 主动规避外部事件冲击', status: 'SUCCESS' }
  ]
};

export const mockExceptionLogs: Record<string, { cause: string; logs: string[] }> = {
  'EX-20250516-01': {
    cause: 'Binance API 瞬间断连，导致 OCO (双向止损止盈保护) 单未能正常通过门控下单。账户当前裸露 0.15 BTC 多单头寸，缺乏止损保护屏障。',
    logs: [
      '10:24:12 [Gatekeeper] VERIFYING POSITION: quant_master BTCUSDT',
      '10:24:12 [Gatekeeper] ALERT: POSITION BTCUSDT EXISTS (0.15 BTC) BUT NO SL/TP FOUND',
      '10:24:13 [RiskEngine] TRIGGERED PROTECTION_MISSING_ALARM (PRIORITY: HIGH)',
      '10:24:14 [Notifier] SMS & WECHAT CHANNELS DISPATCHED SUCCESSFULY',
      '10:24:20 [Diagnostic] POLLING BINANCE ACTIVE ORDERS... RETURNED 0 SL ORDERS',
      '10:24:30 [Audit] STANDBY FOR OPERATOR INTERVENTION SIGNATURE...'
    ]
  },
  'EX-20250516-02': {
    cause: 'Binance 实盘持仓为 2.4 ETH，但本地策略模型计算的期望持仓为 1.8 ETH。存在对账差异 (0.6 ETH) 孤儿头寸。',
    logs: [
      '10:21:03 [Reconciliation] RUNNING DAILY RECONCILIATION FOR ETHUSDT',
      '10:21:03 [Reconciliation] VENUE POSITION: 2.400 ETH | MODEL POSITION: 1.800 ETH',
      '10:21:04 [RiskEngine] EXCEPTION: RECON_POSITION_MISMATCH_FOUND (+0.600 ETH)',
      '10:21:05 [Diagnostic] PARSING ORDER HISTORY FOR LAST 24 HOURS... ALL MODEL ORDERS FILLED SUCCESSFULLY',
      '10:21:06 [Diagnostic] SUSPECT UNTRACKED EX-POST MANUAL TRADE OR ORDER CONFLICT AT VENUE LEVEL'
    ]
  },
  'EX-20250516-03': {
    cause: '策略组 [均值回归_02] 的输入信号发生延迟，新鲜度时间差为 124秒，超出系统安全阈值 (60秒)。交易链路已自动采取 not_tradable_execution_gate 保护熔断。',
    logs: [
      '10:18:55 [SignalBus] RECEIVED SIGNAL FROM MPG-001 SOLUSDT',
      '10:18:55 [Gatekeeper] EVALUATING SignalFreshnessGate...',
      '10:18:56 [Gatekeeper] BLOCKED: SIGNAL TIMESTAMP IS 124s OLD (MAX: 60s)',
      '10:18:56 [Policy] SET STRATEGY MI-001 STATE TO not_tradable_execution_gate',
      '10:18:57 [RiskEngine] DISPATCHED SEMI-CRITICAL TIMEOUT WARNING'
    ]
  }
};
