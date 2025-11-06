import React, { useState } from 'react';
import { Student, DifficultyLevel } from './types';
import { getCurrentStudent, setCurrentStudent, saveGameSession, saveGameDetails, updateStatistics } from './utils/storage';
import StudentLogin from './components/StudentLogin';
import MainMenu from './components/MainMenu';
import DifficultySelect from './components/DifficultySelect';
import GameScreen from './components/GameScreen';
import GameResult from './components/GameResult';
import Statistics from './components/Statistics';
import { GameResult as GameResultType } from './components/GameScreen';

type AppScreen = 'login' | 'menu' | 'difficulty' | 'game' | 'result' | 'stats';

function App() {
  const [currentScreen, setCurrentScreen] = useState<AppScreen>(() => {
    const student = getCurrentStudent();
    return student ? 'menu' : 'login';
  });
  
  const [currentStudent, setCurrentStudentState] = useState<Student | null>(getCurrentStudent());
  const [selectedDifficulty, setSelectedDifficulty] = useState<DifficultyLevel>('easy');
  const [gameResult, setGameResult] = useState<GameResultType | null>(null);

  const handleLogin = (student: Student) => {
    setCurrentStudentState(student);
    setCurrentScreen('menu');
  };

  const handleLogout = () => {
    setCurrentStudent(null);
    setCurrentStudentState(null);
    setCurrentScreen('login');
  };

  const handleStartGame = () => {
    setCurrentScreen('difficulty');
  };

  const handleSelectDifficulty = (difficulty: DifficultyLevel) => {
    setSelectedDifficulty(difficulty);
    setCurrentScreen('game');
  };

  const handleGameEnd = (result: GameResultType) => {
    if (!currentStudent) return;

    // 게임 세션 저장
    const session = {
      id: `session_${Date.now()}`,
      studentId: currentStudent.id,
      difficultyLevel: selectedDifficulty,
      totalQuestions: result.correctAnswers + result.wrongAnswers,
      correctAnswers: result.correctAnswers,
      wrongAnswers: result.wrongAnswers,
      score: result.score,
      maxCombo: result.maxCombo,
      playTimeSeconds: result.playTimeSeconds,
      playedAt: new Date().toISOString(),
    };
    saveGameSession(session);

    // 게임 상세 기록 저장
    const details = result.details.map((detail, index) => ({
      id: `detail_${Date.now()}_${index}`,
      sessionId: session.id,
      question: detail.question,
      userAnswer: detail.userAnswer,
      isCorrect: detail.isCorrect,
      responseTimeMs: detail.responseTimeMs,
    }));
    saveGameDetails(details);

    // 통계 업데이트
    result.details.forEach(detail => {
      const match = detail.question.match(/^(\d+)×/);
      if (match) {
        const table = parseInt(match[1]);
        updateStatistics(currentStudent.id, table, detail.isCorrect);
      }
    });

    setGameResult(result);
    setCurrentScreen('result');
  };

  const handlePlayAgain = () => {
    setCurrentScreen('difficulty');
  };

  const handleMainMenu = () => {
    setCurrentScreen('menu');
  };

  const handleViewStats = () => {
    setCurrentScreen('stats');
  };

  const handleBackToDifficulty = () => {
    setCurrentScreen('difficulty');
  };

  const handleBackToMenu = () => {
    setCurrentScreen('menu');
  };

  // 화면 렌더링
  if (currentScreen === 'login') {
    return <StudentLogin onLogin={handleLogin} />;
  }

  if (!currentStudent) {
    return <StudentLogin onLogin={handleLogin} />;
  }

  if (currentScreen === 'menu') {
    return (
      <MainMenu
        student={currentStudent}
        onStartGame={handleStartGame}
        onViewStats={handleViewStats}
        onLogout={handleLogout}
      />
    );
  }

  if (currentScreen === 'difficulty') {
    return (
      <DifficultySelect
        onSelectDifficulty={handleSelectDifficulty}
        onBack={handleBackToMenu}
      />
    );
  }

  if (currentScreen === 'game') {
    return (
      <GameScreen
        difficulty={selectedDifficulty}
        onGameEnd={handleGameEnd}
        onBack={handleBackToDifficulty}
      />
    );
  }

  if (currentScreen === 'result' && gameResult) {
    return (
      <GameResult
        result={gameResult}
        onPlayAgain={handlePlayAgain}
        onMainMenu={handleMainMenu}
      />
    );
  }

  if (currentScreen === 'stats') {
    return (
      <Statistics
        student={currentStudent}
        onBack={handleBackToMenu}
      />
    );
  }

  return null;
}

export default App;

