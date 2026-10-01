'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

// Navigation
import { TopBar } from '@/components/navigation/TopBar';
import { Sidebar, TabKey } from '@/components/navigation/Sidebar';
import { MobileNav } from '@/components/navigation/MobileNav';

// Special Screens
import { LandingScreen } from '@/components/landing/LandingScreen';
import { SnowParticles } from '@/components/effects/SnowParticles';

// Core Views
import { CommandCenter } from '@/components/command-center/CommandCenter';
import { DailyMissionView } from '@/components/missions/DailyMissionView';
import { HabitTrackerView } from '@/components/habits/HabitTrackerView';
import { DailyRoutineView } from '@/components/routine/DailyRoutineView';
import { DSAView } from '@/components/dsa/DSAView';
import { AcademicsView } from '@/components/academics/AcademicsView';
import { LeetCodeDashboard } from '@/components/leetcode/LeetCodeDashboard';
import { ProjectWarRoom } from '@/components/projects/ProjectWarRoom';
import { FitnessView } from '@/components/fitness/FitnessView';
import { ReadingView } from '@/components/reading/ReadingView';
import { SpeakingLabView } from '@/components/speaking/SpeakingLabView';
import { VocabularyView } from '@/components/vocabulary/VocabularyView';
import { LeadershipLabView } from '@/components/leadership/LeadershipLabView';
import { NewsAndTechView } from '@/components/knowledge/NewsAndTechView';
import { AnalyticsView } from '@/components/analytics/AnalyticsView';
import { JournalView } from '@/components/journal/JournalView';
import { ReviewsView } from '@/components/reviews/ReviewsView';

// Modals
import { FocusModal } from '@/components/focus/FocusModal';
import { EmergencyResetModal } from '@/components/reset/EmergencyResetModal';

// Data & Logic
import { StorageManager } from '@/lib/storage';
import { calculateCurrentDay, calculateDisciplineScore } from '@/lib/utils';
import { sound } from '@/lib/sound';

// Types
import {
  UserProfile, DailyMission, Habit, DisciplineMetrics,
  Book, LeetCodeStats, RunningLog, WorkoutLog, StudySession,
  ProjectItem, NightDebrief, AchievementBadge, UniversitySubject
} from '@/types';

const VIEW_TRANSITION = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
  transition: { duration: 0.25, ease: 'easeOut' as const }
};

