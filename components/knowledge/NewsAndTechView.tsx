'use client';

import React, { useState } from 'react';
import { Globe, Clock, ChevronRight, Cpu, Tag, AlertCircle } from 'lucide-react';
import { NewsBrief, TechDrop } from '@/types';
import { DAILY_NEWS_BRIEFS } from '@/data/news';
import { TECH_DROPS } from '@/data/techDrops';
import { sound } from '@/lib/sound';

export const NewsAndTechView: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'news' | 'tech'>('news');
  const [expandedNewsId, setExpandedNewsId] = useState<string | null>(null);
  const [readTechDropIds, setReadTechDropIds] = useState<string[]>([]);

  const categoryColors: Record<string, string> = {
    'INDIA': 'bg-orange-950 text-orange-300 border-orange-500/30',
    'WORLD': 'bg-blue-950 text-blue-300 border-blue-500/30',
    'TECHNOLOGY': 'bg-sky-950 text-sky-300 border-sky-500/30',
    'AI': 'bg-violet-950 text-violet-300 border-violet-500/30',
    'SCIENCE': 'bg-emerald-950 text-emerald-300 border-emerald-500/30',
    'BUSINESS': 'bg-amber-950 text-amber-300 border-amber-500/30',
  };

  const difficultyColors: Record<string, string> = {
    'Beginner': 'bg-emerald-950 text-emerald-300 border-emerald-500/30',
    'Intermediate': 'bg-amber-950 text-amber-300 border-amber-500/30',
    'Advanced': 'bg-rose-950 text-rose-300 border-rose-500/30',
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="arc-card p-6 border-sky-500/20 bg-gradient-to-r from-slate-900 via-slate-950 to-[#03060d]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-sky-400 uppercase tracking-widest mb-1">
              <Globe className="w-4 h-4 text-sky-400" />
              <span>SITUATIONAL AWARENESS &bull; DAILY INTELLIGENCE BRIEF</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white uppercase">
              WORLD BRIEF &amp; TECH DROP
            </h1>
            <p className="text-xs font-mono text-slate-400 mt-1">
              5-minute news briefing + 1 technical concept per day. Awareness without doomscrolling.
            </p>
          </div>
          <div className="flex items-center gap-2 p-2 rounded-lg bg-amber-950/20 border border-amber-500/20">
            <AlertCircle className="w-4 h-4 text-amber-400 shrink-0" />
            <p className="text-[11px] font-mono text-amber-200">
              Source dates are current. Verify at original outlet before citing.
            </p>
          </div>
        </div>
      </div>

      {/* Tab Toggle */}
      <div className="flex gap-2">
        <button
          onClick={() => { sound.playClick(); setActiveTab('news'); }}
          className={`px-5 py-2.5 rounded-lg text-xs font-mono font-bold tracking-wider uppercase transition-all cursor-pointer flex items-center gap-2 ${
            activeTab === 'news'
              ? 'bg-sky-500 text-slate-950 shadow-[0_0_15px_rgba(56,189,248,0.3)]'
              : 'bg-slate-900/60 border border-white/5 text-slate-400 hover:text-white'
          }`}
        >
          <Globe className="w-3.5 h-3.5" />
          <span>WORLD BRIEF (5 MIN)</span>
        </button>
        <button
          onClick={() => { sound.playClick(); setActiveTab('tech'); }}
          className={`px-5 py-2.5 rounded-lg text-xs font-mono font-bold tracking-wider uppercase transition-all cursor-pointer flex items-center gap-2 ${
            activeTab === 'tech'
              ? 'bg-sky-500 text-slate-950 shadow-[0_0_15px_rgba(56,189,248,0.3)]'
              : 'bg-slate-900/60 border border-white/5 text-slate-400 hover:text-white'
          }`}
        >
          <Cpu className="w-3.5 h-3.5" />
          <span>TECH DROP (DAILY CONCEPT)</span>
        </button>
      </div>

      {/* NEWS BRIEFS */}
      {activeTab === 'news' && (
        <div className="space-y-4">
          {DAILY_NEWS_BRIEFS.map((brief) => {
            const isExpanded = expandedNewsId === brief.id;
            const colorClass = categoryColors[brief.category] || 'bg-slate-900 text-slate-300 border-slate-500/30';
            return (
              <div
                key={brief.id}
                className="arc-card p-5 hover:border-sky-500/25 transition-all cursor-pointer"
                onClick={() => { sound.playClick(); setExpandedNewsId(isExpanded ? null : brief.id); }}
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                  <div className="flex-1 space-y-2">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded border uppercase ${colorClass}`}>
                        {brief.category}
                      </span>
                      <span className="text-[10px] font-mono text-slate-400 flex items-center gap-1">
                        <Clock className="w-3 h-3" />{brief.date}
                      </span>
                    </div>
                    <h3 className="text-sm sm:text-base font-mono font-bold text-white">
                      {brief.headline}
                    </h3>
                    {isExpanded && (
                      <div className="mt-3 space-y-3 text-xs font-mono">
                        <p className="text-slate-300 leading-relaxed">{brief.summary}</p>
                        <div className="p-3 rounded bg-sky-950/20 border border-sky-500/20">
                          <span className="text-sky-400 font-bold uppercase text-[10px] block">WHY THIS MATTERS:</span>
                          <p className="text-sky-100 mt-1 leading-relaxed">{brief.whyItMatters}</p>
                        </div>
                        <p className="text-slate-500 text-[10px]">Source: {brief.source}</p>
                      </div>
                    )}
                  </div>
                  <ChevronRight className={`w-4 h-4 text-slate-500 shrink-0 transition-transform ${isExpanded ? 'rotate-90' : ''}`} />
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* TECH DROPS */}
      {activeTab === 'tech' && (
        <div className="space-y-5">
          {TECH_DROPS.map((drop) => {
            const isRead = readTechDropIds.includes(drop.id);
            const diffColor = difficultyColors[drop.difficulty] || '';
            return (
              <div key={drop.id} className={`arc-card p-6 space-y-4 transition-all ${isRead ? 'border-emerald-500/25' : 'hover:border-sky-500/30'}`}>
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 border-b border-white/10 pb-4">
                  <div>
                    <div className="flex items-center gap-2 flex-wrap mb-2">
                      <span className="text-[10px] font-mono font-bold text-sky-400 px-2 py-0.5 rounded bg-sky-950/60 border border-sky-500/30">
                        DAY {drop.dayNumber} TECH DROP
                      </span>
                      <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded border ${diffColor}`}>
                        {drop.difficulty}
                      </span>
                      {drop.tags.map(tag => (
                        <span key={tag} className="text-[10px] font-mono text-slate-400 px-1.5 py-0.5 rounded bg-white/5">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <h3 className="text-lg sm:text-xl font-mono font-black text-white">{drop.title}</h3>
                    <p className="text-xs font-mono text-sky-300 mt-0.5">{drop.subtitle}</p>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      sound.playComplete();
                      setReadTechDropIds(prev => isRead ? prev.filter(id => id !== drop.id) : [...prev, drop.id]);
                    }}
                    className={`px-3 py-1.5 rounded text-[10px] font-mono font-bold uppercase cursor-pointer border shrink-0 ${
                      isRead ? 'bg-emerald-950 border-emerald-500 text-emerald-300' : 'bg-slate-800 border-white/10 text-slate-400'
                    }`}
                  >
                    {isRead ? 'LEARNED ✓' : 'MARK LEARNED'}
                  </button>
                </div>

                <div className="space-y-3 text-xs font-mono">
                  <div className="p-3 rounded bg-black/40 border border-white/5">
                    <span className="text-sky-400 font-bold text-[10px] uppercase block mb-1">TL;DR:</span>
                    <p className="text-slate-200 leading-relaxed">{drop.shortExplanation}</p>
                  </div>
                  <div className="p-3 rounded bg-slate-900/40 border border-white/5">
                    <span className="text-slate-400 font-bold text-[10px] uppercase block mb-1">DEEP DIVE:</span>
                    <p className="text-slate-300 leading-relaxed">{drop.deepDive}</p>
                  </div>
                  {drop.practicalSnippet && (
                    <div>
                      <span className="text-slate-400 font-bold text-[10px] uppercase block mb-1">PRACTICAL SNIPPET:</span>
                      <pre className="p-3 rounded bg-black/80 border border-white/10 text-sky-300 overflow-x-auto leading-relaxed text-[11px]">
                        {drop.practicalSnippet}
                      </pre>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
