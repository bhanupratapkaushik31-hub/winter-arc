'use client';

import React, { useState } from 'react';
import {
  Calendar,
  Flame,
  CheckCircle2,
  Circle,
  TrendingUp,
  Shield,
  RotateCcw,
  Sparkles,
  Info
} from 'lucide-react';
import { Habit } from '@/types';
import { sound } from '@/lib/sound';

interface HabitTrackerViewProps {
  habits: Habit[];
  onUpdateHabits: (habits: Habit[]) => void;
  currentDateStr?: string;
  currentDate?: string;
  dayNumber?: number;
}

export const HabitTrackerView: React.FC<HabitTrackerViewProps> = ({
  habits,
  onUpdateHabits,
  currentDateStr,
  currentDate,
  dayNumber = 1
}) => {
  const activeDate = currentDate || currentDateStr || '2026-10-01';
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [showRecoveryModal, setShowRecoveryModal] = useState(false);

  // Generate all 92 calendar days from 2026-10-01 to 2026-12-31
  const daysList: string[] = [];
  const start = new Date('2026-10-01');
  for (let i = 0; i < 92; i++) {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    daysList.push(d.toISOString().split('T')[0]);
  }

  const handleToggleHabitDay = (habitId: string, date: string) => {
    sound.playClick();
    const updated = habits.map(h => {
      if (h.id === habitId) {
        const isDone = !!h.history[date];
        const newHistory = { ...h.history };
        if (isDone) {
          delete newHistory[date];
        } else {
          newHistory[date] = true;
          sound.playComplete();
        }

        const newStreak = isDone ? Math.max(0, h.streak - 1) : h.streak + 1;
        const newBest = Math.max(h.bestStreak, newStreak);

        return {
          ...h,
          history: newHistory,
          streak: newStreak,
          bestStreak: newBest
        };
      }
      return h;
    });

    onUpdateHabits(updated);
  };

  const categories = [
    { key: 'all', label: 'ALL HABITS' },
    { key: 'routine', label: 'ROUTINE' },
    { key: 'fitness', label: 'FITNESS' },
    { key: 'study', label: 'STUDY' },
    { key: 'coding', label: 'CODING' },
    { key: 'knowledge', label: 'KNOWLEDGE' },
    { key: 'health', label: 'HEALTH' },
    { key: 'reflection', label: 'CHARACTER' },
  ];

  const filteredHabits = selectedCategory === 'all'
    ? habits
    : habits.filter(h => h.category === selectedCategory);

  return (
    <div className="space-y-6">
      {/* Header and Streak HUD */}
      <div className="arc-card p-6 border-sky-500/20 bg-gradient-to-r from-slate-900 via-slate-950 to-[#03060d]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-sky-400 uppercase tracking-widest mb-1">
              <Calendar className="w-4 h-4 text-sky-400" />
              <span>92-DAY UNBROKEN CONSISTENCY MATRIX</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white uppercase">
              HABIT OPERATING SYSTEM
            </h1>
            <p className="text-xs font-mono text-slate-400 mt-1">
              Process &gt; Mood. Small daily promises kept without spectators.
            </p>
          </div>

          <div className="flex items-center gap-3">
            {/* Return to the Arc Recovery Button */}
            <button
              onClick={() => {
                sound.playClick();
                setShowRecoveryModal(true);
              }}
              className="px-3 py-2 rounded-lg bg-slate-900 border border-sky-500/30 text-sky-300 hover:bg-sky-950 text-xs font-mono font-bold tracking-wider transition-all flex items-center gap-2 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5 text-sky-400" />
              <span>RETURN TO THE ARC</span>
            </button>
          </div>
        </div>

        {/* 92-Day Aggregate Contribution Heatmap */}
        <div className="mt-6 pt-6 border-t border-white/10">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-mono text-slate-300 uppercase tracking-wider font-semibold">
              92-DAY ARC COMPLETION HEATMAP (OCT 1 &rarr; DEC 31)
            </span>
            <div className="flex items-center gap-1.5 text-[10px] font-mono text-slate-400">
              <span>Less</span>
              <span className="w-2.5 h-2.5 rounded-sm bg-slate-900 border border-white/5" />
              <span className="w-2.5 h-2.5 rounded-sm bg-sky-950 border border-sky-800" />
              <span className="w-2.5 h-2.5 rounded-sm bg-sky-700" />
              <span className="w-2.5 h-2.5 rounded-sm bg-sky-400" />
              <span>More</span>
            </div>
          </div>

          {/* Grid of 92 Days */}
          <div className="grid grid-flow-col grid-rows-7 gap-1.5 overflow-x-auto py-2">
            {daysList.map((dayStr, idx) => {
              // Count completed habits for this day
              const completedCount = habits.filter(h => !!h.history[dayStr]).length;
              const ratio = completedCount / habits.length;
              let bg = 'bg-slate-900/60 border border-white/5';
              if (dayStr === currentDateStr) {
                bg = 'bg-sky-500/40 border border-sky-400 cold-pulse';
              } else if (ratio > 0.6) {
                bg = 'bg-sky-400';
              } else if (ratio > 0.3) {
                bg = 'bg-sky-700';
              } else if (ratio > 0) {
                bg = 'bg-sky-950 border border-sky-800/40';
              }

              return (
                <div
                  key={dayStr}
                  title={`Day ${idx + 1} (${dayStr}): ${completedCount}/${habits.length} habits done`}
                  className={`w-3.5 h-3.5 rounded-sm transition-all hover:scale-125 cursor-pointer ${bg}`}
                />
              );
            })}
          </div>
          <div className="flex justify-between text-[10px] font-mono text-slate-400 mt-1">
            <span>OCT 01 (DAY 01)</span>
            <span>NOV 15 (DAY 46)</span>
            <span>DEC 31 (DAY 92)</span>
          </div>
        </div>
      </div>

      {/* Category Filter */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
        {categories.map(cat => (
          <button
            key={cat.key}
            onClick={() => {
              sound.playClick();
              setSelectedCategory(cat.key);
            }}
            className={`px-3 py-1.5 rounded-md text-xs font-mono tracking-wider transition-all whitespace-nowrap cursor-pointer ${
              selectedCategory === cat.key
                ? 'bg-sky-950/80 border border-sky-400/50 text-sky-300 font-semibold'
                : 'bg-slate-900/40 border border-white/5 text-slate-400 hover:text-slate-200'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Habits List */}
      <div className="arc-card p-6 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-mono">
            <thead>
              <tr className="border-b border-white/10 text-slate-400">
                <th className="py-3 px-3">HABIT PROTOCOL</th>
                <th className="py-3 px-3">CATEGORY</th>
                <th className="py-3 px-3 text-center">TODAY (DAY {String(dayNumber).padStart(2, '0')})</th>
                <th className="py-3 px-3 text-center">STREAK</th>
                <th className="py-3 px-3 text-center">BEST</th>
                <th className="py-3 px-3 text-right">CONSISTENCY</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filteredHabits.map((habit) => {
                const isDoneToday = !!habit.history[activeDate];
                const daysRecorded = Object.keys(habit.history).length;
                const consistencyPct = Math.round((daysRecorded / 1) * 100);

                return (
                  <tr key={habit.id} className="hover:bg-white/[0.02] transition-colors">
                    <td className="py-3 px-3">
                      <span className="font-semibold text-white">{habit.name}</span>
                    </td>
                    <td className="py-3 px-3">
                      <span className="text-[10px] px-2 py-0.5 rounded bg-white/5 text-slate-300 uppercase">
                        {habit.category}
                      </span>
                    </td>
                    <td className="py-3 px-3 text-center">
                      <button
                        onClick={() => handleToggleHabitDay(habit.id, activeDate)}
                        className="inline-flex items-center justify-center cursor-pointer p-1"
                      >
                        {isDoneToday ? (
                          <CheckCircle2 className="w-5 h-5 text-sky-400 fill-sky-950/40" />
                        ) : (
                          <Circle className="w-5 h-5 text-slate-600 hover:text-slate-400" />
                        )}
                      </button>
                    </td>
                    <td className="py-3 px-3 text-center">
                      <div className="inline-flex items-center gap-1 font-bold text-amber-300">
                        <Flame className="w-3.5 h-3.5" />
                        <span>{habit.streak}d</span>
                      </div>
                    </td>
                    <td className="py-3 px-3 text-center text-slate-400">
                      {habit.bestStreak}d
                    </td>
                    <td className="py-3 px-3 text-right">
                      <span className="text-slate-300 font-semibold">{consistencyPct}%</span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* RECOVERY PROTOCOL MODAL */}
      {showRecoveryModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="arc-card max-w-lg w-full p-6 border-sky-500/40 bg-slate-950 space-y-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex items-center gap-2 text-sky-400">
                <RotateCcw className="w-5 h-5" />
                <h3 className="font-mono text-base font-bold uppercase tracking-wider text-white">
                  RETURN TO THE ARC PROTOCOL
                </h3>
              </div>
              <button
                onClick={() => setShowRecoveryModal(false)}
                className="text-slate-400 hover:text-white font-mono text-sm cursor-pointer"
              >
                &times;
              </button>
            </div>

            <div className="space-y-3 font-mono text-xs text-slate-300">
              <div className="p-3 rounded bg-amber-950/30 border border-amber-500/30 text-amber-200">
                <p className="font-bold tracking-wider">
                  DAY LOST. NOT THE MISSION.
                </p>
                <p className="mt-1 text-[11px] text-amber-300/80">
                  &ldquo;One bad day does not define the arc. Return tomorrow.&rdquo;
                </p>
              </div>

              <p className="text-slate-400">
                Never allow a single missed day or imperfect routine to trigger nihilistic abandonment. Follow the 5-step recovery sequence:
              </p>

              <ol className="list-decimal list-inside space-y-2 text-slate-200 pl-1">
                <li><strong className="text-white">Accept the miss:</strong> Acknowledge the slip without shame or emotional drama.</li>
                <li><strong className="text-white">Identify the failure mode:</strong> Fatigue? Distraction? Lack of planning?</li>
                <li><strong className="text-white">Execute one micro-action now:</strong> Drink water, do 10 pushups, or read 2 pages.</li>
                <li><strong className="text-white">Set the 04:50 alarm:</strong> Lay out tomorrow&apos;s clothes and books tonight.</li>
                <li><strong className="text-white">Resume seamlessly:</strong> Do not attempt to &ldquo;overcompensate&rdquo;; simply execute the standard day.</li>
              </ol>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                onClick={() => {
                  sound.playClick();
                  setShowRecoveryModal(false);
                }}
                className="px-4 py-2 rounded bg-sky-500 hover:bg-sky-400 text-slate-950 font-mono font-bold text-xs uppercase cursor-pointer"
              >
                ACKNOWLEDGED &bull; RE-ENGAGE
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
