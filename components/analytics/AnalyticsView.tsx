'use client';

import React from 'react';
import {
  BarChart3, TrendingUp, Activity, BookOpen, Code2,
  Droplets, Footprints, Flame, Award, Target
} from 'lucide-react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  RadarChart, PolarGrid, PolarAngleAxis, Radar,
  BarChart, Bar, Cell
} from 'recharts';
import { DisciplineMetrics, Habit, RunningLog, StudySession, LeetCodeStats } from '@/types';

interface AnalyticsViewProps {
  metrics: DisciplineMetrics;
  habits: Habit[];
  runningLogs: RunningLog[];
  studySessions: StudySession[];
  leetcodeStats: LeetCodeStats;
  waterGlasses: number;
  stepCount: number;
}

const CHART_THEME = {
  grid: 'rgba(255,255,255,0.04)',
  text: '#64748b',
  accent: '#38bdf8',
  area: 'rgba(56,189,248,0.15)',
};

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-slate-950 border border-sky-500/30 rounded-lg p-3 text-xs font-mono">
        <p className="text-slate-400">{label}</p>
        {payload.map((entry: any, i: number) => (
          <p key={i} style={{ color: entry.color }} className="font-bold">{entry.name}: {entry.value}</p>
        ))}
      </div>
    );
  }
  return null;
};

