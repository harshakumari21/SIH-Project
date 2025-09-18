// Local storage utilities for the eco-game platform

export interface UserProgress {
  name: string;
  grade: string;
  ecoPoints: number;
  level: number;
  streak: number;
  lastActiveDate: string;
  completedQuizzes: QuizResult[];
  completedChallenges: string[];
  unlockedBadges: string[];
}

export interface QuizResult {
  id: number;
  title: string;
  score: number;
  totalQuestions: number;
  pointsEarned: number;
  completedAt: string;
}

const STORAGE_KEY = 'ecoquest_progress';

const defaultProgress: UserProgress = {
  name: 'Emma Rodriguez',
  grade: 'Grade 10',
  ecoPoints: 2485,
  level: 8,
  streak: 7,
  lastActiveDate: new Date().toISOString().split('T')[0],
  completedQuizzes: [
    {
      id: 1,
      title: 'Climate Change Fundamentals',
      score: 85,
      totalQuestions: 10,
      pointsEarned: 42,
      completedAt: '2024-01-15'
    },
    {
      id: 2,
      title: 'Renewable Energy Quiz',
      score: 92,
      totalQuestions: 8,
      pointsEarned: 37,
      completedAt: '2024-01-16'
    }
  ],
  completedChallenges: ['waste-segregation', 'energy-saving'],
  unlockedBadges: ['first-steps', 'quiz-master', 'team-player', 'energy-saver', 'waste-warrior']
};

export const getUserProgress = (): UserProgress => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const progress = JSON.parse(stored);
      // Update streak based on last active date
      const today = new Date().toISOString().split('T')[0];
      const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
      
      if (progress.lastActiveDate === yesterday) {
        // Continue streak
        progress.streak = progress.streak || 1;
      } else if (progress.lastActiveDate !== today) {
        // Reset streak if more than 1 day gap
        progress.streak = 1;
      }
      
      progress.lastActiveDate = today;
      saveUserProgress(progress);
      return progress;
    }
  } catch (error) {
    console.warn('Failed to load progress from localStorage:', error);
  }
  
  return defaultProgress;
};

export const saveUserProgress = (progress: UserProgress): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch (error) {
    console.warn('Failed to save progress to localStorage:', error);
  }
};

export const addQuizResult = (result: QuizResult): UserProgress => {
  const progress = getUserProgress();
  
  // Remove previous result for same quiz if exists
  progress.completedQuizzes = progress.completedQuizzes.filter(q => q.id !== result.id);
  
  // Add new result
  progress.completedQuizzes.push(result);
  progress.ecoPoints += result.pointsEarned;
  
  // Check for level up
  const newLevel = Math.floor(progress.ecoPoints / 300) + 1;
  if (newLevel > progress.level) {
    progress.level = newLevel;
  }
  
  saveUserProgress(progress);
  return progress;
};

export const completeChallenge = (challengeId: string, pointsEarned: number): UserProgress => {
  const progress = getUserProgress();
  
  if (!progress.completedChallenges.includes(challengeId)) {
    progress.completedChallenges.push(challengeId);
    progress.ecoPoints += pointsEarned;
    progress.streak += 1;
    
    // Check for level up
    const newLevel = Math.floor(progress.ecoPoints / 300) + 1;
    if (newLevel > progress.level) {
      progress.level = newLevel;
    }
  }
  
  saveUserProgress(progress);
  return progress;
};

export const unlockBadge = (badgeId: string): UserProgress => {
  const progress = getUserProgress();
  
  if (!progress.unlockedBadges.includes(badgeId)) {
    progress.unlockedBadges.push(badgeId);
  }
  
  saveUserProgress(progress);
  return progress;
};