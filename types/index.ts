export type TaskStatus = 'not_started' | 'in_progress' | 'completed' | 'skipped';

export interface DailyTask {
  id: string;
  category: 'morning' | 'academics' | 'personal' | 'health' | 'knowledge' | 'night';
  title: string;
  timeSlot?: string;
  status: TaskStatus;
  notes?: string;
  xp: number;
}

export interface DailyMission {
  dayNumber: number; // 1 to 92
  date: string; // YYYY-MM-DD
  theme: string;
  tasks: DailyTask[];
  completedCount: number;
  totalCount: number;
  isComplete: boolean;
}

export interface Habit {
  id: string;
  name: string;
  category: 'routine' | 'fitness' | 'study' | 'coding' | 'knowledge' | 'health' | 'reflection';
  history: Record<string, boolean>; // date string -> boolean
  streak: number;
  bestStreak: number;
  targetPerWeek: number;
}

export interface RunningLog {
  id: string;
  date: string;
  distanceKm: number;
  durationMinutes: number;
  paceMinutesPerKm: number;
  caloriesBurned?: number;
  perceivedEffort: number; // 1-10 RPE
  exerciseType: 'easy_jog' | 'intervals' | 'long_run' | 'brisk_walk' | 'tempo';
  notes?: string;
}

export interface ExerciseSet {
  setNumber: number;
  reps: number;
  weightKg?: number;
  completed: boolean;
}

export interface StrengthExercise {
  id: string;
  name: string;
  sets: ExerciseSet[];
  notes?: string;
}

export interface WorkoutLog {
  id: string;
  date: string;
  title: string;
  durationMinutes: number;
  exercises: StrengthExercise[];
}

export interface DSATopic {
  id: string;
  unit: string;
  name: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  description: string;
  conceptExplainer: string;
  timeComplexity: string;
  spaceComplexity: string;
  leetcodeTitle: string;
  leetcodeNumber: number;
  leetcodeUrl: string;
  hint15Min: string;
  hint30Min: string;
  approachHint: string;
  solutionCode: string;
  complexityAnalysis: string;
  visualizerType: 'array' | 'binary_search' | 'linked_list' | 'stack' | 'queue' | 'bst' | 'heap' | 'dijkstra';
}

export interface LeetCodeStats {
  totalSolved: number;
  easy: number;
  medium: number;
  hard: number;
  streak: number;
  longestStreak: number;
  topicCounts: Record<string, number>;
  problemLogs: {
    id: string;
    number: number;
    title: string;
    difficulty: 'Easy' | 'Medium' | 'Hard';
    topic: string;
    date: string;
    notes?: string;
    aiAssistance: 'none' | 'hint_only' | 'approach_explained' | 'reviewed';
  }[];
}

export interface SyllabusTopic {
  id: string;
  title: string;
  completed: boolean;
  notes?: string;
}

export interface SyllabusUnit {
  unitNumber: number;
  title: string;
  topics: SyllabusTopic[];
}

export interface UniversitySubject {
  code: string;
  name: string;
  description: string;
  creditHours: number;
  units: SyllabusUnit[];
  examDate?: string;
  priorityScore: number; // 1-10
}

export interface StudySession {
  id: string;
  date: string;
  subjectCode: string;
  topicTitle: string;
  startTime: string;
  endTime: string;
  durationMinutes: number;
  goal: string;
  result: string;
  confidenceScore: 1 | 2 | 3 | 4 | 5;
  didActuallyLearn: 'YES' | 'PARTIALLY' | 'NO';
  notes?: string;
}

export interface Book {
  id: string;
  title: string;
  author: string;
  category: 'discipline' | 'psychology' | 'leadership' | 'communication' | 'finance' | 'technology' | 'philosophy' | 'biography';
  totalPages: number;
  currentPage: number;
  startDate: string;
  finishDate?: string;
  rating?: number;
  notes: string[];
  quotes: string[];
}

export interface VocabularyWord {
  id: string;
  word: string;
  englishMeaning: string;
  hindiMeaning: string;
  pronunciation: string;
  example: string;
  synonyms: string[];
  antonyms: string[];
  status: 'learning' | 'mastered' | 'known';
  lastReviewedDate?: string;
}

export interface SpeakingExercise {
  id: string;
  language: 'English' | 'Hindi' | 'Spanish';
  dayNumber: number;
  title: string;
  prompt: string;
  durationSeconds: number;
  guidelines: string[];
  completed: boolean;
}

export interface LeadershipTask {
  id: string;
  dayNumber: number;
  title: string;
  description: string;
  actionStep: string;
  reflectionPrompt: string;
  corePrinciple: string;
  completed: boolean;
  userReflection?: string;
}

export interface NewsBrief {
  id: string;
  category: 'INDIA' | 'WORLD' | 'TECHNOLOGY' | 'AI' | 'SCIENCE' | 'BUSINESS';
  headline: string;
  summary: string;
  whyItMatters: string;
  source: string;
  date: string;
}

export interface TechDrop {
  id: string;
  dayNumber: number;
  title: string;
  subtitle: string;
  shortExplanation: string;
  deepDive: string;
  practicalSnippet?: string;
  tags: string[];
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
}

export interface ProjectItem {
  id: string;
  level: 1 | 2 | 3; // 1: Mini, 2: Full-stack, 3: Portfolio-grade
  title: string;
  problem: string;
  technology: string[];
  status: 'planned' | 'in_progress' | 'completed' | 'deployed';
  githubUrl?: string;
  liveDemoUrl?: string;
  documentation?: string;
  whatILearned?: string;
  builtByMeTransparency: {
    wroteMyselfPct: number;
    aiAssistancePct: number;
    understandingLevel: 'full' | 'moderate' | 'surface';
    notes: string;
  };
}

export interface NightDebrief {
  date: string;
  dayNumber: number;
  accomplishments: string;
  failures: string;
  whyFailed: string;
  distractions: string;
  learnedToday: string;
  proudOf: string;
  tomorrowImprovement: string;
  tomorrowFirstMove: string;
  submittedAt: string;
}

export interface UserProfile {
  name: string;
  wakeUpTime: string; // e.g. "04:50"
  targetBedtime: string; // e.g. "22:00"
  fitnessLevel: 'beginner' | 'intermediate' | 'advanced';
  runningLevel: string;
  dailyWaterTargetLiters: number;
  dailyStepTarget: number;
  currentBookTitle: string;
  leetcodeLevel: 'beginner' | 'intermediate' | 'advanced';
  cppLevel: 'beginner' | 'intermediate';
  dsaLevel: 'beginner' | 'intermediate';
  englishLevel: 'conversational' | 'fluent' | 'learning';
  spanishLevel: 'A1' | 'A2' | 'B1';
  primaryGoal: string;
  wakeUpMottoStyle: 'intense' | 'professional' | 'stoic';
  accentTheme: 'ice_blue' | 'frost_white' | 'steel_cyan' | 'monochrome';
  examModeActive: boolean;
  notificationsEnabled: boolean;
  onboardingCompleted: boolean;
}

export interface DisciplineMetrics {
  overallScore: number;
  categories: {
    sleep: number;
    fitness: number;
    academics: number;
    coding: number;
    dsa: number;
    reading: number;
    communication: number;
    learning: number;
    habits: number;
    reflection: number;
  };
}

export interface AchievementBadge {
  id: string;
  title: string;
  description: string;
  iconName: string;
  tier: 'bronze' | 'silver' | 'gold' | 'diamond';
  unlockedAt?: string;
  progress: number;
  maxProgress: number;
}