export default function WinterArcApp() {
  // ----- App State -----
  const [introSeen, setIntroSeen] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [activeTab, setActiveTab] = useState<TabKey>('command-center');
  const [focusModalOpen, setFocusModalOpen] = useState(false);
  const [resetModalOpen, setResetModalOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);

  // ----- Data State -----
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [mission, setMission] = useState<DailyMission | null>(null);
  const [habits, setHabits] = useState<Habit[]>([]);
  const [metrics, setMetrics] = useState<DisciplineMetrics | null>(null);
  const [book, setBook] = useState<Book | null>(null);
  const [leetcode, setLeetcode] = useState<LeetCodeStats | null>(null);
  const [runningLogs, setRunningLogs] = useState<RunningLog[]>([]);
  const [workoutLogs, setWorkoutLogs] = useState<WorkoutLog[]>([]);
  const [studySessions, setStudySessions] = useState<StudySession[]>([]);
  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [journals, setJournals] = useState<Record<string, NightDebrief>>({});
  const [achievements, setAchievements] = useState<AchievementBadge[]>([]);
  const [syllabi, setSyllabi] = useState<UniversitySubject[]>([]);
  const [waterGlasses, setWaterGlasses] = useState(2);
  const [stepCount, setStepCount] = useState(3420);

  // Computed
  const [dayNumber, setDayNumber] = useState(1);
  const [currentDate] = useState('2026-10-01');

  // ----- Hydrate from localStorage -----
  useEffect(() => {
    setIntroSeen(StorageManager.getIntroSeen());
    setProfile(StorageManager.getProfile());
    setMission(StorageManager.getDailyMission(1));
    setHabits(StorageManager.getHabits());
    setMetrics(StorageManager.getDisciplineMetrics());
    setBook(StorageManager.getBook());
    setLeetcode(StorageManager.getLeetCodeStats());
    setRunningLogs(StorageManager.getRunningLogs());
    setWorkoutLogs(StorageManager.getWorkoutLogs());
    setStudySessions(StorageManager.getStudySessions());
    setProjects(StorageManager.getProjects());
    setJournals(StorageManager.getJournals());
    setAchievements(StorageManager.getAchievements());
    setSyllabi(StorageManager.getSyllabi());
    setWaterGlasses(StorageManager.getWaterGlasses(currentDate));
    setStepCount(StorageManager.getSteps(currentDate));
    setDayNumber(calculateCurrentDay(new Date(currentDate)));
    setIsLoaded(true);
  }, [currentDate]);

  // ----- Handlers -----
  const handleIntroComplete = useCallback(() => {
    sound.playTimerBell();
    StorageManager.setIntroSeen(true);
    setIntroSeen(true);
  }, []);

  const handleTabSelect = useCallback((tab: TabKey) => {
    setActiveTab(tab);
    // Scroll to top on mobile
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleMissionUpdate = useCallback((updated: DailyMission) => {
    setMission(updated);
    StorageManager.saveDailyMission(updated);
    // Recompute metrics
    setMetrics(prev => {
      if (!prev) return prev;
      const score = calculateDisciplineScore({
        habits,
        mission: updated,
        runningLogs,
        studySessions,
        leetcode: leetcode!,
        waterGlasses,
        stepCount,
        journals
      });
      StorageManager.saveDisciplineMetrics(score);
      return score;
    });
  }, [habits, runningLogs, studySessions, leetcode, waterGlasses, stepCount, journals]);

  const handleHabitsUpdate = useCallback((updated: Habit[]) => {
    setHabits(updated);
    StorageManager.saveHabits(updated);
  }, []);

  const handleBookUpdate = useCallback((updated: Book) => {
    setBook(updated);
    StorageManager.saveBook(updated);
  }, []);

  const handleLeetcodeUpdate = useCallback((updated: LeetCodeStats) => {
    setLeetcode(updated);
    StorageManager.saveLeetCodeStats(updated);
  }, []);

  const handleRunningLogsUpdate = useCallback((updated: RunningLog[]) => {
    setRunningLogs(updated);
    StorageManager.saveRunningLogs(updated);
  }, []);

  const handleWorkoutLogsUpdate = useCallback((updated: WorkoutLog[]) => {
    setWorkoutLogs(updated);
    StorageManager.saveWorkoutLogs(updated);
  }, []);

  const handleStudySessionsUpdate = useCallback((updated: StudySession[]) => {
    setStudySessions(updated);
    StorageManager.saveStudySessions(updated);
  }, []);

  const handleSyllabiUpdate = useCallback((updated: UniversitySubject[]) => {
    setSyllabi(updated);
    StorageManager.saveSyllabi(updated);
  }, []);

  const handleProjectsUpdate = useCallback((updated: ProjectItem[]) => {
    setProjects(updated);
    StorageManager.saveProjects(updated);
  }, []);

  const handleJournalSave = useCallback((journal: NightDebrief) => {
    const updated = { ...journals, [journal.date]: journal };
    setJournals(updated);
    StorageManager.saveJournal(journal);
  }, [journals]);

  const handleWaterUpdate = useCallback((glasses: number) => {
    setWaterGlasses(glasses);
    StorageManager.saveWaterGlasses(glasses, currentDate);
  }, [currentDate]);

  const handleStepsUpdate = useCallback((steps: number) => {
    setStepCount(steps);
    StorageManager.saveSteps(steps, currentDate);
  }, [currentDate]);

  const handleExamModeToggle = useCallback(() => {
    if (!profile) return;
    const updated = { ...profile, examModeActive: !profile.examModeActive };
    setProfile(updated);
    StorageManager.saveProfile(updated);
  }, [profile]);

  const handleProfileUpdate = useCallback((updated: UserProfile) => {
    setProfile(updated);
    StorageManager.saveProfile(updated);
  }, []);

  const handleAddRunningLog = useCallback((log: RunningLog) => {
    setRunningLogs(prev => {
      const updated = [log, ...prev];
      StorageManager.saveRunningLogs(updated);
      return updated;
    });
  }, []);

  // ----- Loading -----
  if (!isLoaded) {
    return (
      <div className="min-h-screen bg-[#030509] flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="w-2.5 h-2.5 rounded-full bg-sky-400 cold-pulse mx-auto" />
          <p className="text-xs font-mono text-slate-500 tracking-widest uppercase">INITIALIZING WINTER ARC...</p>
        </div>
      </div>
    );
  }

  // ----- Intro Screen -----
  if (!introSeen) {
    return (
      <div className="min-h-screen bg-[#030509]">
        <SnowParticles />
        <LandingScreen
          userName={profile?.name || 'Operator'}
          dayNumber={dayNumber}
          onComplete={handleIntroComplete}
        />
      </div>
    );
  }

  // ----- Main App -----
  const resolvedProfile = profile!;
  const resolvedMetrics = metrics!;
  const resolvedMission = mission!;
  const resolvedLeetcode = leetcode!;
  const resolvedBook = book!;

  const renderView = () => {
    switch (activeTab) {
      case 'command-center':
        return (
          <CommandCenter
            profile={resolvedProfile}
            dayNumber={dayNumber}
            metrics={resolvedMetrics}
            mission={resolvedMission}
            habits={habits}
            waterGlasses={waterGlasses}
            stepCount={stepCount}
            currentDate={currentDate}
            onNavigate={handleTabSelect}
            onOpenFocus={() => setFocusModalOpen(true)}
            onOpenReset={() => setResetModalOpen(true)}
          />
        );
      case 'today':
        return (
          <DailyMissionView
            mission={resolvedMission}
            onUpdateMission={handleMissionUpdate}
            dayNumber={dayNumber}
          />
        );
      case 'habits':
        return (
          <HabitTrackerView
            habits={habits}
            onUpdateHabits={handleHabitsUpdate}
            currentDate={currentDate}
            dayNumber={dayNumber}
          />
        );
      case 'routine':
        return (
          <DailyRoutineView
            profile={resolvedProfile}
            waterGlasses={waterGlasses}
            stepCount={stepCount}
            onUpdateWater={handleWaterUpdate}
            onUpdateSteps={handleStepsUpdate}
            onUpdateProfile={handleProfileUpdate}
            runningLogs={runningLogs}
            onAddRunningLog={handleAddRunningLog}
          />
        );
      case 'dsa':
        return <DSAView />;
      case 'study':
        return (
          <AcademicsView
            syllabi={syllabi}
            onUpdateSyllabi={handleSyllabiUpdate}
            studySessions={studySessions}
            onUpdateStudySessions={handleStudySessionsUpdate}
            examMode={resolvedProfile.examModeActive}
            currentDate={currentDate}
            dayNumber={dayNumber}
          />
        );
      case 'leetcode':
        return (
          <LeetCodeDashboard
            stats={resolvedLeetcode}
            onUpdateStats={handleLeetcodeUpdate}
            currentDate={currentDate}
          />
        );
      case 'projects':
        return (
          <ProjectWarRoom
            projects={projects}
            onUpdateProjects={handleProjectsUpdate}
          />
        );
      case 'techdrop':
        return <NewsAndTechView />;
      case 'fitness':
        return (
          <FitnessView
            runningLogs={runningLogs}
            workoutLogs={workoutLogs}
            onUpdateRunningLogs={handleRunningLogsUpdate}
            onUpdateWorkoutLogs={handleWorkoutLogsUpdate}
            currentDate={currentDate}
            dayNumber={dayNumber}
          />
        );
      case 'water-steps':
        return (
          <DailyRoutineView
            profile={resolvedProfile}
            waterGlasses={waterGlasses}
            stepCount={stepCount}
            onUpdateWater={handleWaterUpdate}
            onUpdateSteps={handleStepsUpdate}
            onUpdateProfile={handleProfileUpdate}
            runningLogs={runningLogs}
            onAddRunningLog={handleAddRunningLog}
          />
        );
      case 'reading':
        return (
          <ReadingView
            book={resolvedBook}
            onUpdateBook={handleBookUpdate}
            currentDate={currentDate}
          />
        );
      case 'speaking':
        return (
          <SpeakingLabView
            dayNumber={dayNumber}
            currentDate={currentDate}
          />
        );
      case 'vocabulary':
        return (
          <VocabularyView
            dayNumber={dayNumber}
          />
        );
      case 'leadership':
        return (
          <LeadershipLabView
            dayNumber={dayNumber}
            currentDate={currentDate}
          />
        );
      case 'news':
        return <NewsAndTechView />;
      case 'analytics':
        return (
          <AnalyticsView
            metrics={resolvedMetrics}
            habits={habits}
            runningLogs={runningLogs}
            studySessions={studySessions}
            leetcodeStats={resolvedLeetcode}
            waterGlasses={waterGlasses}
            stepCount={stepCount}
          />
        );
      case 'journal':
        return (
          <JournalView
            journals={journals}
            onSaveJournal={handleJournalSave}
            currentDate={currentDate}
            dayNumber={dayNumber}
          />
        );
      case 'reviews':
        return (
          <ReviewsView
            profile={resolvedProfile}
            metrics={resolvedMetrics}
            habits={habits}
            achievements={achievements}
            dayNumber={dayNumber}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-[#030509] text-slate-100 flex flex-col">
      <SnowParticles />

      {/* Top Navigation Bar */}
      <TopBar
        dayNumber={dayNumber}
        phaseName={dayNumber <= 30 ? 'FOUNDATION' : dayNumber <= 60 ? 'ACCELERATION' : 'MASTERY'}
        examMode={resolvedProfile.examModeActive}
        onToggleExamMode={handleExamModeToggle}
        onOpenResetModal={() => setResetModalOpen(true)}
        onOpenFocusModal={() => setFocusModalOpen(true)}
        onOpenSettingsModal={() => setSettingsOpen(true)}
        userName={resolvedProfile.name}
      />

      {/* Body */}
      <div className="flex flex-1 overflow-hidden">
        {/* Desktop Sidebar */}
        <Sidebar
          activeTab={activeTab}
          onSelectTab={handleTabSelect}
          dayNumber={dayNumber}
        />

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 pb-28 lg:pb-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={VIEW_TRANSITION.initial}
                animate={VIEW_TRANSITION.animate}
                exit={VIEW_TRANSITION.exit}
                transition={VIEW_TRANSITION.transition}
              >
                {renderView()}
              </motion.div>
            </AnimatePresence>
          </div>
        </main>
      </div>

      {/* Mobile Bottom Navigation */}
      <MobileNav
        activeTab={activeTab}
        onSelectTab={handleTabSelect}
      />

      {/* Modals */}
      <FocusModal
        isOpen={focusModalOpen}
        onClose={() => setFocusModalOpen(false)}
      />
      <EmergencyResetModal
        isOpen={resetModalOpen}
        onClose={() => setResetModalOpen(false)}
      />
    </div>
  );
}
