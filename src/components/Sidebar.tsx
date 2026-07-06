import {
  LayoutDashboard,
  ShieldAlert,
  FileSpreadsheet,
  Layers,
  CircleAlert,
  LogOut,
  Sun,
  Moon,
  Languages
} from 'lucide-react';
import { Lang, Theme } from '../types';
import { translations } from '../i18n';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  lang: Lang;
  setLang: (lang: Lang) => void;
  theme: Theme;
  setTheme: (theme: Theme) => void;
  username: string;
  onLogout: () => void;
  badgeCounts: {
    alerts: number;
    exceptions: number;
  };
}

export default function Sidebar({
  activeTab,
  setActiveTab,
  lang,
  setLang,
  theme,
  setTheme,
  username,
  onLogout,
  badgeCounts
}: SidebarProps) {
  const t = translations[lang];

  const menuItems = [
    { id: 'dashboard', label: t.tabDashboard, icon: LayoutDashboard, badge: 0 },
    { id: 'risk', label: t.tabAccountRisk, icon: ShieldAlert, badge: badgeCounts.alerts },
    { id: 'ledger', label: t.tabOrderLedger, icon: FileSpreadsheet, badge: 0 },
    { id: 'strategies', label: t.tabStrategyGroups, icon: Layers, badge: 0 },
    { id: 'exceptions', label: t.tabExceptions, icon: CircleAlert, badge: badgeCounts.exceptions }
  ];

  const toggleLanguage = () => {
    setLang(lang === 'zh' ? 'en' : 'zh');
  };

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  return (
    <aside className="w-64 bg-slate-50 dark:bg-[#0b101d] border-r border-slate-200 dark:border-gray-850 flex flex-col h-screen select-none font-sans transition-colors duration-200">
      {/* Brand Header */}
      <div className="p-6 border-b border-slate-200 dark:border-gray-850 flex items-center gap-3">
        {/* Hexagonal Blue Logo */}
        <div className="relative w-9 h-10 flex items-center justify-center">
          <div className="absolute inset-0 bg-sky-500/5 dark:bg-sky-500/10 border border-sky-400/20 dark:border-sky-400/40 rounded-lg transform rotate-45"></div>
          <svg className="w-5 h-5 text-sky-600 dark:text-sky-400 z-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
          </svg>
        </div>
        <div>
          <h2 className="text-sm font-bold tracking-wider text-slate-800 dark:text-white font-sans uppercase">
            {t.title}
          </h2>
          <span className="text-[10px] text-sky-600 dark:text-sky-400/80 font-semibold font-mono tracking-wide">
            COGNITIVE PILOT
          </span>
        </div>
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 px-3.5 py-6 space-y-1.5 overflow-y-auto">
        {menuItems.map((item) => {
          const IconComponent = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center justify-between px-4 py-3 rounded-md transition-all text-sm font-medium group cursor-pointer ${
                isActive
                  ? 'bg-sky-100/60 dark:bg-sky-950/40 text-sky-600 dark:text-sky-400 border-l-2 border-sky-500'
                  : 'text-slate-500 dark:text-gray-400 hover:bg-slate-100 dark:hover:bg-gray-900/40 hover:text-slate-800 dark:hover:text-white'
              }`}
            >
              <div className="flex items-center gap-3">
                <IconComponent className={`w-[18px] h-[18px] transition-colors ${
                  isActive ? 'text-sky-600 dark:text-sky-400' : 'text-slate-400 dark:text-gray-400 group-hover:text-slate-700 dark:group-hover:text-white'
                }`} />
                <span>{item.label}</span>
              </div>
              
              {/* Badge */}
              {item.badge > 0 && (
                <span className={`text-[10px] font-bold font-mono px-1.5 py-0.5 rounded-full ${
                  isActive
                    ? 'bg-sky-100 dark:bg-sky-400/20 text-sky-600 dark:text-sky-400'
                    : 'bg-red-50 dark:bg-red-500/10 text-red-600 dark:text-red-400 animate-pulse'
                }`}>
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* User Session Segment & Quick Toggles */}
      <div className="p-4 border-t border-slate-200 dark:border-gray-850 bg-slate-100 dark:bg-[#070b13]">
        
        {/* Quick Toggles: Language & Theme */}
        <div className="flex items-center justify-between mb-4 px-2">
          <button
            onClick={toggleLanguage}
            title={lang === 'zh' ? 'Switch to English' : '切换为中文'}
            className="p-1.5 rounded text-slate-500 dark:text-gray-400 hover:text-slate-800 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-gray-900 transition-colors cursor-pointer flex items-center gap-1 text-[11px] font-mono font-medium"
          >
            <Languages className="w-3.5 h-3.5" />
            <span>{lang === 'zh' ? 'EN' : 'ZH'}</span>
          </button>
          
          <button
            onClick={toggleTheme}
            title={theme === 'dark' ? t.themeLight : t.themeDark}
            className="p-1.5 rounded text-slate-500 dark:text-gray-400 hover:text-slate-800 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-gray-900 transition-colors cursor-pointer flex items-center gap-1 text-[11px] font-sans"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="w-3.5 h-3.5 text-amber-400" />
                <span className="font-mono text-[10px]">LIGHT</span>
              </>
            ) : (
              <>
                <Moon className="w-3.5 h-3.5 text-sky-600" />
                <span className="font-mono text-[10px]">DARK</span>
              </>
            )}
          </button>
        </div>

        {/* User Card */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-sky-600 to-indigo-600 flex items-center justify-center text-xs font-bold text-white shadow-inner">
              QM
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-slate-800 dark:text-white truncate font-mono">
                {username}
              </p>
              <p className="text-[10px] text-slate-500 dark:text-gray-500 truncate">
                {t.userRole}
              </p>
            </div>
          </div>
          
          <button
            onClick={onLogout}
            title={t.logout}
            className="p-1.5 rounded text-red-500 hover:text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </aside>
  );
}
