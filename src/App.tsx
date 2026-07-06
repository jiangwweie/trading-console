/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import LoginView from './components/LoginView';
import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';
import DashboardView from './components/DashboardView';
import AccountRiskView from './components/AccountRiskView';
import OrderLedgerView from './components/OrderLedgerView';
import StrategyGroupsView from './components/StrategyGroupsView';
import ExceptionsView from './components/ExceptionsView';

import { Lang, Theme } from './types';
import {
  mockSystemStatus,
  mockDashboard,
  mockAccountRisk,
  mockOrderLedger,
  mockStrategyGroups,
  mockExceptionState
} from './mockData';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState('');
  const [activeTab, setActiveTab] = useState('dashboard');
  const [lang, setLang] = useState<Lang>('zh');
  const [theme, setTheme] = useState<Theme>('dark');

  // Shared mock databases which sub-components can write to (to simulate recovery or promotions)
  const [systemStatus, setSystemStatus] = useState(mockSystemStatus);
  const [dashboardState, setDashboardState] = useState(mockDashboard);
  const [accountRiskState, setAccountRiskState] = useState(mockAccountRisk);
  const [orderLedgerState, setOrderLedgerState] = useState(mockOrderLedger);
  const [strategyGroupsState, setStrategyGroupsState] = useState(mockStrategyGroups);
  const [exceptionsState, setExceptionsState] = useState(mockExceptionState);

  // Sync dark class on document element for standard styles if needed
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
      root.classList.remove('light');
    } else {
      root.classList.add('light');
      root.classList.remove('dark');
    }
  }, [theme]);

  // Handle mock global execution toggle in topbar
  const toggleExecutionPermission = () => {
    const nextPermission = systemStatus.executionPermission === 'enabled' ? 'disabled' : 'enabled';
    
    // Update system status
    setSystemStatus(prev => ({
      ...prev,
      executionPermission: nextPermission
    }));

    // Cascade effect: if disabled, active strategies go to not_tradable_policy
    const updatedCards = strategyGroupsState.cards.map((card) => {
      if (nextPermission === 'disabled') {
        return {
          ...card,
          tradeability: 'not_tradable_policy' as const
        };
      } else {
        // Recover original states
        if (card.id === 'BRF2-001') return card; // keep paused
        if (card.id === 'MI-001') return { ...card, tradeability: 'not_tradable_market_wait' as const };
        return { ...card, tradeability: 'tradable_now' as const };
      }
    });

    setStrategyGroupsState(prev => ({
      ...prev,
      cards: updatedCards
    }));
  };

  // Get dynamic unread counts for notifications/sidebar badges
  const badgeCounts = {
    alerts: accountRiskState.riskAlerts.filter(a => a.priority === 'high').length + dashboardState.alerts.length,
    exceptions: exceptionsState.unresolvedCount
  };

  if (!isLoggedIn) {
    return (
      <div className={`min-h-screen ${theme === 'dark' ? 'bg-[#070b13]' : 'bg-slate-50'} transition-colors duration-200`}>
        <LoginView
          lang={lang}
          setLang={setLang}
          theme={theme}
          setTheme={setTheme}
          onLoginSuccess={(user) => {
            setUsername(user);
            setIsLoggedIn(true);
          }}
        />
      </div>
    );
  }

  // Render sub-view
  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <DashboardView
            lang={lang}
            theme={theme}
            state={dashboardState}
            systemStatus={systemStatus}
          />
        );
      case 'risk':
        return (
          <AccountRiskView
            lang={lang}
            theme={theme}
            state={accountRiskState}
          />
        );
      case 'ledger':
        return (
          <OrderLedgerView
            lang={lang}
            theme={theme}
            state={orderLedgerState}
          />
        );
      case 'strategies':
        return (
          <StrategyGroupsView
            lang={lang}
            theme={theme}
            state={strategyGroupsState}
            onUpdateState={setStrategyGroupsState}
          />
        );
      case 'exceptions':
        return (
          <ExceptionsView
            lang={lang}
            theme={theme}
            state={exceptionsState}
            onUpdateState={setExceptionsState}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className={`flex h-screen overflow-hidden ${
      theme === 'dark' ? 'bg-[#070b13] text-gray-150' : 'bg-slate-100 text-gray-900'
    } transition-colors duration-200`}>
      {/* 1. Left Sidebar */}
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        lang={lang}
        setLang={setLang}
        theme={theme}
        setTheme={setTheme}
        username={username}
        onLogout={() => {
          setIsLoggedIn(false);
          setUsername('');
          setActiveTab('dashboard');
        }}
        badgeCounts={badgeCounts}
      />

      {/* 2. Main Workspace Layout */}
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        {/* Top Header */}
        <Topbar
          lang={lang}
          status={systemStatus}
          toggleExecutionPermission={toggleExecutionPermission}
          badgeCounts={badgeCounts}
        />

        {/* Dynamic Content View Area */}
        <main className={`flex-1 overflow-y-auto p-6 focus:outline-none transition-colors duration-200 ${
          theme === 'dark' ? 'bg-[#05070c]' : 'bg-slate-100'
        }`}>
          <div className="max-w-7xl mx-auto space-y-6">
            {renderContent()}
          </div>
        </main>
      </div>
    </div>
  );
}

