import {
  UserProfile,
  DailyMission,
  Habit,
  DisciplineMetrics,
  Book,
  LeetCodeStats,
  RunningLog,
  WorkoutLog,
  StudySession,
  ProjectItem,
  NightDebrief,
  AchievementBadge,
  UniversitySubject
} from '@/types';
import {
  INITIAL_USER_PROFILE,
  INITIAL_DAY_1_MISSION,
  INITIAL_HABITS,
  INITIAL_DISCIPLINE_METRICS,
  INITIAL_BOOK,
  INITIAL_LEETCODE_STATS,
  INITIAL_ACHIEVEMENTS
} from '@/data/initialState';
import { UNIVERSITY_SYLLABI } from '@/data/syllabi';
import { INITIAL_PROJECTS } from '@/data/projects';

const STORAGE_KEYS = {
  PROFILE: 'winter_arc_profile',
  MISSION: 'winter_arc_mission_day_',
  HABITS: 'winter_arc_habits',
  METRICS: 'winter_arc_discipline_metrics',
  BOOK: 'winter_arc_current_book',
  LEETCODE: 'winter_arc_leetcode_stats',
  RUNNING_LOGS: 'winter_arc_running_logs',
  WORKOUT_LOGS: 'winter_arc_workout_logs',
  STUDY_SESSIONS: 'winter_arc_study_sessions',
  PROJECTS: 'winter_arc_projects',
  JOURNALS: 'winter_arc_journals',
  ACHIEVEMENTS: 'winter_arc_achievements',
  SYLLABI: 'winter_arc_syllabi',
  WATER_GLASSES: 'winter_arc_water_glasses_',
  STEPS: 'winter_arc_steps_',
  INTRO_SEEN: 'winter_arc_intro_seen'
};

