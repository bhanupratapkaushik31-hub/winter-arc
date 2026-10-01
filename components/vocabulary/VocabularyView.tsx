'use client';

import React, { useState } from 'react';
import {
  Languages,
  CheckCircle2,
  Bookmark,
  Volume2,
  Sparkles,
  RefreshCw
} from 'lucide-react';
import { VocabularyWord } from '@/types';
import { VOCABULARY_BANK } from '@/data/vocabulary';
import { sound } from '@/lib/sound';

interface VocabularyViewProps {
  dayNumber?: number;
}

export const VocabularyView: React.FC<VocabularyViewProps> = ({
  dayNumber = 1
}) => {
  const [words, setWords] = useState<VocabularyWord[]>(VOCABULARY_BANK);

  const handleUpdateStatus = (wordId: string, status: VocabularyWord['status']) => {
    sound.playClick();
    const updated = words.map(w => {
      if (w.id === wordId) {
        return { ...w, status };
      }
      return w;
    });
    setWords(updated);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="arc-card p-6 border-sky-500/20 bg-gradient-to-r from-slate-900 via-slate-950 to-[#03060d]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-sky-400 uppercase tracking-widest mb-1">
              <Languages className="w-4 h-4 text-sky-400" />
              <span>LEXICAL PRECISION &bull; SPACED REPETITION ENGINE</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white uppercase">
              VOCABULARY ENGINE
            </h1>
            <p className="text-xs font-mono text-slate-400 mt-1">
              3 to 5 high-impact words daily with English, Hindi nuances, and usage contexts.
            </p>
          </div>
        </div>
      </div>

      {/* Words Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {words.map((word) => (
          <div
            key={word.id}
            className="arc-card p-6 border-white/10 hover:border-sky-500/30 space-y-4"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-xl font-mono font-bold text-white">
                    {word.word}
                  </h3>
                  <span className="text-xs font-mono text-slate-400">
                    {word.pronunciation}
                  </span>
                </div>
                <div className="text-sm font-mono text-sky-300 font-semibold mt-0.5">
                  {word.hindiMeaning}
                </div>
              </div>

              {/* Status Badge */}
              <span className={`text-[10px] font-mono px-2 py-0.5 rounded uppercase font-bold ${
                word.status === 'mastered' ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/40' :
                word.status === 'known' ? 'bg-sky-950 text-sky-300 border border-sky-500/40' :
                'bg-amber-950 text-amber-300 border border-amber-500/40'
              }`}>
                {word.status}
              </span>
            </div>

            {/* Meaning & Example */}
            <div className="space-y-2 text-xs font-mono">
              <p className="text-slate-300 leading-relaxed">
                <strong className="text-white">Definition: </strong>
                {word.englishMeaning}
              </p>
              <div className="p-3 rounded bg-black/40 border border-white/5 text-slate-200 italic">
                &ldquo;{word.example}&rdquo;
              </div>
            </div>

            {/* Synonyms & Antonyms */}
            <div className="grid grid-cols-2 gap-2 text-[11px] font-mono">
              <div className="p-2 rounded bg-slate-900/40 border border-white/5">
                <span className="text-slate-400 block text-[9px] uppercase font-bold">SYNONYMS</span>
                <span className="text-slate-300">{word.synonyms.join(', ')}</span>
              </div>
              <div className="p-2 rounded bg-slate-900/40 border border-white/5">
                <span className="text-slate-400 block text-[9px] uppercase font-bold">ANTONYMS</span>
                <span className="text-slate-400">{word.antonyms.join(', ')}</span>
              </div>
            </div>

            {/* Spaced Repetition Actions */}
            <div className="flex gap-2 pt-2 border-t border-white/5">
              <button
                onClick={() => handleUpdateStatus(word.id, 'learning')}
                className={`flex-1 py-1.5 rounded text-[10px] font-mono font-bold uppercase cursor-pointer border ${
                  word.status === 'learning' ? 'bg-amber-950 border-amber-500 text-amber-300' : 'bg-slate-900 border-white/5 text-slate-400'
                }`}
              >
                Learning
              </button>
              <button
                onClick={() => handleUpdateStatus(word.id, 'known')}
                className={`flex-1 py-1.5 rounded text-[10px] font-mono font-bold uppercase cursor-pointer border ${
                  word.status === 'known' ? 'bg-sky-950 border-sky-500 text-sky-300' : 'bg-slate-900 border-white/5 text-slate-400'
                }`}
              >
                I Know This
              </button>
              <button
                onClick={() => handleUpdateStatus(word.id, 'mastered')}
                className={`flex-1 py-1.5 rounded text-[10px] font-mono font-bold uppercase cursor-pointer border ${
                  word.status === 'mastered' ? 'bg-emerald-950 border-emerald-500 text-emerald-300' : 'bg-slate-900 border-white/5 text-slate-400'
                }`}
              >
                Mastered
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
