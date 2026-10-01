'use client';

import React, { useState, useEffect } from 'react';
import { Play, Pause, RotateCcw, SkipForward, FastForward, CheckCircle2 } from 'lucide-react';
import { sound } from '@/lib/sound';

interface DSAVisualizerProps {
  type: 'array' | 'binary_search' | 'linked_list' | 'stack' | 'queue' | 'bst' | 'heap' | 'dijkstra';
}

export const DSAVisualizer: React.FC<DSAVisualizerProps> = ({ type }) => {
  // Visualizer step index
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speedMs, setSpeedMs] = useState(1200);

  // Common arrays/elements for simulation
  const [arrayElements, setArrayElements] = useState([12, 24, 37, 45, 59, 73, 88, 95]);
  const [targetVal] = useState(59);

  // Binary search state: low, high, mid
  const binarySearchSteps = [
    { low: 0, high: 7, mid: 3, val: 45, desc: 'Initial window: [0..7]. Mid = index 3 (value 45). Since 45 < 59, target must be in right half. Shift low = mid + 1 (index 4).' },
    { low: 4, high: 7, mid: 5, val: 73, desc: 'Window shrunk to [4..7]. Mid = index 5 (value 73). Since 73 > 59, target must be in left half. Shift high = mid - 1 (index 4).' },
    { low: 4, high: 4, mid: 4, val: 59, desc: 'Window is [4..4]. Mid = index 4 (value 59). Match found! Return index 4 in O(log N) iterations.' }
  ];

  // Two sum / Array two-pointer or hash simulation
  const arraySteps = [
    { activeIdx: 0, compIdx: -1, desc: 'Inspecting index 0 (val 12). Need 59 - 12 = 47. 47 not in hash table. Insert 12 -> 0.' },
    { activeIdx: 1, compIdx: -1, desc: 'Inspecting index 1 (val 24). Need 59 - 24 = 35. 35 not in hash table. Insert 24 -> 1.' },
    { activeIdx: 2, compIdx: -1, desc: 'Inspecting index 2 (val 37). Need 59 - 37 = 22. 22 not in hash table. Insert 37 -> 2.' },
    { activeIdx: 4, compIdx: -1, desc: 'Inspecting index 4 (val 59). Target found directly! Pair resolved.' }
  ];

  // Stack simulation
  const stackSteps = [
    { stack: ['('], item: '(', op: 'PUSH', desc: 'Read opening bracket "(". Push onto stack.' },
    { stack: ['(', '['], item: '[', op: 'PUSH', desc: 'Read opening bracket "[". Push onto stack. Stack height = 2.' },
    { stack: ['('], item: ']', op: 'POP & MATCH', desc: 'Read closing bracket "]". Top is "[". Match valid! Pop stack.' },
    { stack: [], item: ')', op: 'POP & MATCH', desc: 'Read closing bracket ")". Top is "(". Match valid! Stack is empty.' }
  ];

  const totalSteps =
    type === 'binary_search' ? binarySearchSteps.length :
    type === 'stack' ? stackSteps.length : arraySteps.length;

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isPlaying) {
      timer = setInterval(() => {
        setCurrentStep(prev => {
          if (prev >= totalSteps - 1) {
            setIsPlaying(false);
            sound.playComplete();
            return prev;
          }
          sound.playClick();
          return prev + 1;
        });
      }, speedMs);
    }
    return () => clearInterval(timer);
  }, [isPlaying, totalSteps, speedMs]);

  const handleReset = () => {
    sound.playClick();
    setIsPlaying(false);
    setCurrentStep(0);
  };

  const handleStepForward = () => {
    sound.playClick();
    if (currentStep < totalSteps - 1) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const activeBS = binarySearchSteps[Math.min(currentStep, binarySearchSteps.length - 1)];
  const activeArr = arraySteps[Math.min(currentStep, arraySteps.length - 1)];
  const activeStack = stackSteps[Math.min(currentStep, stackSteps.length - 1)];

  return (
    <div className="arc-card p-6 border-sky-500/30 bg-slate-950/80 space-y-6">
      {/* Visualizer Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <span className="text-[10px] font-mono tracking-widest text-sky-400 uppercase font-semibold">
            INTERACTIVE ALGORITHM ENGINE &bull; {type.toUpperCase().replace('_', ' ')}
          </span>
          <h3 className="text-lg font-mono font-bold text-white uppercase">
            Step-by-Step State Machine
          </h3>
        </div>

        {/* Controls: Play, Step, Reset, Speed */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              sound.playClick();
              setIsPlaying(!isPlaying);
            }}
            className="px-3 py-1.5 rounded bg-sky-500 hover:bg-sky-400 text-slate-950 font-mono font-bold text-xs uppercase flex items-center gap-1.5 cursor-pointer"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5 fill-current" /> : <Play className="w-3.5 h-3.5 fill-current" />}
            <span>{isPlaying ? 'PAUSE' : 'PLAY'}</span>
          </button>

          <button
            onClick={handleStepForward}
            disabled={currentStep >= totalSteps - 1}
            className="p-1.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 disabled:opacity-40 cursor-pointer"
            title="Step Forward"
          >
            <SkipForward className="w-4 h-4" />
          </button>

          <button
            onClick={handleReset}
            className="p-1.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 cursor-pointer"
            title="Reset"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          <div className="flex items-center gap-1 text-[11px] font-mono text-slate-400 ml-2">
            <span>SPEED:</span>
            <button
              onClick={() => setSpeedMs(speedMs === 1200 ? 600 : 1200)}
              className="px-1.5 py-0.5 rounded bg-white/5 text-sky-300 font-bold hover:bg-white/10"
            >
              {speedMs === 1200 ? '1x' : '2x'}
            </button>
          </div>
        </div>
      </div>

      {/* Main Canvas Viewport */}
      <div className="p-6 rounded-lg bg-black/60 border border-white/10 flex flex-col items-center justify-center min-h-[180px]">
        {type === 'binary_search' && (
          <div className="w-full flex flex-col items-center space-y-4">
            <div className="text-xs font-mono text-slate-400">
              TARGET VALUE = <span className="text-sky-300 font-bold">{targetVal}</span>
            </div>
            <div className="flex items-center justify-center gap-2 flex-wrap">
              {arrayElements.map((val, idx) => {
                const isMid = idx === activeBS.mid;
                const inRange = idx >= activeBS.low && idx <= activeBS.high;
                return (
                  <div key={idx} className="flex flex-col items-center">
                    <span className="text-[10px] font-mono text-slate-500 mb-1">[{idx}]</span>
                    <div
                      className={`w-12 h-12 rounded-md flex items-center justify-center font-mono font-bold text-sm transition-all ${
                        isMid
                          ? 'bg-sky-500 text-slate-950 scale-110 shadow-[0_0_15px_rgba(56,189,248,0.7)]'
                          : inRange
                          ? 'bg-sky-950/70 border border-sky-500/40 text-sky-200'
                          : 'bg-slate-900/40 border border-white/5 text-slate-600 opacity-40'
                      }`}
                    >
                      {val}
                    </div>
                    <span className="text-[10px] font-mono mt-1 font-semibold text-slate-400">
                      {isMid ? 'MID' : idx === activeBS.low ? 'LOW' : idx === activeBS.high ? 'HIGH' : ''}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {type === 'stack' && (
          <div className="flex flex-col items-center space-y-3">
            <div className="text-xs font-mono text-slate-400">
              CURRENT OPERATION: <span className="text-sky-300 font-bold">{activeStack.op} ({activeStack.item})</span>
            </div>
            <div className="w-36 h-40 border-b-2 border-x-2 border-sky-500/40 rounded-b-md flex flex-col-reverse p-2 gap-2 bg-black/40">
              {activeStack.stack.map((item, idx) => (
                <div
                  key={idx}
                  className="w-full py-2 rounded bg-sky-900/60 border border-sky-400/50 text-sky-200 font-mono font-bold text-center text-sm shadow-md"
                >
                  {item}
                </div>
              ))}
              {activeStack.stack.length === 0 && (
                <div className="text-center font-mono text-xs text-slate-600 m-auto">STACK EMPTY</div>
              )}
            </div>
          </div>
        )}

        {(type === 'array' || type === 'linked_list' || type === 'queue' || type === 'bst' || type === 'heap' || type === 'dijkstra') && (
          <div className="w-full flex flex-col items-center space-y-4">
            <div className="flex items-center gap-2 flex-wrap justify-center">
              {arrayElements.slice(0, 6).map((val, idx) => {
                const isActive = idx === activeArr.activeIdx;
                return (
                  <div key={idx} className="flex flex-col items-center">
                    <span className="text-[10px] font-mono text-slate-500 mb-1">[{idx}]</span>
                    <div
                      className={`w-12 h-12 rounded-md flex items-center justify-center font-mono font-bold text-sm transition-all ${
                        isActive
                          ? 'bg-sky-500 text-slate-950 scale-110 shadow-[0_0_15px_rgba(56,189,248,0.7)]'
                          : 'bg-slate-900 border border-white/10 text-slate-300'
                      }`}
                    >
                      {val}
                    </div>
                    {isActive && (
                      <span className="text-[10px] font-mono mt-1 text-sky-400 font-bold">POINTER</span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* State & Why This Happens Explanation HUD */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 p-4 rounded-lg bg-slate-900/40 border border-white/5 text-xs font-mono">
        <div>
          <span className="text-slate-400 block text-[10px] uppercase">CURRENT STEP</span>
          <span className="text-white font-bold">{currentStep + 1} / {totalSteps}</span>
        </div>
        <div>
          <span className="text-slate-400 block text-[10px] uppercase">DATA STRUCTURE</span>
          <span className="text-sky-300 font-bold uppercase">{type.replace('_', ' ')}</span>
        </div>
        <div className="md:col-span-2">
          <span className="text-slate-400 block text-[10px] uppercase">WHY THIS HAPPENS (ALGORITHMIC LOGIC)</span>
          <p className="text-slate-200 mt-0.5 leading-relaxed">
            {type === 'binary_search' ? activeBS.desc :
             type === 'stack' ? activeStack.desc :
             activeArr.desc}
          </p>
        </div>
      </div>
    </div>
  );
};
