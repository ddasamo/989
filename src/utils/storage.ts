import { Student, GameSession, GameDetail, StudyStatistics } from '../types';

const STORAGE_KEYS = {
  STUDENTS: 'gugudan_students',
  CURRENT_STUDENT: 'gugudan_current_student',
  GAME_SESSIONS: 'gugudan_game_sessions',
  GAME_DETAILS: 'gugudan_game_details',
  STATISTICS: 'gugudan_statistics',
};

// 학생 관련
export const saveStudent = (student: Student): void => {
  const students = getStudents();
  students.push(student);
  localStorage.setItem(STORAGE_KEYS.STUDENTS, JSON.stringify(students));
};

export const getStudents = (): Student[] => {
  const data = localStorage.getItem(STORAGE_KEYS.STUDENTS);
  return data ? JSON.parse(data) : [];
};

export const getCurrentStudent = (): Student | null => {
  const data = localStorage.getItem(STORAGE_KEYS.CURRENT_STUDENT);
  return data ? JSON.parse(data) : null;
};

export const setCurrentStudent = (student: Student | null): void => {
  if (student) {
    localStorage.setItem(STORAGE_KEYS.CURRENT_STUDENT, JSON.stringify(student));
  } else {
    localStorage.removeItem(STORAGE_KEYS.CURRENT_STUDENT);
  }
};

// 게임 세션 관련
export const saveGameSession = (session: GameSession): void => {
  const sessions = getGameSessions();
  sessions.push(session);
  localStorage.setItem(STORAGE_KEYS.GAME_SESSIONS, JSON.stringify(sessions));
};

export const getGameSessions = (studentId?: string): GameSession[] => {
  const data = localStorage.getItem(STORAGE_KEYS.GAME_SESSIONS);
  const sessions: GameSession[] = data ? JSON.parse(data) : [];
  
  if (studentId) {
    return sessions.filter(s => s.studentId === studentId);
  }
  return sessions;
};

// 게임 상세 기록
export const saveGameDetails = (details: GameDetail[]): void => {
  const allDetails = getGameDetails();
  allDetails.push(...details);
  localStorage.setItem(STORAGE_KEYS.GAME_DETAILS, JSON.stringify(allDetails));
};

export const getGameDetails = (sessionId?: string): GameDetail[] => {
  const data = localStorage.getItem(STORAGE_KEYS.GAME_DETAILS);
  const details: GameDetail[] = data ? JSON.parse(data) : [];
  
  if (sessionId) {
    return details.filter(d => d.sessionId === sessionId);
  }
  return details;
};

// 학습 통계
export const updateStatistics = (
  studentId: string,
  table: number,
  isCorrect: boolean
): void => {
  const stats = getStatistics(studentId);
  const existingStat = stats.find(s => s.multiplicationTable === table);

  if (existingStat) {
    existingStat.totalAttempts++;
    if (isCorrect) existingStat.correctCount++;
    existingStat.accuracyRate = (existingStat.correctCount / existingStat.totalAttempts) * 100;
    existingStat.lastPracticedAt = new Date().toISOString();
  } else {
    stats.push({
      id: `stat_${Date.now()}_${Math.random()}`,
      studentId,
      multiplicationTable: table,
      totalAttempts: 1,
      correctCount: isCorrect ? 1 : 0,
      accuracyRate: isCorrect ? 100 : 0,
      lastPracticedAt: new Date().toISOString(),
    });
  }

  saveStatistics(stats);
};

export const getStatistics = (studentId?: string): StudyStatistics[] => {
  const data = localStorage.getItem(STORAGE_KEYS.STATISTICS);
  const stats: StudyStatistics[] = data ? JSON.parse(data) : [];
  
  if (studentId) {
    return stats.filter(s => s.studentId === studentId);
  }
  return stats;
};

const saveStatistics = (stats: StudyStatistics[]): void => {
  localStorage.setItem(STORAGE_KEYS.STATISTICS, JSON.stringify(stats));
};

// 데이터 초기화 (개발용)
export const clearAllData = (): void => {
  Object.values(STORAGE_KEYS).forEach(key => {
    localStorage.removeItem(key);
  });
};

