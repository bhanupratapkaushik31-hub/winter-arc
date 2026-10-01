'use client';

import React, { useState } from 'react';
import {
  Book as BookIcon,
  CheckCircle2,
  Plus,
  Quote,
  Flame,
  Bookmark,
  Sparkles,
  Save
} from 'lucide-react';
import { Book } from '@/types';
import { sound } from '@/lib/sound';

interface ReadingViewProps {
  book: Book;
  onUpdateBook: (book: Book) => void;
  currentDate?: string;
  dayNumber?: number;
}

export const ReadingView: React.FC<ReadingViewProps> = ({
  book,
  onUpdateBook,
  currentDate = '2026-10-01',
  dayNumber = 1
}) => {
  const [currentPageInput, setCurrentPageInput] = useState(book.currentPage.toString());
  const [is10PagesDone, setIs10PagesDone] = useState(false);
  const [newQuoteText, setNewQuoteText] = useState('');
  const [showQuoteInput, setShowQuoteInput] = useState(false);

  const handleUpdatePage = (e: React.FormEvent) => {
    e.preventDefault();
    sound.playClick();
    const val = parseInt(currentPageInput, 10) || book.currentPage;
    onUpdateBook({
      ...book,
      currentPage: Math.min(book.totalPages, Math.max(0, val))
    });
  };

  const handleToggle10Pages = () => {
    sound.playComplete();
    setIs10PagesDone(!is10PagesDone);
    if (!is10PagesDone) {
      onUpdateBook({
        ...book,
        currentPage: Math.min(book.totalPages, book.currentPage + 10)
      });
      setCurrentPageInput((book.currentPage + 10).toString());
    }
  };

  const handleAddQuote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newQuoteText.trim()) return;
    sound.playClick();
    onUpdateBook({
      ...book,
      quotes: [...book.quotes, newQuoteText.trim()]
    });
    setNewQuoteText('');
    setShowQuoteInput(false);
  };

  const progressPct = Math.round((book.currentPage / book.totalPages) * 100);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="arc-card p-6 border-sky-500/20 bg-gradient-to-r from-slate-900 via-slate-950 to-[#03060d]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-sky-400 uppercase tracking-widest mb-1">
              <BookIcon className="w-4 h-4 text-sky-400" />
              <span>INTELLECTUAL CALIBER &bull; DAILY 10 PAGES</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white uppercase">
              READING SYSTEM &amp; BOOKSHELF
            </h1>
            <p className="text-xs font-mono text-slate-400 mt-1">
              10 pages a day = 920 pages over the Winter Arc. Roughly 3 to 4 dense masterworks.
            </p>
          </div>

          {/* 10 Pages Daily Toggle Button */}
          <button
            onClick={handleToggle10Pages}
            className={`px-4 py-2.5 rounded-lg font-mono text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-2 cursor-pointer ${
              is10PagesDone
                ? 'bg-emerald-600 text-white shadow-[0_0_15px_rgba(16,185,129,0.3)]'
                : 'bg-slate-900 border border-sky-500/40 text-sky-300 hover:bg-sky-950'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{is10PagesDone ? '10 PAGES COMPLETE (DAY 01)' : 'MARK 10 PAGES DONE'}</span>
          </button>
        </div>
      </div>

      {/* CURRENT ACTIVE BOOK HERO CARD */}
      <div className="arc-card p-6 border-sky-500/30">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
          <div className="md:col-span-2 space-y-3">
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-sky-950/80 border border-sky-500/30 text-sky-300 uppercase font-semibold">
              CURRENT READING &bull; {book.category.toUpperCase()}
            </span>
            <h2 className="text-2xl font-mono font-black text-white">
              {book.title}
            </h2>
            <p className="text-xs font-mono text-slate-400">
              by <strong className="text-slate-200">{book.author}</strong>
            </p>

            {/* Progress Bar */}
            <div className="space-y-1.5 pt-2">
              <div className="flex justify-between text-xs font-mono text-slate-300">
                <span>Page {book.currentPage} of {book.totalPages}</span>
                <span className="font-bold text-sky-400">{progressPct}%</span>
              </div>
              <div className="w-full bg-slate-900 rounded-full h-2 border border-white/5 overflow-hidden">
                <div
                  className="bg-sky-400 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>
          </div>

          {/* Quick Page Update Form */}
          <form onSubmit={handleUpdatePage} className="p-4 rounded-lg bg-black/40 border border-white/10 space-y-3">
            <label className="text-[11px] font-mono text-slate-400 uppercase block">
              UPDATE CURRENT PAGE
            </label>
            <div className="flex gap-2">
              <input
                type="number"
                value={currentPageInput}
                onChange={(e) => setCurrentPageInput(e.target.value)}
                className="w-full bg-slate-900 border border-white/10 rounded px-2.5 py-1.5 text-xs font-mono text-white focus:outline-none focus:border-sky-500"
              />
              <button
                type="submit"
                className="px-3 py-1.5 rounded bg-sky-500 hover:bg-sky-400 text-slate-950 font-mono font-bold text-xs cursor-pointer"
              >
                Save
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* EXTRACTED QUOTES & KEY NOTES */}
      <div className="arc-card p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Quote className="w-5 h-5 text-sky-400" />
            <h3 className="text-sm font-mono font-bold tracking-wider text-white uppercase">
              RETAINED QUOTES &amp; TACTICAL PRINCIPLES
            </h3>
          </div>
          <button
            onClick={() => setShowQuoteInput(!showQuoteInput)}
            className="px-2.5 py-1 rounded bg-slate-800 text-xs font-mono text-slate-300 hover:text-white cursor-pointer"
          >
            + Add Quote
          </button>
        </div>

        {showQuoteInput && (
          <form onSubmit={handleAddQuote} className="flex gap-2 pt-2">
            <input
              type="text"
              placeholder="Paste a memorable quote from today's 10 pages..."
              value={newQuoteText}
              onChange={(e) => setNewQuoteText(e.target.value)}
              className="flex-1 bg-slate-900 border border-white/10 rounded px-3 py-1.5 text-xs font-mono text-white focus:outline-none focus:border-sky-500"
            />
            <button
              type="submit"
              className="px-3 py-1.5 rounded bg-sky-500 text-slate-950 font-mono font-bold text-xs cursor-pointer"
            >
              Add
            </button>
          </form>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {book.quotes.map((q, idx) => (
            <div key={idx} className="p-4 rounded-lg bg-black/40 border border-white/5 relative">
              <Quote className="w-4 h-4 text-sky-500/40 mb-2" />
              <p className="text-xs font-mono text-slate-200 italic leading-relaxed">
                &ldquo;{q}&rdquo;
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
