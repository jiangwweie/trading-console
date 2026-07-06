import React, { useState } from 'react';
import { ShieldCheck, User, Lock, KeyRound } from 'lucide-react';
import { Lang, Theme } from '../types';
import { translations } from '../i18n';

interface LoginViewProps {
  onLoginSuccess: (username: string) => void;
  lang: Lang;
  setLang: (lang: Lang) => void;
  theme: Theme;
  setTheme: (theme: Theme) => void;
}

export default function LoginView({
  onLoginSuccess,
  lang,
  setLang,
  theme,
  setTheme
}: LoginViewProps) {
  const t = translations[lang];
  const [username, setUsername] = useState('quant_master');
  const [password, setPassword] = useState('••••••••••••');
  const [totp, setTotp] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const toggleLanguage = () => {
    setLang(lang === 'zh' ? 'en' : 'zh');
  };

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Replicate security check delay
    setTimeout(() => {
      if (totp.length === 6 && /^\d+$/.test(totp)) {
        onLoginSuccess(username);
      } else {
        setError(t.loginError);
        setLoading(false);
      }
    }, 1000); // small delay for realistic UX
  };

  return (
    <div className={`min-h-screen flex items-center justify-center px-4 select-none relative overflow-hidden font-sans transition-colors duration-200 ${
      theme === 'dark' ? 'bg-gray-950 text-gray-150' : 'bg-slate-50 text-gray-900'
    }`}>
      {/* Decorative Matrix/Circuit Background element */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(14,165,233,0.15),rgba(0,0,0,0))] pointer-events-none"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-sky-500/5 blur-[120px] rounded-full pointer-events-none"></div>

      {/* Language & Theme Selectors top right */}
      <div className="absolute top-6 right-6 flex gap-2">
        <button
          onClick={toggleLanguage}
          className={`px-2.5 py-1 text-xs rounded border font-mono transition-colors cursor-pointer ${
            theme === 'dark'
              ? 'bg-[#0b101d] border-gray-800 text-gray-400 hover:text-white hover:bg-gray-900'
              : 'bg-white border-gray-200 text-gray-600 hover:text-gray-900 hover:bg-gray-100'
          }`}
        >
          {lang === 'zh' ? 'English' : '中文'}
        </button>
        <button
          onClick={toggleTheme}
          className={`px-2.5 py-1 text-xs rounded border font-sans transition-colors cursor-pointer ${
            theme === 'dark'
              ? 'bg-[#0b101d] border-gray-800 text-yellow-400 hover:bg-gray-900'
              : 'bg-white border-gray-200 text-sky-600 hover:bg-gray-100'
          }`}
        >
          {theme === 'dark' ? 'LIGHT' : 'DARK'}
        </button>
      </div>

      <div className="w-full max-w-md relative">
        {/* Box border and layout */}
        <div className={`border rounded-lg p-8 shadow-2xl backdrop-blur-md transition-colors ${
          theme === 'dark' ? 'bg-[#0b101d] border-gray-800' : 'bg-white border-gray-200'
        }`}>
          
          {/* Header */}
          <div className="flex flex-col items-center mb-8">
            <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-4 shadow-inner ${
              theme === 'dark' ? 'bg-sky-500/10 border border-sky-500/30' : 'bg-sky-500/5 border border-sky-500/20'
            }`}>
              <ShieldCheck className="w-8 h-8 text-sky-400" />
            </div>
            <h1 className={`text-2xl font-bold tracking-tight mb-1.5 font-sans ${
              theme === 'dark' ? 'text-white' : 'text-gray-900'
            }`}>
              {t.loginTitle}
            </h1>
            <p className={`text-xs text-center max-w-xs leading-relaxed font-sans ${
              theme === 'dark' ? 'text-gray-400' : 'text-gray-500'
            }`}>
              {t.subtitle}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Username */}
            <div>
              <label className={`block text-xs font-semibold uppercase tracking-wider mb-2 font-mono ${
                theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
              }`}>
                {t.username}
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-500">
                  <User className="w-4 h-4" />
                </span>
                <input
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className={`w-full pl-10 pr-4 py-2.5 border rounded text-sm focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500/50 transition-all font-mono ${
                    theme === 'dark' ? 'bg-[#070b13] border-gray-800 text-gray-150' : 'bg-gray-50 border-gray-250 text-gray-900'
                  }`}
                  placeholder="e.g. quant_master"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className={`block text-xs font-semibold uppercase tracking-wider mb-2 font-mono ${
                theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
              }`}>
                {t.password}
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-500">
                  <Lock className="w-4 h-4" />
                </span>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={`w-full pl-10 pr-4 py-2.5 border rounded text-sm focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500/50 transition-all font-mono ${
                    theme === 'dark' ? 'bg-[#070b13] border-gray-800 text-gray-150' : 'bg-gray-50 border-gray-250 text-gray-900'
                  }`}
                  placeholder="••••••••••••"
                />
              </div>
            </div>

            {/* TOTP 2FA */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className={`block text-xs font-semibold uppercase tracking-wider font-mono ${
                  theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
                }`}>
                  {t.totpCode}
                </label>
                <span className="text-[10px] text-sky-400 font-mono tracking-wide">
                  Google Authenticator
                </span>
              </div>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-500">
                  <KeyRound className="w-4 h-4" />
                </span>
                <input
                  type="text"
                  maxLength={6}
                  required
                  value={totp}
                  onChange={(e) => setTotp(e.target.value.replace(/\D/g, ''))}
                  className={`w-full pl-10 pr-4 py-2.5 border rounded text-sm tracking-[0.5em] font-mono focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500/50 transition-all placeholder:tracking-normal text-center ${
                    theme === 'dark' ? 'bg-[#070b13] border-gray-800 text-white' : 'bg-gray-50 border-gray-250 text-gray-900 font-bold'
                  }`}
                  placeholder="000000"
                />
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-xs px-3.5 py-2.5 rounded leading-relaxed font-sans animate-pulse">
                {error}
              </div>
            )}

            {/* Tip */}
            <div className={`text-[10px] p-2.5 border rounded font-sans leading-relaxed ${
              theme === 'dark' ? 'text-gray-500 bg-[#070b13] border-gray-900' : 'text-gray-600 bg-slate-50 border-gray-200'
            }`}>
              💡 <span className="font-semibold text-gray-400">Developer Prompt:</span> Enter any 6-digit number (e.g., <span className="font-mono text-sky-400">123456</span>) to authenticate into the mock read-model server.
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 bg-sky-600 hover:bg-sky-500 disabled:bg-sky-800/50 text-white font-medium text-sm rounded shadow-lg shadow-sky-950/40 active:scale-[0.99] transition-all cursor-pointer flex items-center justify-center font-sans"
            >
              {loading ? (
                <div className="flex items-center gap-2">
                  <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  <span>{t.loggingIn}</span>
                </div>
              ) : (
                t.loginBtn
              )}
            </button>
          </form>
        </div>

        {/* Footer */}
        <p className={`text-center text-[10px] mt-6 font-sans ${
          theme === 'dark' ? 'text-gray-650' : 'text-gray-500'
        }`}>
          {t.loginFooter}
        </p>
      </div>
    </div>
  );
}
