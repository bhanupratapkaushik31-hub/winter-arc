'use client';

import React, { useState } from 'react';
import {
  Activity,
  Droplets,
  Footprints,
  Plus,
  Flame,
  Dumbbell,
  CheckCircle2,
  TrendingUp
} from 'lucide-react';
import { RunningLog, WorkoutLog, StrengthExercise } from '@/types';
import { sound } from '@/lib/sound';

interface FitnessViewProps {
  runningLogs?: RunningLog[];
  onAddRunningLog?: (log: RunningLog) => void;
  onUpdateRunningLogs?: (logs: RunningLog[]) => void;
  workoutLogs?: WorkoutLog[];
  onUpdateWorkoutLogs?: (logs: WorkoutLog[]) => void;
  waterGlasses?: number;
  onUpdateWaterGlasses?: (count: number) => void;
  stepCount?: number;
  onUpdateStepCount?: (count: number) => void;
  currentDate?: string;
  dayNumber?: number;
}

export const FitnessView: React.FC<FitnessViewProps> = ({
  runningLogs = [],
  onAddRunningLog = () => {},
  onUpdateRunningLogs = () => {},
  workoutLogs = [],
  onUpdateWorkoutLogs = () => {},
  waterGlasses = 2,
  onUpdateWaterGlasses = () => {},
  stepCount = 3420,
  onUpdateStepCount = () => {},
  currentDate = '2026-10-01',
  dayNumber = 1
}) => {
  // Workout state
  const [exercises, setExercises] = useState<StrengthExercise[]>([
    {
      id: 'ex-1',
      name: 'Push-ups (Standard & Diamond)',
      sets: [
        { setNumber: 1, reps: 20, completed: true },
        { setNumber: 2, reps: 20, completed: true },
        { setNumber: 3, reps: 15, completed: false }
      ]
    },
    {
      id: 'ex-2',
      name: 'Bodyweight Squats & Calf Raises',
      sets: [
        { setNumber: 1, reps: 25, completed: true },
        { setNumber: 2, reps: 25, completed: false },
        { setNumber: 3, reps: 25, completed: false }
      ]
    },
    {
      id: 'ex-3',
      name: 'Plank Hold (Core Conditioning)',
      sets: [
        { setNumber: 1, reps: 60, completed: true },
        { setNumber: 2, reps: 60, completed: false }
      ]
    }
  ]);

  const [stepInput, setStepInput] = useState(stepCount.toString());

  const handleToggleSet = (exId: string, setIdx: number) => {
    sound.playClick();
    const updated = exercises.map(ex => {
      if (ex.id === exId) {
        const newSets = [...ex.sets];
        newSets[setIdx] = { ...newSets[setIdx], completed: !newSets[setIdx].completed };
        return { ...ex, sets: newSets };
      }
      return ex;
    });
    setExercises(updated);
  };

  const handleAddGlass = () => {
    sound.playClick();
    if (waterGlasses < 12) {
      onUpdateWaterGlasses(waterGlasses + 1);
    }
  };

  const handleRemoveGlass = () => {
    sound.playClick();
    if (waterGlasses > 0) {
      onUpdateWaterGlasses(waterGlasses - 1);
    }
  };

  const handleSaveSteps = (e: React.FormEvent) => {
    e.preventDefault();
    sound.playClick();
    const val = parseInt(stepInput, 10) || 0;
    onUpdateStepCount(val);
  };

  const stepTier =
    stepCount >= 12000 ? 'ADVANCED' :
    stepCount >= 10000 ? 'ENDURANCE' :
    stepCount >= 7000 ? 'CONSISTENCY' : 'FOUNDATION';

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="arc-card p-6 border-sky-500/20 bg-gradient-to-r from-slate-900 via-slate-950 to-[#03060d]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-sky-400 uppercase tracking-widest mb-1">
              <Activity className="w-4 h-4 text-sky-400" />
              <span>PHYSICAL RESILIENCE & RECOVERY HUD</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white uppercase">
              FITNESS, WATER &amp; MOVEMENT
            </h1>
            <p className="text-xs font-mono text-slate-400 mt-1">
              The body is the vehicle for your intellect. Sustainable progressive overload.
            </p>
          </div>
        </div>
      </div>

      {/* WATER & STEPS SIDE-BY-SIDE CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Visual Water Tracker Card */}
        <div className="arc-card p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Droplets className="w-5 h-5 text-sky-400" />
              <h2 className="text-sm font-mono font-bold text-white uppercase tracking-wider">
                HYDRATION MATRIX (3.5L TARGET)
              </h2>
            </div>
            <span className="text-xs font-mono text-sky-300 font-bold">
              {waterGlasses} / 8 GLASSES ({((waterGlasses * 400) / 1000).toFixed(1)}L)
            </span>
          </div>

          {/* Interactive Glasses Row */}
          <div className="grid grid-cols-4 sm:grid-cols-8 gap-2 py-4">
            {Array.from({ length: 8 }).map((_, idx) => {
              const isFilled = idx < waterGlasses;
              return (
                <button
                  key={idx}
                  onClick={() => {
                    sound.playClick();
                    onUpdateWaterGlasses(idx + 1 === waterGlasses ? idx : idx + 1);
                  }}
                  className={`flex flex-col items-center justify-center p-3 rounded-lg border transition-all cursor-pointer ${
                    isFilled
                      ? 'bg-sky-500/20 border-sky-400 text-sky-300 shadow-[0_0_15px_rgba(56,189,248,0.25)]'
                      : 'bg-slate-900/40 border-white/5 text-slate-600 hover:border-white/20'
                  }`}
                >
                  <Droplets className={`w-6 h-6 ${isFilled ? 'fill-sky-400 text-sky-400' : ''}`} />
                  <span className="text-[10px] font-mono mt-1 font-semibold">
                    {idx + 1}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-white/5 text-xs font-mono">
            <span className="text-slate-400">Glass size: 400ml</span>
            <div className="flex gap-2">
              <button
                onClick={handleRemoveGlass}
                className="px-2.5 py-1 rounded bg-slate-800 text-slate-300 hover:bg-slate-700 cursor-pointer"
              >
                - 1 Glass
              </button>
              <button
                onClick={handleAddGlass}
                className="px-2.5 py-1 rounded bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold cursor-pointer"
              >
                + 1 Glass
              </button>
            </div>
          </div>
        </div>

        {/* Step Tracker Card */}
        <div className="arc-card p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Footprints className="w-5 h-5 text-emerald-400" />
              <h2 className="text-sm font-mono font-bold text-white uppercase tracking-wider">
                DAILY STEP ACCUMULATION
              </h2>
            </div>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-950 border border-emerald-500/30 text-emerald-300 font-bold uppercase">
              TIER: {stepTier}
            </span>
          </div>

          <div className="flex items-center justify-between p-4 rounded-lg bg-black/40 border border-white/5">
            <div>
              <span className="text-[10px] font-mono text-slate-400 uppercase">TODAY&apos;S TOTAL</span>
              <div className="text-3xl font-mono font-black text-white mt-0.5">
                {stepCount.toLocaleString()}
              </div>
              <span className="text-xs font-mono text-slate-400">Target: 8,000+ steps</span>
            </div>

            <div className="text-right">
              <div className="text-xs font-mono text-emerald-400 font-bold">
                {Math.round((stepCount / 8000) * 100)}%
              </div>
              <div className="w-24 bg-slate-800 rounded-full h-2 mt-1">
                <div
                  className="bg-emerald-400 h-2 rounded-full"
                  style={{ width: `${Math.min(100, Math.round((stepCount / 8000) * 100))}%` }}
                />
              </div>
            </div>
          </div>

          <form onSubmit={handleSaveSteps} className="flex gap-2">
            <input
              type="number"
              value={stepInput}
              onChange={(e) => setStepInput(e.target.value)}
              placeholder="Enter steps manually..."
              className="flex-1 bg-slate-900 border border-white/10 rounded px-3 py-1.5 text-xs font-mono text-white focus:outline-none focus:border-emerald-500"
            />
            <button
              type="submit"
              className="px-4 py-1.5 rounded bg-emerald-600 hover:bg-emerald-500 text-white font-mono text-xs font-bold uppercase cursor-pointer"
            >
              Update Steps
            </button>
          </form>
        </div>
      </div>

      {/* STRENGTH EXERCISE LOGGING */}
      <div className="arc-card p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Dumbbell className="w-5 h-5 text-sky-400" />
            <h2 className="text-sm font-mono font-bold text-white uppercase tracking-wider">
              CALISTHENICS & STRENGTH ROUTINE
            </h2>
          </div>
          <span className="text-xs font-mono text-slate-400">TODAY: PUSH &amp; CORE FOCUS</span>
        </div>

        <div className="space-y-4">
          {exercises.map(ex => (
            <div key={ex.id} className="p-4 rounded-lg bg-black/30 border border-white/5 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-white">{ex.name}</span>
                <span className="text-[10px] font-mono text-slate-400">{ex.sets.length} Sets Total</span>
              </div>

              <div className="grid grid-cols-3 gap-2">
                {ex.sets.map((set, sIdx) => (
                  <button
                    key={sIdx}
                    onClick={() => handleToggleSet(ex.id, sIdx)}
                    className={`py-2 px-3 rounded text-xs font-mono flex items-center justify-between cursor-pointer border transition-all ${
                      set.completed
                        ? 'bg-sky-950/60 border-sky-400/60 text-sky-200'
                        : 'bg-slate-900/60 border-white/5 text-slate-400 hover:text-white'
                    }`}
                  >
                    <span>SET {set.setNumber} &bull; {set.reps} reps</span>
                    {set.completed ? (
                      <CheckCircle2 className="w-3.5 h-3.5 text-sky-400" />
                    ) : (
                      <div className="w-3.5 h-3.5 rounded-full border border-slate-600" />
                    )}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
