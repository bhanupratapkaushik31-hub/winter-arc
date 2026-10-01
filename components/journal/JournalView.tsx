'use client';

import React, { useState } from 'react';
import { Moon, Save, CheckCircle2, AlertTriangle, ArrowRight } from 'lucide-react';
import { NightDebrief } from '@/types';
import { sound } from '@/lib/sound';

interface JournalViewProps {
  journals: Record<string, NightDebrief>;
  onSaveJournal: (journal: NightDebrief) => void;
  currentDate?: string;
  dayNumber?: number;
}

export const JournalView: React.FC<JournalViewProps> = ({
  journals,
  onSaveJournal,
  currentDate = '2026-10-01',
  dayNumber = 1,
}) => {
  const existing = journals[currentDate];

  const [form, setForm] = useState({
    accomplishments: existing?.accomplishments || '',
    failures: existing?.failures || '',
    whyFailed: existing?.whyFailed || '',
    distractions: existing?.distractions || '',
    learnedToday: existing?.learnedToday || '',
    proudOf: existing?.proudOf || '',
    tomorrowImprovement: existing?.tomorrowImprovement || '',
    tomorrowFirstMove: existing?.tomorrowFirstMove || '',
  });
  const [saved, setSaved] = useState(!!existing);

  const prompts = [
    { key: 'accomplishments', label: '01. WHAT DID I ACCOMPLISH TODAY?', placeholder: 'List concrete tasks completed, concepts learned, distances run...', rows: 3 },
    { key: 'failures', label: '02. WHAT DID I FAIL TO DO?', placeholder: 'Honest accounting — no self-flagellation, no rationalizing...', rows: 2 },
    { key: 'whyFailed', label: '03. WHY DID THE FAILURE HAPPEN?', placeholder: 'Root cause: distraction, poor planning, fatigue, environment?', rows: 2 },
    { key: 'distractions', label: '04. WHAT DISTRACTED ME?', placeholder: 'Identify friction sources — phone, social media, noise, anxiety...', rows: 2 },
    { key: 'learnedToday', label: '05. WHAT DID I LEARN?', placeholder: 'Technical insight, soft skill, self-awareness, worldview...', rows: 3 },
    { key: 'proudOf', label: '06. WHAT AM I PROUD OF?', placeholder: 'Even one small disciplined act counts...', rows: 2 },
    { key: 'tomorrowImprovement', label: '07. WHAT WILL I IMPROVE TOMORROW?', placeholder: 'ONE specific behavior change, not a wishlist...', rows: 2 },
  ];

  const handleChange = (key: string, val: string) => {
    setForm(prev => ({ ...prev, [key]: val }));
    setSaved(false);
  };

  const handleSave = () => {
    sound.playComplete();
    const journal: NightDebrief = {
      date: currentDate,
      dayNumber,
      ...form,
      submittedAt: new Date().toISOString(),
    };
    onSaveJournal(journal);
    setSaved(true);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="arc-card p-6 border-sky-500/20 bg-gradient-to-r from-slate-900 via-slate-950 to-[#030610]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-sky-400 uppercase tracking-widest mb-1">
              <Moon className="w-4 h-4 text-sky-400" />
              <span>NIGHT DEBRIEF &bull; DAY {dayNumber.toString().padStart(2, '0')} / 92 &bull; {currentDate}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white uppercase">
              NIGHT DEBRIEF &amp; AFTER-ACTION
            </h1>
            <p className="text-xs font-mono text-slate-400 mt-1">
              Private. Honest. Required. The gap between who you are and who you want to be is closed here.
            </p>
          </div>
          {saved && (
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-emerald-950/60 border border-emerald-500/30">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span className="text-xs font-mono text-emerald-300 font-bold">DEBRIEF LOGGED</span>
            </div>
          )}
        </div>
      </div>

      {/* Journal Prompts */}
      <div className="space-y-4">
        {prompts.map(({ key, label, placeholder, rows }) => (
          <div key={key} className="arc-card p-5 space-y-2">
            <label className="text-xs font-mono font-bold tracking-wider text-sky-400 uppercase">{label}</label>
            <textarea
              rows={rows}
              value={(form as any)[key]}
              onChange={(e) => handleChange(key, e.target.value)}
              placeholder={placeholder}
              className="w-full bg-black/50 border border-white/10 rounded-lg p-3 text-sm font-mono text-slate-200 placeholder-slate-600 focus:outline-none focus:border-sky-500/50 resize-none leading-relaxed"
            />
          </div>
        ))}

        {/* Tomorrow's First Move — special card */}
        <div className="arc-card p-6 border-sky-500/30 bg-gradient-to-r from-sky-950/20 via-slate-950 to-[#030610] space-y-3">
          <div className="flex items-center gap-2">
            <ArrowRight className="w-5 h-5 text-sky-400" />
            <label className="text-sm font-mono font-black tracking-wider text-white uppercase">
              WRITE TOMORROW&apos;S FIRST MOVE.
            </label>
          </div>
          <p className="text-xs font-mono text-slate-400">
            Not a to-do list. One specific, concrete first action you will execute before 05:10 tomorrow.
          </p>
          <textarea
            rows={2}
            value={form.tomorrowFirstMove}
            onChange={(e) => handleChange('tomorrowFirstMove', e.target.value)}
            placeholder="Example: 04:50 alarm fires → feet on floor → drink 500ml water → lace up running shoes."
            className="w-full bg-black/50 border border-sky-500/30 rounded-lg p-3 text-sm font-mono text-sky-100 placeholder-slate-600 focus:outline-none focus:border-sky-400 resize-none"
          />
        </div>
      </div>

      {/* Save Button */}
      <div className="flex justify-end">
        <button
          onClick={handleSave}
          className="px-8 py-3 rounded-lg bg-sky-500 hover:bg-sky-400 text-slate-950 font-mono font-black text-sm uppercase tracking-wider flex items-center gap-2 cursor-pointer shadow-lg shadow-sky-500/20 transition-all"
        >
          <Save className="w-4 h-4" />
          <span>LOCK IN DEBRIEF</span>
        </button>
      </div>

      {/* Past Entries Preview */}
      {Object.keys(journals).length > 0 && (
        <div className="arc-card p-5 space-y-3">
          <h3 className="text-xs font-mono font-bold text-slate-300 uppercase tracking-wider">PREVIOUS DEBRIEF ENTRIES</h3>
          <div className="space-y-2">
            {Object.entries(journals).slice(0, 5).map(([date, j]) => (
              <div key={date} className="flex items-center justify-between p-3 rounded bg-slate-900/40 border border-white/5 text-xs font-mono">
                <span className="text-white font-bold">{date} — Day {j.dayNumber}</span>
                <span className="text-slate-400 truncate max-w-xs">
                  {j.tomorrowFirstMove ? `→ ${j.tomorrowFirstMove.slice(0, 60)}...` : 'Entry saved'}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