export const StorageManager = {
  isBrowser(): boolean {
    return typeof window !== 'undefined';
  },

  getIntroSeen(): boolean {
    if (!this.isBrowser()) return false;
    return localStorage.getItem(STORAGE_KEYS.INTRO_SEEN) === 'true';
  },

  setIntroSeen(seen: boolean): void {
    if (!this.isBrowser()) return;
    localStorage.setItem(STORAGE_KEYS.INTRO_SEEN, seen ? 'true' : 'false');
  },

  getProfile(): UserProfile {
    if (!this.isBrowser()) return INITIAL_USER_PROFILE;
    const stored = localStorage.getItem(STORAGE_KEYS.PROFILE);
    if (!stored) return INITIAL_USER_PROFILE;
    try {
      return { ...INITIAL_USER_PROFILE, ...JSON.parse(stored) };
    } catch {
      return INITIAL_USER_PROFILE;
    }
  },

  saveProfile(profile: UserProfile): void {
    if (!this.isBrowser()) return;
    localStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(profile));
  },

  getDailyMission(dayNumber = 1): DailyMission {
    if (!this.isBrowser()) return INITIAL_DAY_1_MISSION;
    const stored = localStorage.getItem(`${STORAGE_KEYS.MISSION}${dayNumber}`);
    if (!stored) {
      if (dayNumber === 1) return INITIAL_DAY_1_MISSION;
      return {
        ...INITIAL_DAY_1_MISSION,
        dayNumber,
        date: `2026-10-${dayNumber.toString().padStart(2, '0')}`,
        theme: `ARC EXECUTION — DAY ${dayNumber.toString().padStart(2, '0')}`
      };
    }
    try {
      return JSON.parse(stored);
    } catch {
      return INITIAL_DAY_1_MISSION;
    }
  },

  saveDailyMission(mission: DailyMission): void {
    if (!this.isBrowser()) return;
    localStorage.setItem(`${STORAGE_KEYS.MISSION}${mission.dayNumber}`, JSON.stringify(mission));
  },

  getHabits(): Habit[] {
    if (!this.isBrowser()) return INITIAL_HABITS;
    const stored = localStorage.getItem(STORAGE_KEYS.HABITS);
    if (!stored) return INITIAL_HABITS;
    try {
      return JSON.parse(stored);
    } catch {
      return INITIAL_HABITS;
    }
  },

  saveHabits(habits: Habit[]): void {
    if (!this.isBrowser()) return;
    localStorage.setItem(STORAGE_KEYS.HABITS, JSON.stringify(habits));
  },

  getDisciplineMetrics(): DisciplineMetrics {
    if (!this.isBrowser()) return INITIAL_DISCIPLINE_METRICS;
    const stored = localStorage.getItem(STORAGE_KEYS.METRICS);
    if (!stored) return INITIAL_DISCIPLINE_METRICS;
    try {
      return JSON.parse(stored);
    } catch {
      return INITIAL_DISCIPLINE_METRICS;
    }
  },

  saveDisciplineMetrics(metrics: DisciplineMetrics): void {
    if (!this.isBrowser()) return;
    localStorage.setItem(STORAGE_KEYS.METRICS, JSON.stringify(metrics));
  },

  getBook(): Book {
    if (!this.isBrowser()) return INITIAL_BOOK;
    const stored = localStorage.getItem(STORAGE_KEYS.BOOK);
    if (!stored) return INITIAL_BOOK;
    try {
      return JSON.parse(stored);
    } catch {
      return INITIAL_BOOK;
    }
  },

  saveBook(book: Book): void {
    if (!this.isBrowser()) return;
    localStorage.setItem(STORAGE_KEYS.BOOK, JSON.stringify(book));
  },

  getLeetCodeStats(): LeetCodeStats {
    if (!this.isBrowser()) return INITIAL_LEETCODE_STATS;
    const stored = localStorage.getItem(STORAGE_KEYS.LEETCODE);
    if (!stored) return INITIAL_LEETCODE_STATS;
    try {
      return JSON.parse(stored);
    } catch {
      return INITIAL_LEETCODE_STATS;
    }
  },

  saveLeetCodeStats(stats: LeetCodeStats): void {
    if (!this.isBrowser()) return;
    localStorage.setItem(STORAGE_KEYS.LEETCODE, JSON.stringify(stats));
  },

  getRunningLogs(): RunningLog[] {
    if (!this.isBrowser()) return [];
    const stored = localStorage.getItem(STORAGE_KEYS.RUNNING_LOGS);
    if (!stored) {
      // Default Day 1 run
      return [
        {
          id: 'run-1',
          date: '2026-10-01',
          distanceKm: 2.5,
          durationMinutes: 20,
          paceMinutesPerKm: 8.0,
          caloriesBurned: 180,
          perceivedEffort: 5,
          exerciseType: 'easy_jog',
          notes: 'Week 1 beginner progression. Clean breathing, no joint pain.'
        }
      ];
    }
    try {
      return JSON.parse(stored);
    } catch {
      return [];
    }
  },

  saveRunningLogs(logs: RunningLog[]): void {
    if (!this.isBrowser()) return;
    localStorage.setItem(STORAGE_KEYS.RUNNING_LOGS, JSON.stringify(logs));
  },

  getWorkoutLogs(): WorkoutLog[] {
    if (!this.isBrowser()) return [];
    const stored = localStorage.getItem(STORAGE_KEYS.WORKOUT_LOGS);
    if (!stored) return [];
    try {
      return JSON.parse(stored);
    } catch {
      return [];
    }
  },

  saveWorkoutLogs(logs: WorkoutLog[]): void {
    if (!this.isBrowser()) return;
    localStorage.setItem(STORAGE_KEYS.WORKOUT_LOGS, JSON.stringify(logs));
  },

  getStudySessions(): StudySession[] {
    if (!this.isBrowser()) return [];
    const stored = localStorage.getItem(STORAGE_KEYS.STUDY_SESSIONS);
    if (!stored) return [];
    try {
      return JSON.parse(stored);
    } catch {
      return [];
    }
  },

  saveStudySessions(sessions: StudySession[]): void {
    if (!this.isBrowser()) return;
    localStorage.setItem(STORAGE_KEYS.STUDY_SESSIONS, JSON.stringify(sessions));
  },

  getProjects(): ProjectItem[] {
    if (!this.isBrowser()) return INITIAL_PROJECTS;
    const stored = localStorage.getItem(STORAGE_KEYS.PROJECTS);
    if (!stored) return INITIAL_PROJECTS;
    try {
      return JSON.parse(stored);
    } catch {
      return INITIAL_PROJECTS;
    }
  },

  saveProjects(projects: ProjectItem[]): void {
    if (!this.isBrowser()) return;
    localStorage.setItem(STORAGE_KEYS.PROJECTS, JSON.stringify(projects));
  },

  getJournals(): Record<string, NightDebrief> {
    if (!this.isBrowser()) return {};
    const stored = localStorage.getItem(STORAGE_KEYS.JOURNALS);
    if (!stored) return {};
    try {
      return JSON.parse(stored);
    } catch {
      return {};
    }
  },

  saveJournal(journal: NightDebrief): void {
    if (!this.isBrowser()) return;
    const existing = this.getJournals();
    existing[journal.date] = journal;
    localStorage.setItem(STORAGE_KEYS.JOURNALS, JSON.stringify(existing));
  },

  getAchievements(): AchievementBadge[] {
    if (!this.isBrowser()) return INITIAL_ACHIEVEMENTS;
    const stored = localStorage.getItem(STORAGE_KEYS.ACHIEVEMENTS);
    if (!stored) return INITIAL_ACHIEVEMENTS;
    try {
      return JSON.parse(stored);
    } catch {
      return INITIAL_ACHIEVEMENTS;
    }
  },

  saveAchievements(achievements: AchievementBadge[]): void {
    if (!this.isBrowser()) return;
    localStorage.setItem(STORAGE_KEYS.ACHIEVEMENTS, JSON.stringify(achievements));
  },

  getSyllabi(): UniversitySubject[] {
    if (!this.isBrowser()) return UNIVERSITY_SYLLABI;
    const stored = localStorage.getItem(STORAGE_KEYS.SYLLABI);
    if (!stored) return UNIVERSITY_SYLLABI;
    try {
      return JSON.parse(stored);
    } catch {
      return UNIVERSITY_SYLLABI;
    }
  },

  saveSyllabi(syllabi: UniversitySubject[]): void {
    if (!this.isBrowser()) return;
    localStorage.setItem(STORAGE_KEYS.SYLLABI, JSON.stringify(syllabi));
  },

  getWaterGlasses(date = '2026-10-01'): number {
    if (!this.isBrowser()) return 2;
    const stored = localStorage.getItem(`${STORAGE_KEYS.WATER_GLASSES}${date}`);
    return stored ? Number(stored) : 2; // Default 2 glasses drank in early morning
  },

  saveWaterGlasses(glasses: number, date = '2026-10-01'): void {
    if (!this.isBrowser()) return;
    localStorage.setItem(`${STORAGE_KEYS.WATER_GLASSES}${date}`, glasses.toString());
  },

  getSteps(date = '2026-10-01'): number {
    if (!this.isBrowser()) return 3420;
    const stored = localStorage.getItem(`${STORAGE_KEYS.STEPS}${date}`);
    return stored ? Number(stored) : 3420; // Default morning steps from jog
  },

  saveSteps(steps: number, date = '2026-10-01'): void {
    if (!this.isBrowser()) return;
    localStorage.setItem(`${STORAGE_KEYS.STEPS}${date}`, steps.toString());
  }
};
