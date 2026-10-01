'use client';

import React from 'react';
import {
  Compass,
  CheckSquare,
  Calendar,
  BookOpen,
  Code,
  Terminal,
  Activity,
  Droplet,
  Book,
  Mic,
  Languages,
  Shield,
  Briefcase,
  Globe,
  Cpu,
  BarChart3,
  Moon,
  Trophy,
  Sliders,
  BedDouble
} from 'lucide-react';
import { sound } from '@/lib/sound';

export type TabKey =
  | 'command-center'
  | 'today'
  | 'habits'
  | 'routine'
  | 'study'
  | 'dsa'
  | 'leetcode'
  | 'fitness'
  | 'water-steps'
  | 'reading'
  | 'speaking'
  | 'vocabulary'
  | 'leadership'
  | 'projects'
  | 'news'
  | 'techdrop'
  | 'analytics'
  | 'journal'
  | 'reviews';

interface SidebarProps {
  activeTab: TabKey;
  onSelectTab: (tab: TabKey) => void;
  dayNumber: number;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, onSelectTab, dayNumber }) => {
  const navSections = [
    {
      title: 'COMMAND',
      items: [
        { key: 'command-center' as TabKey, label: 'Command Center', icon: Compass },
        { key: 'today' as TabKey, label: "Today's Mission", icon: CheckSquare },
        { key: 'habits' as TabKey, label: 'Habit Tracker', icon: Calendar },
        { key: 'routine' as TabKey, label: 'Routine & Sleep Guard', icon: BedDouble },
      ]
    },
    {
      title: 'ENGINEERING & DSA',
      items: [
        { key: 'dsa' as TabKey, label: 'DSA & Visualizer', icon: Terminal },
        { key: 'study' as TabKey, label: 'Academics & Syllabi', icon: BookOpen },
        { key: 'leetcode' as TabKey, label: 'LeetCode Dashboard', icon: Code },
        { key: 'projects' as TabKey, label: 'Project War Room', icon: Briefcase },
        { key: 'techdrop' as TabKey, label: 'Tech Drop', icon: Cpu },
      ]
    },
    {
      title: 'BODY & MIND',
      items: [
        { key: 'fitness' as TabKey, label: 'Fitness & Progression', icon: Activity },
        { key: 'water-steps' as TabKey, label: 'Water & Steps', icon: Droplet },
        { key: 'reading' as TabKey, label: 'Books & 10 Pages', icon: Book },
      ]
    },
    {
      title: 'COMMUNICATION & LEADERSHIP',
      items: [
        { key: 'speaking' as TabKey, label: 'Speaking Lab (3 Lng)', icon: Mic },
        { key: 'vocabulary' as TabKey, label: 'Vocabulary Engine', icon: Languages },
        { key: 'leadership' as TabKey, label: 'Leadership & Character', icon: Shield },
        { key: 'news' as TabKey, label: 'World Brief (News)', icon: Globe },
      ]
    },
    {
      title: 'SYNTHESIS',
      items: [
        { key: 'analytics' as TabKey, label: 'Analytics HUD', icon: BarChart3 },
        { key: 'journal' as TabKey, label: 'Night Debrief', icon: Moon },
        { key: 'reviews' as TabKey, label: 'Reviews & Final Report', icon: Trophy },
      ]
    }
  ];

  const handleNavClick = (key: TabKey) => {
    sound.playClick();
    onSelectTab(key);
  };

  return (
    <aside className="hidden lg:flex flex-col w-64 border-r border-white/10 bg-[#04070d]/95 backdrop-blur-xl h-[calc(100vh-49px)] select-none">
      {/* Scrollable navigation items */}
      <div className="flex-1 overflow-y-auto px-3 py-4 space-y-6">
        {navSections.map((section, sIdx) => (
          <div key={sIdx} className="space-y-1">
            <div className="px-3 text-[10px] font-mono tracking-widest text-slate-400 font-semibold uppercase mb-1.5">
              {section.title}
            </div>
            {section.items.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.key;
              return (
                <button
                  key={item.key}
                  onClick={() => handleNavClick(item.key)}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-md text-xs font-mono tracking-wide transition-all cursor-pointer ${
                    isActive
                      ? 'bg-sky-950/60 border border-sky-500/40 text-sky-200 font-medium shadow-[0_0_15px_rgba(56,189,248,0.15)]'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-white/[0.03] border border-transparent'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-sky-400' : 'text-slate-500'}`} />
                  <span className="truncate">{item.label}</span>
                </button>
              );
            })}
          </div>
        ))}
      </div>

      {/* Footer Branding */}
      <div className="p-3 border-t border-white/5 bg-black/20 text-center">
        <p className="text-[10px] font-mono text-slate-400 uppercase tracking-widest">
          DISCIPLINE &gt; MOTIVATION
        </p>
      </div>
    </aside>
  );
};
