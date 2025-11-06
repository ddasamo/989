import { Difficulty, FallingQuestion } from '../types';

// 난이도 설정
export const DIFFICULTIES: Difficulty[] = [
  {
    id: 'easy',
    name: '쉬움',
    description: '2단, 3단, 5단',
    tables: [2, 3, 5],
    questionCount: 15,
    speed: 8,
    icon: '🌟',
  },
  {
    id: 'medium',
    name: '보통',
    description: '4단, 6단, 7단, 8단',
    tables: [4, 6, 7, 8],
    questionCount: 20,
    speed: 6,
    icon: '⭐',
  },
  {
    id: 'hard',
    name: '어려움',
    description: '9단',
    tables: [9],
    questionCount: 18,
    speed: 5,
    icon: '💫',
  },
  {
    id: 'mixed',
    name: '혼합 모드',
    description: '모든 단 랜덤',
    tables: [2, 3, 4, 5, 6, 7, 8, 9],
    questionCount: 25,
    speed: 7,
    icon: '🎯',
  },
  {
    id: 'timeAttack',
    name: '타임 어택',
    description: '60초 도전!',
    tables: [2, 3, 4, 5, 6, 7, 8, 9],
    questionCount: 999,
    speed: 5,
    icon: '⚡',
  },
];

// 랜덤 구구단 문제 생성
export const generateQuestion = (tables: number[]): { question: string; answer: number } => {
  const table = tables[Math.floor(Math.random() * tables.length)];
  const multiplier = Math.floor(Math.random() * 9) + 1;
  const answer = table * multiplier;
  const question = `${table}×${multiplier}`;
  
  return { question, answer };
};

// 떨어지는 문제 생성
export const createFallingQuestion = (
  tables: number[],
  speed: number
): FallingQuestion => {
  const { question, answer } = generateQuestion(tables);
  const x = Math.random() * 80 + 10; // 10% ~ 90% 사이

  return {
    id: `q_${Date.now()}_${Math.random()}`,
    question,
    answer,
    x,
    y: 0,
    speed,
    createdAt: Date.now(),
  };
};

// 점수 계산
export const calculateScore = (
  baseScore: number,
  combo: number,
  responseTime: number
): number => {
  let score = baseScore;
  
  // 콤보 보너스
  if (combo >= 3) {
    score *= 1.5;
  }
  if (combo >= 5) {
    score *= 2;
  }
  if (combo >= 10) {
    score *= 2.5;
  }
  
  // 속도 보너스 (3초 이내 답변)
  if (responseTime < 3000) {
    score += 5;
  }
  if (responseTime < 1500) {
    score += 10;
  }
  
  return Math.floor(score);
};

// 별 개수 계산 (1~3개)
export const calculateStars = (
  correctAnswers: number,
  totalQuestions: number,
  score: number
): number => {
  const accuracy = (correctAnswers / totalQuestions) * 100;
  
  if (accuracy >= 95 && score >= 300) return 3;
  if (accuracy >= 80 && score >= 200) return 2;
  if (accuracy >= 60) return 1;
  
  return 0;
};

// 자주 틀리는 문제 분석
export const analyzeWeakPoints = (details: Array<{ question: string; isCorrect: boolean }>): string[] => {
  const wrongAnswers = details.filter(d => !d.isCorrect);
  const frequency: Record<string, number> = {};
  
  wrongAnswers.forEach(detail => {
    frequency[detail.question] = (frequency[detail.question] || 0) + 1;
  });
  
  return Object.entries(frequency)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .map(([question]) => question);
};

// 아바타 목록
export const AVATARS = [
  '👦', '👧', '🧒', '👶',
  '🐶', '🐱', '🐭', '🐹',
  '🐰', '🦊', '🐻', '🐼',
  '🐨', '🐯', '🦁', '🐮',
];

