'use client';

import React, { useState, useEffect } from 'react';
import {
  Clock,
  ShieldAlert,
  Flame,
  Volume2,
  VolumeX,
  Target,
  Settings,
  Sparkles,
  BookOpen
} from 'lucide-react';
import { sound } from '@/lib/sound';

interface TopBarProps {
  dayNumber: number;
  phaseName: string;
  examMode: boolean;
  onToggleExamMode: () => void;
  onOpenResetModal: () => void;
  onOpenFocusModal: () => void;
  onOpenSettingsModal: () => void;
  userName: string;
}

export const TopBar: React.FC<TopBarProps> = ({
  dayNumber,
  phaseName,
  examMode,
  onToggleExamMode,
  onOpenResetModal,
  onOpenFocusModal,
  onOpenSettingsModal,
  userName
}) => {
  const [currentTime, setCurrentTime] = useState<string>('04:50:00');
  const [currentDateStr, setCurrentDateStr] = useState<string>('01 OCT 2026');
  const [soundEnabled, setSoundEnabled] = useState(true);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(
        now.toLocaleTimeString('en-US', {
          hour12: false,
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit'
        })
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const toggleSound = () => {
    setSoundEnabled(!soundEnabled);
    sound.playClick();
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/10 bg-[#030509]/85 backdrop-blur-xl px-4 sm:px-6 py-2.5 flex items-center justify-between">
      {/* Left: Branding & Day HUD */}
      <div className="flex items-center gap-3 sm:gap-6">
        <div className="flex items-center gap-2.5">
          <div className="w-2.5 h-2.5 rounded-full bg-sky-400 cold-pulse" />
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <span className="font-mono font-bold tracking-widest text-xs sm:text-sm text-white">
                WINTER ARC
              </span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-sky-950/70 border border-sky-500/30 text-sky-300 font-semibold">
                DAY {dayNumber.toString().padStart(2, '0')} / 92
              </span>
            </div>
            <span className="text-[10px] font-mono text-slate-400 tracking-wider">
              PHASE I &bull; {phaseName}
            </span>
          </div>
        </div>
      </div>

      {/* Center: Live Clock & Date */}
      <div className="hidden md:flex items-center gap-4 px-4 py-1 rounded-md border border-white/5 bg-slate-900/40">
        <div className="flex items-center gap-1.5 text-xs font-mono text-slate-300">
          <Clock className="w-3.5 h-3.5 text-sky-400" />
          <span className="text-white font-bold tracking-wider">{currentTime}</span>
        </div>
        <div className="h-3 w-[1px] bg-white/10" />
        <span className="text-[11px] font-mono text-slate-400">{currentDateStr}</span>
      </div>

      {/* Right: Tactical Actions */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Exam Mode Toggle */}
        <button
          onClick={() => {
            sound.playClick();
            onToggleExamMode();
          }}
          title={examMode ? "Exam Mode Active: Academics Prioritized" : "Activate Exam Mode"}
          className={`px-2.5 py-1 text-[11px] font-mono rounded border transition-colors flex items-center gap-1.5 cursor-pointer ${
            examMode
              ? 'bg-amber-950/40 border-amber-500/60 text-amber-300 font-semibold'
              : 'bg-slate-900/50 border-white/10 text-slate-400 hover:text-slate-200'
          }`}
        >
          <BookOpen className="w-3 h-3 text-amber-400" />
          <span className="hidden sm:inline">EXAM MODE</span>
          <span className={`w-1.5 h-1.5 rounded-full ${examMode ? 'bg-amber-400' : 'bg-slate-500'}`} />
        </button>

        {/* Focus Mode Launcher */}
        <button
          onClick={() => {
            sound.playClick();
            onOpenFocusModal();
          }}
          className="px-2.5 py-1 text-[11px] font-mono rounded border border-sky-500/30 bg-sky-950/40 hover:bg-sky-900/50 text-sky-300 transition-colors flex items-center gap-1.5 cursor-pointer"
        >
          <Target className="w-3 h-3 text-sky-400" />
          <span className="hidden sm:inline">FOCUS</span>
        </button>

        {/* Emergency Reset Button */}
        <button
          onClick={() => {
            sound.playClick();
            onOpenResetModal();
          }}
          className="px-2.5 py-1 text-[11px] font-mono rounded border border-rose-500/30 bg-rose-950/30 hover:bg-rose-900/40 text-rose-300 transition-colors flex items-center gap-1.5 cursor-pointer"
        >
          <ShieldAlert className="w-3 h-3 text-rose-400" />
          <span className="hidden sm:inline">RESET</span>
        </button>

        {/* Sound Toggle */}
        <button
          onClick={toggleSound}
          className="p-1.5 text-slate-400 hover:text-slate-200 rounded border border-white/5 hover:border-white/20 transition-colors cursor-pointer"
          title={soundEnabled ? "Sound enabled" : "Sound muted"}
        >
          {soundEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5 text-slate-500" />}
        </button>

        {/* Settings Button */}
        <button
          onClick={() => {
            sound.playClick();
            onOpenSettingsModal();
          }}
          className="p-1.5 text-slate-400 hover:text-slate-200 rounded border border-white/5 hover:border-white/20 transition-colors cursor-pointer"
          title="Profile & Settings"
        >
          <Settings className="w-3.5 h-3.5" />
        </button>
      </div>
    </header>
  );
};
