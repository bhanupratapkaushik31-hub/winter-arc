'use client';

import React, { useState } from 'react';
import {
  Code,
  Flame,
  CheckCircle2,
  Plus,
  ExternalLink,
  Cpu,
  Layers,
  Sparkles
} from 'lucide-react';
import { LeetCodeStats } from '@/types';
import { sound } from '@/lib/sound';

interface LeetCodeDashboardProps {
  stats: LeetCodeStats;
  onUpdateStats: (stats: LeetCodeStats) => void;
  currentDate?: string;
  dayNumber?: number;
}

export const LeetCodeDashboard: React.FC<LeetCodeDashboardProps> = ({
  stats,
  onUpdateStats,
  currentDate = '2026-10-01',
  dayNumber = 1
}) => {
  const [showLogModal, setShowLogModal] = useState(false);
  const [probNumber, setProbNumber] = useState('');
  const [probTitle, setProbTitle] = useState('');
  const [probDifficulty, setProbDifficulty] = useState<'Easy' | 'Medium' | 'Hard'>('Easy');
  const [probTopic, setProbTopic] = useState('Arrays');
  const [probNotes, setProbNotes] = useState('Solved independently in C++ without AI copy-paste.');

  const TOPIC_LIST = [
    'Arrays', 'Strings', 'Hashing', 'Two Pointers', 'Sliding Window',
    'Stack', 'Queue', 'Linked List', 'Binary Search', 'Trees',
    'BST', 'Heap', 'Graphs', 'Recursion', 'Backtracking', 'Dynamic Programming'
  ];

  const handleAddProblem = (e: React.FormEvent) => {
    e.preventDefault();
    sound.playComplete();

    const num = parseInt(probNumber, 10) || 1;
    const newCounts = { ...stats.topicCounts };
    newCounts[probTopic] = (newCounts[probTopic] || 0) + 1;

    const newLogs = [
      {
        id: `lc-${Date.now()}`,
        number: num,
        title: probTitle || `Problem #${num}`,
        difficulty: probDifficulty,
        topic: probTopic,
        date: '2026-10-01',
        aiAssistance: 'none' as const,
        notes: probNotes
      },
      ...stats.problemLogs
    ];

    const updated: LeetCodeStats = {
      ...stats,
      totalSolved: stats.totalSolved + 1,
      easy: probDifficulty === 'Easy' ? stats.easy + 1 : stats.easy,
      medium: probDifficulty === 'Medium' ? stats.medium + 1 : stats.medium,
      hard: probDifficulty === 'Hard' ? stats.hard + 1 : stats.hard,
      topicCounts: newCounts,
      problemLogs: newLogs
    };

    onUpdateStats(updated);
    setShowLogModal(false);
    setProbNumber('');
    setProbTitle('');
  };

  return (
    <div className="space-y-6">
      {/* Header & Hero Stats */}
      <div className="arc-card p-6 border-sky-500/20 bg-gradient-to-r from-slate-900 via-slate-950 to-[#03060d]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-sky-400 uppercase tracking-widest mb-1">
              <Code className="w-4 h-4 text-sky-400" />
              <span>ALGORITHMIC VERIFICATION &bull; REPUTATION ENGINE</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white uppercase">
              LEETCODE COMMAND HUD
            </h1>
            <p className="text-xs font-mono text-slate-400 mt-1">
              Independent problem solving in C++. Zero LLM solution plagiarism.
            </p>
          </div>

          <button
            onClick={() => {
              sound.playClick();
              setShowLogModal(true);
            }}
            className="px-4 py-2 rounded-lg bg-sky-500 hover:bg-sky-400 text-slate-950 font-mono font-bold text-xs uppercase tracking-wider transition-all flex items-center gap-1.5 cursor-pointer shadow-lg shadow-sky-500/20"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>RECORD SOLVED PROBLEM</span>
          </button>
        </div>

        {/* Aggregate Stats Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6">
          <div className="p-4 rounded-lg bg-black/40 border border-white/5">
            <span className="text-[10px] font-mono text-slate-400 uppercase">TOTAL SOLVED</span>
            <div className="text-3xl font-mono font-black text-white mt-1">{stats.totalSolved}</div>
          </div>
          <div className="p-4 rounded-lg bg-black/40 border border-emerald-500/20">
            <span className="text-[10px] font-mono text-emerald-400 uppercase">EASY</span>
            <div className="text-3xl font-mono font-black text-emerald-300 mt-1">{stats.easy}</div>
          </div>
          <div className="p-4 rounded-lg bg-black/40 border border-amber-500/20">
            <span className="text-[10px] font-mono text-amber-400 uppercase">MEDIUM</span>
            <div className="text-3xl font-mono font-black text-amber-300 mt-1">{stats.medium}</div>
          </div>
          <div className="p-4 rounded-lg bg-black/40 border border-rose-500/20">
            <span className="text-[10px] font-mono text-rose-400 uppercase">HARD</span>
            <div className="text-3xl font-mono font-black text-rose-300 mt-1">{stats.hard}</div>
          </div>
        </div>
      </div>

      {/* TOPIC HEATMAP (16 TOPICS) */}
      <div className="arc-card p-6">
        <h3 className="text-sm font-mono font-bold tracking-wider text-white uppercase mb-4">
          TOPIC PROFICIENCY HEATMAP (16 CORE CATEGORIES)
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {TOPIC_LIST.map((topicName) => {
            const count = stats.topicCounts[topicName] || 0;
            return (
              <div
                key={topicName}
                className={`p-3 rounded-lg border text-xs font-mono flex items-center justify-between transition-colors ${
                  count > 0
                    ? 'border-sky-500/40 bg-sky-950/20 text-white'
                    : 'border-white/5 bg-slate-900/30 text-slate-500'
                }`}
              >
                <span>{topicName}</span>
                <span className={`px-2 py-0.5 rounded text-[11px] font-bold ${
                  count > 0 ? 'bg-sky-500 text-slate-950' : 'bg-white/5 text-slate-500'
                }`}>
                  {count}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* LOGGED PROBLEMS TABLE */}
      <div className="arc-card p-6">
        <h3 className="text-sm font-mono font-bold tracking-wider text-white uppercase mb-4">
          VERIFIED PROBLEM LOGS
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-mono">
            <thead>
              <tr className="border-b border-white/10 text-slate-400">
                <th className="py-2.5 px-3">#</th>
                <th className="py-2.5 px-3">TITLE</th>
                <th className="py-2.5 px-3">DIFFICULTY</th>
                <th className="py-2.5 px-3">TOPIC</th>
                <th className="py-2.5 px-3">AI ASSISTANCE</th>
                <th className="py-2.5 px-3">NOTES</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {stats.problemLogs.map((p) => (
                <tr key={p.id} className="hover:bg-white/[0.02]">
                  <td className="py-3 px-3 text-sky-400 font-bold">#{p.number}</td>
                  <td className="py-3 px-3 font-semibold text-white">{p.title}</td>
                  <td className="py-3 px-3">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      p.difficulty === 'Easy' ? 'bg-emerald-950 text-emerald-300' :
                      p.difficulty === 'Medium' ? 'bg-amber-950 text-amber-300' :
                      'bg-rose-950 text-rose-300'
                    }`}>
                      {p.difficulty}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-slate-300">{p.topic}</td>
                  <td className="py-3 px-3">
                    <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-950/60 text-emerald-300 border border-emerald-500/30 uppercase">
                      {p.aiAssistance.replace('_', ' ')}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-slate-400 max-w-xs truncate">{p.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* MANUAL LOG MODAL */}
      {showLogModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <form onSubmit={handleAddProblem} className="arc-card max-w-md w-full p-6 border-sky-500/40 bg-slate-950 space-y-4">
            <div className="border-b border-white/10 pb-3">
              <h3 className="text-base font-mono font-bold text-white uppercase">
                RECORD INDEPENDENT PROBLEM SOLVED
              </h3>
            </div>

            <div className="space-y-3 font-mono text-xs">
              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="text-slate-400 block mb-1">NUMBER</label>
                  <input
                    type="number"
                    required
                    placeholder="704"
                    value={probNumber}
                    onChange={(e) => setProbNumber(e.target.value)}
                    className="w-full bg-slate-900 border border-white/10 rounded px-2.5 py-1.5 text-white"
                  />
                </div>
                <div className="col-span-2">
                  <label className="text-slate-400 block mb-1">TITLE</label>
                  <input
                    type="text"
                    required
                    placeholder="Binary Search"
                    value={probTitle}
                    onChange={(e) => setProbTitle(e.target.value)}
                    className="w-full bg-slate-900 border border-white/10 rounded px-2.5 py-1.5 text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-slate-400 block mb-1">DIFFICULTY</label>
                  <select
                    value={probDifficulty}
                    onChange={(e) => setProbDifficulty(e.target.value as any)}
                    className="w-full bg-slate-900 border border-white/10 rounded px-2.5 py-1.5 text-white"
                  >
                    <option value="Easy">Easy</option>
                    <option value="Medium">Medium</option>
                    <option value="Hard">Hard</option>
                  </select>
                </div>
                <div>
                  <label className="text-slate-400 block mb-1">TOPIC</label>
                  <select
                    value={probTopic}
                    onChange={(e) => setProbTopic(e.target.value)}
                    className="w-full bg-slate-900 border border-white/10 rounded px-2.5 py-1.5 text-white"
                  >
                    {TOPIC_LIST.map(t => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="text-slate-400 block mb-1">SOLVING NOTES & TIME COMPLEXITY</label>
                <textarea
                  rows={2}
                  value={probNotes}
                  onChange={(e) => setProbNotes(e.target.value)}
                  className="w-full bg-slate-900 border border-white/10 rounded p-2 text-white"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowLogModal(false)}
                className="px-3 py-1.5 rounded bg-slate-800 text-xs font-mono text-slate-300"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-1.5 rounded bg-sky-500 hover:bg-sky-400 text-slate-950 font-mono font-bold text-xs uppercase"
              >
                Log Problem
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
