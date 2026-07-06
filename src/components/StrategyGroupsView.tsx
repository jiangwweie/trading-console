import { useState } from 'react';
import {
  Layers,
  CircleAlert,
  Play,
  Pause,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  TrendingUp,
  Activity,
  Flame,
  UserCheck,
  Dumbbell
} from 'lucide-react';
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer
} from 'recharts';
import { StrategyGroupsState, StrategyGroupCard, Lang, Theme } from '../types';
import { translations } from '../i18n';
import { mockStrategyDetails, mockStrategyGroups } from '../mockData';

interface StrategyGroupsViewProps {
  lang: Lang;
  theme: Theme;
  state: StrategyGroupsState;
  onUpdateState: (newState: StrategyGroupsState) => void;
}

export default function StrategyGroupsView({
  lang,
  theme,
  state,
  onUpdateState
}: StrategyGroupsViewProps) {
  const t = translations[lang];
  const isDark = theme === 'dark';

  const [selectedGroupId, setSelectedGroupId] = useState<string>('CPM-RO-001');
  const [promotingId, setPromotingId] = useState<string | null>(null);

  const selectedGroup = state.cards.find(c => c.id === selectedGroupId) || state.cards[0];
  const selectedDetails = mockStrategyDetails[selectedGroupId] || mockStrategyDetails[state.cards[0]?.id];

  // Handle mock promotion simulation
  const handlePromoteCandidate = (candidateId: string) => {
    setPromotingId(candidateId);
    setTimeout(() => {
      // Remove promoted candidate and increment today actions
      const updatedCandidates = state.candidates.filter(c => c.id !== candidateId);
      const promotedItem = state.candidates.find(c => c.id === candidateId);
      
      const updatedCards = state.cards.map((card) => {
        if (promotedItem && card.id === promotedItem.strategyGroup) {
          return {
            ...card,
            actionsToday: card.actionsToday + 1
          };
        }
        return card;
      });

      onUpdateState({
        ...state,
        candidates: updatedCandidates,
        cards: updatedCards,
        eventsSummary: {
          ...state.eventsSummary,
          processingActions: state.eventsSummary.processingActions + 1,
          completedSignalsToday: state.eventsSummary.completedSignalsToday + 1
        }
      });
      setPromotingId(null);
    }, 1200);
  };

  return (
    <div className="space-y-6 select-none font-sans text-gray-800 dark:text-gray-200">
      
      {/* Page Header */}
      <div className="border-b border-gray-200 dark:border-gray-850 pb-3">
        <h2 className="text-lg font-bold text-gray-900 dark:text-white font-sans tracking-tight">
          {t.strategyGroupsTitle}
        </h2>
        <p className="text-xs text-gray-650 dark:text-gray-400 font-sans">
          {t.strategyGroupsSubtitle}
        </p>
      </div>

      {/* 1. Top Row: KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Count */}
        <div className="bg-white dark:bg-[#0b101d] border border-gray-200 dark:border-gray-850 rounded-lg p-5 shadow-sm">
          <span className="text-[10px] text-gray-650 dark:text-gray-500 uppercase font-semibold font-mono tracking-wider block mb-1">
            {t.totalStrategyGroups}
          </span>
          <span className="text-2xl font-bold font-mono text-gray-900 dark:text-white block mb-1">
            {state.totalCount}
          </span>
          <span className="text-[9px] text-gray-500">
            {lang === 'zh' ? '主控池中已被接收治理的策略' : 'Governed and absorbed strategies'}
          </span>
        </div>

        {/* Running Count */}
        <div className="bg-white dark:bg-[#0b101d] border border-gray-200 dark:border-gray-850 rounded-lg p-5 shadow-sm">
          <span className="text-[10px] text-gray-650 dark:text-gray-500 uppercase font-semibold font-mono tracking-wider block mb-1">
            {t.running}
          </span>
          <span className="text-2xl font-bold font-mono text-emerald-400 block mb-1">
            {state.runningCount}
          </span>
          <span className="text-[9px] text-gray-500">
            {lang === 'zh' ? '正在执行运行时事实观察' : 'Actively monitoring required facts'}
          </span>
        </div>

        {/* Watching Count */}
        <div className="bg-white dark:bg-[#0b101d] border border-gray-200 dark:border-gray-850 rounded-lg p-5 shadow-sm">
          <span className="text-[10px] text-gray-650 dark:text-gray-500 uppercase font-semibold font-mono tracking-wider block mb-1">
            {t.watching}
          </span>
          <span className="text-2xl font-bold font-mono text-sky-400 block mb-1">
            {state.watchingCount}
          </span>
          <span className="text-[9px] text-gray-500">
            {lang === 'zh' ? '进入非执行准备候选阶段' : 'Prepared for candidates, waiting for market'}
          </span>
        </div>

        {/* Paused Count */}
        <div className="bg-white dark:bg-[#0b101d] border border-gray-200 dark:border-gray-850 rounded-lg p-5 shadow-sm">
          <span className="text-[10px] text-gray-650 dark:text-gray-500 uppercase font-semibold font-mono tracking-wider block mb-1">
            {t.paused}
          </span>
          <span className="text-2xl font-bold font-mono text-yellow-400 block mb-1">
            {state.pausedCount}
          </span>
          <span className="text-[9px] text-gray-500">
            {lang === 'zh' ? '因Owner政策或风控临时挂起' : 'Temporarily suspended due to policy'}
          </span>
        </div>
      </div>

      {/* 2. Page Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left wider grid (Group cards & Candidate pool) */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Section title */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold text-gray-700 dark:text-gray-400 uppercase tracking-wider">
              {lang === 'zh' ? '策略单元目录' : 'STRATEGY ASSET CATALOG'}
            </h3>

            {/* Individual Group Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {state.cards.map((card) => {
                const isSelected = card.id === selectedGroupId;
                const statusColor =
                  card.status === 'running'
                    ? 'text-emerald-400 border-emerald-500/20 bg-emerald-500/5'
                    : card.status === 'watching'
                    ? 'text-sky-400 border-sky-500/20 bg-sky-500/5'
                    : 'text-yellow-400 border-yellow-500/20 bg-yellow-500/5';

                const tradeableLabel = t.tradeabilityDecision[card.tradeability];
                const tradeableColor =
                  card.tradeability === 'tradable_now'
                    ? 'text-emerald-400 border-emerald-500/10'
                    : card.tradeability === 'not_tradable_market_wait'
                    ? 'text-sky-400 border-sky-500/10'
                    : 'text-yellow-400 border-yellow-500/10 animate-pulse';

                return (
                  <div
                    key={card.id}
                    onClick={() => setSelectedGroupId(card.id)}
                    className={`p-5 rounded-lg border cursor-pointer transition-all ${
                      isSelected
                        ? 'bg-sky-500/5 border-sky-400 shadow-lg'
                        : 'bg-white border-gray-200 hover:bg-gray-100 dark:bg-[#0b101d] dark:border-gray-850 dark:hover:bg-gray-900/40'
                    }`}
                  >
                    {/* Header */}
                    <div className="flex items-center justify-between mb-2.5">
                      <div className="flex items-center gap-2">
                        <span className="font-bold font-mono text-sm text-gray-900 dark:text-white">
                          {card.id}
                        </span>
                        <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded ${statusColor}`}>
                          {card.status === 'running' ? t.running : card.status === 'watching' ? t.watching : t.paused}
                        </span>
                      </div>
                      
                      <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded border ${tradeableColor}`}>
                        {tradeableLabel}
                      </span>
                    </div>

                    {/* Purpose / Aim */}
                    <p className="text-[11px] text-gray-650 dark:text-gray-500 font-sans leading-relaxed mb-3 h-8 overflow-hidden line-clamp-2">
                      {card.purpose}
                    </p>

                    {/* Metadata details list */}
                    <div className="space-y-1.5 text-[10px] font-sans border-t border-gray-950/20 pt-3">
                      <div className="flex items-center justify-between text-gray-500">
                        <span>{t.direction}</span>
                        <span className="font-semibold text-gray-750 dark:text-gray-300">
                          {card.direction === 'long_only' ? (lang === 'zh' ? '仅做多' : 'LONG ONLY') : card.direction === 'short_only' ? (lang === 'zh' ? '仅做空' : 'SHORT ONLY') : (lang === 'zh' ? '双向' : 'DUAL')}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-gray-500">
                        <span>{lang === 'zh' ? '覆盖标的' : 'Symbols'}</span>
                        <span className="font-mono text-gray-750 dark:text-gray-300 font-semibold text-right truncate max-w-[120px]">
                          {card.symbols.join(', ')}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-gray-500">
                        <span>{t.freshSignalEvent}</span>
                        <span className="font-semibold text-sky-400 truncate max-w-[120px]" title={card.freshEvent}>
                          {card.freshEvent}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-gray-500">
                        <span>{lang === 'zh' ? '健康 / 今日动作' : 'Health / Actions'}</span>
                        <span className="font-semibold text-gray-750 dark:text-gray-300">
                          <span className="text-emerald-400 font-bold font-mono">{card.healthScore}</span> · <span className="font-mono font-bold">{card.actionsToday}</span>
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Card: Candidate Pool (候选池) */}
          <div className="bg-white dark:bg-[#0b101d] border border-gray-200 dark:border-gray-850 rounded-lg p-5">
            <h3 className="text-xs font-bold text-gray-700 dark:text-gray-400 uppercase tracking-wider border-b border-gray-200 dark:border-gray-850 pb-2.5 mb-3">
              {t.candidatePool} ({state.candidates.length})
            </h3>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="text-[10px] text-gray-500 font-bold uppercase tracking-wider pb-2 border-b border-gray-950/20">
                    <th className="py-2 px-2">{t.candidateOpportunity}</th>
                    <th className="py-2 px-2 font-mono">{t.candidateTriggerTime}</th>
                    <th className="py-2 px-2">{t.symbol}</th>
                    <th className="py-2 px-2">{lang === 'zh' ? '源策略组' : 'Strategy'}</th>
                    <th className="py-2 px-2 text-right">{t.candidateStrength}</th>
                    <th className="py-2 px-2 text-center">{t.candidatePromotion}</th>
                    <th className="py-2 px-2 text-right">{t.action}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-950/10">
                  {state.candidates.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="text-center py-8 text-gray-500 font-medium">
                        {lang === 'zh' ? '候选池暂无待晋升资产。正在静默观察。' : 'Candidate pool empty. Silently observing.'}
                      </td>
                    </tr>
                  ) : (
                    state.candidates.map((c) => (
                      <tr key={c.id} className="hover:bg-gray-100 dark:hover:bg-[#070b13]/40 transition-colors">
                        <td className="py-2.5 px-2 font-semibold text-gray-900 dark:text-white">{c.opportunity}</td>
                        <td className="py-2.5 px-2 text-gray-400 font-mono text-[10px]">{c.triggerTime}</td>
                        <td className="py-2.5 px-2 font-mono font-bold text-[11px] text-sky-400">{c.symbol}</td>
                        <td className="py-2.5 px-2 text-gray-400 font-mono text-[10px]">{c.strategyGroup}</td>
                        
                        {/* Strength with dynamic colored bar */}
                        <td className="py-2.5 px-2 text-right font-mono font-semibold">
                          <div className="flex flex-col items-end gap-1">
                            <span>{c.strength.toFixed(2)}</span>
                            <div className="w-12 h-1 bg-gray-950 rounded-full overflow-hidden">
                              <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${c.strength * 100}%` }}></div>
                            </div>
                          </div>
                        </td>
                        
                        {/* Promotion tag */}
                        <td className="py-2.5 px-2 text-center">
                          <span className={`px-1.5 py-0.5 rounded text-[9px] font-bold ${
                            c.promotionPath === 'promote_to_active'
                              ? 'bg-emerald-500/10 text-emerald-400'
                              : 'bg-sky-500/10 text-sky-400'
                          }`}>
                            {c.promotionPath === 'promote_to_active' ? t.candidatePromoteAction : t.candidateWatchAction}
                          </span>
                        </td>

                        {/* Interactive promote action button */}
                        <td className="py-2.5 px-2 text-right">
                          <button
                            onClick={() => handlePromoteCandidate(c.id)}
                            disabled={promotingId !== null}
                            className="px-2 py-1 bg-sky-600 hover:bg-sky-500 disabled:bg-sky-800 text-white font-semibold rounded text-[10px] cursor-pointer transition-all flex items-center justify-center min-w-[50px]"
                          >
                            {promotingId === c.id ? (
                              <svg className="animate-spin h-3.5 w-3.5 text-white" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                              </svg>
                            ) : (
                              lang === 'zh' ? '晋升' : 'Promote'
                            )}
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Block: Event Status */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-white dark:bg-[#0b101d] border border-gray-200 dark:border-gray-850 rounded-lg p-3.5 flex flex-col items-center justify-center text-center">
              <span className="text-[10px] text-gray-650 dark:text-gray-500 font-semibold mb-1 uppercase font-mono">{lang === 'zh' ? '新鲜信号' : 'Fresh Signals'}</span>
              <span className="text-lg font-bold font-mono text-gray-900 dark:text-white">{state.eventsSummary.freshSignals}</span>
            </div>
            <div className="bg-white dark:bg-[#0b101d] border border-gray-200 dark:border-gray-850 rounded-lg p-3.5 flex flex-col items-center justify-center text-center">
              <span className="text-[10px] text-gray-650 dark:text-gray-500 font-semibold mb-1 uppercase font-mono">{lang === 'zh' ? '处理中动作' : 'In-Flight'}</span>
              <span className="text-lg font-bold font-mono text-sky-400">{state.eventsSummary.processingActions}</span>
            </div>
            <div className="bg-white dark:bg-[#0b101d] border border-gray-200 dark:border-gray-850 rounded-lg p-3.5 flex flex-col items-center justify-center text-center">
              <span className="text-[10px] text-gray-650 dark:text-gray-500 font-semibold mb-1 uppercase font-mono">{lang === 'zh' ? '冷却信号' : 'Cooldown'}</span>
              <span className="text-lg font-bold font-mono text-gray-400">{state.eventsSummary.cooldownSignals}</span>
            </div>
            <div className="bg-white dark:bg-[#0b101d] border border-gray-200 dark:border-gray-850 rounded-lg p-3.5 flex flex-col items-center justify-center text-center">
              <span className="text-[10px] text-gray-650 dark:text-gray-500 font-semibold mb-1 uppercase font-mono">{lang === 'zh' ? '今日完成信号' : 'Today Completed'}</span>
              <span className="text-lg font-bold font-mono text-emerald-400">{state.eventsSummary.completedSignalsToday}</span>
            </div>
          </div>

        </div>

        {/* Right narrower grid (Selected Group Detailed fact audit & health donut) */}
        <div className="space-y-6">
          <div className="bg-white dark:bg-[#0b101d] border border-gray-200 dark:border-gray-850 rounded-lg p-5">
            
            {/* Header detail */}
            <div className="border-b border-gray-200 dark:border-gray-850 pb-3 mb-4">
              <span className="text-[10px] text-gray-500 uppercase font-semibold font-mono tracking-wider block mb-1">
                {t.rightPanelStrategyTitle}
              </span>
              <div className="flex items-center justify-between">
                <h4 className="text-base font-bold font-mono text-sky-400 truncate">
                  {selectedGroup.id}
                </h4>
                <span className="px-1.5 py-0.5 bg-emerald-500/10 text-emerald-400 rounded text-[9px] font-bold font-mono">
                  {selectedGroup.status.toUpperCase()}
                </span>
              </div>
            </div>

            {/* Support scopes */}
            <div className="space-y-4 mb-5">
              <div className="text-xs">
                <h5 className="font-bold text-gray-700 dark:text-gray-400 uppercase tracking-wider mb-2">
                  {t.supportedScope}
                </h5>
                <div className="space-y-1 bg-gray-100 dark:bg-[#070b13] p-2.5 border border-gray-200 dark:border-gray-950 rounded font-mono text-[11px]">
                  <div className="flex justify-between">
                    <span className="text-gray-500">{t.direction}:</span>
                    <span className="text-gray-900 dark:text-white font-semibold">
                      {selectedDetails.direction}
                    </span>
                  </div>
                  <div className="flex justify-between mt-1">
                    <span className="text-gray-500">{lang === 'zh' ? '标的' : 'Pairs'}:</span>
                    <span className="text-gray-900 dark:text-white truncate font-semibold">
                      {selectedDetails.symbols.join(', ')}
                    </span>
                  </div>
                  <div className="flex justify-between mt-1">
                    <span className="text-gray-500">{lang === 'zh' ? '周期' : 'Timeframe'}:</span>
                    <span className="text-gray-900 dark:text-white font-semibold">{selectedDetails.timeframe}</span>
                  </div>
                  <div className="flex justify-between mt-1">
                    <span className="text-gray-500">{lang === 'zh' ? '市场' : 'Market'}:</span>
                    <span className="text-gray-900 dark:text-white font-semibold">{selectedDetails.marketType}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Required facts checklist */}
            <div className="space-y-4 mb-5">
              <h5 className="text-[11px] font-bold text-gray-700 dark:text-gray-400 uppercase tracking-wider">
                {t.neededFacts} (Required Facts)
              </h5>
              
              <div className="space-y-2">
                {selectedDetails.requiredFacts.map((fact, idx) => (
                  <div key={idx} className="flex items-center justify-between text-xs bg-gray-100 dark:bg-[#070b13]/40 p-2 border border-gray-950/20 rounded">
                    <span className="text-gray-750 dark:text-gray-400">{fact.name}</span>
                    {fact.status === 'satisfied' ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    ) : fact.status === 'failed' ? (
                      <XCircle className="w-4 h-4 text-red-400 animate-pulse" />
                    ) : (
                      <CircleAlert className="w-4 h-4 text-yellow-400" />
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Active signals */}
            <div className="space-y-4 mb-5">
              <h5 className="text-[11px] font-bold text-gray-700 dark:text-gray-400 uppercase tracking-wider">
                {t.freshSignalEvent}
              </h5>

              {selectedDetails.freshSignal ? (
                <div className="p-3 bg-sky-500/5 border border-sky-500/20 rounded font-sans text-xs">
                  <div className="flex justify-between items-baseline mb-1">
                    <span className="font-bold text-gray-900 dark:text-white text-[12px]">{selectedDetails.freshSignal.event}</span>
                    <span className="font-mono text-[10px] text-sky-400 font-bold">STRENGTH: {selectedDetails.freshSignal.strength}</span>
                  </div>
                  <div className="flex justify-between text-[10px] text-gray-500 font-mono">
                    <span>{selectedDetails.freshSignal.symbol}</span>
                    <span>{selectedDetails.freshSignal.time}</span>
                  </div>
                </div>
              ) : (
                <p className="text-xs text-gray-500 bg-gray-100 dark:bg-[#070b13] p-3 text-center border border-gray-200 dark:border-gray-950 rounded">
                  {lang === 'zh' ? '目前无活跃信号 (ABSENT)' : 'No active signal (ABSENT)'}
                </p>
              )}
            </div>

            {/* Running quality metrics */}
            <div className="space-y-4 mb-5">
              <h5 className="text-[11px] font-bold text-gray-700 dark:text-gray-400 uppercase tracking-wider">
                {t.runningStatusText}
              </h5>

              <div className="grid grid-cols-2 gap-3.5 text-xs">
                <div className="p-2.5 bg-gray-100 dark:bg-[#070b13] border border-gray-200 dark:border-gray-950 rounded font-mono text-center">
                  <span className="block text-[9px] text-gray-500 uppercase mb-0.5">{t.healthScore}</span>
                  <span className="text-sm font-bold text-emerald-400">{selectedDetails.metrics.healthScore}</span>
                </div>
                <div className="p-2.5 bg-gray-100 dark:bg-[#070b13] border border-gray-200 dark:border-gray-950 rounded font-mono text-center">
                  <span className="block text-[9px] text-gray-500 uppercase mb-0.5">{t.latency}</span>
                  <span className="text-sm font-bold text-gray-900 dark:text-white">{selectedDetails.metrics.delay}ms</span>
                </div>
                <div className="p-2.5 bg-gray-100 dark:bg-[#070b13] border border-gray-200 dark:border-gray-950 rounded font-mono text-center">
                  <span className="block text-[9px] text-gray-500 uppercase mb-0.5">{t.errorRate}</span>
                  <span className="text-sm font-bold text-emerald-400">{(selectedDetails.metrics.errorRate * 100).toFixed(2)}%</span>
                </div>
                <div className="p-2.5 bg-gray-100 dark:bg-[#070b13] border border-gray-200 dark:border-gray-950 rounded font-mono text-center">
                  <span className="block text-[9px] text-gray-500 uppercase mb-0.5">{t.coverage}</span>
                  <span className="text-sm font-bold text-sky-400">{selectedDetails.metrics.coverage}%</span>
                </div>
              </div>
            </div>

            {/* Health distribution Donut */}
            <div className="border-t border-gray-200 dark:border-gray-850 pt-5 space-y-3">
              <h5 className="text-[11px] font-bold text-gray-700 dark:text-gray-400 uppercase tracking-wider">
                {t.strategyHealthDistribution}
              </h5>
              
              <div className="flex items-center gap-4 text-xs font-sans">
                {/* Visual donut */}
                <div className="w-16 h-16">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={state.healthDistribution}
                        cx="50%"
                        cy="50%"
                        innerRadius={18}
                        outerRadius={28}
                        paddingAngle={1}
                        dataKey="count"
                      >
                        {state.healthDistribution.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>
                </div>

                {/* legend items */}
                <div className="flex-1 space-y-1 text-[10px] font-medium text-gray-400 font-mono">
                  <div className="flex justify-between items-center">
                    <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded bg-emerald-400"></span>{t.excellentLabel}</span>
                    <span className="font-bold text-gray-900 dark:text-white">2</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded bg-blue-500"></span>{t.goodLabel}</span>
                    <span className="font-bold text-gray-900 dark:text-white">2</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded bg-amber-500"></span>{t.fairLabel}</span>
                    <span className="font-bold text-gray-900 dark:text-white">1</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>

    </div>
  );
}
