'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Compass, Shield, ArrowRight, Snowflake } from 'lucide-react';
import { sound } from '@/lib/sound';

interface LandingScreenProps {
  onEnter?: () => void;
  onComplete?: () => void;
  userName?: string;
  dayNumber?: number;
}

export const LandingScreen: React.FC<LandingScreenProps> = ({
  onEnter,
  onComplete,
  userName = 'STUDENT_01',
  dayNumber = 1
}) => {
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [timeLeft, setTimeLeft] = useState({
    days: 92,
    hours: 16,
    minutes: 45,
    seconds: 53
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        if (prev.days > 0) return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleEnterClick = () => {
    sound.playClick();
    setIsTransitioning(true);
    setTimeout(() => {
      if (onComplete) {
        onComplete();
      } else if (onEnter) {
        onEnter();
      }
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#020408] text-white overflow-hidden select-none">
      {/* Background radial gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(15,23,42,0.6)_0%,_rgba(2,4,8,0.98)_80%)]" />

      {/* Subtle frost grid */}
      <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:4rem_4rem]" />

      <AnimatePresence>
        {!isTransitioning ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-20 max-w-3xl mx-auto px-6 text-center flex flex-col items-center"
          >
            {/* Top Tactical Label */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-sky-500/20 bg-sky-950/20 text-sky-400 text-xs font-mono tracking-widest uppercase mb-8"
            >
              <Snowflake className="w-3.5 h-3.5 animate-spin text-sky-300" style={{ animationDuration: '12s' }} />
              <span>DISCIPLINE &gt; MOTIVATION</span>
            </motion.div>

            {/* Main Title */}
            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="text-5xl sm:text-7xl md:text-8xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-white via-slate-100 to-slate-400 mb-4"
              style={{ letterSpacing: '0.08em' }}
            >
              WINTER ARC
            </motion.h1>

            {/* Philosophy Subheading */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.45 }}
              className="text-sm sm:text-base md:text-lg font-mono tracking-wider text-slate-300 max-w-xl mb-8 uppercase"
            >
              92 DAYS TO BECOME THE MAN YOU SAID YOU WOULD BECOME.
            </motion.p>

            {/* Date Window */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex items-center justify-center gap-4 text-xs sm:text-sm font-mono text-slate-400 border-y border-white/10 py-3 px-8 mb-10 w-full max-w-md bg-white/[0.02]"
            >
              <span className="text-white font-semibold">01 OCT 2026</span>
              <span className="text-sky-400 font-bold">&rarr;</span>
              <span className="text-white font-semibold">31 DEC 2026</span>
            </motion.div>

            {/* Countdown Blocks */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="grid grid-cols-4 gap-3 sm:gap-4 mb-12 w-full max-w-md"
            >
              {[
                { label: 'DAYS', value: timeLeft.days },
                { label: 'HOURS', value: timeLeft.hours },
                { label: 'MINUTES', value: timeLeft.minutes },
                { label: 'SECONDS', value: timeLeft.seconds }
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="flex flex-col items-center justify-center p-3 rounded-lg border border-white/10 bg-slate-900/60 backdrop-blur-md shadow-inner"
                >
                  <span className="text-2xl sm:text-3xl font-mono font-bold text-sky-200">
                    {String(item.value).padStart(2, '0')}
                  </span>
                  <span className="text-[10px] font-mono tracking-widest text-slate-400 mt-1">
                    {item.label}
                  </span>
                </div>
              ))}
            </motion.div>

            {/* Core Action Button */}
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.85 }}
              whileHover={{ scale: 1.03, boxShadow: '0 0 30px rgba(56, 189, 248, 0.4)' }}
              whileTap={{ scale: 0.98 }}
              onClick={handleEnterClick}
              className="group relative inline-flex items-center gap-3 px-8 py-4 rounded-lg bg-gradient-to-r from-sky-500 to-blue-600 text-white font-mono font-semibold tracking-wider uppercase text-sm sm:text-base border border-sky-300/40 shadow-lg shadow-sky-500/20 cursor-pointer overflow-hidden"
            >
              <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 ease-in-out" />
              <span>ENTER THE ARC</span>
              <ArrowRight className="w-4 h-4 text-sky-100 group-hover:translate-x-1 transition-transform" />
            </motion.button>

            {/* Micro Quote */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="text-xs font-mono text-slate-400 mt-8 tracking-wide"
            >
              &ldquo;Nobody is coming to save you. Build yourself.&rdquo;
            </motion.p>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="relative z-30 flex flex-col items-center justify-center text-center"
          >
            {/* Cinematic expansion animation line */}
            <motion.div
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: '80vw', opacity: 1 }}
              transition={{ duration: 0.6, ease: 'easeInOut' }}
              className="h-[1px] bg-gradient-to-r from-transparent via-sky-400 to-transparent mb-6"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.4 }}
              className="font-mono text-sm tracking-widest text-sky-300 uppercase"
            >
              INITIALIZING COMMAND PROTOCOLS...
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
