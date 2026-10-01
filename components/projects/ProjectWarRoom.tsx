'use client';

import React, { useState } from 'react';
import { Briefcase, ExternalLink, CheckCircle2, Clock, Code2, Rocket, Star, Info } from 'lucide-react';
import { ProjectItem } from '@/types';
import { sound } from '@/lib/sound';

interface ProjectWarRoomProps {
  projects: ProjectItem[];
  onUpdateProjects: (projects: ProjectItem[]) => void;
}

export const ProjectWarRoom: React.FC<ProjectWarRoomProps> = ({ projects, onUpdateProjects }) => {
  const [activeLevel, setActiveLevel] = useState<1 | 2 | 3 | 'all'>('all');

  const filtered = activeLevel === 'all' ? projects : projects.filter(p => p.level === activeLevel);

  const statusConfig: Record<string, { label: string; color: string }> = {
    planned: { label: 'PLANNED', color: 'text-slate-400 border-slate-500/30 bg-slate-900/40' },
    in_progress: { label: 'IN PROGRESS', color: 'text-sky-300 border-sky-500/40 bg-sky-950/40' },
    completed: { label: 'COMPLETED', color: 'text-emerald-300 border-emerald-500/40 bg-emerald-950/40' },
    deployed: { label: 'DEPLOYED', color: 'text-violet-300 border-violet-500/40 bg-violet-950/40' },
  };

  const levelConfig: Record<number, { name: string; color: string; desc: string }> = {
    1: { name: 'LEVEL 1: MINI PROJECTS', color: 'text-slate-300', desc: 'Core concept implementation to solidify fundamentals' },
    2: { name: 'LEVEL 2: FULL-STACK PROJECTS', color: 'text-sky-300', desc: 'End-to-end projects combining multiple technologies' },
    3: { name: 'LEVEL 3: PORTFOLIO-GRADE', color: 'text-violet-300', desc: 'Deployment-ready projects that showcase engineering depth' },
  };

  const handleCycleStatus = (projectId: string) => {
    sound.playClick();
    const cycle: ProjectItem['status'][] = ['planned', 'in_progress', 'completed', 'deployed'];
    const updated = projects.map(p => {
      if (p.id === projectId) {
        const currentIdx = cycle.indexOf(p.status);
        const nextStatus = cycle[(currentIdx + 1) % cycle.length];
        if (nextStatus === 'completed') sound.playComplete();
        return { ...p, status: nextStatus };
      }
      return p;
    });
    onUpdateProjects(updated);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="arc-card p-6 border-sky-500/20 bg-gradient-to-r from-slate-900 via-slate-950 to-[#03060d]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-sky-400 uppercase tracking-widest mb-1">
              <Briefcase className="w-4 h-4 text-sky-400" />
              <span>PLACEMENT ARSENAL &bull; BUILD-TRACK-DEPLOY</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white uppercase">
              PROJECT WAR ROOM
            </h1>
            <p className="text-xs font-mono text-slate-400 mt-1">
              From mini-implementations to portfolio-grade systems. AI transparency tracked.
            </p>
          </div>
        </div>

        {/* AI Transparency Principle */}
        <div className="mt-4 p-3 rounded-lg bg-black/40 border border-white/5 flex items-start gap-3">
          <Info className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
          <p className="text-[11px] font-mono text-slate-300 leading-relaxed">
            <strong className="text-white">BUILT BY ME PRINCIPLE:</strong> Every project logs exact AI assistance percentages.
            The goal is genuine technical understanding — not AI-generated portfolios you cannot explain in interviews.
          </p>
        </div>
      </div>

      {/* Level Filter */}
      <div className="flex items-center gap-2 overflow-x-auto">
        {(['all', 1, 2, 3] as const).map(lvl => (
          <button
            key={lvl}
            onClick={() => { sound.playClick(); setActiveLevel(lvl); }}
            className={`px-4 py-2 rounded-md text-xs font-mono tracking-wider transition-all whitespace-nowrap cursor-pointer ${
              activeLevel === lvl
                ? 'bg-sky-950/80 border border-sky-400/50 text-sky-200 font-bold'
                : 'bg-slate-900/40 border border-white/5 text-slate-400 hover:text-slate-200'
            }`}
          >
            {lvl === 'all' ? 'ALL PROJECTS' : `LEVEL ${lvl}`}
          </button>
        ))}
      </div>

      {/* Project Cards */}
      <div className="space-y-5">
        {filtered.map((project) => {
          const sc = statusConfig[project.status];
          const lc = levelConfig[project.level];
          return (
            <div key={project.id} className="arc-card p-6 space-y-5">
              {/* Project Header */}
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-white/10 pb-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded border ${lc.color} border-white/10 bg-white/5`}>
                      {lc.name.split(':')[0]}
                    </span>
                    <button
                      onClick={() => handleCycleStatus(project.id)}
                      className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded border cursor-pointer ${sc.color}`}
                    >
                      {sc.label}
                    </button>
                  </div>
                  <h3 className="text-lg sm:text-xl font-mono font-black text-white">{project.title}</h3>
                  <p className="text-xs font-mono text-slate-400 leading-relaxed">{project.problem}</p>
                </div>

                {/* External Links */}
                <div className="flex gap-2 shrink-0">
                  {project.githubUrl && (
                    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer"
                      className="px-3 py-1.5 rounded bg-slate-800 border border-white/10 text-xs font-mono text-slate-300 hover:text-white flex items-center gap-1.5 transition-colors">
                      <Code2 className="w-3.5 h-3.5" /> GitHub
                    </a>
                  )}
                  {project.liveDemoUrl && (
                    <a href={project.liveDemoUrl} target="_blank" rel="noopener noreferrer"
                      className="px-3 py-1.5 rounded bg-sky-950 border border-sky-500/40 text-xs font-mono text-sky-300 hover:text-sky-200 flex items-center gap-1.5 transition-colors">
                      <Rocket className="w-3.5 h-3.5" /> Live Demo
                    </a>
                  )}
                </div>
              </div>

              {/* Tech Stack */}
              <div className="space-y-2">
                <span className="text-[10px] font-mono text-slate-400 uppercase font-bold">TECH STACK:</span>
                <div className="flex flex-wrap gap-1.5">
                  {project.technology.map(tech => (
                    <span key={tech} className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-900 border border-white/5 text-slate-300">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* AI Transparency Meter */}
              <div className="p-4 rounded-lg bg-black/40 border border-white/5 space-y-3">
                <span className="text-[10px] font-mono text-slate-400 uppercase font-bold">BUILT-BY-ME AUDIT:</span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono">
                  <div className="text-center">
                    <div className="text-2xl font-black text-emerald-400">{project.builtByMeTransparency.wroteMyselfPct}%</div>
                    <div className="text-[10px] text-slate-400">SELF-WRITTEN</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-black text-amber-400">{project.builtByMeTransparency.aiAssistancePct}%</div>
                    <div className="text-[10px] text-slate-400">AI-ASSISTED</div>
                  </div>
                  <div className="text-center">
                    <div className={`text-sm font-bold mt-1 ${
                      project.builtByMeTransparency.understandingLevel === 'full' ? 'text-emerald-300' :
                      project.builtByMeTransparency.understandingLevel === 'moderate' ? 'text-amber-300' : 'text-rose-300'
                    }`}>{project.builtByMeTransparency.understandingLevel.toUpperCase()}</div>
                    <div className="text-[10px] text-slate-400">UNDERSTANDING</div>
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <p className="text-slate-400 text-[11px] leading-relaxed italic">{project.builtByMeTransparency.notes}</p>
                  </div>
                </div>
                {/* Visual bars */}
                <div className="space-y-1.5">
                  <div className="flex gap-1 h-2 rounded overflow-hidden">
                    <div className="bg-emerald-400 h-full rounded-l transition-all" style={{ width: `${project.builtByMeTransparency.wroteMyselfPct}%` }} />
                    <div className="bg-amber-400 h-full rounded-r transition-all" style={{ width: `${project.builtByMeTransparency.aiAssistancePct}%` }} />
                  </div>
                  <div className="flex justify-between text-[10px] font-mono text-slate-500">
                    <span>Self-written</span><span>AI-assisted</span>
                  </div>
                </div>
              </div>

              {/* Learnings */}
              {project.whatILearned && (
                <div className="p-3 rounded bg-sky-950/15 border border-sky-500/15">
                  <span className="text-[10px] font-mono text-sky-400 font-bold uppercase block mb-1">WHAT I ACTUALLY LEARNED:</span>
                  <p className="text-xs font-mono text-slate-300">{project.whatILearned}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