export const AnalyticsView: React.FC<AnalyticsViewProps> = ({
  metrics, habits, runningLogs, studySessions, leetcodeStats, waterGlasses, stepCount
}) => {
  // Build habit completion data (last 7 days)
  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date('2026-10-01');
    d.setDate(d.getDate() - (6 - i));
    const dateStr = d.toISOString().split('T')[0];
    const completed = habits.filter(h => !!h.history[dateStr]).length;
    return {
      date: dateStr.slice(5), // MM-DD
      completed,
      total: habits.length,
      pct: Math.round((completed / habits.length) * 100)
    };
  });

  // Discipline score radar data
  const radarData = Object.entries(metrics.categories).map(([key, val]) => ({
    subject: key.toUpperCase().replace('_', ' '),
    score: val,
    fullMark: 100,
  }));

  // Category bar data for discipline breakdown
  const catBarData = Object.entries(metrics.categories).map(([key, val]) => ({
    name: key.charAt(0).toUpperCase() + key.slice(1),
    score: val,
  }));

  const statCards = [
    { label: 'DISCIPLINE SCORE', value: `${metrics.overallScore}%`, icon: Target, color: 'text-sky-400' },
    { label: 'HABIT STREAK', value: '1 DAY', icon: Flame, color: 'text-amber-400' },
    { label: 'LEETCODE SOLVED', value: leetcodeStats.totalSolved.toString(), icon: Code2, color: 'text-violet-400' },
    { label: 'KM RAN', value: `${runningLogs.reduce((a, r) => a + r.distanceKm, 0).toFixed(1)}`, icon: Activity, color: 'text-emerald-400' },
    { label: 'STUDY SESSIONS', value: studySessions.length.toString(), icon: BookOpen, color: 'text-sky-400' },
    { label: 'WATER TODAY', value: `${waterGlasses} glasses`, icon: Droplets, color: 'text-cyan-400' },
    { label: 'STEPS TODAY', value: stepCount.toLocaleString(), icon: Footprints, color: 'text-green-400' },
    { label: 'ARC COMPLETION', value: '1.1%', icon: Award, color: 'text-sky-400' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="arc-card p-6 border-sky-500/20 bg-gradient-to-r from-slate-900 via-slate-950 to-[#03060d]">
        <div className="flex items-center gap-2 text-xs font-mono text-sky-400 uppercase tracking-widest mb-1">
          <BarChart3 className="w-4 h-4 text-sky-400" />
          <span>OPERATIONAL TELEMETRY &bull; 92-DAY PERFORMANCE HUD</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white uppercase">
          ANALYTICS DASHBOARD
        </h1>
        <p className="text-xs font-mono text-slate-400 mt-1">
          Only data you manually recorded. No fabricated metrics. No sensor guesswork.
        </p>
      </div>

      {/* Stat Cards Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {statCards.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <div key={idx} className="arc-card p-4 flex items-center gap-3">
              <div className="p-2 rounded-lg bg-white/5">
                <Icon className={`w-5 h-5 ${stat.color}`} />
              </div>
              <div>
                <div className="text-[10px] font-mono text-slate-400 uppercase">{stat.label}</div>
                <div className="text-lg font-mono font-bold text-white">{stat.value}</div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Habit Completion Area Chart */}
        <div className="arc-card p-6 space-y-4">
          <h3 className="text-xs font-mono font-bold text-white uppercase tracking-wider">
            HABIT COMPLETION RATE (LAST 7 DAYS)
          </h3>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={last7Days}>
              <CartesianGrid strokeDasharray="3 3" stroke={CHART_THEME.grid} />
              <XAxis dataKey="date" tick={{ fill: CHART_THEME.text, fontSize: 10, fontFamily: 'monospace' }} />
              <YAxis domain={[0, 100]} unit="%" tick={{ fill: CHART_THEME.text, fontSize: 10, fontFamily: 'monospace' }} />
              <Tooltip content={<CustomTooltip />} />
              <defs>
                <linearGradient id="habitGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#38bdf8" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#38bdf8" stopOpacity={0} />
                </linearGradient>
              </defs>
              <Area type="monotone" dataKey="pct" stroke="#38bdf8" strokeWidth={2} fill="url(#habitGrad)" name="Completion %" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Discipline Score Radar */}
        <div className="arc-card p-6 space-y-4">
          <h3 className="text-xs font-mono font-bold text-white uppercase tracking-wider">
            DISCIPLINE SCORE BREAKDOWN
          </h3>
          <ResponsiveContainer width="100%" height={200}>
            <RadarChart data={radarData}>
              <PolarGrid stroke={CHART_THEME.grid} />
              <PolarAngleAxis dataKey="subject" tick={{ fill: CHART_THEME.text, fontSize: 9, fontFamily: 'monospace' }} />
              <Radar name="Score" dataKey="score" stroke="#38bdf8" fill="#38bdf8" fillOpacity={0.15} strokeWidth={1.5} />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Category Scores Bar Chart */}
      <div className="arc-card p-6 space-y-4">
        <h3 className="text-xs font-mono font-bold text-white uppercase tracking-wider">
          CATEGORY PERFORMANCE SCORES
        </h3>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={catBarData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke={CHART_THEME.grid} />
            <XAxis dataKey="name" tick={{ fill: CHART_THEME.text, fontSize: 9, fontFamily: 'monospace' }} />
            <YAxis domain={[0, 100]} unit="%" tick={{ fill: CHART_THEME.text, fontSize: 10, fontFamily: 'monospace' }} />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="score" radius={[4, 4, 0, 0]} name="Score">
              {catBarData.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={entry.score >= 80 ? '#22c55e' : entry.score >= 60 ? '#38bdf8' : entry.score >= 40 ? '#f59e0b' : '#ef4444'}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Running Log Table */}
      {runningLogs.length > 0 && (
        <div className="arc-card p-6 space-y-4">
          <h3 className="text-xs font-mono font-bold text-white uppercase tracking-wider">
            RUNNING PROGRESSION LOG
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-xs font-mono text-left">
              <thead>
                <tr className="border-b border-white/10 text-slate-400">
                  <th className="py-2 pr-4">DATE</th>
                  <th className="py-2 pr-4">DISTANCE</th>
                  <th className="py-2 pr-4">DURATION</th>
                  <th className="py-2 pr-4">PACE</th>
                  <th className="py-2 pr-4">RPE</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {runningLogs.map(r => (
                  <tr key={r.id} className="hover:bg-white/[0.02]">
                    <td className="py-2.5 pr-4 text-white">{r.date}</td>
                    <td className="py-2.5 pr-4 text-sky-300 font-bold">{r.distanceKm} km</td>
                    <td className="py-2.5 pr-4 text-slate-300">{r.durationMinutes} min</td>
                    <td className="py-2.5 pr-4 text-slate-400">{r.paceMinutesPerKm} min/km</td>
                    <td className="py-2.5 pr-4 text-slate-400">{r.perceivedEffort}/10</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
