'use client';

import React from 'react';
import { Compass, CheckSquare, Activity, Terminal, BarChart3 } from 'lucide-react';
import { TabKey } from './Sidebar';
import { sound } from '@/lib/sound';

interface MobileNavProps {
  activeTab: TabKey;
  onSelectTab: (tab: TabKey) => void;
}

export const MobileNav: React.FC<MobileNavProps> = ({ activeTab, onSelectTab }) => {
  const tabs = [
    { key: 'command-center' as TabKey, label: 'HOME', icon: Compass },
    { key: 'today' as TabKey, label: 'TODAY', icon: CheckSquare },
    { key: 'habits' as TabKey, label: 'TRACK', icon: Activity },
    { key: 'dsa' as TabKey, label: 'CODE', icon: Terminal },
    { key: 'analytics' as TabKey, label: 'PROGRESS', icon: BarChart3 },
  ];

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#04070d]/95 backdrop-blur-xl border-t border-white/10 px-2 py-1.5 flex items-center justify-around select-none">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.key;
        return (
          <button
            key={tab.key}
            onClick={() => {
              sound.playClick();
              onSelectTab(tab.key);
            }}
            className={`flex flex-col items-center justify-center py-1 px-3 rounded-md transition-colors ${
              isActive ? 'text-sky-400 font-semibold' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Icon className="w-4 h-4 mb-0.5" />
            <span className="text-[10px] font-mono tracking-widest">{tab.label}</span>
          </button>
        );
      })}
    </nav>
  );
};
