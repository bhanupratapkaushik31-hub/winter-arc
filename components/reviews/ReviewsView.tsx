'use client';

import React, { useState } from 'react';
import { Trophy, Star, Award, Lock, TrendingUp, CheckCircle2 } from 'lucide-react';
import { UserProfile, DisciplineMetrics, Habit, AchievementBadge } from '@/types';
import { sound } from '@/lib/sound';

interface ReviewsViewProps {
  profile: UserProfile;
  metrics: DisciplineMetrics;
  habits: Habit[];
  achievements: AchievementBadge[];
  dayNumber: number;
}

const PHASE_REVIEWS = [
  {
    phase: 1,
    name: 'PHASE I — FOUNDATION',
    days: '01–21',
    label: 'Days 1-21',
    color: 'text-slate-300',
    borderColor: 'border-slate-500/30',
    focus: 'Build the schedule. Install the habits. No skipping. No optimization.',
    milestones: [
      'Run 3x/week without stopping',
      'Study every subject at least once',
      'Complete 10+ LeetCode problems (Easy)',
      'Read 210+ pages total',
      'Journal every night',
    ],
    reviewPrompt: 'Rate your Phase 1 execution. Where did discipline hold? Where did it break?'
  },
  {
    phase: 2,
    name: 'PHASE II — DISCIPLINE',
    days: '22–46',
    label: 'Days 22-46',
    color: 'text-sky-300',
    borderColor: 'border-sky-500/30',
    focus: 'The discipline installs. No motivation needed. The schedule IS the motivation.',
    milestones: [
      'Run 5 km without stopping',
      'Complete 30+ LeetCode problems (Easy/Medium)',
      'Finish 1 complete syllabus unit per subject',
      'Start building a Level 1 project',
      'Maintain 85%+ habit streak',
    ],
    reviewPrompt: 'Did you become more consistent in Phase 2? What changed vs Phase 1?'
  },
  {
    phase: 3,
    name: 'PHASE III — BUILD',
    days: '47–76',
    label: 'Days 47-76',
    color: 'text-violet-300',
    borderColor: 'border-violet-500/30',
    focus: 'Compound the foundations into real capability. Quantity becomes quality.',
    milestones: [
      'Run 7 km — tempo pace',
      '60+ LeetCode solved (including Medium problems)',
      'First project deployed or near-complete',
      'Public speaking — complete 60+ exercises',
      'Vocabulary — 200+ words mastered',
    ],
    reviewPrompt: 'Phase 3 builds compound returns. Where did you surprise yourself?'
  },
  {
    phase: 4,
    name: 'PHASE IV — TRANSFORMATION',
    days: '77–92',
    label: 'Days 77-92',
    color: 'text-amber-300',
    borderColor: 'border-amber-500/30',
    focus: 'You are no longer the person who started. Prove it.',
    milestones: [
      '10 km — complete the distance',
      '92 days — zero skipped journal entries',
      'All exam syllabi 80%+ completed',
      'Level 2 project deployed',
      '5-star discipline score for final week',
    ],
    reviewPrompt: 'Who did the 92 days produce? What is non-negotiably different now?'
  }
];

const TIER_COLORS = {
  bronze: 'text-amber-600 border-amber-700/40 bg-amber-950/20',
  silver: 'text-slate-300 border-slate-500/40 bg-slate-900/20',
  gold: 'text-amber-400 border-amber-500/40 bg-amber-950/20',
  diamond: 'text-sky-300 border-sky-500/40 bg-sky-950/20',
};

