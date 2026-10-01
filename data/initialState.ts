import {
  UserProfile,
  DailyMission,
  Habit,
  DisciplineMetrics,
  AchievementBadge,
  Book,
  LeetCodeStats,
} from '@/types';

export const WINTER_ARC_CONFIG = {
  startDate: '2026-10-01',
  endDate: '2026-12-31',
  totalDays: 92,
  phases: [
    {
      phaseNumber: 1,
      name: 'FOUNDATION',
      startDate: '2026-10-01',
      endDate: '2026-10-21',
      days: 'Day 1 – 21',
      description: 'Waking consistently at 04:50, progressive beginner jogging, solidifying C++ and DSA foundations, routine formation, reading habit.',
      tagline: 'LAY THE BEDROCK.'
    },
    {
      phaseNumber: 2,
      name: 'DISCIPLINE',
      startDate: '2026-10-22',
      endDate: '2026-11-15',
      days: 'Day 22 – 46',
      description: 'Stronger exercise endurance, deep uninterrupted study blocks, C++ OOP mastery, core tree and graph DSA, LeetCode consistency, communication development.',
      tagline: 'FORGE THE HABIT.'
    },
    {
      phaseNumber: 3,
      name: 'BUILD',
      startDate: '2026-11-16',
      endDate: '2026-12-15',
      days: 'Day 47 – 76',
      description: 'Advanced algorithms, serious project engineering, cloud and networking integration (CSE306, CSE423), leadership practice, deep technical reading.',
      tagline: 'CONSTRUCT THE ARSENAL.'
    },
    {
      phaseNumber: 4,
      name: 'TRANSFORMATION',
      startDate: '2026-12-16',
      endDate: '2026-12-31',
      days: 'Day 77 – 92',
      description: 'Complete syllabus revision, portfolio and placement projects, mock interviews, final physical consistency, comprehensive 92-day after-action report.',
      tagline: 'BECOME THE MAN YOU SAID YOU WOULD BECOME.'
    }
  ]
};

export const INITIAL_USER_PROFILE: UserProfile = {
  name: 'Arc Initiate',
  wakeUpTime: '04:50',
  targetBedtime: '21:45',
  fitnessLevel: 'beginner',
  runningLevel: 'Easy Jog / Walk Progression',
  dailyWaterTargetLiters: 3.5,
  dailyStepTarget: 8000,
  currentBookTitle: 'Deep Work by Cal Newport',
  leetcodeLevel: 'beginner',
  cppLevel: 'intermediate',
  dsaLevel: 'beginner',
  englishLevel: 'conversational',
  spanishLevel: 'A2',
  primaryGoal: 'Achieve unbreakable physical and mental discipline, master DSA in C++, ace semester exams, and build portfolio-grade projects.',
  wakeUpMottoStyle: 'intense',
  accentTheme: 'ice_blue',
  examModeActive: false,
  notificationsEnabled: false,
  onboardingCompleted: true
};

