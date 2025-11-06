// 학생 정보
export interface Student {
  id: string;
  name: string;
  grade: number;
  class: string;
  studentNumber: string;
  pin?: string;
  avatar: string;
  createdAt: string;
}

// 난이도 레벨
export type DifficultyLevel = 'easy' | 'medium' | 'hard' | 'mixed' | 'timeAttack';

export interface Difficulty {
  id: DifficultyLevel;
  name: string;
  description: string;
  tables: number[];
  questionCount: number;
  speed: number; // 낙하 속도 (초)
  icon: string;
}

// 떨어지는 문제
export interface FallingQuestion {
  id: string;
  question: string; // "7×8"
  answer: number;
  x: number; // x 좌표 (%)
  y: number; // y 좌표 (px)
  speed: number; // 낙하 속도
  createdAt: number;
}

// 게임 세션
export interface GameSession {
  id: string;
  studentId: string;
  difficultyLevel: DifficultyLevel;
  totalQuestions: number;
  correctAnswers: number;
  wrongAnswers: number;
  score: number;
  maxCombo: number;
  playTimeSeconds: number;
  playedAt: string;
}

// 게임 상세 기록
export interface GameDetail {
  id: string;
  sessionId: string;
  question: string;
  userAnswer: number;
  isCorrect: boolean;
  responseTimeMs: number;
}

// 학습 통계
export interface StudyStatistics {
  id: string;
  studentId: string;
  multiplicationTable: number; // 2~9
  totalAttempts: number;
  correctCount: number;
  accuracyRate: number;
  lastPracticedAt: string;
}

// 업적
export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  condition: string;
}

// 학생 업적
export interface StudentAchievement {
  id: string;
  studentId: string;
  achievementId: string;
  earnedAt: string;
}

// 게임 상태
export interface GameState {
  score: number;
  lives: number;
  combo: number;
  maxCombo: number;
  correctCount: number;
  wrongCount: number;
  questions: FallingQuestion[];
  currentInput: string;
  gameStatus: 'ready' | 'playing' | 'paused' | 'gameOver';
  startTime: number;
  questionsSolved: number;
}

// 리더보드 항목
export interface LeaderboardEntry {
  studentName: string;
  score: number;
  date: string;
  rank: number;
}

