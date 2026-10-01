'use client';

import React, { useState } from 'react';
import {
  Shield,
  CheckCircle2,
  Heart,
  MessageSquare,
  Award,
  Sparkles,
  BookOpen
} from 'lucide-react';
import { LeadershipTask } from '@/types';
import { LEADERSHIP_TASKS } from '@/data/leadership';
import { sound } from '@/lib/sound';

interface LeadershipLabViewProps {
  dayNumber?: number;
  currentDate?: string;
}

export const LeadershipLabView: React.FC<LeadershipLabViewProps> = ({
  dayNumber = 1,
  currentDate = '2026-10-01'
}) => {
  const [tasks, setTasks] = useState<LeadershipTask[]>(LEADERSHIP_TASKS);
  const [userReflection, setUserReflection] = useState('');
  const [activeTaskIdx, setActiveTaskIdx] = useState(0);

  const activeTask = tasks[activeTaskIdx] || tasks[0];

  const handleToggleTaskComplete = (taskId: string) => {
    sound.playComplete();
    const updated = tasks.map(t => {
      if (t.id === taskId) {
        return { ...t, completed: !t.completed, userReflection };
      }
      return t;
    });
    setTasks(updated);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="arc-card p-6 border-sky-500/20 bg-gradient-to-r from-slate-900 via-slate-950 to-[#03060d]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-sky-400 uppercase tracking-widest mb-1">
              <Shield className="w-4 h-4 text-sky-400" />
              <span>CHARACTER MATRIX &bull; TRUE MASCULINE LEADERSHIP</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white uppercase">
              LEADERSHIP &amp; CHARACTER LAB
            </h1>
            <p className="text-xs font-mono text-slate-400 mt-1">
              Strength is self-governance. Real leadership is defined by respect, accountability, and emotional mastery.
            </p>
          </div>
        </div>

        {/* Core Foundational Principle Box */}
        <div className="mt-4 p-4 rounded-lg bg-sky-950/20 border border-sky-500/30 flex items-center gap-3">
          <Heart className="w-5 h-5 text-sky-400 shrink-0" />
          <div className="font-mono text-xs text-sky-200">
            <span className="font-bold text-white uppercase tracking-wider block">THE TIMELESS CODE:</span>
            &ldquo;Respect everyone. Control yourself. Keep your word.&rdquo;
          </div>
        </div>
      </div>

      {/* TODAY'S ACTIVE LEADERSHIP TASK CARD */}
      <div className="arc-card p-6 border-sky-500/30 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
          <div>
            <span className="text-xs font-mono text-sky-400 uppercase font-semibold">
              DAY 0{activeTask.dayNumber} DIRECTIVE &bull; CHARACTER FORMATION
            </span>
            <h2 className="text-xl sm:text-2xl font-mono font-black text-white mt-1">
              {activeTask.title}
            </h2>
          </div>

          <button
            onClick={() => handleToggleTaskComplete(activeTask.id)}
            className={`px-4 py-2 rounded-lg font-mono text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-2 cursor-pointer ${
              activeTask.completed
                ? 'bg-emerald-600 text-white'
                : 'bg-slate-900 border border-sky-500/40 text-sky-300 hover:bg-sky-950'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{activeTask.completed ? 'ACTION COMPLETED' : 'VERIFY EXECUTION'}</span>
          </button>
        </div>

        {/* Description & Action Step */}
        <div className="space-y-4">
          <div className="p-4 rounded-lg bg-black/40 border border-white/5 space-y-2">
            <span className="text-[11px] font-mono tracking-widest text-slate-400 uppercase">
              PHILOSOPHICAL GROUNDING:
            </span>
            <p className="text-sm font-mono text-slate-200 leading-relaxed">
              {activeTask.description}
            </p>
          </div>

          <div className="p-4 rounded-lg bg-sky-950/20 border border-sky-500/20 space-y-2">
            <span className="text-[11px] font-mono tracking-widest text-sky-400 uppercase font-bold">
              TODAY&apos;S PHYSICAL ACTION STEP:
            </span>
            <p className="text-sm font-mono text-sky-100 font-semibold leading-relaxed">
              {activeTask.actionStep}
            </p>
          </div>
        </div>

        {/* Reflection Box */}
        <div className="space-y-2">
          <label className="text-xs font-mono text-slate-400 uppercase font-bold block">
            NIGHT REFLECTION PROMPT:
          </label>
          <p className="text-xs font-mono text-slate-300 italic mb-2">
            &ldquo;{activeTask.reflectionPrompt}&rdquo;
          </p>
          <textarea
            rows={3}
            value={userReflection}
            onChange={(e) => setUserReflection(e.target.value)}
            placeholder="Record your honest reflection here before sleep..."
            className="w-full bg-black/60 border border-white/10 rounded-lg p-3 text-xs font-mono text-white focus:outline-none focus:border-sky-500"
          />
        </div>
      </div>
    </div>
  );
};
