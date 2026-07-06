import { useState } from 'react';
import {
  TrendingUp,
  ShieldCheck,
  Percent,
  Wallet,
  Activity,
  AlertTriangle,
  BadgeAlert,
  Info,
  CheckCircle,
  HelpCircle
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from 'recharts';
import { AccountRiskState, Lang, Theme } from '../types';
import { translations } from '../i18n';

interface AccountRiskViewProps {
  lang: Lang;
  theme: Theme;
  state: AccountRiskState;
}

export default function AccountRiskView({ lang, theme, state }: AccountRiskViewProps) {
  const t = translations[lang];
  const [chartRange, setChartRange] = useState<'7D' | '30D'>('7D');
  const isDark = theme === 'dark';

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat(lang === 'zh' ? 'zh-CN' : 'en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 2
    }).format(val).replace('$', '');
  };

  return (
    <div className="space-y-6 select-none font-sans text-gray-800 dark:text-gray-200">
      
      {/* Page Header */}
      <div className="border-b border-gray-200 dark:border-gray-850 pb-3">
        <h2 className="text-lg font-bold text-gray-900 dark:text-white font-sans tracking-tight">
          {t.accountRiskTitle}
        </h2>
        <p className="text-xs text-gray-650 dark:text-gray-400 font-sans">
          {t.accountRiskSubtitle}
        </p>
      </div>

      {/* 1. Top Row: 4 KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Net Equity */}
        <div className="bg-white dark:bg-[#0b101d] border border-gray-200 dark:border-gray-850 rounded-lg p-5 shadow-sm">
          <span className="text-[10px] text-gray-650 dark:text-gray-500 uppercase font-semibold font-mono tracking-wider block mb-1">
            {t.netEquity} (USDT)
          </span>
          <div className="flex items-baseline gap-2 mb-1">
            <span className="text-2xl font-bold font-mono text-gray-900 dark:text-white">
              {formatCurrency(state.equity)}
            </span>
          </div>
          <p className="text-[10px] text-gray-650 dark:text-gray-500 font-mono">
            {t.today} <span className="text-emerald-400">+2.35%</span> · {t.accumulated} <span className="text-emerald-400 font-bold">+18.72%</span>
          </p>
        </div>

        {/* Available Margin */}
        <div className="bg-white dark:bg-[#0b101d] border border-gray-200 dark:border-gray-850 rounded-lg p-5 shadow-sm">
          <span className="text-[10px] text-gray-650 dark:text-gray-500 uppercase font-semibold font-mono tracking-wider block mb-1">
            {t.availableMargin} (USDT)
          </span>
          <div className="flex items-baseline gap-2 mb-1.5">
            <span className="text-2xl font-bold font-mono text-gray-900 dark:text-white">
              {formatCurrency(state.availableMargin)}
            </span>
          </div>
          
          {/* horizontal visual ratio indicator bar */}
          <div className="space-y-1">
            <div className="w-full h-1.5 bg-gray-150 dark:bg-gray-900 rounded-full overflow-hidden">
              <div className="h-full bg-sky-500 rounded-full" style={{ width: '35.41%' }}></div>
            </div>
            <div className="flex justify-between text-[9px] text-gray-650 dark:text-gray-500 font-mono">
              <span>{lang === 'zh' ? '占净值' : 'Ratio'} 35.41%</span>
              <span>100%</span>
            </div>
          </div>
        </div>

        {/* Risk Rate */}
        <div className="bg-white dark:bg-[#0b101d] border border-gray-200 dark:border-gray-850 rounded-lg p-5 flex items-center justify-between shadow-sm">
          <div className="space-y-1">
            <span className="text-[10px] text-gray-650 dark:text-gray-500 uppercase font-semibold font-mono tracking-wider block">
              {t.riskRate}
            </span>
            <span className="text-2xl font-bold font-mono text-gray-900 dark:text-white block">
              {state.riskRate}%
            </span>
            <span className="text-[10px] text-emerald-400 font-semibold flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
              {lang === 'zh' ? '等级 · 正常' : 'Level: OK'}
            </span>
          </div>

          {/* Miniature SVG Gauge */}
          <div className="relative w-12 h-12 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90">
              <circle cx="24" cy="24" r="20" className="stroke-gray-150 dark:stroke-gray-900 fill-transparent" strokeWidth="3" />
              <circle cx="24" cy="24" r="20" className="stroke-indigo-500 fill-transparent" strokeWidth="3" strokeDasharray={2 * Math.PI * 20} strokeDashoffset={2 * Math.PI * 20 * (1 - state.riskRate / 100)} strokeLinecap="round" />
            </svg>
            <Percent className="w-3.5 h-3.5 text-indigo-400 absolute" />
          </div>
        </div>

        {/* Protection Coverage */}
        <div className="bg-white dark:bg-[#0b101d] border border-gray-200 dark:border-gray-850 rounded-lg p-5 flex items-center justify-between shadow-sm">
          <div className="space-y-1">
            <span className="text-[10px] text-gray-650 dark:text-gray-500 uppercase font-semibold font-mono tracking-wider block">
              {t.protectionCoverageRisk}
            </span>
            <span className="text-2xl font-bold font-mono text-gray-900 dark:text-white block">
              {state.protectionCoverage}%
            </span>
            <span className="text-[10px] text-yellow-400 font-semibold flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-yellow-400 animate-pulse"></span>
              {lang === 'zh' ? '等级 · 良好' : 'Level: GOOD'}
            </span>
          </div>

          {/* Miniature SVG Gauge */}
          <div className="relative w-12 h-12 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90">
              <circle cx="24" cy="24" r="20" className="stroke-gray-150 dark:stroke-gray-900 fill-transparent" strokeWidth="3" />
              <circle cx="24" cy="24" r="20" className="stroke-yellow-500 fill-transparent" strokeWidth="3" strokeDasharray={2 * Math.PI * 20} strokeDashoffset={2 * Math.PI * 20 * (1 - state.protectionCoverage / 100)} strokeLinecap="round" />
            </svg>
            <ShieldCheck className="w-3.5 h-3.5 text-yellow-400 absolute" />
          </div>
        </div>
      </div>

      {/* 2. Page Content Body */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column (Trends, Budget limits, Protection Health) */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Card: Risk Overview Drawdowns */}
          <div className="bg-white dark:bg-[#0b101d] border border-gray-200 dark:border-gray-850 rounded-lg p-6">
            <div className="flex items-center justify-between border-b border-gray-200 dark:border-gray-850 pb-3 mb-4">
              <h3 className="text-sm font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                <Activity className="w-4 h-4 text-sky-400" />
                <span>{t.riskOverview}</span>
              </h3>
              <div className="flex gap-1">
                {['7D', '30D', '90D'].map((range) => (
                  <button
                    key={range}
                    onClick={() => {
                      if (range === '7D' || range === '30D') setChartRange(range as '7D' | '30D');
                    }}
                    className={`px-2 py-0.5 text-[10px] font-mono rounded ${
                      range === '7D'
                        ? 'bg-sky-500/10 text-sky-400 border border-sky-500/30 font-bold'
                        : 'bg-transparent text-gray-500 hover:text-gray-300'
                    }`}
                  >
                    {range}
                  </button>
                ))}
              </div>
            </div>

            <p className="text-[11px] text-gray-650 dark:text-gray-500 font-sans mb-3">
              {t.drawdownAndExposure} ({lang === 'zh' ? '回撤峰值中位与敞口预算覆盖' : 'Median peak drawdown and budget exposure'})
            </p>

            {/* Drawdown Area Chart */}
            <div className="h-52 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={state.riskAlerts.length > 0 ? [
                    { name: '05-08', exposure: 240, drawdown: 1.5 },
                    { name: '05-09', exposure: 280, drawdown: 1.96 },
                    { name: '05-10', exposure: 220, drawdown: 0.5 },
                    { name: '05-11', exposure: 290, drawdown: 0.93 },
                    { name: '05-12', exposure: 340, drawdown: 0.2 },
                    { name: '05-13', exposure: 360, drawdown: 0.1 },
                    { name: '05-14', exposure: 410, drawdown: 0.0 },
                    { name: '05-15', exposure: 421, drawdown: 0.0 }
                  ] : []}
                  margin={{ top: 10, right: 5, left: -25, bottom: 0 }}
                >
                  <defs>
                    <linearGradient id="colorDrawdown" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#EF4444" stopOpacity={0.2} />
                      <stop offset="95%" stopColor="#EF4444" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis
                    dataKey="name"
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
                  />
                  {/* Total Exposure Area */}
                  <Area
                    type="monotone"
                    dataKey="exposure"
                    name={t.totalExposure + ' (k USDT)'}
                    stroke="#0ea5e9"
                    strokeWidth={1.5}
                    fill="transparent"
                  />
                  {/* Drawdown Peak Area */}
                  <Area
                    type="monotone"
                    dataKey="drawdown"
                    name={t.maxDrawdown + ' (%)'}
                    stroke="#ef4444"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#colorDrawdown)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Card: Budget and Boundaries */}
          <div className="bg-white dark:bg-[#0b101d] border border-gray-200 dark:border-gray-850 rounded-lg p-6">
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white border-b border-gray-200 dark:border-gray-850 pb-3 mb-4">
              {t.budgetAndBoundaries}
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="space-y-1 p-3.5 bg-gray-100 dark:bg-[#070b13] rounded border border-gray-200 dark:border-gray-900">
                <span className="block text-[10px] text-gray-650 dark:text-gray-500 font-semibold font-mono uppercase">{t.totalBudget}</span>
                <span className="text-base font-bold font-mono text-gray-900 dark:text-white">{formatCurrency(state.budget.totalBudget)}</span>
              </div>
              <div className="space-y-1 p-3.5 bg-gray-100 dark:bg-[#070b13] rounded border border-gray-200 dark:border-gray-900">
                <span className="block text-[10px] text-gray-650 dark:text-gray-500 font-semibold font-mono uppercase">{t.reservedBudget}</span>
                <span className="text-base font-bold font-mono text-gray-900 dark:text-white">{formatCurrency(state.budget.reservedBudget)}</span>
                <span className="block text-[9px] text-gray-500">12.0% {lang === 'zh' ? '预留仓位' : 'Reserved position'}</span>
              </div>
              <div className="space-y-1 p-3.5 bg-gray-100 dark:bg-[#070b13] rounded border border-gray-200 dark:border-gray-900">
                <span className="block text-[10px] text-gray-650 dark:text-gray-500 font-semibold font-mono uppercase">{t.usedBudget}</span>
                <span className="text-base font-bold font-mono text-emerald-400">{formatCurrency(state.budget.usedBudget)}</span>
                <span className="block text-[9px] text-gray-500">84.3% {lang === 'zh' ? '使用深度' : 'Utilized depth'}</span>
              </div>
            </div>

            <div className="mt-5 pt-5 border-t border-gray-900/40 grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
              <div className="flex items-center justify-between p-1 bg-gray-100 dark:bg-[#070b13]/40 px-3 py-2 rounded">
                <span className="text-gray-500">{t.maxLeverageGlobal}</span>
                <span className="font-mono font-bold text-gray-900 dark:text-white">{state.budget.maxLeverage.toFixed(2)}x</span>
              </div>
              <div className="flex items-center justify-between p-1 bg-gray-100 dark:bg-[#070b13]/40 px-3 py-2 rounded">
                <span className="text-gray-500">{t.maxPositionsCount}</span>
                <span className="font-mono font-bold text-gray-900 dark:text-white">{state.budget.maxPositions}</span>
              </div>
              <div className="flex items-center justify-between p-1 bg-gray-100 dark:bg-[#070b13]/40 px-3 py-2 rounded">
                <span className="text-gray-500">{t.currentAvailableCap}</span>
                <span className="font-mono font-bold text-emerald-400">{formatCurrency(state.budget.currentAvailable)} (15.7%)</span>
              </div>
            </div>
          </div>

          {/* Card: Protection Health checks */}
          <div className="bg-white dark:bg-[#0b101d] border border-gray-200 dark:border-gray-850 rounded-lg p-6">
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white border-b border-gray-200 dark:border-gray-850 pb-3 mb-4">
              {t.protectionHealthChecks}
            </h3>

            <div className="space-y-3.5">
              {state.protectionChecks.map((check) => (
                <div key={check.id} className="flex items-center justify-between text-xs p-3 bg-gray-100 dark:bg-[#070b13] border border-gray-200 dark:border-gray-900 rounded">
                  <div className="flex items-center gap-2.5">
                    <CheckCircle className="w-4 h-4 text-emerald-400" />
                    <span className="font-semibold text-gray-900 dark:text-white">{check.name}</span>
                  </div>
                  <div className="flex items-center gap-2 font-mono">
                    <span className="text-gray-700 dark:text-gray-300">{check.detail}</span>
                    <span className="text-[10px] px-1.5 py-0.5 bg-emerald-500/10 text-emerald-400 rounded-full font-bold">
                      {t.excellent}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right Column (Position risk distribution table, Risk alerts) */}
        <div className="space-y-6">
          
          {/* Card: Position Risk Distribution */}
          <div className="bg-white dark:bg-[#0b101d] border border-gray-200 dark:border-gray-850 rounded-lg p-5">
            <h3 className="text-xs font-bold text-gray-700 dark:text-gray-400 uppercase tracking-wider border-b border-gray-200 dark:border-gray-850 pb-2.5 mb-3 flex items-center justify-between">
              <span>{t.positionRiskDistribution}</span>
              <span className="text-[10px] text-sky-400 cursor-pointer hover:underline">{t.viewAll}</span>
            </h3>

            {/* Position Table */}
            <div className="space-y-3">
              {/* Header */}
              <div className="grid grid-cols-5 text-[9px] text-gray-500 font-bold uppercase tracking-wider pb-1 border-b border-gray-900/20">
                <span className="col-span-1">{lang === 'zh' ? '交易对' : 'PAIR'}</span>
                <span className="col-span-1 text-center">{t.direction}</span>
                <span className="col-span-1 text-right">{lang === 'zh' ? '敞口' : 'EXPOSURE'}</span>
                <span className="col-span-1 text-right">{lang === 'zh' ? '杠杆' : 'LEVERAGE'}</span>
                <span className="col-span-1 text-right">{t.concentration}</span>
              </div>

              {/* Rows */}
              {state.positions.map((pos) => (
                <div key={pos.symbol} className="grid grid-cols-5 text-xs text-gray-900 dark:text-white py-1.5 items-center border-b border-gray-900/10 last:border-0">
                  {/* Symbol */}
                  <span className="col-span-1 font-bold font-mono">
                    {pos.symbol}
                  </span>
                  
                  {/* Direction */}
                  <span className="col-span-1 text-center font-bold">
                    <span className={`px-1.5 py-0.5 rounded text-[10px] ${
                      pos.direction === 'long'
                        ? 'bg-emerald-500/10 text-emerald-400'
                        : 'bg-red-500/10 text-red-400'
                    }`}>
                      {pos.direction === 'long' ? (lang === 'zh' ? '多' : 'L') : (lang === 'zh' ? '空' : 'S')}
                    </span>
                  </span>
                  
                  {/* Exposure */}
                  <span className="col-span-1 text-right font-mono text-[11px]">
                    {pos.exposure.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                  </span>
                  
                  {/* Leverage */}
                  <span className="col-span-1 text-right font-mono text-[11px] text-gray-750 dark:text-gray-400">
                    {pos.leverage.toFixed(2)}x
                  </span>

                  {/* Concentration with inline small bar */}
                  <div className="col-span-1 flex flex-col items-end gap-1">
                    <span className="font-mono text-[11px] font-bold">
                      {pos.concentration.toFixed(1)}%
                    </span>
                    <div className="w-12 h-1 bg-gray-200 dark:bg-gray-950 rounded-full overflow-hidden">
                      <div className={`h-full rounded-full ${
                        pos.concentration > 35
                          ? 'bg-red-500'
                          : pos.concentration > 10
                          ? 'bg-sky-500'
                          : 'bg-emerald-500'
                      }`} style={{ width: `${pos.concentration}%` }}></div>
                    </div>
                  </div>
                </div>
              ))}

              {/* Summary Footer Row */}
              <div className="grid grid-cols-5 text-[10px] font-bold border-t border-gray-200 dark:border-gray-850 pt-2 text-gray-400 mt-2">
                <span className="col-span-1 uppercase">{lang === 'zh' ? '合计' : 'TOTAL'}</span>
                <span className="col-span-1"></span>
                <span className="col-span-1 text-right font-mono text-gray-900 dark:text-white">421,525.8</span>
                <span className="col-span-1 text-right font-mono">2.71x</span>
                <span className="col-span-1 text-right font-mono text-sky-400">61.2%</span>
              </div>
            </div>
          </div>

          {/* Card: Risk Alerts feed */}
          <div className="bg-white dark:bg-[#0b101d] border border-gray-200 dark:border-gray-850 rounded-lg p-5">
            <h3 className="text-xs font-bold text-gray-700 dark:text-gray-400 uppercase tracking-wider border-b border-gray-200 dark:border-gray-850 pb-2.5 mb-3">
              {t.riskAlertFeed}
            </h3>

            <div className="space-y-3">
              {state.riskAlerts.map((alert) => (
                <div key={alert.id} className="flex items-start gap-2.5 text-xs p-2.5 bg-gray-100 dark:bg-gray-950/40 rounded border border-gray-200 dark:border-gray-900">
                  <div className="mt-0.5">
                    {alert.priority === 'high' ? (
                      <BadgeAlert className="w-3.5 h-3.5 text-red-400" />
                    ) : alert.priority === 'medium' ? (
                      <AlertTriangle className="w-3.5 h-3.5 text-yellow-400 animate-pulse" />
                    ) : (
                      <Info className="w-3.5 h-3.5 text-sky-400" />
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

        </div>

      </div>

    </div>
  );
}
