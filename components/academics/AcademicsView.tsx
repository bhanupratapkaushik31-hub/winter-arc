'use client';

import React, { useState, useEffect } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Circle,
  Play,
  Pause,
  RotateCcw,
  Sparkles,
  Flame,
  Award,
  ChevronDown,
  ChevronUp,
  Brain,
  Timer
} from 'lucide-react';
import { UniversitySubject, StudySession } from '@/types';
import { sound } from '@/lib/sound';

interface AcademicsViewProps {
  syllabi: UniversitySubject[];
  onUpdateSyllabi: (updated: UniversitySubject[]) => void;
  studySessions: StudySession[];
  onAddStudySession?: (session: StudySession) => void;
  onUpdateStudySessions?: (updated: StudySession[]) => void;
  examMode?: boolean;
  onToggleExamMode?: () => void;
  currentDate?: string;
  dayNumber?: number;
}

export const AcademicsView: React.FC<AcademicsViewProps> = ({
  syllabi,
  onUpdateSyllabi,
  studySessions,
  onAddStudySession,
  onUpdateStudySessions,
  examMode = false,
  onToggleExamMode = () => {},
  currentDate = '2026-10-01',
  dayNumber = 1
}) => {
  const [selectedSubjectCode, setSelectedSubjectCode] = useState<string>('CSE202');
  const [expandedUnitIdx, setExpandedUnitIdx] = useState<number | null>(0);

  // Deep Work Timer State
  const [timerMode, setTimerMode] = useState<25 | 50>(25);
  const [timerSecondsLeft, setTimerSecondsLeft] = useState<number>(25 * 60);
  const [isTimerRunning, setIsTimerRunning] = useState<boolean>(false);
  const [sessionGoal, setSessionGoal] = useState<string>('Master C++ classes and access specifiers');
  const [selectedTopicForTimer, setSelectedTopicForTimer] = useState<string>('CSE202: Classes & Objects');

  // Reflection Modal after session
  const [showReflectionModal, setShowReflectionModal] = useState<boolean>(false);
  const [sessionConfidence, setSessionConfidence] = useState<1 | 2 | 3 | 4 | 5>(4);
  const [sessionLearnedStatus, setSessionLearnedStatus] = useState<'YES' | 'PARTIALLY' | 'NO'>('YES');
  const [sessionResultNotes, setSessionResultNotes] = useState<string>('Understood private vs public members and written test code.');

  // Timer interval
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isTimerRunning) {
      interval = setInterval(() => {
        setTimerSecondsLeft(prev => {
          if (prev <= 1) {
            setIsTimerRunning(false);
            sound.playTimerBell();
            setShowReflectionModal(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isTimerRunning]);

  const handleSetTimerMode = (mins: 25 | 50) => {
    sound.playClick();
    setTimerMode(mins);
    setTimerSecondsLeft(mins * 60);
    setIsTimerRunning(false);
  };

  const handleToggleTimer = () => {
    sound.playClick();
    setIsTimerRunning(!isTimerRunning);
  };

  const handleResetTimer = () => {
    sound.playClick();
    setIsTimerRunning(false);
    setTimerSecondsLeft(timerMode * 60);
  };

  const handleSaveReflection = () => {
    sound.playComplete();
    const newSession: StudySession = {
      id: `session-${Date.now()}`,
      date: '2026-10-01',
      subjectCode: selectedSubjectCode,
      topicTitle: selectedTopicForTimer,
      startTime: '08:00',
      endTime: '08:50',
      durationMinutes: timerMode,
      goal: sessionGoal,
      result: sessionResultNotes,
      confidenceScore: sessionConfidence,
      didActuallyLearn: sessionLearnedStatus,
      notes: sessionResultNotes
    };

    if (onAddStudySession) {
      onAddStudySession(newSession);
    } else if (onUpdateStudySessions) {
      onUpdateStudySessions([newSession, ...studySessions]);
    }
    setShowReflectionModal(false);
    setTimerSecondsLeft(timerMode * 60);
  };

  const handleToggleTopic = (subjectCode: string, unitNumber: number, topicId: string) => {
    sound.playClick();
    const updated = syllabi.map(subj => {
      if (subj.code === subjectCode) {
        const updatedUnits = subj.units.map(unit => {
          if (unit.unitNumber === unitNumber) {
            const updatedTopics = unit.topics.map(top => {
              if (top.id === topicId) {
                return { ...top, completed: !top.completed };
              }
              return top;
            });
            return { ...unit, topics: updatedTopics };
          }
          return unit;
        });
        return { ...subj, units: updatedUnits };
      }
      return subj;
    });

    onUpdateSyllabi(updated);
  };

  const selectedSubject = syllabi.find(s => s.code === selectedSubjectCode) || syllabi[0];

  // Calculate subject progress
  const totalTopics = selectedSubject.units.reduce((acc, u) => acc + u.topics.length, 0);
  const completedTopics = selectedSubject.units.reduce(
    (acc, u) => acc + u.topics.filter(t => t.completed).length,
    0
  );
  const subjectProgressPct = totalTopics > 0 ? Math.round((completedTopics / totalTopics) * 100) : 0;

  const timerMin = Math.floor(timerSecondsLeft / 60);
  const timerSec = timerSecondsLeft % 60;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="arc-card p-6 border-sky-500/20 bg-gradient-to-r from-slate-900 via-slate-950 to-[#03060d]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-sky-400 uppercase tracking-widest mb-1">
              <BookOpen className="w-4 h-4 text-sky-400" />
              <span>ACADEMIC OPERATING SYSTEM &bull; SYLLABUS INTELLIGENCE</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white uppercase">
              SEMESTER MASTERY &amp; STUDY PLANNER
            </h1>
            <p className="text-xs font-mono text-slate-400 mt-1">
              Exact university syllabi mapped to deep work blocks. No superficial cramming.
            </p>
          </div>

          {/* Exam Mode Indicator */}
          <button
            onClick={() => {
              sound.playClick();
              onToggleExamMode();
            }}
            className={`px-4 py-2 rounded-lg border font-mono text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-2 cursor-pointer ${
              examMode
                ? 'bg-amber-950/60 border-amber-500 text-amber-300 shadow-[0_0_15px_rgba(245,158,11,0.25)]'
                : 'bg-slate-900 border-white/10 text-slate-400 hover:text-white'
            }`}
          >
            <Brain className="w-4 h-4 text-amber-400" />
            <span>EXAM MODE: {examMode ? 'ACTIVE' : 'STANDBY'}</span>
          </button>
        </div>

        {/* Exam Mode Tactical Notice */}
        {examMode && (
          <div className="mt-4 p-3 rounded-lg bg-amber-950/30 border border-amber-500/30 text-xs font-mono text-amber-200">
            <strong>EXAM MODE PROTOCOL ENGAGED:</strong> Workout volume shifted to active recovery. Deep work study blocks escalated to top priority with active recall and MCQ revision.
          </div>
        )}
      </div>

      {/* SMART STUDY PLANNER: DEEP WORK TIMER */}
      <div className="arc-card p-6 border-sky-500/30 bg-gradient-to-br from-slate-900 via-slate-950 to-black">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-3 w-full md:w-auto">
            <div className="flex items-center gap-2">
              <Timer className="w-5 h-5 text-sky-400" />
              <span className="text-xs font-mono font-bold tracking-widest text-sky-400 uppercase">
                DEEP WORK FOCUS TIMER
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black font-mono text-white">
              {selectedTopicForTimer}
            </h2>
            <div className="flex items-center gap-2">
              <button
                onClick={() => handleSetTimerMode(25)}
                className={`px-3 py-1 text-xs font-mono rounded cursor-pointer ${
                  timerMode === 25 ? 'bg-sky-500 text-slate-950 font-bold' : 'bg-slate-800 text-slate-400'
                }`}
              >
                25 / 5 POMODORO
              </button>
              <button
                onClick={() => handleSetTimerMode(50)}
                className={`px-3 py-1 text-xs font-mono rounded cursor-pointer ${
                  timerMode === 50 ? 'bg-sky-500 text-slate-950 font-bold' : 'bg-slate-800 text-slate-400'
                }`}
              >
                50 / 10 ULTRADIAN
              </button>
            </div>
          </div>

          {/* Clock Display */}
          <div className="flex flex-col items-center">
            <div className="text-5xl sm:text-6xl font-mono font-black text-white tracking-widest glow-text">
              {String(timerMin).padStart(2, '0')}:{String(timerSec).padStart(2, '0')}
            </div>
            <div className="flex items-center gap-2 mt-4">
              <button
                onClick={handleToggleTimer}
                className="px-6 py-2 rounded-lg bg-sky-500 hover:bg-sky-400 text-slate-950 font-mono font-bold text-xs uppercase flex items-center gap-2 cursor-pointer shadow-lg shadow-sky-500/25"
              >
                {isTimerRunning ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current" />}
                <span>{isTimerRunning ? 'PAUSE' : 'START SESSION'}</span>
              </button>
              <button
                onClick={handleResetTimer}
                className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 cursor-pointer"
                title="Reset Session"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* SUBJECT SELECTION TABS */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
        {syllabi.map(subj => (
          <button
            key={subj.code}
            onClick={() => {
              sound.playClick();
              setSelectedSubjectCode(subj.code);
              setExpandedUnitIdx(0);
            }}
            className={`px-4 py-2 rounded-md text-xs font-mono tracking-wider transition-all whitespace-nowrap cursor-pointer flex items-center gap-2 ${
              selectedSubjectCode === subj.code
                ? 'bg-sky-950/80 border border-sky-400/50 text-sky-200 font-bold shadow-[0_0_12px_rgba(56,189,248,0.2)]'
                : 'bg-slate-900/40 border border-white/5 text-slate-400 hover:text-slate-200'
            }`}
          >
            <span>{subj.code}</span>
            <span className="text-[10px] px-1.5 py-0.2 rounded bg-white/5 text-slate-400">
              {subj.creditHours} cr
            </span>
          </button>
        ))}
      </div>

      {/* SELECTED SUBJECT DETAILS & SYLLABUS ACCORDION */}
      <div className="arc-card p-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
          <div>
            <div className="text-xs font-mono text-sky-400 font-bold uppercase">
              {selectedSubject.code} &bull; {selectedSubject.creditHours} CREDIT HOURS
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-white font-mono mt-1">
              {selectedSubject.name}
            </h2>
            <p className="text-xs font-mono text-slate-400 mt-1 max-w-2xl">
              {selectedSubject.description}
            </p>
          </div>

          {/* Completion Meter */}
          <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center p-3 rounded-lg border border-white/10 bg-black/40 min-w-[140px]">
            <span className="text-[10px] font-mono text-slate-400 uppercase">
              SYLLABUS PROGRESS
            </span>
            <span className="text-2xl font-mono font-bold text-sky-300">
              {subjectProgressPct}%
            </span>
            <span className="text-[10px] font-mono text-slate-400">
              {completedTopics} / {totalTopics} Topics
            </span>
          </div>
        </div>

        {/* Units Accordion */}
        <div className="space-y-4">
          {selectedSubject.units.map((unit, uIdx) => {
            const isExpanded = expandedUnitIdx === uIdx;
            const unitCompleted = unit.topics.filter(t => t.completed).length;
            const unitPct = Math.round((unitCompleted / unit.topics.length) * 100);

            return (
              <div
                key={unit.unitNumber}
                className="rounded-lg border border-white/10 bg-slate-900/30 overflow-hidden"
              >
                {/* Unit Header Bar */}
                <div
                  onClick={() => {
                    sound.playClick();
                    setExpandedUnitIdx(isExpanded ? null : uIdx);
                  }}
                  className="p-4 flex items-center justify-between cursor-pointer hover:bg-white/[0.02] transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-mono font-bold text-sky-400">
                      UNIT {unit.unitNumber}
                    </span>
                    <span className="text-sm font-mono text-white font-medium">
                      {unit.title}
                    </span>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                      <div className="w-20 bg-slate-800 rounded-full h-1.5 hidden sm:block">
                        <div
                          className="bg-sky-400 h-1.5 rounded-full"
                          style={{ width: `${unitPct}%` }}
                        />
                      </div>
                      <span className="text-xs font-mono text-slate-300">{unitPct}%</span>
                    </div>
                    {isExpanded ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
                  </div>
                </div>

                {/* Topics Checklist */}
                {isExpanded && (
                  <div className="p-4 pt-0 border-t border-white/5 space-y-2 mt-2">
                    {unit.topics.map(topic => (
                      <div
                        key={topic.id}
                        className="flex items-center justify-between p-2.5 rounded bg-black/30 border border-white/5 hover:border-white/15 transition-colors"
                      >
                        <label className="flex items-center gap-3 cursor-pointer flex-1">
                          <input
                            type="checkbox"
                            checked={topic.completed}
                            onChange={() => handleToggleTopic(selectedSubject.code, unit.unitNumber, topic.id)}
                            className="w-4 h-4 rounded text-sky-500 focus:ring-0 bg-slate-800 border-white/20"
                          />
                          <span className={`text-xs font-mono ${
                            topic.completed ? 'text-slate-400 line-through' : 'text-slate-200'
                          }`}>
                            {topic.title}
                          </span>
                        </label>

                        <button
                          onClick={() => {
                            setSelectedTopicForTimer(`${selectedSubject.code}: ${topic.title}`);
                            setTimerSecondsLeft(timerMode * 60);
                            sound.playClick();
                          }}
                          className="text-[10px] font-mono text-sky-400 hover:text-sky-300 px-2 py-0.5 rounded bg-sky-950/60 border border-sky-500/20 cursor-pointer"
                        >
                          LOAD IN TIMER
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* POST-STUDY REFLECTION MODAL: "DID YOU ACTUALLY LEARN IT?" */}
      {showReflectionModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="arc-card max-w-md w-full p-6 border-sky-500/40 bg-slate-950 space-y-4">
            <div className="border-b border-white/10 pb-3">
              <span className="text-[10px] font-mono text-sky-400 font-bold uppercase tracking-widest">
                SESSION AUDIT PROTOCOL
              </span>
              <h3 className="text-lg font-mono font-bold text-white uppercase mt-1">
                DID YOU ACTUALLY LEARN IT?
              </h3>
            </div>

            <div className="space-y-4 font-mono text-xs">
              <div>
                <label className="text-slate-400 block mb-1">OBJECTIVE AUDIT</label>
                <div className="grid grid-cols-3 gap-2">
                  {(['YES', 'PARTIALLY', 'NO'] as const).map(status => (
                    <button
                      key={status}
                      type="button"
                      onClick={() => setSessionLearnedStatus(status)}
                      className={`py-2 rounded font-bold uppercase cursor-pointer border ${
                        sessionLearnedStatus === status
                          ? status === 'YES' ? 'bg-emerald-950 border-emerald-500 text-emerald-300' :
                            status === 'PARTIALLY' ? 'bg-amber-950 border-amber-500 text-amber-300' :
                            'bg-rose-950 border-rose-500 text-rose-300'
                          : 'bg-slate-900 border-white/10 text-slate-400'
                      }`}
                    >
                      {status}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-slate-400 block mb-1">CONFIDENCE RATING (1-5)</label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map(num => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setSessionConfidence(num as any)}
                      className={`flex-1 py-1.5 rounded font-bold cursor-pointer border ${
                        sessionConfidence === num
                          ? 'bg-sky-500 text-slate-950 border-sky-400'
                          : 'bg-slate-900 border-white/10 text-slate-300'
                      }`}
                    >
                      {num}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-slate-400 block mb-1">SYNTHESIS / WHAT YOU RETAINED</label>
                <textarea
                  rows={3}
                  value={sessionResultNotes}
                  onChange={(e) => setSessionResultNotes(e.target.value)}
                  placeholder="Summarize the core mechanism in 1-2 sentences..."
                  className="w-full bg-slate-900 border border-white/10 rounded p-2 text-white focus:outline-none focus:border-sky-500"
                />
              </div>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                onClick={handleSaveReflection}
                className="px-4 py-2 rounded bg-sky-500 hover:bg-sky-400 text-slate-950 font-mono font-bold text-xs uppercase cursor-pointer"
              >
                LOG STUDY SESSION
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
