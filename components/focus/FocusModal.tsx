'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Target, Play, Pause, RotateCcw, CheckCircle2, X } from 'lucide-react';
import { sound } from '@/lib/sound';

type FocusMode = 25 | 50 | 90;

interface FocusModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const FocusModal: React.FC<FocusModalProps> = ({ isOpen, onClose }) => {
  const [mode, setMode] = useState<FocusMode>(25);
  const [task, setTask] = useState('CSE205 — Daily DSA & LeetCode Problem');
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [phase, setPhase] = useState<'focus' | 'break'>('focus');
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // Reset when mode changes
  useEffect(() => {
    const dur = phase === 'focus' ? mode : (mode === 25 ? 5 : mode === 50 ? 10 : 15);
    setSecondsLeft(dur * 60);
    setIsRunning(false);
  }, [mode, phase]);

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setSecondsLeft(prev => {
          if (prev <= 1) {
            sound.playTimerBell();
            setIsRunning(false);
            if (phase === 'focus') {
              setPhase('break');
            } else {
              setPhase('focus');
            }
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
    }
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [isRunning, phase]);

  const handleClose = () => {
    setIsRunning(false);
    sound.playClick();
    onClose();
  };

  const totalSeconds = (phase === 'focus' ? mode : (mode === 25 ? 5 : mode === 50 ? 10 : 15)) * 60;
  const progress = 1 - secondsLeft / totalSeconds;
  const circumference = 2 * Math.PI * 90;
  const strokeDashoffset = circumference * (1 - progress);

  const min = Math.floor(secondsLeft / 60);
  const sec = secondsLeft % 60;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-xl"
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center justify-center gap-8 w-full max-w-lg px-6"
          >
            {/* Close */}
            <button onClick={handleClose} className="absolute top-6 right-6 text-slate-500 hover:text-white cursor-pointer">
              <X className="w-6 h-6" />
            </button>

            {/* Phase Label */}
            <div className="text-center space-y-1">
              <div className={`text-xs font-mono font-bold tracking-widest uppercase ${
                phase === 'focus' ? 'text-sky-400' : 'text-emerald-400'
              }`}>
                {phase === 'focus' ? '— FOCUS SESSION —' : '— ACTIVE RECOVERY BREAK —'}
              </div>
              <p className="text-sm font-mono text-white font-semibold">{task}</p>
            </div>

            {/* SVG Circular Timer */}
            <div className="relative flex items-center justify-center">
              <svg width="220" height="220" className="-rotate-90">
                <circle cx="110" cy="110" r="90" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="6" />
                <circle
                  cx="110" cy="110" r="90" fill="none"
                  stroke={phase === 'focus' ? '#38bdf8' : '#22c55e'}
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                  style={{ transition: 'stroke-dashoffset 1s linear', filter: `drop-shadow(0 0 8px ${phase === 'focus' ? 'rgba(56,189,248,0.8)' : 'rgba(34,197,94,0.8)'})` }}
                />
              </svg>
              <div className="absolute text-center">
                <div className="text-5xl font-mono font-black text-white tracking-widest">
                  {String(min).padStart(2, '0')}:{String(sec).padStart(2, '0')}
                </div>
              </div>
            </div>

            {/* Mode Selector */}
            <div className="flex gap-2">
              {([25, 50, 90] as FocusMode[]).map(m => (
                <button key={m} onClick={() => { sound.playClick(); setMode(m); setPhase('focus'); }}
                  className={`px-4 py-1.5 rounded text-xs font-mono cursor-pointer transition-all ${
                    mode === m ? 'bg-sky-500 text-slate-950 font-bold' : 'bg-slate-800 text-slate-400 hover:text-white'
                  }`}>
                  {m}/{m === 25 ? 5 : m === 50 ? 10 : 15}
                </button>
              ))}
            </div>

            {/* Task Input */}
            <input
              type="text"
              value={task}
              onChange={(e) => setTask(e.target.value)}
              className="w-full bg-black/60 border border-white/10 rounded-lg px-4 py-2.5 text-sm font-mono text-white text-center focus:outline-none focus:border-sky-500"
              placeholder="What are you focusing on?"
            />

            {/* Controls */}
            <div className="flex items-center gap-4">
              <button
                onClick={() => { sound.playClick(); setIsRunning(!isRunning); }}
                className={`px-8 py-3 rounded-xl font-mono font-black text-sm uppercase tracking-wider flex items-center gap-2 cursor-pointer shadow-xl transition-all ${
                  isRunning
                    ? 'bg-slate-800 text-white hover:bg-slate-700'
                    : 'bg-sky-500 hover:bg-sky-400 text-slate-950 shadow-sky-500/30'
                }`}
              >
                {isRunning ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current" />}
                <span>{isRunning ? 'PAUSE' : 'EXECUTE'}</span>
              </button>
              <button
                onClick={() => { sound.playClick(); setIsRunning(false); setPhase('focus'); setSecondsLeft(mode * 60); }}
                className="p-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 cursor-pointer"
              >
                <RotateCcw className="w-5 h-5" />
              </button>
            </div>

            <p className="text-[11px] font-mono text-slate-500 text-center">
              &ldquo;Struggle with the problem before searching for the answer.&rdquo;
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
