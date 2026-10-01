'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldAlert, X, Droplets, Wind, Sun, BookOpen, Code2, Moon } from 'lucide-react';
import { sound } from '@/lib/sound';

interface EmergencyResetModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const EmergencyResetModal: React.FC<EmergencyResetModalProps> = ({ isOpen, onClose }) => {
  const steps = [
    { icon: Droplets, label: 'HYDRATE', action: 'Drink a full glass of cold water right now.', color: 'text-sky-400' },
    { icon: Wind, label: 'BREATHE', action: '4 counts in → 4 hold → 4 out. Repeat 3 times.', color: 'text-cyan-400' },
    { icon: Sun, label: 'WASH FACE', action: 'Cold water on your face. Resets your nervous system.', color: 'text-amber-400' },
    { icon: BookOpen, label: '10 PAGES', action: 'Read exactly 10 pages of your book. Nothing more required.', color: 'text-emerald-400' },
    { icon: Code2, label: '1 PROBLEM', action: 'Open LeetCode. Solve one Easy problem. No skipping.', color: 'text-violet-400' },
    { icon: Sun, label: '25-MIN STUDY', action: 'Start a 25-minute session on your most important subject.', color: 'text-sky-400' },
    { icon: Moon, label: 'PLAN TOMORROW', action: 'Write tomorrow\'s first move in your Night Debrief.', color: 'text-blue-400' },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xl"
        >
          <motion.div
            initial={{ scale: 0.92, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.92, opacity: 0, y: 20 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="arc-card w-full max-w-lg border-sky-500/30 bg-slate-950 overflow-hidden"
          >
            {/* Header */}
            <div className="p-6 border-b border-white/10 flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-lg bg-sky-950/60 border border-sky-500/30">
                  <ShieldAlert className="w-5 h-5 text-sky-400" />
                </div>
                <div>
                  <h2 className="text-base font-mono font-black text-white uppercase tracking-wider">
                    EMERGENCY RESET PROTOCOL
                  </h2>
                  <p className="text-xs font-mono text-slate-400 mt-0.5">
                    Overwhelmed? Frozen? Execute this sequence.
                  </p>
                </div>
              </div>
              <button onClick={() => { sound.playClick(); onClose(); }} className="text-slate-500 hover:text-white cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Philosophy Banner */}
            <div className="mx-6 mt-5 p-3 rounded-lg bg-sky-950/20 border border-sky-500/20 text-center">
              <p className="text-xs font-mono text-sky-200 font-semibold">
                &ldquo;Never require a perfect day. Require the next action.&rdquo;
              </p>
            </div>

            {/* Steps */}
            <div className="p-6 space-y-3">
              {steps.map((step, idx) => {
                const Icon = step.icon;
                return (
                  <div key={idx} className="flex items-start gap-4 p-3 rounded-lg bg-black/30 border border-white/5">
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="text-xs font-mono font-bold text-slate-500 w-4">{idx + 1}.</span>
                      <Icon className={`w-4 h-4 ${step.color}`} />
                    </div>
                    <div>
                      <div className={`text-xs font-mono font-bold uppercase ${step.color}`}>{step.label}</div>
                      <p className="text-xs font-mono text-slate-300 mt-0.5">{step.action}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Footer CTA */}
            <div className="px-6 pb-6">
              <button
                onClick={() => { sound.playClick(); onClose(); }}
                className="w-full py-3 rounded-lg bg-sky-500 hover:bg-sky-400 text-slate-950 font-mono font-black text-sm uppercase tracking-wider cursor-pointer transition-all"
              >
                BEGIN STEP 1 → DRINK WATER NOW
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
