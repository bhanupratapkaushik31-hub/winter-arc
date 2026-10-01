'use client';

import React, { useState } from 'react';
import {
  CheckSquare,
  Clock,
  CheckCircle2,
  Circle,
  XCircle,
  PlayCircle,
  MessageSquare,
  Sparkles,
  Award,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { DailyMission, DailyTask, TaskStatus } from '@/types';
import { sound } from '@/lib/sound';
import confetti from 'canvas-confetti';

interface DailyMissionViewProps {
  mission: DailyMission;
  onUpdateMission: (updated: DailyMission) => void;
  dayNumber?: number;
}

export const DailyMissionView: React.FC<DailyMissionViewProps> = ({
  mission,
  onUpdateMission,
  dayNumber = 1
}) => {
  const [activeCategoryFilter, setActiveCategoryFilter] = useState<string>('all');
  const [expandedTaskId, setExpandedTaskId] = useState<string | null>(null);

  const categories = [
    { key: 'all', label: 'ALL PROTOCOLS' },
    { key: 'morning', label: 'MORNING' },
    { key: 'academics', label: 'ACADEMICS' },
    { key: 'personal', label: 'PERSONAL DEV' },
    { key: 'health', label: 'HEALTH' },
    { key: 'knowledge', label: 'KNOWLEDGE' },
    { key: 'night', label: 'NIGHT' },
  ];

  const handleStatusChange = (taskId: string, newStatus: TaskStatus) => {
    sound.playClick();
    if (newStatus === 'completed') {
      sound.playComplete();
    }

    const updatedTasks = mission.tasks.map(t => {
      if (t.id === taskId) {
        return { ...t, status: newStatus };
      }
      return t;
    });

    const completed = updatedTasks.filter(t => t.status === 'completed').length;
    const isComplete = completed === updatedTasks.length;

    if (isComplete && !mission.isComplete) {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    }

    onUpdateMission({
      ...mission,
      tasks: updatedTasks,
      completedCount: completed,
      isComplete
    });
  };

  const handleNotesChange = (taskId: string, notes: string) => {
    const updatedTasks = mission.tasks.map(t => {
      if (t.id === taskId) {
        return { ...t, notes };
      }
      return t;
    });
    onUpdateMission({
      ...mission,
      tasks: updatedTasks
    });
  };

  const filteredTasks = activeCategoryFilter === 'all'
    ? mission.tasks
    : mission.tasks.filter(t => t.category === activeCategoryFilter);

  const completedPct = Math.round((mission.completedCount / mission.totalCount) * 100);

  return (
    <div className="space-y-6">
      {/* Header and Hero Mission Tracker */}
      <div className="arc-card p-6 border-sky-500/20 bg-gradient-to-r from-slate-900 via-slate-950 to-[#03060d]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-sky-400 uppercase tracking-widest mb-1">
              <CheckSquare className="w-4 h-4 text-sky-400" />
              <span>DAY {mission.dayNumber.toString().padStart(2, '0')} PROTOCOL &bull; 01 OCT 2026</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white uppercase">
              {mission.theme}
            </h1>
            <p className="text-xs font-mono text-slate-400 mt-1">
              Execute each block with cold precision. No negotiations with fatigue.
            </p>
          </div>

          <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center p-3 rounded-lg border border-white/10 bg-black/40 min-w-[140px]">
            <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest">
              COMPLETION RATE
            </span>
            <div className="text-2xl sm:text-3xl font-mono font-bold text-sky-300">
              {completedPct}%
            </div>
            <span className="text-[10px] font-mono text-slate-400">
              {mission.completedCount} / {mission.totalCount} TASKS
            </span>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-slate-950 rounded-full h-2 mt-6 border border-white/5 overflow-hidden">
          <div
            className="bg-gradient-to-r from-sky-500 to-blue-500 h-2 rounded-full transition-all duration-500 shadow-[0_0_12px_rgba(56,189,248,0.5)]"
            style={{ width: `${completedPct}%` }}
          />
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
        {categories.map(cat => (
          <button
            key={cat.key}
            onClick={() => {
              sound.playClick();
              setActiveCategoryFilter(cat.key);
            }}
            className={`px-3 py-1.5 rounded-md text-xs font-mono tracking-wider transition-all whitespace-nowrap cursor-pointer ${
              activeCategoryFilter === cat.key
                ? 'bg-sky-950/80 border border-sky-400/50 text-sky-300 font-semibold shadow-[0_0_10px_rgba(56,189,248,0.2)]'
                : 'bg-slate-900/40 border border-white/5 text-slate-400 hover:text-slate-200'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Task List */}
      <div className="space-y-3">
        {filteredTasks.map(task => {
          const isExpanded = expandedTaskId === task.id;
          return (
            <div
              key={task.id}
              className={`arc-card p-4 transition-all ${
                task.status === 'completed'
                  ? 'border-emerald-500/20 bg-emerald-950/[0.08]'
                  : task.status === 'in_progress'
                  ? 'border-sky-500/30 bg-sky-950/[0.08]'
                  : task.status === 'skipped'
                  ? 'border-rose-500/20 bg-rose-950/[0.05]'
                  : 'hover:border-white/20'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-start gap-3">
                  {/* Status Indicator Button */}
                  <button
                    onClick={() => {
                      const nextStatus: TaskStatus =
                        task.status === 'not_started' ? 'completed' :
                        task.status === 'completed' ? 'not_started' : 'completed';
                      handleStatusChange(task.id, nextStatus);
                    }}
                    className="mt-0.5 cursor-pointer text-slate-400 hover:text-white transition-colors"
                  >
                    {task.status === 'completed' && (
                      <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                    )}
                    {task.status === 'in_progress' && (
                      <PlayCircle className="w-5 h-5 text-sky-400" />
                    )}
                    {task.status === 'skipped' && (
                      <XCircle className="w-5 h-5 text-rose-400" />
                    )}
                    {task.status === 'not_started' && (
                      <Circle className="w-5 h-5 text-slate-500" />
                    )}
                  </button>

                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className={`text-sm font-mono font-medium ${
                        task.status === 'completed' ? 'text-slate-300 line-through opacity-75' : 'text-white'
                      }`}>
                        {task.title}
                      </span>
                      {task.timeSlot && (
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 text-slate-400">
                          {task.timeSlot}
                        </span>
                      )}
                      <span className="text-[10px] font-mono px-1.5 py-0.5 rounded border border-white/5 text-sky-400">
                        +{task.xp} XP
                      </span>
                    </div>

                    {task.notes && (
                      <p className="text-xs font-mono text-slate-400 mt-1 italic">
                        &ldquo;{task.notes}&rdquo;
                      </p>
                    )}
                  </div>
                </div>

                {/* Tactical Status Controls */}
                <div className="flex items-center gap-1.5 sm:self-center">
                  <button
                    onClick={() => handleStatusChange(task.id, 'not_started')}
                    title="Not Started"
                    className={`px-2 py-1 text-[10px] font-mono rounded cursor-pointer ${
                      task.status === 'not_started'
                        ? 'bg-slate-800 text-white font-bold'
                        : 'text-slate-500 hover:text-slate-300'
                    }`}
                  >
                    RESET
                  </button>
                  <button
                    onClick={() => handleStatusChange(task.id, 'in_progress')}
                    title="In Progress"
                    className={`px-2 py-1 text-[10px] font-mono rounded cursor-pointer ${
                      task.status === 'in_progress'
                        ? 'bg-sky-950 border border-sky-500/40 text-sky-300 font-bold'
                        : 'text-slate-500 hover:text-slate-300'
                    }`}
                  >
                    ACTIVE
                  </button>
                  <button
                    onClick={() => handleStatusChange(task.id, 'completed')}
                    title="Completed"
                    className={`px-2 py-1 text-[10px] font-mono rounded cursor-pointer ${
                      task.status === 'completed'
                        ? 'bg-emerald-950 border border-emerald-500/40 text-emerald-300 font-bold'
                        : 'text-slate-500 hover:text-slate-300'
                    }`}
                  >
                    DONE
                  </button>
                  <button
                    onClick={() => handleStatusChange(task.id, 'skipped')}
                    title="Skipped"
                    className={`px-2 py-1 text-[10px] font-mono rounded cursor-pointer ${
                      task.status === 'skipped'
                        ? 'bg-rose-950 border border-rose-500/40 text-rose-300 font-bold'
                        : 'text-slate-500 hover:text-slate-300'
                    }`}
                  >
                    SKIP
                  </button>

                  <button
                    onClick={() => setExpandedTaskId(isExpanded ? null : task.id)}
                    className="p-1 text-slate-500 hover:text-slate-300 transition-colors ml-1 cursor-pointer"
                    title="Add Notes"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Collapsible Notes Box */}
              {isExpanded && (
                <div className="mt-3 pt-3 border-t border-white/5 flex gap-2">
                  <input
                    type="text"
                    defaultValue={task.notes || ''}
                    placeholder="Add tactical notes / execution log..."
                    onBlur={(e) => handleNotesChange(task.id, e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        handleNotesChange(task.id, (e.target as HTMLInputElement).value);
                        setExpandedTaskId(null);
                      }
                    }}
                    className="flex-1 bg-black/40 border border-white/10 rounded px-3 py-1.5 text-xs font-mono text-slate-200 placeholder-slate-600 focus:outline-none focus:border-sky-500/50"
                  />
                  <button
                    onClick={() => setExpandedTaskId(null)}
                    className="px-3 py-1 rounded bg-slate-800 text-xs font-mono text-slate-300 hover:bg-slate-700 cursor-pointer"
                  >
                    Save
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
