import { useState } from 'react';
import {
  TrendingUp,
  TrendingDown,
  Activity,
  Layers,
  FileSpreadsheet,
  Gauge,
  Clock,
  ArrowUpRight,
  ShieldCheck,
  AlertTriangle,
  BadgeAlert
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from 'recharts';
import { DashboardState, Lang, SystemStatus, Theme } from '../types';
import { translations } from '../i18n';

interface DashboardViewProps {
  lang: Lang;
  theme: Theme;
  state: DashboardState;
  systemStatus: SystemStatus;
}

export default function DashboardView({ lang, theme, state, systemStatus }: DashboardViewProps) {
  const t = translations[lang];
  const [chartRange, setChartRange] = useState<'7D' | '30D'>('7D');

  const kpis = state.kpis;
  const isDark = theme === 'dark';

  // Format currencies and large numbers nicely
  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat(lang === 'zh' ? 'zh-CN' : 'en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 2
    }).format(val).replace('$', '');
  };

  return (
    <div className="space-y-6 select-none font-sans text-gray-800 dark:text-gray-200">
      
      {/* 1. Top Row: 4 KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Active Strategies Card */}
        <div className="bg-white dark:bg-[#0b101d] border border-gray-200 dark:border-gray-850 rounded-lg p-5 flex items-center justify-between shadow-sm">
          <div className="space-y-1.5">
            <span className="text-xs text-gray-500 dark:text-gray-400 font-medium">
              {t.activeStrategies}
            </span>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-bold font-mono text-gray-900 dark:text-white">
                {kpis.activeStrategies}
              </span>
              <span className="text-[10px] text-emerald-400 font-mono flex items-center">
                ▲ {kpis.activeStrategiesChange}
              </span>
            </div>
            <p className="text-[10px] text-gray-650 dark:text-gray-500">
              {t.running} {kpis.activeStrategies} · {t.paused} 0 · {t.stopped} 0
            </p>
          </div>
          <div className="w-10 h-10 rounded bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center">
            <Layers className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
          </div>
        </div>

        {/* Open Orders Card */}
        <div className="bg-white dark:bg-[#0b101d] border border-gray-200 dark:border-gray-850 rounded-lg p-5 flex items-center justify-between shadow-sm">
          <div className="space-y-1.5">
            <span className="text-xs text-gray-500 dark:text-gray-400 font-medium">
              {t.openOrders}
            </span>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-bold font-mono text-gray-900 dark:text-white">
                {kpis.openOrders}
              </span>
              <span className="text-[10px] text-emerald-400 font-mono flex items-center">
                ▲ {kpis.openOrdersDetails.hanging}
              </span>
            </div>
            <p className="text-[10px] text-gray-650 dark:text-gray-500 font-mono">
              {lang === 'zh' ? '多' : 'LONG'} {kpis.openOrdersDetails.buy} · {lang === 'zh' ? '空' : 'SHORT'} {kpis.openOrdersDetails.sell} · {lang === 'zh' ? '挂单' : 'PENDING'} {kpis.openOrdersDetails.hanging}
            </p>
          </div>
          <div className="w-10 h-10 rounded bg-sky-500/10 border border-sky-500/20 flex items-center justify-center">
            <FileSpreadsheet className="w-5 h-5 text-sky-600 dark:text-sky-400" />
          </div>
        </div>

        {/* PnL Card */}
        <div className="bg-white dark:bg-[#0b101d] border border-gray-200 dark:border-gray-850 rounded-lg p-5 flex items-center justify-between shadow-sm">
          <div className="space-y-1.5">
            <span className="text-xs text-gray-500 dark:text-gray-400 font-medium">
              {t.pnlLabel} (USDT)
            </span>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-bold font-mono text-emerald-600 dark:text-emerald-400">
                +{formatCurrency(kpis.unrealizedPnL)}
              </span>
            </div>
            <p className="text-[10px] text-gray-650 dark:text-gray-500 font-mono">
              {t.today} <span className="text-emerald-400">+{kpis.unrealizedPnLPercent}%</span> · {t.accumulated} <span className="text-emerald-400">+{kpis.accumulatedPnLPercent}%</span>
            </p>
          </div>
          <div className="w-10 h-10 rounded bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
            <TrendingUp className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
          </div>
        </div>

        {/* Market Fundamentals Card */}
        <div className="bg-white dark:bg-[#0b101d] border border-gray-200 dark:border-gray-850 rounded-lg p-5 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-gray-500 dark:text-gray-400 font-medium">
              {t.marketFundamentals}
            </span>
            <span className="text-[10px] px-1.5 py-0.5 bg-yellow-500/5 dark:bg-yellow-500/10 text-yellow-600 dark:text-yellow-400 border border-yellow-500/20 rounded font-mono">
              {kpis.marketSentiment} / 100 {t.sentimentNeutral}
            </span>
          </div>
          <div className="space-y-1 text-xs">
            <div className="flex items-center justify-between">
              <span className="text-gray-600 dark:text-gray-500">{lang === 'zh' ? 'BTC 资金费率' : 'BTC Funding Rate'}</span>
              <span className="font-mono text-yellow-600 dark:text-yellow-400">{(kpis.fundingRateBTC * 100).toFixed(4)}%</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-650 dark:text-gray-500">{lang === 'zh' ? 'BTC 现/期溢价' : 'BTC Spot/Fut Premium'}</span>
              <span className="font-mono text-emerald-600 dark:text-emerald-400">+{(kpis.premiumBTC * 100).toFixed(2)}%</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-650 dark:text-gray-500">{t.sentiment}</span>
              <span className="font-mono text-yellow-600 dark:text-yellow-400">{t.sentimentNeutral}</span>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Grid Area: Two Column Cockpit Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column (Main Stats, Chart, Cockpit) */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Card: System Overview */}
          <div className="bg-white dark:bg-[#0b101d] border border-gray-200 dark:border-gray-850 rounded-lg p-6">
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white border-b border-gray-200 dark:border-gray-850 pb-3 mb-4 flex items-center gap-2">
              <Activity className="w-4 h-4 text-sky-400" />
              <span>{t.systemOverview}</span>
            </h3>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="p-3 bg-gray-100 dark:bg-[#070b13] rounded border border-gray-200 dark:border-gray-900">
                <span className="block text-[10px] text-gray-650 dark:text-gray-500 uppercase font-semibold mb-1 font-mono">{t.uptime}</span>
                <span className="text-sm font-bold font-mono text-gray-900 dark:text-white">{systemStatus.uptime}</span>
                <span className="block text-[9px] text-gray-650 dark:text-gray-500 mt-1 truncate">自 2025-05-06 启动</span>
              </div>
              <div className="p-3 bg-gray-100 dark:bg-[#070b13] rounded border border-gray-200 dark:border-gray-900">
                <span className="block text-[10px] text-gray-650 dark:text-gray-500 uppercase font-semibold mb-1 font-mono">{t.activeExchanges}</span>
                <span className="text-sm font-bold font-mono text-gray-900 dark:text-white">4 / 4</span>
                <span className="block text-[9px] text-emerald-400 mt-1 truncate">● Binance, OKX, Bybit, Gate</span>
              </div>
              <div className="p-3 bg-gray-100 dark:bg-[#070b13] rounded border border-gray-200 dark:border-gray-900">
                <span className="block text-[10px] text-gray-650 dark:text-gray-500 uppercase font-semibold mb-1 font-mono">{t.strategyGroupsText}</span>
                <span className="text-sm font-bold font-mono text-gray-900 dark:text-white">5 / 6</span>
                <span className="block text-[9px] text-emerald-400 mt-1 truncate">● 主力趋势, 套利对冲</span>
              </div>
              <div className="p-3 bg-gray-100 dark:bg-[#070b13] rounded border border-gray-200 dark:border-gray-900">
                <span className="block text-[10px] text-gray-650 dark:text-gray-500 uppercase font-semibold mb-1 font-mono">{t.signalFreshness}</span>
                <span className="text-sm font-bold font-mono text-gray-900 dark:text-white">1.2 秒</span>
                <span className="block text-[9px] text-emerald-400 mt-1 truncate">{t.excellent}</span>
              </div>
            </div>
          </div>

          {/* Card: Equity Curve with Recharts */}
          <div className="bg-white dark:bg-[#0b101d] border border-gray-200 dark:border-gray-850 rounded-lg p-6">
            <div className="flex items-center justify-between border-b border-gray-200 dark:border-gray-850 pb-3 mb-4">
              <div className="space-y-0.5">
                <span className="text-[10px] text-gray-650 dark:text-gray-500 uppercase font-semibold font-mono">账户权益曲线 (USDT)</span>
                <div className="flex items-baseline gap-2">
                  <span className="text-xl font-bold font-mono text-gray-900 dark:text-white">358,246.37</span>
                  <span className="text-xs text-emerald-400 font-mono font-medium">今日 +2.35%</span>
                </div>
              </div>
              
              {/* Range Filters */}
              <div className="flex gap-1.5">
                {['1D', '7D', '30D', '90D', '自定义'].map((range) => (
                  <button
                    key={range}
                    onClick={() => {
                      if (range === '7D' || range === '30D') {
                        setChartRange(range as '7D' | '30D');
                      }
                    }}
                    className={`px-2 py-1 text-[10px] font-medium font-mono rounded ${
                      range === '7D'
                        ? 'bg-sky-500/10 text-sky-400 border border-sky-500/30 font-bold'
                        : 'bg-transparent text-gray-500 hover:text-gray-300 hover:bg-gray-900'
                    }`}
                  >
                    {range}
                  </button>
                ))}
              </div>
            </div>

            {/* Recharts Area Container */}
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={state.equityHistory}
                  margin={{ top: 10, right: 5, left: -25, bottom: 0 }}
                >
                  <defs>
                    <linearGradient id="colorEquity" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#0EA5E9" stopOpacity={0.25} />
                      <stop offset="95%" stopColor="#0EA5E9" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis
                    dataKey="date"
                    stroke={isDark ? '#475569' : '#94A3B8'}
                    fontSize={10}
                    fontFamily="monospace"
                    tickLine={false}
                    axisLine={false}
                  />
                  <YAxis
                    stroke={isDark ? '#475569' : '#94A3B8'}
                    fontSize={10}
                    fontFamily="monospace"
                    tickLine={false}
                    axisLine={false}
                    domain={['dataMin - 10000', 'dataMax + 10000']}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: isDark ? '#0b101d' : '#ffffff',
                      border: isDark ? '1px solid #1e293b' : '1px solid #e2e8f0',
                      borderRadius: '4px',
                      fontFamily: 'monospace',
                      fontSize: '11px',
                      color: isDark ? '#f1f5f9' : '#0f172a'
                    }}
                    labelStyle={{ fontWeight: 'bold' }}
                  />
                  <Area
                    type="monotone"
                    dataKey="equity"
                    stroke="#0ea5e9"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#colorEquity)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Card: Operation Cockpit (驾驶舱) */}
          <div className="bg-white dark:bg-[#0b101d] border border-gray-200 dark:border-gray-850 rounded-lg p-6">
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white border-b border-gray-200 dark:border-gray-850 pb-3 mb-4 flex items-center gap-2">
              <Gauge className="w-4 h-4 text-sky-400" />
              <span>{t.operationCockpit}</span>
            </h3>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {/* Box 1 */}
              <div className="p-3 bg-gray-100 dark:bg-[#070b13] rounded border border-gray-200 dark:border-gray-900 flex flex-col items-center justify-center text-center">
                <span className="text-[10px] text-gray-650 dark:text-gray-500 font-semibold mb-1">{t.autonomousState}</span>
                <div className="w-7 h-7 rounded-full bg-sky-500/10 flex items-center justify-center mb-1 border border-sky-500/20">
                  <Activity className="w-3.5 h-3.5 text-sky-400 animate-pulse" />
                </div>
                <span className="text-xs font-bold text-emerald-400">{t.autonomousRunning}</span>
                <span className="text-[9px] text-gray-650 dark:text-gray-500 mt-0.5">{t.manualInterventionClosed}</span>
              </div>
              
              {/* Box 2 */}
              <div className="p-3 bg-gray-100 dark:bg-[#070b13] rounded border border-gray-200 dark:border-gray-900 flex flex-col items-center justify-center text-center">
                <span className="text-[10px] text-gray-650 dark:text-gray-500 font-semibold mb-1">{t.finalGate}</span>
                <div className="w-7 h-7 rounded-full bg-emerald-500/10 flex items-center justify-center mb-1 border border-emerald-500/20">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                </div>
                <span className="text-xs font-bold text-emerald-400">{t.ready}</span>
                <span className="text-[9px] text-gray-650 dark:text-gray-500 mt-0.5">{t.checksPassed}</span>
              </div>

              {/* Box 3 */}
              <div className="p-3 bg-gray-100 dark:bg-[#070b13] rounded border border-gray-200 dark:border-gray-900 flex flex-col items-center justify-center text-center">
                <span className="text-[10px] text-gray-650 dark:text-gray-500 font-semibold mb-1">{t.protectionHealth}</span>
                <div className="w-7 h-7 rounded-full bg-sky-500/10 flex items-center justify-center mb-1 border border-sky-500/20">
                  <ShieldCheck className="w-3.5 h-3.5 text-sky-400" />
                </div>
                <span className="text-xs font-bold text-sky-400">98 / 100</span>
                <span className="text-[9px] text-emerald-400 mt-0.5">{t.excellent}</span>
              </div>

              {/* Box 4 */}
              <div className="p-3 bg-gray-100 dark:bg-[#070b13] rounded border border-gray-200 dark:border-gray-900 flex flex-col items-center justify-center text-center">
                <span className="text-[10px] text-gray-650 dark:text-gray-500 font-semibold mb-1">{t.reviewBacklog}</span>
                <div className="w-7 h-7 rounded-full bg-yellow-500/10 flex items-center justify-center mb-1 border border-yellow-500/20 animate-pulse">
                  <AlertTriangle className="w-3.5 h-3.5 text-yellow-400" />
                </div>
                <span className="text-xs font-bold text-yellow-400">23</span>
                <span className="text-[9px] text-gray-650 dark:text-gray-500 mt-0.5">{t.outstandingItems}</span>
              </div>
            </div>
          </div>

        </div>

        {/* Right Column (Executions, Alerts, Risk Gauges, Market Watch) */}
        <div className="space-y-6">
          
          {/* Recent Real-Trade Actions */}
          <div className="bg-white dark:bg-[#0b101d] border border-gray-200 dark:border-gray-850 rounded-lg p-5">
            <h3 className="text-xs font-bold text-gray-700 dark:text-gray-400 uppercase tracking-wider border-b border-gray-200 dark:border-gray-850 pb-2.5 mb-3 flex items-center justify-between">
              <span>{t.recentActions}</span>
              <span className="text-[10px] text-sky-400 cursor-pointer hover:underline">{t.viewAll}</span>
            </h3>

            <div className="space-y-3.5">
              {state.recentActions.map((action) => (
                <div key={action.id} className="flex items-center justify-between text-xs">
                  <div className="space-y-0.5 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="font-mono text-gray-500 font-medium">{action.time}</span>
                      <span className="font-bold text-gray-900 dark:text-white truncate">{action.symbol}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-[10px] text-gray-500">
                      <span>{action.strategyGroup}</span>
                      <span>·</span>
                      <span>{action.executionChannel}</span>
                    </div>
                  </div>
                  
                  <div className="flex flex-col items-end gap-1 font-mono">
                    <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
                      action.action === '开多' || action.action === '买入' || action.action === '止盈'
                        ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                        : 'bg-red-500/10 text-red-400 border border-red-500/20'
                    }`}>
                      {action.action}
                    </span>
                    <span className="text-[10px] font-semibold text-gray-750 dark:text-gray-300">
                      {action.amount}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Alarms / Alert Summary */}
          <div className="bg-white dark:bg-[#0b101d] border border-gray-200 dark:border-gray-850 rounded-lg p-5">
            <h3 className="text-xs font-bold text-gray-700 dark:text-gray-400 uppercase tracking-wider border-b border-gray-200 dark:border-gray-850 pb-2.5 mb-3 flex items-center justify-between">
              <span>{t.alertSummary}</span>
              <span className="text-[10px] text-sky-400 cursor-pointer hover:underline">{t.viewAll}</span>
            </h3>

            <div className="space-y-3">
              {state.alerts.map((alert) => (
                <div key={alert.id} className="flex items-start gap-2.5 text-xs p-2.5 bg-gray-100 dark:bg-gray-950/40 rounded border border-gray-200 dark:border-gray-900">
                  <div className="mt-0.5">
                    {alert.priority === 'high' ? (
                      <BadgeAlert className="w-3.5 h-3.5 text-red-400" />
                    ) : alert.priority === 'medium' ? (
                      <AlertTriangle className="w-3.5 h-3.5 text-yellow-400" />
                    ) : (
                      <Clock className="w-3.5 h-3.5 text-sky-400" />
                    )}
                  </div>
                  <div className="flex-1 space-y-0.5">
                    <p className="text-gray-900 dark:text-white leading-relaxed font-sans font-medium text-[11px]">
                      {alert.message}
                    </p>
                    <span className="block text-[9px] font-mono text-gray-500">{alert.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Risk Boundaries Gauges */}
          <div className="bg-white dark:bg-[#0b101d] border border-gray-200 dark:border-gray-850 rounded-lg p-5">
            <h3 className="text-xs font-bold text-gray-700 dark:text-gray-400 uppercase tracking-wider border-b border-gray-200 dark:border-gray-850 pb-2.5 mb-4 flex items-center justify-between">
              <span>{t.riskBoundaries}</span>
              <span className="text-[10px] text-emerald-400 font-mono flex items-center gap-0.5">
                ● {t.riskLimitNormal}
              </span>
            </h3>

            {/* Circular Gauge Grid */}
            <div className="grid grid-cols-4 gap-2">
              {[
                { label: t.budgetUtilization, val: 63, text: '63,000 / 100,000', color: 'stroke-sky-500 text-sky-400' },
                { label: t.leverageUtilization, val: 42, text: '4.2x / 10x', color: 'stroke-emerald-500 text-emerald-400' },
                { label: t.concurrencyUtilization, val: 38, text: '38 / 100', color: 'stroke-indigo-500 text-indigo-400' },
                { label: t.protectionCoverage, val: 87, text: t.good, color: 'stroke-yellow-500 text-yellow-400', special: true }
              ].map((g, idx) => {
                const radius = 24;
                const circ = 2 * Math.PI * radius;
                const offset = circ - (g.val / 100) * circ;
                return (
                  <div key={idx} className="flex flex-col items-center text-center">
                    {/* SVG Gauge */}
                    <div className="relative w-14 h-14 mb-1.5 flex items-center justify-center">
                      <svg className="w-full h-full transform -rotate-90">
                        <circle
                          cx="28"
                          cy="28"
                          r={radius}
                          className="stroke-gray-150 dark:stroke-gray-900 fill-transparent"
                          strokeWidth="3.5"
                        />
                        <circle
                          cx="28"
                          cy="28"
                          r={radius}
                          className={`fill-transparent transition-all duration-1000 ${g.color}`}
                          strokeWidth="3.5"
                          strokeDasharray={circ}
                          strokeDashoffset={offset}
                          strokeLinecap="round"
                        />
                      </svg>
                      <span className="absolute text-[10px] font-bold font-mono text-gray-900 dark:text-white">
                        {g.val}%
                      </span>
                    </div>
                    <span className="text-[9px] text-gray-650 dark:text-gray-500 font-sans tracking-tight font-medium max-w-[64px] leading-tight truncate mb-0.5">
                      {g.label}
                    </span>
                    <span className="text-[8px] font-mono text-gray-700 dark:text-gray-400">
                      {g.text}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Market Watch list with custom sparkline */}
          <div className="bg-white dark:bg-[#0b101d] border border-gray-200 dark:border-gray-850 rounded-lg p-5">
            <h3 className="text-xs font-bold text-gray-700 dark:text-gray-400 uppercase tracking-wider border-b border-gray-200 dark:border-gray-850 pb-2.5 mb-3 flex items-center justify-between">
              <span>{t.marketWatch}</span>
              <span className="text-[10px] text-sky-400 cursor-pointer hover:underline">{t.more}</span>
            </h3>

            <div className="space-y-3">
              {/* Header row */}
              <div className="flex items-center text-[9px] text-gray-500 font-bold uppercase tracking-wider pb-1">
                <span className="w-24">{lang === 'zh' ? '品种' : 'SYMBOL'}</span>
                <span className="w-16 text-right">{lang === 'zh' ? '价格' : 'PRICE'}</span>
                <span className="w-16 text-right">{t.price24hChange}</span>
                <span className="flex-1 text-right">{t.trend7d}</span>
              </div>

              {state.marketWatch.map((item) => {
                const isPositive = item.change24h >= 0;
                
                // SVG Sparkline calculation
                const min = Math.min(...item.sparkline);
                const max = Math.max(...item.sparkline);
                const range = max - min || 1;
                const points = item.sparkline
                  .map((val, i) => {
                    const x = (i / (item.sparkline.length - 1)) * 40;
                    const y = 14 - ((val - min) / range) * 12;
                    return `${x},${y}`;
                  })
                  .join(' ');

                return (
                  <div key={item.symbol} className="flex items-center text-xs text-gray-900 dark:text-white py-1 border-b border-gray-900/10 last:border-0">
                    {/* Symbol */}
                    <span className="w-24 font-bold font-mono text-[11px] truncate">
                      {item.symbol}
                    </span>
                    
                    {/* Price */}
                    <span className="w-16 text-right font-mono font-medium">
                      {item.price.toLocaleString(undefined, { minimumFractionDigits: 1 })}
                    </span>
                    
                    {/* 24H Change */}
                    <span className={`w-16 text-right font-mono font-bold ${isPositive ? 'text-emerald-400' : 'text-red-400'}`}>
                      {isPositive ? '+' : ''}{item.change24h}%
                    </span>

                    {/* Sparkline */}
                    <div className="flex-1 flex justify-end">
                      <svg className="w-10 h-4">
                        <polyline
                          fill="none"
                          stroke={isPositive ? '#10B981' : '#EF4444'}
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          points={points}
                        />
                      </svg>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