export const INITIAL_DAY_1_MISSION: DailyMission = {
  dayNumber: 1,
  date: '2026-10-01',
  theme: 'FOUNDATION — DAY 01',
  completedCount: 3,
  totalCount: 22,
  isComplete: false,
  tasks: [
    // Morning
    { id: 't-1', category: 'morning', title: 'Wake up at 04:50 Sharp (Zero Snooze)', timeSlot: '04:50', status: 'completed', xp: 50, notes: 'Up on first alarm. Hydrated immediately.' },
    { id: 't-2', category: 'morning', title: 'Beginner Run / Jog / Warm-up (Week 1 Easy Progression)', timeSlot: '05:10', status: 'completed', xp: 50, notes: '2.5 km easy jog + walk intervals. Feeling grounded.' },
    { id: 't-3', category: 'morning', title: 'Post-Workout Shower & Optional Cold Finish', timeSlot: '06:00', status: 'completed', xp: 25, notes: '3 minutes cold water finish.' },
    { id: 't-4', category: 'morning', title: 'Skincare Routine & Grooming', timeSlot: '06:15', status: 'in_progress', xp: 15 },
    { id: 't-5', category: 'morning', title: 'Prayer / Quiet Meditation Time (Mental Centering)', timeSlot: '06:25', status: 'not_started', xp: 25 },
    { id: 't-6', category: 'morning', title: 'Morning Deep Study Block (C++ Foundations)', timeSlot: '06:40', status: 'not_started', xp: 60 },

    // Academics
    { id: 't-7', category: 'academics', title: 'Breakfast & Mess Refueling', timeSlot: '07:30', status: 'not_started', xp: 15 },
    { id: 't-8', category: 'academics', title: 'Deep Study Block: CSE205 Complexity & Arrays', timeSlot: '08:00', status: 'not_started', xp: 60 },
    { id: 't-9', category: 'academics', title: 'University Classes & Active Lecture Participation', timeSlot: '11:00', status: 'not_started', xp: 50 },
    { id: 't-10', category: 'academics', title: 'Evening Study Block: CSE202 C++ Member Functions', timeSlot: '18:00', status: 'not_started', xp: 60 },
    { id: 't-11', category: 'academics', title: 'Discrete Math / Networks Quick Revision (MTH401 / CSE306)', timeSlot: '20:45', status: 'not_started', xp: 40 },

    // Personal Development
    { id: 't-12', category: 'personal', title: 'Read 10 Pages of "Deep Work"', timeSlot: 'Afternoon', status: 'not_started', xp: 30 },
    { id: 't-13', category: 'personal', title: 'Daily Vocabulary Engine: Master 3 Words', timeSlot: 'Morning', status: 'not_started', xp: 20 },
    { id: 't-14', category: 'personal', title: 'English Speaking Lab (2-min Elevator Pitch)', timeSlot: 'Midday', status: 'not_started', xp: 25 },
    { id: 't-15', category: 'personal', title: 'Hindi Articulation & Spanish Greeting (SPA602)', timeSlot: 'Evening', status: 'not_started', xp: 25 },
    { id: 't-16', category: 'personal', title: 'Daily Leadership Task: Absolute Accountability', timeSlot: 'All Day', status: 'not_started', xp: 30 },

    // Health
    { id: 't-17', category: 'health', title: 'Water Intake Target (3.5 Liters / 8+ Glasses)', timeSlot: 'All Day', status: 'in_progress', xp: 20 },
    { id: 't-18', category: 'health', title: 'Step Target: Reach 8,000 Steps', timeSlot: 'All Day', status: 'in_progress', xp: 30 },
    { id: 't-19', category: 'health', title: 'Food Discipline: Clean Nutrition, Zero Junk Food', timeSlot: 'Meals', status: 'not_started', xp: 20 },

    // Knowledge
    { id: 't-20', category: 'knowledge', title: 'World Brief: 5-Minute News Briefing (India, Tech, AI)', timeSlot: 'Lunch', status: 'not_started', xp: 20 },
    { id: 't-21', category: 'knowledge', title: 'Tech Drop: What is an API & HTTP Request Lifecycles', timeSlot: 'Evening', status: 'not_started', xp: 25 },

    // Night
    { id: 't-22', category: 'night', title: 'Evening Walk, Family Call & Night Debrief (Sleep by 21:45)', timeSlot: '20:00', status: 'not_started', xp: 40 }
  ]
};

export const INITIAL_HABITS: Habit[] = [
  { id: 'h-1', name: '04:50 Wake Up on Time', category: 'routine', history: { '2026-10-01': true }, streak: 1, bestStreak: 1, targetPerWeek: 7 },
  { id: 'h-2', name: 'Running / Exercise Progression', category: 'fitness', history: { '2026-10-01': true }, streak: 1, bestStreak: 1, targetPerWeek: 6 },
  { id: 'h-3', name: 'Cold Shower Finish', category: 'routine', history: { '2026-10-01': true }, streak: 1, bestStreak: 1, targetPerWeek: 6 },
  { id: 'h-4', name: 'Skincare & Grooming', category: 'routine', history: {}, streak: 0, bestStreak: 0, targetPerWeek: 7 },
  { id: 'h-5', name: 'Prayer / Quiet Centering', category: 'routine', history: {}, streak: 0, bestStreak: 0, targetPerWeek: 7 },
  { id: 'h-6', name: 'Morning Study Session', category: 'study', history: {}, streak: 0, bestStreak: 0, targetPerWeek: 6 },
  { id: 'h-7', name: 'University Attendance (100%)', category: 'study', history: {}, streak: 0, bestStreak: 0, targetPerWeek: 5 },
  { id: 'h-8', name: 'Evening Study Block', category: 'study', history: {}, streak: 0, bestStreak: 0, targetPerWeek: 6 },
  { id: 'h-9', name: 'C++ Coding Practice', category: 'coding', history: {}, streak: 0, bestStreak: 0, targetPerWeek: 7 },
  { id: 'h-10', name: 'DSA Concept Study', category: 'coding', history: {}, streak: 0, bestStreak: 0, targetPerWeek: 7 },
  { id: 'h-11', name: '1 LeetCode Problem Solved', category: 'coding', history: {}, streak: 0, bestStreak: 0, targetPerWeek: 6 },
  { id: 'h-12', name: 'Read 10 Pages Daily', category: 'reflection', history: {}, streak: 0, bestStreak: 0, targetPerWeek: 7 },
  { id: 'h-13', name: 'English Speaking Practice', category: 'knowledge', history: {}, streak: 0, bestStreak: 0, targetPerWeek: 6 },
  { id: 'h-14', name: 'Hindi Articulation Practice', category: 'knowledge', history: {}, streak: 0, bestStreak: 0, targetPerWeek: 5 },
  { id: 'h-15', name: 'Spanish Practice (SPA602)', category: 'knowledge', history: {}, streak: 0, bestStreak: 0, targetPerWeek: 6 },
  { id: 'h-16', name: 'Master Daily 3 Vocabulary Words', category: 'knowledge', history: {}, streak: 0, bestStreak: 0, targetPerWeek: 7 },
  { id: 'h-17', name: 'Leadership & Character Task', category: 'reflection', history: {}, streak: 0, bestStreak: 0, targetPerWeek: 7 },
  { id: 'h-18', name: 'Daily Water Target (3.5L)', category: 'health', history: {}, streak: 0, bestStreak: 0, targetPerWeek: 7 },
  { id: 'h-19', name: 'Daily Step Target (8,000+)', category: 'health', history: {}, streak: 0, bestStreak: 0, targetPerWeek: 7 },
  { id: 'h-20', name: '5-Minute World & Tech News', category: 'knowledge', history: {}, streak: 0, bestStreak: 0, targetPerWeek: 6 },
  { id: 'h-21', name: 'Tech Drop Concept Learned', category: 'knowledge', history: {}, streak: 0, bestStreak: 0, targetPerWeek: 6 },
  { id: 'h-22', name: 'Evening Walk & Decompression', category: 'health', history: {}, streak: 0, bestStreak: 0, targetPerWeek: 6 },
  { id: 'h-23', name: 'Call Family (15 Mins)', category: 'reflection', history: {}, streak: 0, bestStreak: 0, targetPerWeek: 7 },
  { id: 'h-24', name: 'Night Debrief & Tomorrow Planning', category: 'reflection', history: {}, streak: 0, bestStreak: 0, targetPerWeek: 7 },
  { id: 'h-25', name: 'Sleep Target (7+ Hours)', category: 'health', history: {}, streak: 0, bestStreak: 0, targetPerWeek: 7 }
];

