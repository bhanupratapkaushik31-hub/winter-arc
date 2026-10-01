'use client';

import React, { useState, useEffect } from 'react';
import {
  Mic,
  Languages,
  Play,
  Pause,
  RotateCcw,
  CheckCircle2,
  Volume2,
  Sparkles
} from 'lucide-react';
import { SpeakingExercise } from '@/types';
import { SPEAKING_EXERCISES } from '@/data/speaking';
import { sound } from '@/lib/sound';

interface SpeakingLabViewProps {
  dayNumber?: number;
  currentDate?: string;
}

export const SpeakingLabView: React.FC<SpeakingLabViewProps> = ({
  dayNumber = 1,
  currentDate = '2026-10-01'
}) => {
  const [exercises, setExercises] = useState<SpeakingExercise[]>(SPEAKING_EXERCISES);
  const [activeLang, setActiveLang] = useState<'English' | 'Hindi' | 'Spanish'>('English');

  // Speaking Practice Timer
  const [timerSeconds, setTimerSeconds] = useState<number>(120);
  const [isRecording, setIsRecording] = useState<boolean>(false);

  const currentExercise = exercises.find(e => e.language === activeLang) || exercises[0];

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isRecording) {
      interval = setInterval(() => {
        setTimerSeconds(prev => {
          if (prev <= 1) {
            setIsRecording(false);
            sound.playComplete();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isRecording]);

  const handleSelectLang = (lang: 'English' | 'Hindi' | 'Spanish') => {
    sound.playClick();
    setActiveLang(lang);
    const ex = exercises.find(e => e.language === lang);
    if (ex) {
      setTimerSeconds(ex.durationSeconds);
      setIsRecording(false);
    }
  };

  const handleToggleRecord = () => {
    sound.playClick();
    setIsRecording(!isRecording);
  };

  const handleMarkComplete = () => {
    sound.playComplete();
    const updated = exercises.map(e => {
      if (e.id === currentExercise.id) {
        return { ...e, completed: true };
      }
      return e;
    });
    setExercises(updated);
  };

  const timerMin = Math.floor(timerSeconds / 60);
  const timerSec = timerSeconds % 60;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="arc-card p-6 border-sky-500/20 bg-gradient-to-r from-slate-900 via-slate-950 to-[#03060d]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-sky-400 uppercase tracking-widest mb-1">
              <Mic className="w-4 h-4 text-sky-400" />
              <span>VOCAL COMMAND &bull; TRI-LINGUAL SPEAKING LAB</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white uppercase">
              COMMUNICATION TRAINING
            </h1>
            <p className="text-xs font-mono text-slate-400 mt-1">
              English (Professional), Hindi (Articulate Diction), Spanish (SPA602 University Alignment).
            </p>
          </div>
        </div>
      </div>

      {/* Language Tabs */}
      <div className="flex items-center gap-3">
        {(['English', 'Hindi', 'Spanish'] as const).map(lang => (
          <button
            key={lang}
            onClick={() => handleSelectLang(lang)}
            className={`px-5 py-2.5 rounded-lg text-xs font-mono font-bold tracking-wider uppercase transition-all cursor-pointer ${
              activeLang === lang
                ? 'bg-sky-500 text-slate-950 shadow-[0_0_15px_rgba(56,189,248,0.3)]'
                : 'bg-slate-900/60 border border-white/5 text-slate-400 hover:text-white'
            }`}
          >
            {lang} {lang === 'Spanish' ? '(SPA602)' : ''}
          </button>
        ))}
      </div>

      {/* ACTIVE SPEAKING PROMPT CARD */}
      <div className="arc-card p-6 border-sky-500/30 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
          <div>
            <span className="text-xs font-mono text-sky-400 uppercase font-semibold">
              TODAY&apos;S ORAL MISSION &bull; {currentExercise.language.toUpperCase()}
            </span>
            <h2 className="text-xl sm:text-2xl font-mono font-black text-white mt-1">
              {currentExercise.title}
            </h2>
          </div>

          <button
            onClick={handleMarkComplete}
            className={`px-4 py-2 rounded-lg text-xs font-mono font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 cursor-pointer ${
              currentExercise.completed
                ? 'bg-emerald-600 text-white'
                : 'bg-slate-900 border border-emerald-500/40 text-emerald-300 hover:bg-emerald-950'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{currentExercise.completed ? 'COMPLETED' : 'MARK VERIFIED'}</span>
          </button>
        </div>

        {/* Prompt Text */}
        <div className="p-4 rounded-lg bg-black/40 border border-white/5 space-y-2">
          <span className="text-[11px] font-mono tracking-widest text-slate-400 uppercase">
            SPEAKING PROMPT:
          </span>
          <p className="text-sm font-mono text-slate-200 leading-relaxed font-medium">
            {currentExercise.prompt}
          </p>
        </div>

        {/* Tactical Speaking Guidelines */}
        <div className="space-y-2">
          <span className="text-xs font-mono text-slate-400 uppercase font-semibold">
            EXECUTION CHECKLIST:
          </span>
          <ul className="space-y-1.5 pl-2">
            {currentExercise.guidelines.map((g, idx) => (
              <li key={idx} className="text-xs font-mono text-slate-300 flex items-start gap-2">
                <span className="text-sky-400 font-bold">&bull;</span>
                <span>{g}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Active Speaking Stopwatch */}
        <div className="p-6 rounded-lg bg-slate-900/50 border border-white/10 flex flex-col items-center justify-center space-y-3">
          <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest">
            {isRecording ? 'LIVE SPEAKING TIME' : 'TARGET DURATION'}
          </span>
          <div className="text-5xl font-mono font-black text-white tracking-widest">
            {String(timerMin).padStart(2, '0')}:{String(timerSec).padStart(2, '0')}
          </div>
          <div className="flex gap-3 pt-2">
            <button
              onClick={handleToggleRecord}
              className={`px-6 py-2.5 rounded-lg font-mono text-xs font-bold uppercase tracking-wider flex items-center gap-2 cursor-pointer ${
                isRecording
                  ? 'bg-rose-600 text-white animate-pulse'
                  : 'bg-sky-500 hover:bg-sky-400 text-slate-950 shadow-lg shadow-sky-500/20'
              }`}
            >
              {isRecording ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current" />}
              <span>{isRecording ? 'PAUSE RECORDING' : 'START SPEAKING'}</span>
            </button>
            <button
              onClick={() => {
                sound.playClick();
                setIsRecording(false);
                setTimerSeconds(currentExercise.durationSeconds);
              }}
              className="p-2.5 rounded-lg bg-slate-800 text-slate-300 hover:bg-slate-700 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
