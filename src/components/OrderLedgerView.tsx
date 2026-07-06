import { useState } from 'react';
import {
  Search,
  SlidersHorizontal,
  RefreshCw,
  TrendingUp,
  Activity,
  CheckCircle,
  AlertCircle,
  HelpCircle,
  X,
  FileSpreadsheet,
  Download
} from 'lucide-react';
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer
} from 'recharts';
import { OrderLedgerState, OrderItem, Lang, Theme } from '../types';
import { translations } from '../i18n';
import { mockOrderDetailTimelines } from '../mockData';

interface OrderLedgerViewProps {
  lang: Lang;
  theme: Theme;
  state: OrderLedgerState;
}

export default function OrderLedgerView({ lang, theme, state }: OrderLedgerViewProps) {
  const t = translations[lang];
  const isDark = theme === 'dark';

  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilterTab, setActiveFilterTab] = useState<'all' | 'open' | 'close' | 'protected' | 'abnormal'>('all');
  const [selectedOrderId, setSelectedOrderId] = useState<string>(state.orders[0]?.id || '');
  const [strategyFilter, setStrategyFilter] = useState('');
  const [symbolFilter, setSymbolFilter] = useState('');

  // Dropdown states for strategy, pair, direction
  const uniqueStrategies = Array.from(new Set(state.orders.map(o => o.strategyGroup)));
  const uniqueSymbols = Array.from(new Set(state.orders.map(o => o.symbol)));

  // Filter logic
  const filteredOrders = state.orders.filter((order) => {
    // Tab filters
    if (activeFilterTab === 'open' && !order.type.includes('开仓')) return false;
    if (activeFilterTab === 'close' && !order.type.includes('平仓')) return false;
    if (activeFilterTab === 'protected' && !order.isProtected) return false;
    if (activeFilterTab === 'abnormal' && order.status !== 'REJECTED' && order.status !== 'TRIGGERED') return false;

    // Dropdowns
    if (strategyFilter && order.strategyGroup !== strategyFilter) return false;
    if (symbolFilter && order.symbol !== symbolFilter) return false;

    // Search query
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      return (
        order.id.toLowerCase().includes(q) ||
        order.symbol.toLowerCase().includes(q) ||
        order.strategyGroup.toLowerCase().includes(q) ||
        order.type.toLowerCase().includes(q)
      );
    }
    return true;
  });

  // Get selected order details or fallback
  const selectedOrder = state.orders.find(o => o.id === selectedOrderId) || state.orders[0];
  const selectedTimeline = mockOrderDetailTimelines[selectedOrderId] || mockOrderDetailTimelines[state.orders[0]?.id];

  // Pie chart data
  const statusCounts = state.orders.reduce((acc, order) => {
    acc[order.status] = (acc[order.status] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const pieData = [
    { name: t.filled, value: statusCounts['FILLED'] || 1002, color: '#10B981' },
    { name: t.partiallyFilled, value: statusCounts['PARTIALLY_FILLED'] || 112, color: '#3B82F6' },
    { name: t.hanging, value: statusCounts['HANGING'] || 86, color: '#F59E0B' },
    { name: t.cancelled, value: statusCounts['CANCELLED'] || 35, color: '#6B7280' },
    { name: t.rejected, value: statusCounts['REJECTED'] || 13, color: '#EF4444' }
  ];

  return (
    <div className="space-y-6 select-none font-sans text-gray-800 dark:text-gray-200">
      
      {/* Page Header */}
      <div className="border-b border-gray-200 dark:border-gray-850 pb-3 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-gray-900 dark:text-white font-sans tracking-tight">
            {t.orderLedgerTitle}
          </h2>
          <p className="text-xs text-gray-650 dark:text-gray-400 font-sans">
            {t.orderLedgerSubtitle}
          </p>
        </div>
      </div>

      {/* 1. Top KPI Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Today Orders */}
        <div className="bg-white dark:bg-[#0b101d] border border-gray-200 dark:border-gray-850 rounded-lg p-5 shadow-sm">
          <span className="text-[10px] text-gray-650 dark:text-gray-500 uppercase font-semibold font-mono tracking-wider block mb-1">
            {t.todayOrders}
          </span>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold font-mono text-gray-900 dark:text-white">
              {state.todayOrdersCount}
            </span>
            <span className="text-[10px] text-emerald-400 font-mono">
              ▲ {state.todayOrdersChange}
            </span>
          </div>
          <span className="text-[9px] text-gray-500 block mt-1">昨日 1,163 · +7.31%</span>
        </div>

        {/* Fill Rate */}
        <div className="bg-white dark:bg-[#0b101d] border border-gray-200 dark:border-gray-850 rounded-lg p-5 shadow-sm">
          <span className="text-[10px] text-gray-650 dark:text-gray-500 uppercase font-semibold font-mono tracking-wider block mb-1">
            {t.fillRate}
          </span>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold font-mono text-gray-900 dark:text-white">
              {state.fillRate}%
            </span>
            <span className="text-[10px] text-emerald-400 font-mono">
              ▲ +{state.fillRateChange}pp
            </span>
          </div>
          <span className="text-[9px] text-gray-500 block mt-1">昨日 91.18% · 正常范围</span>
        </div>

        {/* Hanging Orders */}
        <div className="bg-white dark:bg-[#0b101d] border border-gray-200 dark:border-gray-850 rounded-lg p-5 shadow-sm">
          <span className="text-[10px] text-gray-650 dark:text-gray-500 uppercase font-semibold font-mono tracking-wider block mb-1">
            {t.hangingOrders}
          </span>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold font-mono text-gray-900 dark:text-white">
              {state.hangingOrdersCount}
            </span>
            <span className="text-[10px] text-red-400 font-mono">
              ▲ +{state.hangingOrdersChange}
            </span>
          </div>
          <span className="text-[9px] text-gray-500 block mt-1">昨日 172 · 集中度无风险</span>
        </div>

        {/* Abnormal Orders */}
        <div className="bg-white dark:bg-[#0b101d] border border-gray-200 dark:border-gray-850 rounded-lg p-5 shadow-sm">
          <span className="text-[10px] text-gray-650 dark:text-gray-500 uppercase font-semibold font-mono tracking-wider block mb-1">
            {t.abnormalOrders}
          </span>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold font-mono text-red-400">
              {state.abnormalOrdersCount}
            </span>
            <span className="text-[10px] text-red-400 font-mono">
              ▲ +{state.abnormalOrdersChange}
            </span>
          </div>
          <span className="text-[9px] text-gray-500 block mt-1">昨日 5 · 需要对账审计</span>
        </div>
      </div>

      {/* 2. Main Audit Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left wider grid (Filters & high density list table) */}
        <div className="lg:col-span-2 space-y-4">
          
          <div className="bg-white dark:bg-[#0b101d] border border-gray-200 dark:border-gray-850 rounded-lg p-5">
            
            {/* Filter tab buttons row */}
            <div className="flex items-center justify-between border-b border-gray-900/40 pb-3.5 mb-4">
              <div className="flex gap-2.5">
                {[
                  { id: 'all', label: t.all },
                  { id: 'open', label: lang === 'zh' ? '开仓' : 'OPEN' },
                  { id: 'close', label: lang === 'zh' ? '平仓' : 'CLOSE' },
                  { id: 'protected', label: lang === 'zh' ? '保护单' : 'OCO PROTECTED' },
                  { id: 'abnormal', label: lang === 'zh' ? '异常' : 'ABNORMAL' }
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveFilterTab(tab.id as any)}
                    className={`px-3 py-1 text-xs font-semibold rounded cursor-pointer transition-colors ${
                      activeFilterTab === tab.id
                        ? 'bg-sky-500/10 text-sky-400 border border-sky-500/30'
                        : 'text-gray-400 hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
              
              {/* Quick Actions */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setStrategyFilter('');
                    setSymbolFilter('');
                    setActiveFilterTab('all');
                  }}
                  className="p-1.5 rounded text-gray-400 hover:text-white bg-transparent hover:bg-gray-900 cursor-pointer flex items-center justify-center"
                  title={t.reset}
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                </button>
                <button className="flex items-center gap-1 px-2.5 py-1 text-[10px] font-bold border border-gray-800 hover:border-gray-700 rounded text-gray-400 hover:text-white bg-gray-950/20 cursor-pointer">
                  <Download className="w-3 h-3" />
                  <span>{t.export}</span>
                </button>
              </div>
            </div>

            {/* Filter input controls toolbar */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-3 mb-4">
              {/* Dropdown Strategy */}
              <select
                value={strategyFilter}
                onChange={(e) => setStrategyFilter(e.target.value)}
                className="bg-gray-100 dark:bg-[#070b13] border border-gray-200 dark:border-gray-850 rounded px-2.5 py-1.5 text-xs text-gray-800 dark:text-gray-300 focus:outline-none focus:border-sky-500 font-sans"
              >
                <option value="">{lang === 'zh' ? '策略组: 全部' : 'Strategy: All'}</option>
                {uniqueStrategies.map(st => (
                  <option key={st} value={st}>{st}</option>
                ))}
              </select>

              {/* Dropdown Pair */}
              <select
                value={symbolFilter}
                onChange={(e) => setSymbolFilter(e.target.value)}
                className="bg-gray-100 dark:bg-[#070b13] border border-gray-200 dark:border-gray-850 rounded px-2.5 py-1.5 text-xs text-gray-800 dark:text-gray-300 focus:outline-none focus:border-sky-500 font-sans"
              >
                <option value="">{lang === 'zh' ? '交易对: 全部' : 'Symbol: All'}</option>
                {uniqueSymbols.map(sym => (
                  <option key={sym} value={sym}>{sym}</option>
                ))}
              </select>

              {/* Search input field */}
              <div className="md:col-span-2 relative">
                <span className="absolute inset-y-0 left-0 pl-2.5 flex items-center text-gray-500 pointer-events-none">
                  <Search className="w-3.5 h-3.5" />
                </span>
                <input
                  type="text"
                  placeholder={lang === 'zh' ? '搜索 订单ID / 交易对 / 策略组' : 'Search Order ID / Pair / Strategy...'}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-gray-100 dark:bg-[#070b13] border border-gray-200 dark:border-gray-850 rounded pl-8 pr-3 py-1.5 text-xs text-gray-800 dark:text-gray-300 focus:outline-none focus:border-sky-500 font-mono placeholder:font-sans"
                />
              </div>
            </div>

            {/* High density Data Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-gray-900/40 text-[10px] text-gray-500 uppercase tracking-wider font-bold">
                    <th className="py-2.5 px-2">{t.time}</th>
                    <th className="py-2.5 px-2">订单ID</th>
                    <th className="py-2.5 px-2">{t.symbol}</th>
                    <th className="py-2.5 px-2 text-center">{t.direction}</th>
                    <th className="py-2.5 px-2">{t.type}</th>
                    <th className="py-2.5 px-2 text-right">{t.price}</th>
                    <th className="py-2.5 px-2 text-right">{t.quantity}</th>
                    <th className="py-2.5 px-2 text-right">{t.notionalValue}</th>
                    <th className="py-2.5 px-2 text-center">{t.status}</th>
                    <th className="py-2.5 px-2 text-center">{lang === 'zh' ? '保护' : 'OCO'}</th>
                    <th className="py-2.5 px-2">{lang === 'zh' ? '策略组' : 'S-Group'}</th>
                    <th className="py-2.5 px-2">{lang === 'zh' ? '通道' : 'Venue'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-950/20">
                  {filteredOrders.length === 0 ? (
                    <tr>
                      <td colSpan={12} className="text-center py-12 text-gray-500">
                        {lang === 'zh' ? '无匹配账目。系统在静默等待信号。' : 'No matching entries found. Silent waiting.'}
                      </td>
                    </tr>
                  ) : (
                    filteredOrders.map((order) => {
                      const isSelected = order.id === selectedOrderId;
                      return (
                        <tr
                          key={order.id}
                          onClick={() => setSelectedOrderId(order.id)}
                          className={`hover:bg-gray-100 dark:hover:bg-[#070b13]/60 cursor-pointer transition-colors ${
                            isSelected ? 'bg-sky-500/5 text-gray-950 dark:text-white border-l-2 border-sky-400 font-semibold' : 'text-gray-800 dark:text-gray-300'
                          }`}
                        >
                          <td className="py-2 px-2 font-mono text-[10px] text-gray-400">{order.time}</td>
                          <td className="py-2 px-2 font-mono text-[10px] text-sky-400 max-w-[80px] truncate" title={order.id}>
                            {order.id.slice(-10)}
                          </td>
                          <td className="py-2 px-2 font-mono font-bold text-[11px]">{order.symbol}</td>
                          
                          {/* Direction Badge */}
                          <td className="py-2 px-2 text-center">
                            <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
                              order.direction === 'BUY'
                                ? 'bg-emerald-500/10 text-emerald-400'
                                : 'bg-red-500/10 text-red-400'
                            }`}>
                              {order.direction === 'BUY' ? t.buy : t.sell}
                            </span>
                          </td>
                          
                          <td className="py-2 px-2 text-gray-400">{order.type}</td>
                          
                          <td className="py-2 px-2 text-right font-mono text-[11px]">
                            {order.price ? order.price.toLocaleString(undefined, { minimumFractionDigits: 1 }) : '—'}
                          </td>
                          <td className="py-2 px-2 text-right font-mono text-[11px]">
                            {order.quantity.toLocaleString(undefined, { minimumFractionDigits: 3 })}
                          </td>
                          <td className="py-2 px-2 text-right font-mono text-[11px] text-gray-300">
                            {order.notionalValue.toLocaleString(undefined, { maximumFractionDigits: 2 })}
                          </td>
                          
                          {/* Status Badge */}
                          <td className="py-2 px-2 text-center">
                            <span className={`px-1.5 py-0.5 rounded text-[9px] font-semibold ${
                              order.status === 'FILLED'
                                ? 'bg-emerald-500/10 text-emerald-400'
                                : order.status === 'PARTIALLY_FILLED'
                                ? 'bg-sky-500/10 text-sky-400'
                                : order.status === 'TRIGGERED'
                                ? 'bg-yellow-500/10 text-yellow-400 animate-pulse'
                                : order.status === 'REJECTED'
                                ? 'bg-red-500/10 text-red-400 border border-red-500/20'
                                : 'bg-gray-500/10 text-gray-400'
                            }`}>
                              {order.status === 'FILLED' ? t.filled : order.status === 'PARTIALLY_FILLED' ? t.partiallyFilled : order.status === 'TRIGGERED' ? t.triggered : order.status === 'REJECTED' ? t.rejected : t.hanging}
                            </span>
                          </td>

                          {/* Protected */}
                          <td className="py-2 px-2 text-center">
                            <span className={`text-[10px] font-bold ${order.isProtected ? 'text-emerald-400' : 'text-gray-500'}`}>
                              {order.isProtected ? t.hasProtection : t.noProtection}
                            </span>
                          </td>

                          <td className="py-2 px-2 text-gray-400 font-mono text-[10px] truncate max-w-[80px]">{order.strategyGroup}</td>
                          <td className="py-2 px-2 text-gray-500 font-mono text-[10px]">{order.executionChannel}</td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>

            {/* Pagination / Table summary Footer */}
            <div className="flex items-center justify-between mt-4 text-[10px] text-gray-500 border-t border-gray-950/20 pt-3">
              <span>共 {filteredOrders.length} 条记录</span>
              <div className="flex gap-2 font-mono">
                <button disabled className="text-gray-700 font-bold">&lt; PREV</button>
                <button className="text-sky-400 font-bold">1</button>
                <button className="hover:text-white">2</button>
                <button className="hover:text-white">3</button>
                <button className="hover:text-white">NEXT &gt;</button>
              </div>
            </div>

          </div>

          {/* Cards: Execution Quality Overview Details (Bottom grid) */}
          <div className="bg-white dark:bg-[#0b101d] border border-gray-200 dark:border-gray-850 rounded-lg p-5">
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white border-b border-gray-200 dark:border-gray-850 pb-3 mb-4">
              {t.executionOverview}
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {/* Box 1: Latency */}
              <div className="p-3 bg-gray-100 dark:bg-[#070b13] rounded border border-gray-200 dark:border-gray-900">
                <span className="block text-[9px] text-gray-500 uppercase font-semibold mb-1">{t.executionDelay} (p50)</span>
                <span className="text-base font-bold font-mono text-gray-900 dark:text-white">{state.metrics.delayP50} ms</span>
                <span className="block text-[8px] text-gray-500 font-mono mt-0.5">p95: {state.metrics.delayP95}ms · p99: {state.metrics.delayP99}ms</span>
              </div>
              
              {/* Box 2: Slip */}
              <div className="p-3 bg-gray-100 dark:bg-[#070b13] rounded border border-gray-200 dark:border-gray-900">
                <span className="block text-[9px] text-gray-500 uppercase font-semibold mb-1">{t.executionQuality}</span>
                <span className="text-base font-bold font-mono text-emerald-400">{state.metrics.slipBps.toFixed(1)} {t.bps}</span>
                <span className="block text-[8px] text-gray-500 font-mono mt-0.5">p95: {state.metrics.slipP95.toFixed(1)} · p99: {state.metrics.slipP99.toFixed(1)}</span>
              </div>

              {/* Box 3: Success rate */}
              <div className="p-3 bg-gray-100 dark:bg-[#070b13] rounded border border-gray-200 dark:border-gray-900">
                <span className="block text-[9px] text-gray-500 uppercase font-semibold mb-1">{t.successRate}</span>
                <span className="text-base font-bold font-mono text-emerald-400">{state.metrics.successRate}%</span>
                <span className="block text-[8px] text-gray-500 font-mono mt-0.5">失败: {state.metrics.failRate}% · 拒单: {state.metrics.rejectRate}%</span>
              </div>

              {/* Box 4: Donut Status Chart */}
              <div className="p-2 bg-gray-100 dark:bg-[#070b13] rounded border border-gray-200 dark:border-gray-900 flex flex-col items-center justify-center">
                <span className="block text-[9px] text-gray-500 uppercase font-semibold mb-1">{t.statusDistribution}</span>
                <div className="w-14 h-14">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={pieData}
                        cx="50%"
                        cy="50%"
                        innerRadius={16}
                        outerRadius={24}
                        paddingAngle={1}
                        dataKey="value"
                      >
                        {pieData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Right narrower grid (Detailed order timeline) */}
        <div className="space-y-6">
          <div className="bg-white dark:bg-[#0b101d] border border-gray-200 dark:border-gray-850 rounded-lg p-5">
            <div className="border-b border-gray-200 dark:border-gray-850 pb-3 mb-4">
              <span className="text-[10px] text-gray-500 uppercase font-semibold font-mono tracking-wider block mb-1">
                {t.orderDetailTitle}
              </span>
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-bold font-mono text-sky-400 truncate max-w-[180px]">
                  {selectedOrder.id}
                </h4>
                <span className="px-1.5 py-0.5 bg-emerald-500/10 text-emerald-400 rounded text-[9px] font-bold font-mono">
                  {selectedOrder.status}
                </span>
              </div>
              <div className="flex justify-between text-[11px] text-gray-400 mt-2 font-mono">
                <span className="font-bold text-gray-900 dark:text-white">{selectedOrder.symbol}</span>
                <span>{selectedOrder.direction === 'BUY' ? t.buy : t.sell} · {selectedOrder.type}</span>
                <span className="text-gray-500">{selectedOrder.executionChannel}</span>
              </div>
            </div>

            {/* Stepper Timeline */}
            <h5 className="text-[11px] font-bold text-gray-700 dark:text-gray-400 uppercase tracking-wider mb-4">
              {t.orderTimeline}
            </h5>

            {selectedTimeline ? (
              <div className="space-y-5 relative pl-3.5 before:absolute before:inset-y-0 before:left-[4px] before:w-px before:bg-gray-800">
                {selectedTimeline.steps.map((step, idx) => (
                  <div key={idx} className="relative text-xs">
                    {/* Ring dot */}
                    <span className="absolute -left-[14px] top-1.5 w-2 h-2 rounded-full bg-sky-500 ring-4 ring-white dark:ring-[#0b101d] z-10 animate-pulse"></span>
                    
                    <div className="flex items-baseline justify-between gap-1 text-gray-500 dark:text-gray-400">
                      <span className="font-bold text-gray-900 dark:text-white text-[11px] font-mono leading-none">
                        {step.title}
                      </span>
                      <span className="font-mono text-[9px] text-gray-500 leading-none">{step.time}</span>
                    </div>
                    
                    <p className="mt-1.5 text-[10px] text-gray-650 dark:text-gray-500 leading-relaxed bg-gray-100 dark:bg-[#070b13]/50 p-2 border border-gray-200 dark:border-gray-950/40 rounded">
                      {step.detail}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-center text-gray-500 py-12">
                {lang === 'zh' ? '该订单已关闭或外部已归档。' : 'Selected order finalized and archived.'}
              </p>
            )}
          </div>
        </div>

      </div>

    </div>
  );
}
