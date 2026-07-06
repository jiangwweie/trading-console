import { useState } from 'react';
import {
  CircleAlert,
  Flame,
  CheckCircle,
  Clock,
  Wrench,
  ShieldCheck,
  Zap,
  Lock,
  ChevronRight,
  Database,
  Search,
  CheckSquare,
  AlertTriangle
} from 'lucide-react';
import { ExceptionState, ExceptionItem, Lang, Theme } from '../types';
import { translations } from '../i18n';
import { mockExceptionLogs } from '../mockData';

interface ExceptionsViewProps {
  lang: Lang;
  theme: Theme;
  state: ExceptionState;
  onUpdateState: (newState: ExceptionState) => void;
}

export default function ExceptionsView({
  lang,
  theme,
  state,
  onUpdateState
}: ExceptionsViewProps) {
  const t = translations[lang];
  const isDark = theme === 'dark';

  const [selectedExId, setSelectedExId] = useState<string>('EX-20250516-01');
  const [workbenchAlignOption, setWorkbenchAlignOption] = useState<'close' | 'absorb'>('close');
  const [recovering, setRecovering] = useState(false);

  const selectedEx = state.exceptions.find(e => e.id === selectedExId) || state.exceptions[0];
  const selectedExDetail = mockExceptionLogs[selectedExId] || mockExceptionLogs[state.exceptions[0]?.id];

  // Resolve mock exception simulation
  const handleExecuteRecovery = () => {
    if (!selectedEx || selectedEx.status === 'RESOLVED') return;

    setRecovering(true);
    setTimeout(() => {
      // Create audit logs entry
      const timestamp = new Date().toISOString().replace('T', ' ').slice(0, 19);
      const newAuditLog = {
        id: `AUDIT-${Date.now().toString().slice(-6)}`,
        time: timestamp,
        operator: 'quant_master',
        action: workbenchAlignOption === 'close' 
          ? `一键对账平仓 (Hedge Close Orphan: ${selectedEx.symbol})`
          : `资产吸收 (Absorbed Orphan: ${selectedEx.symbol} into CPM-RO-001)`,
        reason: 'Operator workspace automated recovery ticket approval',
        status: 'SUCCESS'
      };

      // Update state
      const updatedExceptions = state.exceptions.map((ex) => {
        if (ex.id === selectedEx.id) {
          return {
            ...ex,
            status: 'RESOLVED' as const,
            impactValue: 0 // Impact mitigated
          };
        }
        return ex;
      });

      onUpdateState({
        ...state,
        exceptions: updatedExceptions,
        unresolvedCount: Math.max(0, state.unresolvedCount - 1),
        resolvedCount: state.resolvedCount + 1,
        auditLogs: [newAuditLog, ...state.auditLogs]
      });

      setRecovering(false);
    }, 1500);
  };

  return (
    <div className="space-y-6 select-none font-sans text-gray-800 dark:text-gray-200">
      
      {/* Page Header */}
      <div className="border-b border-gray-200 dark:border-gray-850 pb-3">
        <h2 className="text-lg font-bold text-gray-900 dark:text-white font-sans tracking-tight">
          {t.exceptionsTitle}
        </h2>
        <p className="text-xs text-gray-650 dark:text-gray-400 font-sans">
          {t.exceptionsSubtitle}
        </p>
      </div>

      {/* 1. Top KPI Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Unresolved count */}
        <div className="bg-white dark:bg-[#0b101d] border border-gray-200 dark:border-gray-850 rounded-lg p-5 shadow-sm">
          <span className="text-[10px] text-gray-650 dark:text-gray-500 uppercase font-semibold font-mono tracking-wider block mb-1">
            {t.unresolvedExceptions}
          </span>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold font-mono text-red-400">
              {state.unresolvedCount}
            </span>
          </div>
          <span className="text-[9px] text-gray-500 block mt-1">昨日 5 · 需要及时对账</span>
        </div>

        {/* Resolved count */}
        <div className="bg-white dark:bg-[#0b101d] border border-gray-200 dark:border-gray-850 rounded-lg p-5 shadow-sm">
          <span className="text-[10px] text-gray-650 dark:text-gray-500 uppercase font-semibold font-mono tracking-wider block mb-1">
            {t.resolvedCountText}
          </span>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold font-mono text-emerald-400">
              {state.resolvedCount}
            </span>
          </div>
          <span className="text-[9px] text-gray-500 block mt-1">对账解决率 100%</span>
        </div>

        {/* Total impact */}
        <div className="bg-white dark:bg-[#0b101d] border border-gray-200 dark:border-gray-850 rounded-lg p-5 shadow-sm">
          <span className="text-[10px] text-gray-650 dark:text-gray-500 uppercase font-semibold font-mono tracking-wider block mb-1">
            {t.totalImpact}
          </span>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold font-mono text-gray-900 dark:text-white">
              {state.totalImpactValue} USDT
            </span>
          </div>
          <span className="text-[9px] text-emerald-400 block mt-1">● 在安全防御阈值内</span>
        </div>

        {/* Gate intercepts */}
        <div className="bg-white dark:bg-[#0b101d] border border-gray-200 dark:border-gray-850 rounded-lg p-5 shadow-sm">
          <span className="text-[10px] text-gray-650 dark:text-gray-500 uppercase font-semibold font-mono tracking-wider block mb-1">
            {t.gateIntercepts}
          </span>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold font-mono text-gray-900 dark:text-white">
              {state.gateInterceptsCount}
            </span>
          </div>
          <span className="text-[9px] text-gray-500 block mt-1">防御拦截 · 无实际漏单</span>
        </div>
      </div>

      {/* 2. Main content grids */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left wider grid (Exceptions catalog & Recovery workbench & Gate log) */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Anomaly list */}
          <div className="bg-white dark:bg-[#0b101d] border border-gray-200 dark:border-gray-850 rounded-lg p-5">
            <h3 className="text-xs font-bold text-gray-700 dark:text-gray-400 uppercase tracking-wider border-b border-gray-200 dark:border-gray-850 pb-2.5 mb-3">
              {t.activeExceptions} ({state.unresolvedCount})
            </h3>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="text-[10px] text-gray-500 font-bold uppercase tracking-wider pb-2 border-b border-gray-950/20">
                    <th className="py-2 px-2">异常标识 ID</th>
                    <th className="py-2 px-2">交易所</th>
                    <th className="py-2 px-2">类型</th>
                    <th className="py-2 px-2">交易对</th>
                    <th className="py-2 px-2 font-mono">{t.time}</th>
                    <th className="py-2 px-2 text-right">{t.impactEstimate}</th>
                    <th className="py-2 px-2 text-center">{t.status}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-950/10">
                  {state.exceptions.map((ex) => {
                    const isSelected = ex.id === selectedExId;
                    return (
                      <tr
                        key={ex.id}
                        onClick={() => setSelectedExId(ex.id)}
                        className={`hover:bg-gray-100 dark:hover:bg-[#070b13]/60 cursor-pointer transition-colors ${
                          isSelected ? 'bg-sky-500/5 text-gray-950 dark:text-white border-l-2 border-sky-400 font-semibold' : 'text-gray-850 dark:text-gray-300'
                        }`}
                      >
                        <td className="py-2.5 px-2 font-mono text-[10px] text-sky-400">{ex.id}</td>
                        <td className="py-2.5 px-2 font-semibold">{ex.exchange}</td>
                        <td className="py-2.5 px-2 text-gray-400">{ex.type}</td>
                        <td className="py-2.5 px-2 font-mono font-bold text-[11px]">{ex.symbol}</td>
                        <td className="py-2.5 px-2 font-mono text-[10px] text-gray-500">{ex.time}</td>
                        
                        {/* Impact estimates */}
                        <td className="py-2.5 px-2 text-right font-mono font-bold text-[11px]">
                          {ex.impactValue > 0 ? (
                            <span className="text-red-400">-{ex.impactValue} USDT</span>
                          ) : (
                            <span className="text-emerald-400">0 USDT</span>
                          )}
                        </td>

                        {/* Status */}
                        <td className="py-2.5 px-2 text-center">
                          <span className={`px-1.5 py-0.5 rounded text-[9px] font-bold ${
                            ex.status === 'UNRESOLVED'
                              ? 'bg-red-500/10 text-red-400 animate-pulse border border-red-500/20'
                              : ex.status === 'IN_PROGRESS'
                              ? 'bg-yellow-500/10 text-yellow-400'
                              : 'bg-emerald-500/10 text-emerald-400'
                          }`}>
                            {ex.status === 'UNRESOLVED' ? t.unresolved : ex.status === 'IN_PROGRESS' ? t.inProgress : t.resolved}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Recovery Workbench (恢复工作台) */}
          <div className="bg-white dark:bg-[#0b101d] border border-gray-200 dark:border-gray-850 rounded-lg p-5">
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white border-b border-gray-200 dark:border-gray-850 pb-3 mb-4 flex items-center gap-2">
              <Wrench className="w-4 h-4 text-sky-400" />
              <span>{t.recoveryWorkbench}</span>
            </h3>

            {selectedEx ? (
              <div className="space-y-5">
                {/* Visual Step-by-Step wizard */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-3 text-xs">
                  
                  {/* Step 1: Impact Assessment */}
                  <div className="p-3 bg-gray-100 dark:bg-[#070b13] border border-gray-200 dark:border-gray-950 rounded flex flex-col justify-between">
                    <div>
                      <span className="text-[10px] text-gray-500 font-bold uppercase font-mono block mb-1">STEP 1 · {t.impactAssessment}</span>
                      <p className="text-[10px] text-gray-700 dark:text-gray-400 leading-relaxed font-medium">
                        {lang === 'zh' ? '该异常资产涉及持仓未对齐风险，具有资本敞口。' : 'Unhedged open position risk represents unaligned exposure.'}
                      </p>
                    </div>
                    <div className="mt-3 border-t border-gray-200 dark:border-gray-900/40 pt-2 flex items-baseline justify-between font-mono">
                      <span className="text-[10px] text-gray-500">{t.riskCap}:</span>
                      <span className="font-bold text-red-400 text-xs">{selectedEx.impactValue} USDT</span>
                    </div>
                  </div>

                  {/* Step 2: Policy Alignment */}
                  <div className="p-3 bg-gray-100 dark:bg-[#070b13] border border-gray-200 dark:border-gray-950 rounded flex flex-col justify-between md:col-span-2">
                    <div>
                      <span className="text-[10px] text-gray-500 font-bold uppercase font-mono block mb-1.5">STEP 2 · {t.alignmentAsset}</span>
                      <p className="text-[10px] text-gray-700 dark:text-gray-400 leading-relaxed mb-3">
                        {lang === 'zh' ? '请选择该孤儿敞口的恢复策略：一键平仓或吸收归档。' : 'Select recovery policy: immediate market-close or strategy absorption.'}
                      </p>
                      
                      {/* radio toggle controls */}
                      <div className="space-y-1.5 font-sans">
                        <label className="flex items-center gap-2 text-[10px] font-semibold text-gray-750 dark:text-gray-300 cursor-pointer">
                          <input
                            type="radio"
                            name="alignmentOption"
                            checked={workbenchAlignOption === 'close'}
                            onChange={() => setWorkbenchAlignOption('close')}
                            className="text-sky-500 focus:ring-0 cursor-pointer"
                          />
                          <span>一键对账平仓 (Market Close immediately)</span>
                        </label>
                        <label className="flex items-center gap-2 text-[10px] font-semibold text-gray-750 dark:text-gray-300 cursor-pointer">
                          <input
                            type="radio"
                            name="alignmentOption"
                            checked={workbenchAlignOption === 'absorb'}
                            onChange={() => setWorkbenchAlignOption('absorb')}
                            className="text-sky-500 focus:ring-0 cursor-pointer"
                          />
                          <span>资产吸收治理 (Absorb into CPM-RO-001)</span>
                        </label>
                      </div>
                    </div>
                  </div>

                  {/* Step 3: Action Execution */}
                  <div className="p-3 bg-gray-100 dark:bg-[#070b13] border border-gray-200 dark:border-gray-950 rounded flex flex-col justify-between text-center">
                    <div>
                      <span className="text-[10px] text-gray-500 font-bold uppercase font-mono block mb-1">STEP 3 · {t.executeAction}</span>
                      <p className="text-[10px] text-gray-500 mt-1">
                        {lang === 'zh' ? '通过Cognitive门控提交' : 'Authorize via Cognitive gates'}
                      </p>
                    </div>

                    <div className="mt-4">
                      {selectedEx.status === 'RESOLVED' ? (
                        <div className="py-2 border border-emerald-500/20 bg-emerald-500/5 text-emerald-400 font-bold rounded text-[10px]">
                          ✓ {t.resolved}
                        </div>
                      ) : (
                        <button
                          onClick={handleExecuteRecovery}
                          disabled={recovering}
                          className="w-full py-2 bg-red-600 hover:bg-red-500 disabled:bg-red-800 text-white font-bold rounded text-[10px] cursor-pointer transition-all flex items-center justify-center"
                        >
                          {recovering ? (
                            <svg className="animate-spin h-3.5 w-3.5 text-white" fill="none" viewBox="0 0 24 24">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                            </svg>
                          ) : (
                            lang === 'zh' ? '一键对账恢复' : 'Hedge Recover'
                          )}
                        </button>
                      )}
                    </div>
                  </div>

                </div>

                {/* Step 4: Audit trail reminder */}
                <div className="p-3 bg-yellow-500/5 border border-yellow-500/20 rounded flex items-start gap-2 text-xs">
                  <Lock className="w-4 h-4 text-yellow-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="block font-bold text-yellow-400 font-sans text-[11px] mb-0.5">STEP 4 · {t.auditRequired}</span>
                    <p className="text-gray-500 leading-relaxed text-[10px]">
                      {lang === 'zh'
                        ? '所有的恢复行为和参数变动将自动记录在有界账台。由于安全门控合规，此操作由 Owner 私钥凭证签名。'
                        : 'All recovered actions are logged instantly on-chain. Due to compliance boundaries, this ticket requires Owner credential signature.'}
                    </p>
                  </div>
                </div>

              </div>
            ) : (
              <p className="text-xs text-center text-gray-500 py-12">
                {lang === 'zh' ? '当前无待复核异常。所有资产均在对齐轨道上运行。' : 'No exceptions found. All assets fully aligned.'}
              </p>
            )}
          </div>

          {/* Gate Logs Table */}
          <div className="bg-white dark:bg-[#0b101d] border border-gray-200 dark:border-gray-850 rounded-lg p-5">
            <h3 className="text-xs font-bold text-gray-700 dark:text-gray-400 uppercase tracking-wider border-b border-gray-200 dark:border-gray-850 pb-2.5 mb-3">
              {t.gateInterceptsTitle}
            </h3>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="text-[10px] text-gray-500 font-bold uppercase tracking-wider pb-2 border-b border-gray-950/20">
                    <th className="py-2 px-2">检查时间</th>
                    <th className="py-2 px-2">门控类别 (Gate)</th>
                    <th className="py-2 px-2 font-mono">交易对</th>
                    <th className="py-2 px-2">源策略组</th>
                    <th className="py-2 px-2 text-center">状态</th>
                    <th className="py-2 px-2">拦截原因</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-950/10">
                  {state.gateLogs.map((log) => (
                    <tr key={log.id} className="hover:bg-gray-100 dark:hover:bg-[#070b13]/40 transition-colors">
                      <td className="py-2.5 px-2 font-mono text-[10px] text-gray-500">{log.time}</td>
                      <td className="py-2.5 px-2 font-semibold text-gray-900 dark:text-white">{log.gateName}</td>
                      <td className="py-2.5 px-2 font-mono text-[10px] text-sky-400">{log.symbol}</td>
                      <td className="py-2.5 px-2 text-gray-400 font-mono text-[10px]">{log.strategyGroup}</td>
                      
                      <td className="py-2.5 px-2 text-center">
                        <span className="px-1.5 py-0.5 bg-red-500/10 text-red-400 rounded text-[9px] font-bold">
                          {lang === 'zh' ? '已拦截' : 'INTERCEPTED'}
                        </span>
                      </td>

                      <td className="py-2.5 px-2 text-gray-400 leading-relaxed font-sans text-[11px] max-w-[180px] truncate" title={log.reason}>
                        {log.reason}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Audit Logs immutable table */}
          <div className="bg-white dark:bg-[#0b101d] border border-gray-200 dark:border-gray-850 rounded-lg p-5">
            <h3 className="text-xs font-bold text-gray-700 dark:text-gray-400 uppercase tracking-wider border-b border-gray-200 dark:border-gray-850 pb-2.5 mb-3">
              {t.auditLogsTitle}
            </h3>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="text-[10px] text-gray-500 font-bold uppercase tracking-wider pb-2 border-b border-gray-950/20">
                    <th className="py-2 px-2">审计日志 ID</th>
                    <th className="py-2 px-2">签署时间</th>
                    <th className="py-2 px-2">操作签署员 (Operator)</th>
                    <th className="py-2 px-2">行动详情</th>
                    <th className="py-2 px-2">理由 / 追溯证明</th>
                    <th className="py-2 px-2 text-center">状态</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-950/10">
                  {state.auditLogs.map((log) => (
                    <tr key={log.id} className="hover:bg-gray-100 dark:hover:bg-[#070b13]/40 transition-colors">
                      <td className="py-2.5 px-2 font-mono text-[10px] text-gray-500">{log.id}</td>
                      <td className="py-2.5 px-2 font-mono text-[10px] text-gray-500">{log.time}</td>
                      <td className="py-2.5 px-2 font-bold text-gray-900 dark:text-white">{log.operator}</td>
                      <td className="py-2.5 px-2 font-medium text-sky-400">{log.action}</td>
                      <td className="py-2.5 px-2 text-gray-500 max-w-[180px] truncate" title={log.reason}>{log.reason}</td>
                      
                      <td className="py-2.5 px-2 text-center">
                        <span className="px-1.5 py-0.5 bg-emerald-500/10 text-emerald-400 rounded text-[9px] font-bold">
                          {log.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>

        {/* Right narrower grid (Diagnostic analysis & raw console telemetry) */}
        <div className="space-y-6">
          <div className="bg-white dark:bg-[#0b101d] border border-gray-200 dark:border-gray-850 rounded-lg p-5">
            
            <div className="border-b border-gray-200 dark:border-gray-850 pb-3 mb-4">
              <span className="text-[10px] text-gray-500 uppercase font-semibold font-mono tracking-wider block mb-1">
                {t.diagnosticPanelTitle}
              </span>
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-bold font-mono text-sky-400 truncate">
                  {selectedEx.id}
                </h4>
                <span className="px-1.5 py-0.5 bg-red-500/10 text-red-400 rounded text-[9px] font-bold font-mono animate-pulse">
                  {selectedEx.status}
                </span>
              </div>
            </div>

            {/* Diagnostic analysis description */}
            {selectedExDetail ? (
              <div className="space-y-4">
                
                {/* description */}
                <div className="text-xs">
                  <h5 className="font-bold text-gray-700 dark:text-gray-400 uppercase tracking-wider mb-1.5">
                    {lang === 'zh' ? '异常原因分析' : 'Root Cause Analysis'}
                  </h5>
                  <p className="text-gray-750 dark:text-gray-300 leading-relaxed font-sans bg-gray-100 dark:bg-[#070b13] p-3 border border-gray-200 dark:border-gray-950 rounded text-[11px]">
                    {selectedExDetail.cause}
                  </p>
                </div>

                {/* Telemetry log blocks */}
                <div className="text-xs">
                  <h5 className="font-bold text-gray-700 dark:text-gray-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                    <Database className="w-3.5 h-3.5 text-sky-400" />
                    <span>{t.telemetryLogs}</span>
                  </h5>
                  
                  <div className="bg-gray-100 dark:bg-[#05070c] p-3 border border-gray-200 dark:border-gray-950 rounded font-mono text-[9px] leading-relaxed text-gray-600 dark:text-gray-500 space-y-1.5 max-h-[180px] overflow-y-auto">
                    {selectedExDetail.logs.map((logLine, idx) => (
                      <div key={idx} className="flex gap-2">
                        <span className="text-sky-500 shrink-0 select-none">&gt;</span>
                        <span className="text-gray-400 break-all">{logLine}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Static recommendation checklist */}
                <div className="text-xs border-t border-gray-950/20 pt-4">
                  <h5 className="font-bold text-gray-700 dark:text-gray-400 uppercase tracking-wider mb-2">
                    {lang === 'zh' ? '门控审计追溯建议' : 'Audit Recommendation'}
                  </h5>
                  <div className="space-y-1.5 text-gray-500 text-[11px]">
                    <div className="flex items-start gap-1.5">
                      <span className="text-emerald-400">✔</span>
                      <span>{lang === 'zh' ? '该异常属于隔离保护范围。' : 'Isolated within protection scope.'}</span>
                    </div>
                    <div className="flex items-start gap-1.5">
                      <span className="text-emerald-400">✔</span>
                      <span>{lang === 'zh' ? '交易所 API 秘钥权限在白名单中。' : 'API credentials under white list.'}</span>
                    </div>
                  </div>
                </div>

              </div>
            ) : (
              <p className="text-xs text-center text-gray-500 py-12">
                {lang === 'zh' ? '该异常信息无内部诊断日志。' : 'No diagnostic trace logged for this entry.'}
              </p>
            )}

          </div>
        </div>

      </div>

    </div>
  );
}
