import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import {
  Habit, DailyMission, RunningLog, StudySession, LeetCodeStats, NightDebrief, DisciplineMetrics
} from '@/types';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// ── Day calculation ──────────────────────────────────────────────

export function calculateCurrentDay(now: Date): number {
  const start = new Date('2026-10-01T00:00:00');
  const diff = now.getTime() - start.getTime();
  const day = Math.floor(diff / (1000 * 60 * 60 * 24)) + 1;
  return Math.max(1, Math.min(92, day));
}

export function getWinterArcDayInfo(currentDateStr = '2026-10-01') {
  const start = new Date('2026-10-01T00:00:00');
  const end = new Date('2026-12-31T23:59:59');
  const now = new Date(`${currentDateStr}T12:00:00`);

  const diffTime = now.getTime() - start.getTime();
  let dayNumber = Math.floor(diffTime / (1000 * 60 * 60 * 24)) + 1;
  if (dayNumber < 1) dayNumber = 1;
  if (dayNumber > 92) dayNumber = 92;

  const daysRemaining = 92 - dayNumber;
  const completionPercentage = Number(((dayNumber / 92) * 100).toFixed(1));

  let phase = 1;
  let phaseName = 'FOUNDATION';
  if (dayNumber >= 77) {
    phase = 4;
    phaseName = 'TRANSFORMATION';
  } else if (dayNumber >= 47) {
    phase = 3;
    phaseName = 'BUILD';
  } else if (dayNumber >= 22) {
    phase = 2;
    phaseName = 'DISCIPLINE';
  }

  return {
    dayNumber,
    totalDays: 92,
    daysRemaining,
    completionPercentage,
    phase,
    phaseName,
    startDateFormatted: '01 OCT 2026',
    endDateFormatted: '31 DEC 2026'
  };
}

// ── Sleep calculation ───────────────────────────────────────────

export function calculateSleepDuration(bedtime: string, wakeTime: string, targetHours = 7): {
  hours: number;
  minutes: number;
  totalHours: number;
  isSufficient: boolean;
  message: string;
} {
  const [bHour, bMin] = bedtime.split(':').map(Number);
  const [wHour, wMin] = wakeTime.split(':').map(Number);

  let bedMinutes = bHour * 60 + bMin;
  let wakeMinutes = wHour * 60 + wMin;

  if (wakeMinutes <= bedMinutes) {
    wakeMinutes += 24 * 60;
  }

  const durationMin = wakeMinutes - bedMinutes;
  const hours = Math.floor(durationMin / 60);
  const minutes = durationMin % 60;
  const totalHours = Number((durationMin / 60).toFixed(1));
  const isSufficient = totalHours >= targetHours;

  const message = isSufficient
    ? "Optimal sleep window secured for neural recovery."
    : "DISCIPLINE ALSO MEANS RECOVERY. Insufficient sleep impairs neuroplasticity and workout recovery.";

  return { hours, minutes, totalHours, isSufficient, message };
}

// ── Discipline Score (full-context variant) ─────────────────────

interface ScoreContext {
  habits: Habit[];
  mission: DailyMission;
  runningLogs: RunningLog[];
  studySessions: StudySession[];
  leetcode: LeetCodeStats;
  waterGlasses: number;
  stepCount: number;
  journals: Record<string, NightDebrief>;
}

export function calculateDisciplineScore(ctx: ScoreContext): DisciplineMetrics {
  const { habits, mission, runningLogs, studySessions, leetcode, waterGlasses, stepCount, journals } = ctx;

  // ── Habits (habits category)
  const habitsScore = habits.length > 0
    ? Math.round((habits.filter(h => h.streak > 0).length / habits.length) * 100)
    : 50;

  // ── Sleep (routine habits)
  const sleepHabit = habits.find(h => h.category === 'routine' && h.name.toLowerCase().includes('sleep'));
  const sleepScore = sleepHabit ? (sleepHabit.streak > 0 ? 85 : 50) : 60;

  // ── Fitness (running + workout)
  const recentRuns = runningLogs.filter(r => {
    const d = new Date(r.date);
    const now = new Date();
    return (now.getTime() - d.getTime()) < 7 * 24 * 60 * 60 * 1000;
  });
  const fitnessScore = Math.min(100, 40 + recentRuns.length * 15 + (stepCount >= 8000 ? 10 : 0) + (waterGlasses >= 8 ? 5 : 0));

  // ── Academics (study sessions)
  const recentStudy = studySessions.filter(s => {
    const d = new Date(s.date);
    const now = new Date();
    return (now.getTime() - d.getTime()) < 7 * 24 * 60 * 60 * 1000;
  });
  const academicsScore = Math.min(100, 30 + recentStudy.length * 10);

  // ── Coding + DSA (LeetCode)
  const codingScore = Math.min(100, 20 + leetcode.totalSolved * 2);
  const dsaScore = Math.min(100, 30 + leetcode.totalSolved * 3);

  // ── Reading
  const readingHabit = habits.find(h => h.name.toLowerCase().includes('read'));
  const readingScore = readingHabit ? Math.min(100, 40 + readingHabit.streak * 8) : 40;

  // ── Communication
  const commHabit = habits.find(h => h.category === 'knowledge');
  const communicationScore = commHabit ? (commHabit.streak > 0 ? 70 : 50) : 50;

  // ── Learning (news/tech)
  const learningScore = Math.min(100, 40 + Object.keys(journals).length * 5);

  // ── Reflection (journals)
  const reflectionScore = Math.min(100, Object.keys(journals).length * 12);

  const categories = {
    sleep: sleepScore,
    fitness: fitnessScore,
    academics: academicsScore,
    coding: codingScore,
    dsa: dsaScore,
    reading: readingScore,
    communication: communicationScore,
    learning: learningScore,
    habits: habitsScore,
    reflection: reflectionScore,
  };

  const weights = {
    sleep: 0.10,
    fitness: 0.12,
    academics: 0.14,
    coding: 0.14,
    dsa: 0.12,
    reading: 0.08,
    communication: 0.08,
    learning: 0.08,
    habits: 0.08,
    reflection: 0.06,
  };

  const overallScore = Math.round(
    Object.entries(categories).reduce((sum, [key, val]) => {
      return sum + val * (weights[key as keyof typeof weights] || 0.1);
    }, 0)
  );

  return { overallScore, categories };
}

// ── Formatting helpers ──────────────────────────────────────────

export function formatDate(date: Date): string {
  return date.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }).toUpperCase();
}

export function formatTime(date: Date): string {
  return date.toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' });
}

export function zeroPad(n: number): string {
  return n.toString().padStart(2, '0');
}