export const INITIAL_DISCIPLINE_METRICS: DisciplineMetrics = {
  overallScore: 48,
  categories: {
    sleep: 80,
    fitness: 60,
    academics: 40,
    coding: 45,
    dsa: 50,
    reading: 30,
    communication: 40,
    learning: 50,
    habits: 45,
    reflection: 35
  }
};

export const INITIAL_BOOK: Book = {
  id: 'book-1',
  title: 'Deep Work: Rules for Focused Success in a Distracted World',
  author: 'Cal Newport',
  category: 'discipline',
  totalPages: 304,
  currentPage: 14,
  startDate: '2026-10-01',
  notes: [
    'Deep work is the ability to focus without distraction on a cognitively demanding task.',
    'High-Quality Work Produced = (Time Spent) x (Intensity of Focus)'
  ],
  quotes: [
    'If you do not produce, you will not thrive—no matter how skilled or talented you are.'
  ]
};

export const INITIAL_LEETCODE_STATS: LeetCodeStats = {
  totalSolved: 1,
  easy: 1,
  medium: 0,
  hard: 0,
  streak: 1,
  longestStreak: 1,
  topicCounts: {
    Arrays: 1,
    'Hash Table': 1,
    'Two Pointers': 0,
    'Binary Search': 0,
    'Linked List': 0,
    Stack: 0,
    Queue: 0,
    Trees: 0,
    BST: 0,
    Heap: 0,
    Graphs: 0,
    'Dynamic Programming': 0
  },
  problemLogs: [
    {
      id: 'lc-1',
      number: 1,
      title: 'Two Sum',
      difficulty: 'Easy',
      topic: 'Arrays',
      date: '2026-10-01',
      aiAssistance: 'none',
      notes: 'Solved independently using std::unordered_map single pass in O(N).'
    }
  ]
};

export const INITIAL_ACHIEVEMENTS: AchievementBadge[] = [
  { id: 'ach-1', title: 'Early Riser', description: 'Complete 7 consecutive wake-ups at 04:50', iconName: 'Sun', tier: 'bronze', progress: 1, maxProgress: 7 },
  { id: 'ach-2', title: 'Code Streak', description: 'Execute C++ and DSA coding for 7 days straight', iconName: 'Code', tier: 'bronze', progress: 1, maxProgress: 7 },
  { id: 'ach-3', title: 'Iron Routine', description: 'Achieve 80%+ daily mission completion for 14 days', iconName: 'Shield', tier: 'silver', progress: 1, maxProgress: 14 },
  { id: 'ach-4', title: 'Book Builder', description: 'Read 100 pages of non-fiction literature', iconName: 'BookOpen', tier: 'bronze', progress: 14, maxProgress: 100 },
  { id: 'ach-5', title: 'LeetCode Consistency', description: 'Solve 30 verified LeetCode problems independently', iconName: 'Cpu', tier: 'silver', progress: 1, maxProgress: 30 },
  { id: 'ach-6', title: 'First Project Deployed', description: 'Build and deploy a Level 1 or 2 project', iconName: 'Rocket', tier: 'gold', progress: 0, maxProgress: 1 },
  { id: 'ach-7', title: 'Language Builder', description: 'Complete 30 daily communication lab sessions', iconName: 'MessageSquare', tier: 'silver', progress: 0, maxProgress: 30 },
  { id: 'ach-8', title: 'Winter Arc Survivor', description: 'Complete all 92 days of the Winter Arc transformation', iconName: 'Award', tier: 'diamond', progress: 1, maxProgress: 92 }
];
