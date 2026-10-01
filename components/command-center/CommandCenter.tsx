'use client';

import React, { useState, useEffect } from 'react';
import {
  Clock,
  Compass,
  CheckCircle2,
  AlertCircle,
  Play,
  ArrowRight,
  Target,
  Flame,
  Droplets,
  Footprints,
  BrainCircuit,
  ShieldAlert
} from 'lucide-react';
import { DailyMission, UserProfile, DisciplineMetrics, Habit } from '@/types';
import { sound } from '@/lib/sound';

interface CommandCenterProps {
  mission: DailyMission;
  profile: UserProfile;
  // New enriched props from page.tsx
  metrics?: DisciplineMetrics;
  habits?: Habit[];
  dayNumber?: number;
  waterGlasses?: number;
  stepCount?: number;
  currentDate?: string;
  onNavigate?: (tab: any) => void;
  onOpenFocus?: () => void;
  onOpenReset?: () => void;
  // Legacy compat
  disciplineScore?: number;
  onNavigateTab?: (tab: any) => void;
  onOpenFocusModal?: () => void;
  onOpenResetModal?: () => void;
}

export const CommandCenter: React.FC<CommandCenterProps> = ({
  mission,
  profile,
  metrics,
  habits = [],
  dayNumber = 1,
  waterGlasses = 0,
  stepCount = 0,
  currentDate = '2026-10-01',
  onNavigate,
  onOpenFocus,
  onOpenReset,
  disciplineScore,
  onNavigateTab,
  onOpenFocusModal,
  onOpenResetModal
}) => {
  // Resolve from either new or legacy props
  const resolvedScore = metrics?.overallScore ?? disciplineScore ?? 0;
  const handleNavigate = onNavigate ?? onNavigateTab ?? (() => {});
  const handleFocus = onOpenFocus ?? onOpenFocusModal ?? (() => {});
  const handleReset = onOpenReset ?? onOpenResetModal ?? (() => {});
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const hours = now.getHours();
  const minutes = now.getMinutes();
  const timeInMinutes = hours * 60 + minutes;

  // Determine current block dynamically based on user routine
  let currentBlock = 'REST / RECOVERY';
  let currentMission = 'Preparing mental focus for next phase';
  let nextBlock = 'Morning Study';
  let targetEndTime = '08:00';

  if (timeInMinutes >= 290 && timeInMinutes < 310) { // 04:50 - 05:10
    currentBlock = '04:50 WAKE UP & HYDRATION';
    currentMission = 'Hydrate 500ml, wash face with cold water, zero phone scrolling.';
    nextBlock = 'Running & Jogging Progression (05:10)';
    targetEndTime = '05:10';
  } else if (timeInMinutes >= 310 && timeInMinutes < 360) { // 05:10 - 06:00
    currentBlock = 'RUN / JOG / MORNING EXERCISE';
    currentMission = 'Week 1 beginner progression: easy jog + walk intervals. Elevate heart rate sustainably.';
    nextBlock = 'Shower & Skincare (06:00)';
    targetEndTime = '06:00';
  } else if (timeInMinutes >= 360 && timeInMinutes < 400) { // 06:00 - 06:40
    currentBlock = 'SHOWER, SKINCARE & CENTERING';
    currentMission = 'Shower with optional cold finish, skincare routine, and 10 mins quiet reflection / prayer.';
    nextBlock = 'Morning Deep Study (06:40)';
    targetEndTime = '06:40';
  } else if (timeInMinutes >= 400 && timeInMinutes < 450) { // 06:40 - 07:30
    currentBlock = 'MORNING STUDY BLOCK';
    currentMission = 'C++ Foundations & OOP encapsulation. Zero interruptions.';
    nextBlock = 'Breakfast / Mess (07:30)';
    targetEndTime = '07:30';
  } else if (timeInMinutes >= 450 && timeInMinutes < 480) { // 07:30 - 08:00
    currentBlock = 'BREAKFAST / MESS REFUEL';
    currentMission = 'High-protein breakfast, hydration, preparing academic materials.';
    nextBlock = 'Deep Study Block: CSE205 Arrays (08:00)';
    targetEndTime = '08:00';
  } else if (timeInMinutes >= 480 && timeInMinutes < 630) { // 08:00 - 10:30
    currentBlock = 'DEEP STUDY BLOCK (DSA & ACADEMICS)';
    currentMission = 'Solve Daily LeetCode (Two Sum / Binary Search) and study CSE205 asymptotic analysis.';
    nextBlock = 'University Classes (11:00)';
    targetEndTime = '10:30';
  } else if (timeInMinutes >= 660 && timeInMinutes < 1050) { // 11:00 - 17:30
    currentBlock = 'UNIVERSITY CLASSES & LABS';
    currentMission = 'Active classroom engagement, lecture note taking (Networks, Cloud, Discrete Math).';
    nextBlock = 'Return to Room & Rest (17:30)';
    targetEndTime = '17:30';
  } else if (timeInMinutes >= 1050 && timeInMinutes < 1080) { // 17:30 - 18:00
    currentBlock = 'POST-CLASS RECOVERY';
    currentMission = 'Wash up, decompress, disconnect from noise, hydrate.';
    nextBlock = 'Evening Study Block (18:00)';
    targetEndTime = '18:00';
  } else if (timeInMinutes >= 1080 && timeInMinutes < 1170) { // 18:00 - 19:30
    currentBlock = 'EVENING STUDY BLOCK';
    currentMission = 'CSE202 C++ Member functions, friend classes, and coding exercises.';
    nextBlock = 'Dinner (19:30)';
    targetEndTime = '19:30';
  } else if (timeInMinutes >= 1170 && timeInMinutes < 1200) { // 19:30 - 20:00
    currentBlock = 'DINNER';
    currentMission = 'Clean nutrition, hydration, avoid overeating.';
    nextBlock = 'Evening Walk (20:00)';
    targetEndTime = '20:00';
  } else if (timeInMinutes >= 1200 && timeInMinutes < 1230) { // 20:00 - 20:30
    currentBlock = 'EVENING WALK & DECOMPRESSION';
    currentMission = 'Step accumulation towards 8,000 steps target. Fresh air, mental reset.';
    nextBlock = 'Family Call (20:30)';
    targetEndTime = '20:30';
  } else if (timeInMinutes >= 1230 && timeInMinutes < 1245) { // 20:30 - 20:45
    currentBlock = 'FAMILY CALL';
    currentMission = '15 minutes connecting with parents/family. Presence and gratitude.';
    nextBlock = 'Night Study & Reading (20:45)';
    targetEndTime = '20:45';
  } else if (timeInMinutes >= 1245 && timeInMinutes < 1305) { // 20:45 - 21:45
    currentBlock = 'NIGHT CODING / READING / DEBRIEF';
    currentMission = 'Read 10 pages of book, complete Night Debrief, write tomorrow\'s first move.';
    nextBlock = 'Sleep Guard Bedtime Target (21:45)';
    targetEndTime = '21:45';
  } else {
    currentBlock = 'DEEP RECOVERY SLEEP WINDOW';
    currentMission = 'Target 7+ hours sleep. Cellular repair and memory consolidation for 04:50 wake-up.';
    nextBlock = '04:50 Wake Up Call';
    targetEndTime = '04:50';
  }

  // Calculate time remaining in block
  const [tHour, tMin] = targetEndTime.split(':').map(Number);
  let targetTotalMin = tHour * 60 + tMin;
  if (targetTotalMin <= timeInMinutes) {
    targetTotalMin += 24 * 60;
  }
  const diffMin = targetTotalMin - timeInMinutes;
  const remHours = Math.floor(diffMin / 60);
  const remMinutes = diffMin % 60;
  const remSeconds = 59 - now.getSeconds();

  const formattedRemaining = `${String(remHours).padStart(2, '0')}:${String(remMinutes).padStart(2, '0')}:${String(remSeconds).padStart(2, '0')}`;

  const top3Actions = [
    { title: 'DSA: Two Sum / Complexity Analysis in C++', tab: 'dsa', category: 'CORE' },
    { title: 'CSE202: C++ OOP Classes & Access Specifiers', tab: 'study', category: 'ACADEMICS' },
    { title: 'Daily Non-Negotiable: Read 10 Pages & Vocab', tab: 'reading', category: 'MIND' }
  ];

  return (
    <div className="space-y-6">
      {/* Tactical HUD Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-mono tracking-widest text-sky-400 uppercase mb-1">
            <Compass className="w-4 h-4 text-sky-400" />
            <span>PRIMARY MISSION CONTROLLER</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white uppercase">
            COMMAND CENTER
          </h1>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => {
              sound.playClick();
              handleReset();
            }}
            className="px-3 py-2 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/30 font-mono font-bold text-xs uppercase tracking-wider transition-all flex items-center gap-1.5 cursor-pointer"
            title="Trigger 7-Step Emergency Reset Protocol"
          >
            <ShieldAlert className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">EMERGENCY RESET</span>
          </button>
          <button
            onClick={() => {
              sound.playClick();
              handleFocus();
            }}
            className="px-4 py-2 rounded-lg bg-sky-500 hover:bg-sky-400 text-slate-950 font-mono font-bold text-xs uppercase tracking-wider transition-all flex items-center gap-2 cursor-pointer shadow-lg shadow-sky-500/20"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span>START FOCUS SESSION</span>
          </button>
        </div>
      </div>

      {/* Hero "WHAT DO I DO RIGHT NOW?" Card */}
      <div className="arc-card p-6 sm:p-8 border-sky-500/30 bg-gradient-to-br from-slate-900/90 via-slate-950/80 to-[#03060d] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-sky-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="flex items-center justify-between mb-4">
          <span className="text-xs font-mono font-bold tracking-widest text-sky-400 uppercase px-2.5 py-1 rounded bg-sky-950/60 border border-sky-500/30">
            WHAT DO I DO RIGHT NOW?
          </span>
          <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
            <Clock className="w-3.5 h-3.5 text-sky-400" />
            <span>CURRENT TIME:</span>
            <span className="text-white font-bold tracking-widest">
              {now.toLocaleTimeString('en-US', { hour12: false })}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
          {/* Main Block Info */}
          <div className="lg:col-span-2 space-y-3">
            <span className="text-xs font-mono uppercase tracking-wider text-slate-400">
              CURRENT BLOCK
            </span>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
              {currentBlock}
            </h2>
            <div className="p-4 rounded-lg bg-black/40 border border-white/5 space-y-2">
              <span className="text-[11px] font-mono tracking-wider text-sky-400 font-semibold uppercase">
                ACTIVE OBJECTIVE:
              </span>
              <p className="text-sm sm:text-base text-slate-200 font-mono leading-relaxed">
                {currentMission}
              </p>
            </div>
          </div>

          {/* Time Remaining & Next */}
          <div className="flex flex-col justify-between p-5 rounded-lg border border-sky-500/20 bg-sky-950/20 space-y-4">
            <div>
              <span className="text-[10px] font-mono tracking-widest text-slate-400 uppercase">
                TIME REMAINING IN BLOCK
              </span>
              <div className="text-3xl sm:text-4xl font-mono font-black text-sky-300 tracking-wider mt-1">
                {formattedRemaining}
              </div>
            </div>

            <div className="pt-3 border-t border-white/10">
              <span className="text-[10px] font-mono tracking-widest text-slate-400 uppercase">
                UPCOMING NEXT
              </span>
              <p className="text-xs sm:text-sm font-mono text-slate-300 font-semibold mt-1">
                {nextBlock}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* TODAY'S TOP 3 NON-NEGOTIABLES */}
      <div className="arc-card p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Target className="w-4 h-4 text-sky-400" />
            <h3 className="font-mono text-sm font-bold tracking-wider text-white uppercase">
              TODAY&apos;S TOP 3 NON-NEGOTIABLES
            </h3>
          </div>
          <span className="text-xs font-mono text-slate-400">EXECUTE BEFORE SLEEP</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {top3Actions.map((action, idx) => (
            <div
              key={idx}
              onClick={() => {
                sound.playClick();
                handleNavigate(action.tab);
              }}
              className="p-4 rounded-lg border border-white/10 bg-slate-900/40 hover:border-sky-500/40 hover:bg-slate-900/80 transition-all cursor-pointer flex flex-col justify-between group"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-mono font-bold text-sky-400">
                  0{idx + 1}
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 text-slate-300">
                  {action.category}
                </span>
              </div>
              <p className="text-sm font-mono text-slate-200 group-hover:text-white transition-colors">
                {action.title}
              </p>
              <div className="flex items-center gap-1.5 text-xs font-mono text-sky-400 mt-4 group-hover:translate-x-1 transition-transform">
                <span>OPEN MODULE</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* QUICK STATUS SNAPSHOT */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="arc-card p-4 flex items-center gap-3.5">
          <div className="p-2.5 rounded-lg bg-sky-950/60 border border-sky-500/30 text-sky-400">
            <BrainCircuit className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs font-mono text-slate-400">DISCIPLINE</div>
            <div className="text-xl font-mono font-bold text-white">{Math.round(resolvedScore)}%</div>
          </div>
        </div>

        <div className="arc-card p-4 flex items-center gap-3.5">
          <div className="p-2.5 rounded-lg bg-amber-950/60 border border-amber-500/30 text-amber-400">
            <Flame className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs font-mono text-slate-400">DAY IN ARC</div>
            <div className="text-xl font-mono font-bold text-white">{String(dayNumber).padStart(2, '0')} / 92</div>
          </div>
        </div>

        <div className="arc-card p-4 flex items-center gap-3.5">
          <div className="p-2.5 rounded-lg bg-cyan-950/60 border border-cyan-500/30 text-cyan-400">
            <Droplets className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs font-mono text-slate-400">HYDRATION</div>
            <div className="text-xl font-mono font-bold text-white">{waterGlasses} / 8 GLASSES</div>
          </div>
        </div>

        <div className="arc-card p-4 flex items-center gap-3.5">
          <div className="p-2.5 rounded-lg bg-emerald-950/60 border border-emerald-500/30 text-emerald-400">
            <Footprints className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs font-mono text-slate-400">STEPS TODAY</div>
            <div className="text-xl font-mono font-bold text-white">{stepCount.toLocaleString()}</div>
          </div>
        </div>
      </div>
    </div>
  );
};
