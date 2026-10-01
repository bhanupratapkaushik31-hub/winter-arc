'use client';

import React, { useState } from 'react';
import {
  BedDouble,
  Clock,
  Activity,
  Flame,
  Droplets,
  Sparkles,
  ShieldAlert,
  CheckCircle2,
  AlertTriangle,
  Plus,
  Minus,
  Footprints,
  Save,
  Moon
} from 'lucide-react';
import { UserProfile, RunningLog } from '@/types';
import { calculateSleepDuration } from '@/lib/utils';
import { sound } from '@/lib/sound';

interface DailyRoutineViewProps {
  profile: UserProfile;
  onUpdateProfile?: (updated: UserProfile) => void;
  runningLogs?: RunningLog[];
  onAddRunningLog?: (log: RunningLog) => void;
  waterGlasses?: number;
  stepCount?: number;
  onUpdateWater?: (glasses: number) => void;
  onUpdateSteps?: (steps: number) => void;
}

export const DailyRoutineView: React.FC<DailyRoutineViewProps> = ({
  profile,
  onUpdateProfile = () => {},
  runningLogs = [],
  onAddRunningLog = () => {},
  waterGlasses = 2,
  stepCount = 3420,
  onUpdateWater = () => {},
  onUpdateSteps = () => {}
}) => {
  const [bedtimeInput, setBedtimeInput] = useState(profile.targetBedtime || '21:45');
  const [wakeTimeInput, setWakeTimeInput] = useState(profile.wakeUpTime || '04:50');
  const [coldShowerChecked, setColdShowerChecked] = useState(true);
  const [skincareChecked, setSkincareChecked] = useState(true);
  const [prayerChecked, setPrayerChecked] = useState(true);

  // Running log form state
  const [showRunForm, setShowRunForm] = useState(false);
  const [distanceKm, setDistanceKm] = useState('2.5');
  const [durationMin, setDurationMin] = useState('20');
  const [perceivedEffort, setPerceivedEffort] = useState('5');
  const [calories, setCalories] = useState('180');
  const [exerciseType, setExerciseType] = useState<RunningLog['exerciseType']>('easy_jog');
  const [runNotes, setRunNotes] = useState('Week 1 beginner jog/walk intervals.');

  const sleepAnalysis = calculateSleepDuration(bedtimeInput, wakeTimeInput, 7);

  const handleSaveSleepSettings = () => {
    sound.playClick();
    onUpdateProfile({
      ...profile,
      targetBedtime: bedtimeInput,
      wakeUpTime: wakeTimeInput
    });
  };

  const handleLogRun = (e: React.FormEvent) => {
    e.preventDefault();
    sound.playComplete();

    const dist = parseFloat(distanceKm) || 2.5;
    const dur = parseInt(durationMin, 10) || 20;
    const pace = dist > 0 ? Number((dur / dist).toFixed(1)) : 8.0;

    const newLog: RunningLog = {
      id: `run-${Date.now()}`,
      date: '2026-10-01',
      distanceKm: dist,
      durationMinutes: dur,
      paceMinutesPerKm: pace,
      caloriesBurned: parseInt(calories, 10) || 180,
      perceivedEffort: parseInt(perceivedEffort, 10) || 5,
      exerciseType,
      notes: runNotes
    };

    onAddRunningLog(newLog);
    setShowRunForm(false);
  };

  const mottoText =
    profile.wakeUpMottoStyle === 'intense' ? 'WAKE THE FUCK UP.' :
    profile.wakeUpMottoStyle === 'stoic' ? 'RISE WITH INTENTION. NO COMPLAINTS.' :
    'TIME TO EXECUTE THE ARCHITECTURE.';

  return (
    <div className="space-y-6">
      {/* Hero Motto Header */}
      <div className="arc-card p-6 border-sky-500/30 bg-gradient-to-br from-slate-900 via-slate-950 to-[#040812] relative overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-sky-400 uppercase tracking-widest mb-1">
              <Clock className="w-4 h-4 text-sky-400" />
              <span>04:50 PROTOCOL WAKE CALL</span>
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white uppercase glow-text">
              {mottoText}
            </h1>
            <p className="text-xs font-mono text-slate-400 mt-2">
              The Winter Arc is won or lost in the first 10 minutes out of bed.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <select
              value={profile.wakeUpMottoStyle}
              onChange={(e) =>
                onUpdateProfile({
                  ...profile,
                  wakeUpMottoStyle: e.target.value as any
                })
              }
              className="bg-black/50 border border-white/10 rounded px-3 py-1.5 text-xs font-mono text-slate-300 focus:outline-none focus:border-sky-500"
            >
              <option value="intense">Intense (&ldquo;WAKE THE F*** UP&rdquo;)</option>
              <option value="stoic">Stoic (&ldquo;RISE WITH INTENTION&rdquo;)</option>
              <option value="professional">Professional (&ldquo;TIME TO EXECUTE&rdquo;)</option>
            </select>
          </div>
        </div>
      </div>

      {/* SLEEP GUARD SECTION */}
      <div className={`arc-card p-6 border transition-all ${
        sleepAnalysis.isSufficient
          ? 'border-sky-500/20 bg-slate-900/40'
          : 'border-amber-500/40 bg-amber-950/[0.08]'
      }`}>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <BedDouble className="w-5 h-5 text-sky-400" />
            <h2 className="text-base font-mono font-bold tracking-wider text-white uppercase">
              SLEEP GUARD & RECOVERY PROTOCOL
            </h2>
          </div>
          <span className={`text-xs font-mono px-2.5 py-0.5 rounded font-semibold ${
            sleepAnalysis.isSufficient
              ? 'bg-emerald-950/60 text-emerald-400 border border-emerald-500/30'
              : 'bg-amber-950/60 text-amber-300 border border-amber-500/30'
          }`}>
            {sleepAnalysis.isSufficient ? 'OPTIMAL DURATION' : 'RECOVERY ALERT'}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Bedtime & Wake Time Controls */}
          <div className="space-y-3">
            <div>
              <label className="text-xs font-mono text-slate-400 block mb-1">
                TARGET BEDTIME
              </label>
              <input
                type="time"
                value={bedtimeInput}
                onChange={(e) => setBedtimeInput(e.target.value)}
                className="w-full bg-black/40 border border-white/10 rounded px-3 py-2 text-sm font-mono text-white focus:outline-none focus:border-sky-500"
              />
            </div>

            <div>
              <label className="text-xs font-mono text-slate-400 block mb-1">
                WAKE UP TIME
              </label>
              <input
                type="time"
                value={wakeTimeInput}
                onChange={(e) => setWakeTimeInput(e.target.value)}
                className="w-full bg-black/40 border border-white/10 rounded px-3 py-2 text-sm font-mono text-white focus:outline-none focus:border-sky-500"
              />
            </div>

            <button
              onClick={handleSaveSleepSettings}
              className="w-full py-2 rounded bg-slate-800 hover:bg-slate-700 text-xs font-mono text-slate-200 transition-colors cursor-pointer flex items-center justify-center gap-1.5"
            >
              <Save className="w-3.5 h-3.5" />
              <span>UPDATE SLEEP TARGETS</span>
            </button>
          </div>

          {/* Sleep Duration Display */}
          <div className="flex flex-col justify-center items-center p-4 rounded-lg bg-black/30 border border-white/5 text-center">
            <span className="text-xs font-mono text-slate-400 uppercase tracking-widest">
              CALCULATED REST WINDOW
            </span>
            <div className="text-4xl font-mono font-black text-white mt-1">
              {sleepAnalysis.hours}h {sleepAnalysis.minutes}m
            </div>
            <span className="text-xs font-mono text-slate-400 mt-1">
              TARGET: 7.0+ HOURS MINIMUM
            </span>
          </div>

          {/* Sleep Guard Message */}
          <div className="flex flex-col justify-center p-4 rounded-lg border border-white/5 bg-slate-950/50 space-y-2">
            <div className="flex items-center gap-2">
              {sleepAnalysis.isSufficient ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              ) : (
                <AlertTriangle className="w-4 h-4 text-amber-400" />
              )}
              <span className="text-xs font-mono font-bold tracking-wider uppercase text-white">
                {sleepAnalysis.isSufficient ? 'REST INTEGRITY VERIFIED' : 'SLEEP DEFICIT WARNING'}
              </span>
            </div>
            <p className="text-xs font-mono text-slate-300 leading-relaxed">
              {sleepAnalysis.message}
            </p>
            {!sleepAnalysis.isSufficient && (
              <p className="text-xs font-mono text-amber-300/90 pt-1">
                &bull; If waking at {wakeTimeInput}, sleep no later than 21:45 to preserve neuroplasticity.
              </p>
            )}
          </div>
        </div>
      </div>

      {/* RUNNING PROGRESSION SYSTEM */}
      <div className="arc-card p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <div>
            <div className="flex items-center gap-2">
              <Activity className="w-5 h-5 text-sky-400" />
              <h2 className="text-base font-mono font-bold tracking-wider text-white uppercase">
                RUNNING & ENDURANCE PROGRESSION
              </h2>
            </div>
            <p className="text-xs font-mono text-slate-400 mt-1">
              Phase I Foundation: Easy jog/walk intervals. Progressive overload without injury.
            </p>
          </div>

          <button
            onClick={() => setShowRunForm(!showRunForm)}
            className="px-3 py-1.5 rounded bg-sky-950 border border-sky-500/40 text-sky-300 hover:bg-sky-900 text-xs font-mono tracking-wider transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>LOG RUNNING SESSION</span>
          </button>
        </div>

        {/* Progression Stage Roadmap */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 mb-6">
          {[
            { week: 'WEEK 1', title: 'Easy Jog / Walk', target: '2.0 – 2.5 km', active: true },
            { week: 'WEEK 2', title: 'Duration Increase', target: '3.0 – 3.5 km', active: false },
            { week: 'WEEK 3', title: 'Continuous Jog', target: '4.0 km steady', active: false },
            { week: 'WEEKS 4+', title: 'Endurance & Pace', target: '5.0 km benchmark', active: false },
          ].map((stage, idx) => (
            <div
              key={idx}
              className={`p-3 rounded-lg border text-xs font-mono ${
                stage.active
                  ? 'border-sky-500/40 bg-sky-950/30 text-white'
                  : 'border-white/5 bg-slate-900/20 text-slate-400'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="font-bold text-sky-400">{stage.week}</span>
                {stage.active && <span className="text-[10px] px-1.5 py-0.2 rounded bg-sky-500/20 text-sky-300">CURRENT</span>}
              </div>
              <div className="font-semibold text-slate-200">{stage.title}</div>
              <div className="text-[11px] text-slate-400 mt-0.5">{stage.target}</div>
            </div>
          ))}
        </div>

        {/* Modal/Dropdown Run Logger Form */}
        {showRunForm && (
          <form onSubmit={handleLogRun} className="p-4 rounded-lg bg-black/40 border border-sky-500/30 space-y-4 mb-6">
            <div className="text-xs font-mono font-bold tracking-wider text-sky-300 uppercase">
              RECORD MANUAL SESSION DATA (NO SENSOR GUESSWORK)
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div>
                <label className="text-[11px] font-mono text-slate-400">DISTANCE (KM)</label>
                <input
                  type="number"
                  step="0.1"
                  value={distanceKm}
                  onChange={(e) => setDistanceKm(e.target.value)}
                  className="w-full bg-slate-900 border border-white/10 rounded px-2.5 py-1.5 text-xs font-mono text-white mt-1"
                  required
                />
              </div>
              <div>
                <label className="text-[11px] font-mono text-slate-400">DURATION (MIN)</label>
                <input
                  type="number"
                  value={durationMin}
                  onChange={(e) => setDurationMin(e.target.value)}
                  className="w-full bg-slate-900 border border-white/10 rounded px-2.5 py-1.5 text-xs font-mono text-white mt-1"
                  required
                />
              </div>
              <div>
                <label className="text-[11px] font-mono text-slate-400">PERCEIVED EFFORT (1-10)</label>
                <input
                  type="number"
                  min="1"
                  max="10"
                  value={perceivedEffort}
                  onChange={(e) => setPerceivedEffort(e.target.value)}
                  className="w-full bg-slate-900 border border-white/10 rounded px-2.5 py-1.5 text-xs font-mono text-white mt-1"
                />
              </div>
              <div>
                <label className="text-[11px] font-mono text-slate-400">CALORIES (OPTIONAL)</label>
                <input
                  type="number"
                  value={calories}
                  onChange={(e) => setCalories(e.target.value)}
                  className="w-full bg-slate-900 border border-white/10 rounded px-2.5 py-1.5 text-xs font-mono text-white mt-1"
                />
              </div>
            </div>

            <div>
              <label className="text-[11px] font-mono text-slate-400">SESSION TYPE</label>
              <select
                value={exerciseType}
                onChange={(e) => setExerciseType(e.target.value as any)}
                className="w-full bg-slate-900 border border-white/10 rounded px-2.5 py-1.5 text-xs font-mono text-white mt-1"
              >
                <option value="easy_jog">Easy Jog / Walk Intervals</option>
                <option value="tempo">Tempo Pace</option>
                <option value="intervals">High Intensity Intervals</option>
                <option value="brisk_walk">Brisk Walk Recovery</option>
              </select>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowRunForm(false)}
                className="px-3 py-1.5 rounded bg-slate-800 text-xs font-mono text-slate-300 hover:bg-slate-700 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-1.5 rounded bg-sky-500 hover:bg-sky-400 text-slate-950 font-mono font-bold text-xs cursor-pointer"
              >
                Save Running Entry
              </button>
            </div>
          </form>
        )}

        {/* Recent Running Sessions Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-mono">
            <thead>
              <tr className="border-b border-white/10 text-slate-400">
                <th className="py-2">DATE</th>
                <th className="py-2">DISTANCE</th>
                <th className="py-2">DURATION</th>
                <th className="py-2">PACE</th>
                <th className="py-2">RPE (EFFORT)</th>
                <th className="py-2">TYPE</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {runningLogs.map(log => (
                <tr key={log.id} className="hover:bg-white/[0.02]">
                  <td className="py-2.5 text-white font-medium">{log.date}</td>
                  <td className="py-2.5 text-sky-300 font-bold">{log.distanceKm} km</td>
                  <td className="py-2.5 text-slate-300">{log.durationMinutes} mins</td>
                  <td className="py-2.5 text-slate-400">{log.paceMinutesPerKm} min/km</td>
                  <td className="py-2.5 text-slate-300">{log.perceivedEffort} / 10</td>
                  <td className="py-2.5 text-slate-400 uppercase">{log.exerciseType.replace('_', ' ')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* POST-WORKOUT HYGIENE & CENTERING */}
      <div className="arc-card p-6">
        <h3 className="text-sm font-mono font-bold tracking-wider text-white uppercase mb-4">
          POST-WORKOUT HYGIENE & CENTERING PROTOCOLS
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <label className="flex items-center gap-3 p-3.5 rounded-lg border border-white/10 bg-slate-900/40 cursor-pointer hover:border-sky-500/30">
            <input
              type="checkbox"
              checked={coldShowerChecked}
              onChange={(e) => {
                sound.playClick();
                setColdShowerChecked(e.target.checked);
              }}
              className="w-4 h-4 rounded text-sky-500 focus:ring-0 bg-slate-800"
            />
            <div>
              <div className="text-xs font-mono font-bold text-white">COLD SHOWER FINISH</div>
              <div className="text-[11px] font-mono text-slate-400">Vasoconstriction & dopamine reset</div>
            </div>
          </label>

          <label className="flex items-center gap-3 p-3.5 rounded-lg border border-white/10 bg-slate-900/40 cursor-pointer hover:border-sky-500/30">
            <input
              type="checkbox"
              checked={skincareChecked}
              onChange={(e) => {
                sound.playClick();
                setSkincareChecked(e.target.checked);
              }}
              className="w-4 h-4 rounded text-sky-500 focus:ring-0 bg-slate-800"
            />
            <div>
              <div className="text-xs font-mono font-bold text-white">SKINCARE & GROOMING</div>
              <div className="text-[11px] font-mono text-slate-400">Cleanser, moisturizer, SPF</div>
            </div>
          </label>

          <label className="flex items-center gap-3 p-3.5 rounded-lg border border-white/10 bg-slate-900/40 cursor-pointer hover:border-sky-500/30">
            <input
              type="checkbox"
              checked={prayerChecked}
              onChange={(e) => {
                sound.playClick();
                setPrayerChecked(e.target.checked);
              }}
              className="w-4 h-4 rounded text-sky-500 focus:ring-0 bg-slate-800"
            />
            <div>
              <div className="text-xs font-mono font-bold text-white">PRAYER / QUIET TIME</div>
              <div className="text-[11px] font-mono text-slate-400">10 mins mental stillness & gratitude</div>
            </div>
          </label>
        </div>
      </div>

      {/* HYDRATION & STEPS TELEMETRY */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="arc-card p-6 border-sky-500/20">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Droplets className="w-5 h-5 text-sky-400" />
              <h3 className="text-sm font-mono font-bold tracking-wider text-white uppercase">
                HYDRATION PROTOCOL (TARGET: 8 GLASSES)
              </h3>
            </div>
            <span className="text-xs font-mono text-sky-400 font-bold">
              {waterGlasses} / 8 ({Math.min(100, Math.round((waterGlasses / 8) * 100))}%)
            </span>
          </div>
          <div className="flex items-center justify-between gap-4 p-4 rounded-lg bg-black/40 border border-white/5">
            <button
              onClick={() => {
                sound.playClick();
                onUpdateWater(Math.max(0, waterGlasses - 1));
              }}
              className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 border border-white/10"
              title="Decrement glass"
            >
              <Minus className="w-4 h-4" />
            </button>
            <div className="flex gap-1.5 flex-wrap justify-center">
              {Array.from({ length: 8 }).map((_, i) => (
                <div
                  key={i}
                  onClick={() => {
                    sound.playClick();
                    onUpdateWater(i + 1);
                  }}
                  className={`w-7 h-10 rounded cursor-pointer border transition-all flex items-end justify-center pb-1 ${
                    i < waterGlasses
                      ? 'bg-sky-500/30 border-sky-400 text-sky-300'
                      : 'bg-slate-900 border-white/10 text-slate-600'
                  }`}
                >
                  <span className="text-[10px] font-mono font-bold">{i + 1}</span>
                </div>
              ))}
            </div>
            <button
              onClick={() => {
                sound.playClick();
                onUpdateWater(Math.min(16, waterGlasses + 1));
              }}
              className="p-2 rounded-lg bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold"
              title="Add 1 glass (250ml)"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="arc-card p-6 border-emerald-500/20">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Footprints className="w-5 h-5 text-emerald-400" />
              <h3 className="text-sm font-mono font-bold tracking-wider text-white uppercase">
                DAILY STEP ACCUMULATION (TARGET: 8,000)
              </h3>
            </div>
            <span className="text-xs font-mono text-emerald-400 font-bold">
              {stepCount.toLocaleString()} STEPS
            </span>
          </div>
          <div className="space-y-3">
            <div className="w-full bg-slate-900 rounded-full h-2.5 overflow-hidden border border-white/5">
              <div
                className="bg-emerald-500 h-full rounded-full transition-all duration-300"
                style={{ width: `${Math.min(100, Math.round((stepCount / 8000) * 100))}%` }}
              />
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => {
                  sound.playClick();
                  onUpdateSteps(stepCount + 500);
                }}
                className="flex-1 py-2 rounded bg-white/5 hover:bg-white/10 text-xs font-mono text-slate-300 border border-white/10"
              >
                +500 STEPS
              </button>
              <button
                onClick={() => {
                  sound.playClick();
                  onUpdateSteps(stepCount + 1000);
                }}
                className="flex-1 py-2 rounded bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-400 text-xs font-mono font-bold border border-emerald-500/30"
              >
                +1,000 STEPS
              </button>
              <button
                onClick={() => {
                  sound.playClick();
                  onUpdateSteps(stepCount + 2000);
                }}
                className="flex-1 py-2 rounded bg-white/5 hover:bg-white/10 text-xs font-mono text-slate-300 border border-white/10"
              >
                +2,000 STEPS
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
