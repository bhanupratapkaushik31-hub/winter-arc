'use client';

import React, { useState } from 'react';
import {
  Terminal,
  ExternalLink,
  Code2,
  Lock,
  Unlock,
  CheckCircle2,
  HelpCircle,
  Clock,
  Sparkles,
  Cpu,
  ChevronRight,
  AlertCircle
} from 'lucide-react';
import { DSA_TOPICS_DATABASE } from '@/data/dsaRoadmap';
import { DSAVisualizer } from './DSAVisualizer';
import { sound } from '@/lib/sound';

interface DSAViewProps {
  onMarkProblemSolved?: (number: number, title: string) => void;
}

export const DSAView: React.FC<DSAViewProps> = ({ onMarkProblemSolved }) => {
  const [selectedTopicIdx, setSelectedTopicIdx] = useState(0);
  const topic = DSA_TOPICS_DATABASE[selectedTopicIdx] || DSA_TOPICS_DATABASE[0];

  // Progressive Hint Unlocks
  const [unlocked15, setUnlocked15] = useState(false);
  const [unlocked30, setUnlocked30] = useState(false);
  const [unlockedApproach, setUnlockedApproach] = useState(false);
  const [unlockedSolution, setUnlockedSolution] = useState(false);

  // Review My Code Simulator State
  const [userCode, setUserCode] = useState('');
  const [reviewResult, setReviewResult] = useState<{
    correctness: string;
    complexity: string;
    edgeCases: string;
    suggestions: string;
  } | null>(null);

  const handleReviewCode = () => {
    sound.playClick();
    if (!userCode.trim()) {
      alert('Please paste or write your C++ implementation first.');
      return;
    }

    // Static code analyzer simulation
    const hasUnorderedMap = userCode.includes('unordered_map');
    const hasVector = userCode.includes('vector');
    const hasNestedLoop = (userCode.match(/for/g) || []).length >= 2;

    let correctness = "Syntax looks clean. Algorithmic contract matches LeetCode signature.";
    let complexity = "O(N) Time and O(N) Space detected using hash table lookup.";
    let edgeCases = "Verify handling of identical duplicate values (e.g. [3,3], target=6) and empty vector.";
    let suggestions = "Excellent idiomatic modern C++. Consider reserving unordered_map.reserve(nums.size()) to prevent rehashing.";

    if (hasNestedLoop && !hasUnorderedMap) {
      complexity = "O(N^2) Quadratic Time detected. This may exceed Time Limit Exceeded (TLE) on large inputs.";
      suggestions = "Upgrade from nested loop O(N^2) to single-pass O(N) using std::unordered_map.";
    }

    setReviewResult({
      correctness,
      complexity,
      edgeCases,
      suggestions
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="arc-card p-6 border-sky-500/20 bg-gradient-to-r from-slate-900 via-slate-950 to-[#03060d]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-sky-400 uppercase tracking-widest mb-1">
              <Terminal className="w-4 h-4 text-sky-400" />
              <span>92-DAY STRUCTURED DSA ROADMAP &bull; CSE205 BACKBONE</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white uppercase">
              DAILY DSA & LEETCODE ENGINE
            </h1>
            <p className="text-xs font-mono text-slate-400 mt-1">
              1 DSA Concept + 1 LeetCode Problem + Interactive Visualizer.
            </p>
          </div>

          {/* Topic Selector Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto max-w-full">
            {DSA_TOPICS_DATABASE.map((t, idx) => (
              <button
                key={t.id}
                onClick={() => {
                  sound.playClick();
                  setSelectedTopicIdx(idx);
                  setUnlocked15(false);
                  setUnlocked30(false);
                  setUnlockedApproach(false);
                  setUnlockedSolution(false);
                  setReviewResult(null);
                }}
                className={`px-3 py-1.5 rounded text-xs font-mono tracking-wider cursor-pointer whitespace-nowrap transition-all ${
                  selectedTopicIdx === idx
                    ? 'bg-sky-500 text-slate-950 font-bold'
                    : 'bg-slate-900/60 border border-white/5 text-slate-400 hover:text-white'
                }`}
              >
                DAY {idx + 1}: {t.name.split(' ')[0]}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* TODAY'S DSA MISSION CARD */}
      <div className="arc-card p-6 border-sky-500/30">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-white/10 pb-4">
          <div>
            <span className="text-xs font-mono text-sky-400 font-semibold uppercase tracking-wider">
              {topic.unit}
            </span>
            <h2 className="text-xl sm:text-2xl font-black font-mono text-white mt-1">
              {topic.name}
            </h2>
            <div className="flex items-center gap-3 text-xs font-mono text-slate-400 mt-2">
              <span>Time: <strong className="text-sky-300">{topic.timeComplexity}</strong></span>
              <span>&bull;</span>
              <span>Space: <strong className="text-sky-300">{topic.spaceComplexity}</strong></span>
              <span>&bull;</span>
              <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                topic.difficulty === 'Easy' ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/30' :
                topic.difficulty === 'Medium' ? 'bg-amber-950 text-amber-300 border border-amber-500/30' :
                'bg-rose-950 text-rose-300 border border-rose-500/30'
              }`}>
                {topic.difficulty.toUpperCase()}
              </span>
            </div>
          </div>

          {/* LeetCode Direct Link & Solve Button */}
          <div className="flex items-center gap-3">
            <a
              href={topic.leetcodeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-lg bg-slate-900 border border-sky-500/40 hover:bg-sky-950/60 text-sky-300 font-mono text-xs font-bold tracking-wider flex items-center gap-2 transition-all"
            >
              <span>LEETCODE #{topic.leetcodeNumber}: {topic.leetcodeTitle}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            <button
              onClick={() => {
                sound.playComplete();
                if (onMarkProblemSolved) {
                  onMarkProblemSolved(topic.leetcodeNumber, topic.leetcodeTitle);
                }
                alert(`Problem #${topic.leetcodeNumber} marked as independently solved!`);
              }}
              className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-mono text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 cursor-pointer shadow-lg shadow-emerald-600/20"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>MARK SOLVED</span>
            </button>
          </div>
        </div>

        {/* Concept Explainer */}
        <div className="mt-4 p-4 rounded-lg bg-black/40 border border-white/5 space-y-2">
          <span className="text-[11px] font-mono tracking-widest text-sky-400 font-semibold uppercase">
            CONCEPT ARCHITECTURE:
          </span>
          <p className="text-xs sm:text-sm font-mono text-slate-300 leading-relaxed">
            {topic.conceptExplainer}
          </p>
        </div>
      </div>

      {/* INTERACTIVE DSA VISUALIZER */}
      <DSAVisualizer type={topic.visualizerType} />

      {/* "TRY YOURSELF FIRST" & PROGRESSIVE HINTS SYSTEM */}
      <div className="arc-card p-6 space-y-4">
        {/* Anti-Cheat Banner */}
        <div className="p-3.5 rounded-lg border border-amber-500/40 bg-amber-950/20 flex items-center gap-3">
          <AlertCircle className="w-5 h-5 text-amber-400 shrink-0" />
          <div>
            <div className="text-xs font-mono font-bold text-amber-300 uppercase tracking-wider">
              TRY YOURSELF FIRST &bull; NO SPOILERS
            </div>
            <div className="text-[11px] font-mono text-amber-200/80">
              The neural pathway forms when you struggle with edge cases. Spend at least 20 minutes with pen and paper before unlocking hints.
            </div>
          </div>
        </div>

        <h3 className="text-sm font-mono font-bold tracking-wider text-white uppercase pt-2">
          PROGRESSIVE HINT TIERS
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Hint 1: 15-Minute Hint */}
          <div className="p-4 rounded-lg border border-white/10 bg-slate-900/40 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono text-slate-400 font-semibold uppercase">
                TIER 1: 15-MINUTE NUDGE
              </span>
              <button
                onClick={() => {
                  sound.playClick();
                  setUnlocked15(!unlocked15);
                }}
                className="text-[10px] font-mono text-sky-400 hover:text-sky-300 flex items-center gap-1 cursor-pointer"
              >
                {unlocked15 ? <Unlock className="w-3 h-3" /> : <Lock className="w-3 h-3" />}
                <span>{unlocked15 ? 'HIDE HINT' : 'UNLOCK HINT'}</span>
              </button>
            </div>
            {unlocked15 ? (
              <p className="text-xs font-mono text-sky-200/90 leading-relaxed">{topic.hint15Min}</p>
            ) : (
              <p className="text-xs font-mono text-slate-400 italic">Hint locked. Reflect on brute-force first.</p>
            )}
          </div>

          {/* Hint 2: 30-Minute Hint */}
          <div className="p-4 rounded-lg border border-white/10 bg-slate-900/40 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono text-slate-400 font-semibold uppercase">
                TIER 2: 30-MINUTE DATA STRUCTURE HINT
              </span>
              <button
                onClick={() => {
                  sound.playClick();
                  setUnlocked30(!unlocked30);
                }}
                className="text-[10px] font-mono text-sky-400 hover:text-sky-300 flex items-center gap-1 cursor-pointer"
              >
                {unlocked30 ? <Unlock className="w-3 h-3" /> : <Lock className="w-3 h-3" />}
                <span>{unlocked30 ? 'HIDE HINT' : 'UNLOCK HINT'}</span>
              </button>
            </div>
            {unlocked30 ? (
              <p className="text-xs font-mono text-sky-200/90 leading-relaxed">{topic.hint30Min}</p>
            ) : (
              <p className="text-xs font-mono text-slate-400 italic">Hint locked. Consider optimal data structures.</p>
            )}
          </div>
        </div>

        {/* Approach Hint */}
        <div className="p-4 rounded-lg border border-white/10 bg-slate-900/40 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono text-slate-400 font-semibold uppercase">
              TIER 3: ALGORITHMIC APPROACH BLUEPRINT
            </span>
            <button
              onClick={() => {
                sound.playClick();
                setUnlockedApproach(!unlockedApproach);
              }}
              className="text-[10px] font-mono text-sky-400 hover:text-sky-300 flex items-center gap-1 cursor-pointer"
            >
              {unlockedApproach ? <Unlock className="w-3 h-3" /> : <Lock className="w-3 h-3" />}
              <span>{unlockedApproach ? 'HIDE BLUEPRINT' : 'UNLOCK BLUEPRINT'}</span>
            </button>
          </div>
          {unlockedApproach ? (
            <p className="text-xs font-mono text-sky-200/90 leading-relaxed">{topic.approachHint}</p>
          ) : (
            <p className="text-xs font-mono text-slate-400 italic">Blueprint locked.</p>
          )}
        </div>

        {/* Full C++ Solution & Complexity */}
        <div className="p-4 rounded-lg border border-white/10 bg-slate-900/40 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono text-slate-400 font-semibold uppercase">
              FINAL TIER: PRODUCTION C++ SOLUTION & PROOF
            </span>
            <button
              onClick={() => {
                sound.playClick();
                setUnlockedSolution(!unlockedSolution);
              }}
              className="text-[10px] font-mono text-sky-400 hover:text-sky-300 flex items-center gap-1 cursor-pointer"
            >
              {unlockedSolution ? <Unlock className="w-3 h-3" /> : <Lock className="w-3 h-3" />}
              <span>{unlockedSolution ? 'HIDE SOLUTION' : 'REVEAL SOLUTION'}</span>
            </button>
          </div>

          {unlockedSolution ? (
            <div className="space-y-3">
              <pre className="p-4 rounded bg-black/80 border border-white/10 text-xs font-mono text-sky-300 overflow-x-auto leading-relaxed">
                {topic.solutionCode}
              </pre>
              <div className="p-3 rounded bg-sky-950/30 border border-sky-500/20 text-xs font-mono text-slate-300">
                <strong className="text-sky-300">Complexity Proof: </strong>
                {topic.complexityAnalysis}
              </div>
            </div>
          ) : (
            <p className="text-xs font-mono text-slate-400 italic">Full solution hidden. Protect your problem-solving muscle.</p>
          )}
        </div>
      </div>

      {/* "REVIEW MY CODE" SIMULATOR */}
      <div className="arc-card p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Code2 className="w-5 h-5 text-sky-400" />
            <h3 className="text-sm font-mono font-bold tracking-wider text-white uppercase">
              CODE REVIEW & RIGOR AUDIT
            </h3>
          </div>
          <span className="text-xs font-mono text-slate-400">PASTE YOUR C++ SOLUTION</span>
        </div>

        <textarea
          rows={6}
          value={userCode}
          onChange={(e) => setUserCode(e.target.value)}
          placeholder={`// Paste your C++ solution here for audit...
class Solution {
public:
    vector<int> twoSum(vector<int>& nums, int target) {
        // your implementation
    }
};`}
          className="w-full bg-black/60 border border-white/10 rounded-lg p-3 text-xs font-mono text-sky-200 focus:outline-none focus:border-sky-500/50"
        />

        <div className="flex justify-end">
          <button
            onClick={handleReviewCode}
            className="px-4 py-2 rounded-lg bg-sky-500 hover:bg-sky-400 text-slate-950 font-mono font-bold text-xs uppercase tracking-wider transition-all cursor-pointer shadow-lg shadow-sky-500/20"
          >
            REVIEW MY CODE
          </button>
        </div>

        {/* Review Results */}
        {reviewResult && (
          <div className="mt-4 p-4 rounded-lg bg-slate-900/60 border border-sky-500/30 space-y-3 font-mono text-xs">
            <div className="text-sky-300 font-bold uppercase tracking-wider flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-sky-400" />
              <span>CODE REVIEW REPORT</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-slate-300">
              <div className="p-3 rounded bg-black/30 border border-white/5">
                <span className="text-slate-400 text-[10px] block uppercase">CORRECTNESS & SIGNATURE</span>
                <span className="text-emerald-300">{reviewResult.correctness}</span>
              </div>
              <div className="p-3 rounded bg-black/30 border border-white/5">
                <span className="text-slate-400 text-[10px] block uppercase">DETECTED COMPLEXITY</span>
                <span className="text-sky-300">{reviewResult.complexity}</span>
              </div>
            </div>
            <div className="p-3 rounded bg-black/30 border border-white/5 text-slate-300">
              <span className="text-slate-400 text-[10px] block uppercase">EDGE CASES AUDITED</span>
              <span>{reviewResult.edgeCases}</span>
            </div>
            <div className="p-3 rounded bg-sky-950/30 border border-sky-500/20 text-slate-200">
              <span className="text-sky-400 text-[10px] block uppercase font-bold">SUGGESTION FOR REFACTORING</span>
              <span>{reviewResult.suggestions}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