export const ReviewsView: React.FC<ReviewsViewProps> = ({
  profile, metrics, habits, achievements, dayNumber
}) => {
  const [reviews, setReviews] = useState<Record<number, string>>({});
  const [activeTab, setActiveTab] = useState<'phases' | 'achievements'>('phases');

  const currentPhase = dayNumber <= 21 ? 1 : dayNumber <= 46 ? 2 : dayNumber <= 76 ? 3 : 4;

  const unlockedBadges = achievements.filter(a => !!a.unlockedAt);
  const lockedBadges = achievements.filter(a => !a.unlockedAt);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="arc-card p-6 border-sky-500/20 bg-gradient-to-r from-slate-900 via-slate-950 to-[#03060d]">
        <div className="flex items-center gap-2 text-xs font-mono text-sky-400 uppercase tracking-widest mb-1">
          <Trophy className="w-4 h-4 text-sky-400" />
          <span>PHASE REVIEWS &bull; ACHIEVEMENT ARCHIVE &bull; FINAL REPORT</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white uppercase">
          REVIEWS &amp; MILESTONES
        </h1>
        <p className="text-xs font-mono text-slate-400 mt-1">
          Evidence of transformation. 92 days. One version of you enters. Another exits.
        </p>
      </div>

      {/* Overall Arc Progress */}
      <div className="arc-card p-6 space-y-4">
        <h3 className="text-xs font-mono font-bold text-white uppercase tracking-wider">
          92-DAY ARC EXECUTION — OVERALL
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-3xl font-mono font-black text-sky-400">{metrics.overallScore}%</div>
            <div className="text-[10px] font-mono text-slate-400 mt-0.5">DISCIPLINE SCORE</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-mono font-black text-emerald-400">{dayNumber}</div>
            <div className="text-[10px] font-mono text-slate-400 mt-0.5">DAYS EXECUTED</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-mono font-black text-amber-400">{unlockedBadges.length}</div>
            <div className="text-[10px] font-mono text-slate-400 mt-0.5">BADGES EARNED</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-mono font-black text-violet-400">
              {habits.filter(h => h.bestStreak >= 7).length}
            </div>
            <div className="text-[10px] font-mono text-slate-400 mt-0.5">HABITS FORGED (7D+)</div>
          </div>
        </div>

        {/* Arc completion bar */}
        <div className="space-y-1.5">
          <div className="flex justify-between text-[10px] font-mono text-slate-400">
            <span>OCT 1</span>
            <span className="text-sky-400 font-bold">DAY {dayNumber} / 92</span>
            <span>DEC 31</span>
          </div>
          <div className="h-2.5 rounded-full bg-white/5 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-sky-500 to-sky-400 transition-all"
              style={{ width: `${(dayNumber / 92) * 100}%` }}
            />
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2">
        {(['phases', 'achievements'] as const).map(tab => (
          <button
            key={tab}
            onClick={() => { sound.playClick(); setActiveTab(tab); }}
            className={`px-5 py-2.5 rounded-lg text-xs font-mono font-bold tracking-wider uppercase transition-all cursor-pointer ${
              activeTab === tab
                ? 'bg-sky-500 text-slate-950 shadow-[0_0_15px_rgba(56,189,248,0.3)]'
                : 'bg-slate-900/60 border border-white/5 text-slate-400 hover:text-white'
            }`}
          >
            {tab === 'phases' ? 'PHASE REVIEWS' : 'ACHIEVEMENT ARCHIVE'}
          </button>
        ))}
      </div>

      {/* Phase Reviews */}
      {activeTab === 'phases' && (
        <div className="space-y-5">
          {PHASE_REVIEWS.map((review) => {
            const isUnlocked = dayNumber >= (review.phase === 1 ? 1 : review.phase === 2 ? 22 : review.phase === 3 ? 47 : 77);
            const isActive = currentPhase === review.phase;
            const reviewText = reviews[review.phase] || '';

            return (
              <div key={review.phase} className={`arc-card p-6 space-y-5 ${isActive ? review.borderColor : ''}`}>
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      {isActive && <span className="text-[10px] font-mono bg-sky-950/60 border border-sky-500/40 text-sky-300 px-2 py-0.5 rounded font-bold">CURRENT PHASE</span>}
                      {!isUnlocked && <Lock className="w-4 h-4 text-slate-600" />}
                    </div>
                    <h3 className={`text-base sm:text-lg font-mono font-black ${review.color}`}>{review.name}</h3>
                    <p className="text-xs font-mono text-slate-500">Days {review.days}</p>
                  </div>
                </div>

                <p className="text-xs font-mono text-slate-300 italic">"{review.focus}"</p>

                <div className="space-y-2">
                  <span className="text-[10px] font-mono text-slate-400 uppercase font-bold">PHASE MILESTONES:</span>
                  {review.milestones.map((m, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs font-mono">
                      <CheckCircle2 className={`w-3.5 h-3.5 shrink-0 ${isUnlocked ? 'text-emerald-500/50' : 'text-slate-700'}`} />
                      <span className={isUnlocked ? 'text-slate-300' : 'text-slate-600'}>{m}</span>
                    </div>
                  ))}
                </div>

                {isUnlocked && (
                  <div className="space-y-2">
                    <label className={`text-xs font-mono font-bold uppercase ${review.color}`}>
                      {review.reviewPrompt}
                    </label>
                    <textarea
                      rows={3}
                      value={reviewText}
                      onChange={(e) => setReviews(prev => ({ ...prev, [review.phase]: e.target.value }))}
                      placeholder="Write your honest phase assessment..."
                      className="w-full bg-black/40 border border-white/10 rounded-lg p-3 text-xs font-mono text-slate-200 placeholder-slate-600 focus:outline-none focus:border-sky-500/50 resize-none"
                    />
                  </div>
                )}

                {!isUnlocked && (
                  <div className="p-3 rounded bg-black/30 border border-white/5 text-center">
                    <p className="text-xs font-mono text-slate-600">Unlocks when you reach Day {review.phase === 2 ? 22 : review.phase === 3 ? 47 : 77}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Achievements */}
      {activeTab === 'achievements' && (
        <div className="space-y-5">
          {unlockedBadges.length > 0 && (
            <div className="space-y-3">
              <h3 className="text-xs font-mono font-bold text-white uppercase tracking-wider flex items-center gap-2">
                <Star className="w-4 h-4 text-amber-400" />
                UNLOCKED BADGES ({unlockedBadges.length})
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {unlockedBadges.map(badge => (
                  <div key={badge.id} className={`arc-card p-4 flex items-center gap-4 border ${TIER_COLORS[badge.tier]}`}>
                    <Award className="w-8 h-8 shrink-0" />
                    <div>
                      <div className="text-sm font-mono font-bold text-white">{badge.title}</div>
                      <div className="text-xs font-mono text-slate-400">{badge.description}</div>
                      <div className="text-[10px] font-mono text-slate-500 mt-0.5">
                        Unlocked: {badge.unlockedAt?.split('T')[0]}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="space-y-3">
            <h3 className="text-xs font-mono font-bold text-slate-500 uppercase tracking-wider flex items-center gap-2">
              <Lock className="w-4 h-4 text-slate-600" />
              LOCKED BADGES ({lockedBadges.length})
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {lockedBadges.map(badge => (
                <div key={badge.id} className="arc-card p-4 flex items-center gap-4 opacity-40">
                  <Lock className="w-7 h-7 text-slate-600 shrink-0" />
                  <div>
                    <div className="text-sm font-mono font-bold text-slate-400">{badge.title}</div>
                    <div className="text-xs font-mono text-slate-600">{badge.description}</div>
                    <div className="h-1 bg-white/5 rounded-full mt-2 overflow-hidden">
                      <div className="h-full bg-sky-800 rounded-full" style={{ width: `${(badge.progress / badge.maxProgress) * 100}%` }} />
                    </div>
                    <div className="text-[10px] font-mono text-slate-600 mt-0.5">{badge.progress}/{badge.maxProgress}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
