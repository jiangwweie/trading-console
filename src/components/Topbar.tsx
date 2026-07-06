import { useState, useEffect } from 'react';
import { Activity, ShieldCheck, Zap, Bell, Clock } from 'lucide-react';
import { Lang, SystemStatus } from '../types';
import { translations } from '../i18n';

interface TopbarProps {
  lang: Lang;
  status: SystemStatus;
  toggleExecutionPermission: () => void;
  badgeCounts: {
    alerts: number;
    exceptions: number;
  };
}

export default function Topbar({
  lang,
  status,
  toggleExecutionPermission,
  badgeCounts
}: TopbarProps) {
  const t = translations[lang];
  const [timeStr, setTimeStr] = useState(status.serverTime);

  // Maintain real-time clock synced to UTC+8
  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      // Adjust to UTC+8
      const utc = now.getTime() + now.getTimezoneOffset() * 60000;
      const utc8 = new Date(utc + 3600000 * 8);
      
      const pad = (num: number) => String(num).padStart(2, '0');
      const hours = pad(utc8.getHours());
      const minutes = pad(utc8.getMinutes());
      const seconds = pad(utc8.getSeconds());
      
      setTimeStr(`${hours}:${minutes}:${seconds} (UTC+8)`);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const totalNotifications = badgeCounts.alerts + badgeCounts.exceptions;

  return (
    <header className="h-14 bg-white dark:bg-[#070b13] border-b border-slate-200 dark:border-gray-850 px-6 flex items-center justify-between font-sans transition-colors duration-200 select-none">
      {/* Title & Slogan */}
      <div className="flex items-center gap-3">
        <h1 className="text-sm font-semibold text-slate-700 dark:text-gray-450 font-sans tracking-wide">
          {t.title}
        </h1>
        <div className="h-3 w-px bg-slate-200 dark:bg-gray-800"></div>
        <p className="text-xs text-slate-500 dark:text-gray-500 font-sans tracking-wide">
          {t.subtitle}
        </p>
      </div>

      {/* Global Status Pill Indicators */}
      <div className="flex items-center gap-4">
        
        {/* System Health Status */}
        <div className="flex items-center gap-1.5 px-2.5 py-1 bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/20 rounded text-xs text-emerald-600 dark:text-emerald-400 font-medium">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400 animate-pulse"></span>
          <span>{t.systemNormal}</span>
        </div>

        {/* Account Health Status */}
        <div className="flex items-center gap-1.5 px-2.5 py-1 bg-sky-50 dark:bg-sky-500/10 border border-sky-200 dark:border-sky-500/20 rounded text-xs text-sky-600 dark:text-sky-400 font-medium">
          <span className="w-1.5 h-1.5 rounded-full bg-sky-500 dark:bg-sky-400"></span>
          <span>{t.accountNormal}</span>
        </div>

        {/* Interactive Execution Permission Toggle Button */}
        <button
          onClick={toggleExecutionPermission}
          className={`flex items-center gap-1.5 px-2.5 py-1 border rounded text-xs font-semibold cursor-pointer transition-all active:scale-95 ${
            status.executionPermission === 'enabled'
              ? 'bg-emerald-50 dark:bg-emerald-500/10 hover:bg-emerald-100 dark:hover:bg-emerald-500/20 border-emerald-200 dark:border-emerald-500/30 text-emerald-600 dark:text-emerald-400'
              : 'bg-red-50 dark:bg-red-500/10 hover:bg-red-100 dark:hover:bg-red-500/20 border-red-200 dark:border-red-500/30 text-red-600 dark:text-red-400'
          }`}
          title={lang === 'zh' ? '点击切换执行权限状态' : 'Click to Toggle Execution Authority'}
        >
          <Zap className={`w-3.5 h-3.5 ${status.executionPermission === 'enabled' ? 'fill-emerald-400/20' : ''}`} />
          <span>
            {status.executionPermission === 'enabled'
              ? t.executionPermission
              : t.executionDisabled}
          </span>
        </button>

        {/* Vertical Separator */}
        <div className="h-4 w-px bg-slate-200 dark:bg-gray-850"></div>

        {/* Clock */}
        <div className="flex items-center gap-1.5 text-xs text-slate-600 dark:text-gray-400 font-mono">
          <Clock className="w-3.5 h-3.5 text-gray-500" />
          <span>{timeStr}</span>
        </div>

        {/* Notifications Icon with Badge */}
        <div className="relative cursor-pointer hover:text-slate-800 dark:hover:text-white text-slate-400 dark:text-gray-400 transition-colors p-1.5 rounded">
          <Bell className="w-4.5 h-4.5" />
          {totalNotifications > 0 && (
            <span className="absolute top-0 right-0 w-4 h-4 bg-red-500 border border-white dark:border-[#070b13] rounded-full text-[9px] font-bold text-white flex items-center justify-center font-mono animate-bounce">
              {totalNotifications}
            </span>
          )}
        </div>
      </div>
    </header>
  );
}
