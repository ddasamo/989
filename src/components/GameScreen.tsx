import React, { useState, useEffect, useCallback, useRef } from 'react';
import { DifficultyLevel, FallingQuestion, GameState } from '../types';
import { DIFFICULTIES, createFallingQuestion, calculateScore } from '../utils/gameLogic';

interface GameScreenProps {
  difficulty: DifficultyLevel;
  onGameEnd: (result: GameResult) => void;
  onBack: () => void;
}

export interface GameResult {
  score: number;
  correctAnswers: number;
  wrongAnswers: number;
  maxCombo: number;
  playTimeSeconds: number;
  details: Array<{ question: string; userAnswer: number; isCorrect: boolean; responseTimeMs: number }>;
}

const GameScreen: React.FC<GameScreenProps> = ({ difficulty, onGameEnd, onBack }) => {
  const difficultyConfig = DIFFICULTIES.find(d => d.id === difficulty)!;
  
  const [gameState, setGameState] = useState<GameState>({
    score: 0,
    lives: 3,
    combo: 0,
    maxCombo: 0,
    correctCount: 0,
    wrongCount: 0,
    questions: [],
    currentInput: '',
    gameStatus: 'ready',
    startTime: Date.now(),
    questionsSolved: 0,
  });

  const [gameDetails, setGameDetails] = useState<Array<{
    question: string;
    userAnswer: number;
    isCorrect: boolean;
    responseTimeMs: number;
  }>>([]);

  const questionTimestamps = useRef<Record<string, number>>({});
  const animationFrameRef = useRef<number>();
  const lastQuestionTimeRef = useRef<number>(Date.now());

  // 게임 시작
  const startGame = () => {
    setGameState(prev => ({
      ...prev,
      gameStatus: 'playing',
      startTime: Date.now(),
    }));
  };

  // 새 문제 추가
  const addNewQuestion = useCallback(() => {
    if (gameState.gameStatus !== 'playing') return;
    if (gameState.questionsSolved >= difficultyConfig.questionCount && difficulty !== 'timeAttack') return;
    
    const now = Date.now();
    // 2초마다 새 문제 추가
    if (now - lastQuestionTimeRef.current < 2000) return;
    
    const newQuestion = createFallingQuestion(difficultyConfig.tables, difficultyConfig.speed);
    questionTimestamps.current[newQuestion.id] = now;
    lastQuestionTimeRef.current = now;

    setGameState(prev => ({
      ...prev,
      questions: [...prev.questions, newQuestion],
    }));
  }, [gameState.gameStatus, gameState.questionsSolved, difficultyConfig, difficulty]);

  // 문제 낙하 업데이트
  const updateQuestions = useCallback(() => {
    if (gameState.gameStatus !== 'playing') return;

    setGameState(prev => {
      const updatedQuestions = prev.questions.map(q => ({
        ...q,
        y: q.y + 2, // 픽셀씩 이동
      }));

      // 바닥에 닿은 문제 확인
      const hitBottom = updatedQuestions.filter(q => q.y >= window.innerHeight - 200);
      const remaining = updatedQuestions.filter(q => q.y < window.innerHeight - 200);

      let newLives = prev.lives;
      let newCombo = prev.combo;
      let newWrongCount = prev.wrongCount;

      if (hitBottom.length > 0) {
        newLives -= hitBottom.length;
        newCombo = 0; // 콤보 초기화
        newWrongCount += hitBottom.length;

        // 오답 기록
        hitBottom.forEach(q => {
          setGameDetails(details => [
            ...details,
            {
              question: q.question,
              userAnswer: -1,
              isCorrect: false,
              responseTimeMs: Date.now() - (questionTimestamps.current[q.id] || Date.now()),
            },
          ]);
        });
      }

      // 게임 오버 체크
      if (newLives <= 0) {
        const playTime = Math.floor((Date.now() - prev.startTime) / 1000);
        onGameEnd({
          score: prev.score,
          correctAnswers: prev.correctCount,
          wrongAnswers: newWrongCount,
          maxCombo: prev.maxCombo,
          playTimeSeconds: playTime,
          details: gameDetails,
        });
        return { ...prev, gameStatus: 'gameOver', lives: 0 };
      }

      return {
        ...prev,
        questions: remaining,
        lives: newLives,
        combo: newCombo,
        wrongCount: newWrongCount,
      };
    });
  }, [gameState.gameStatus, gameState.startTime, gameDetails, onGameEnd]);

  // 답안 제출
  const submitAnswer = useCallback(() => {
    if (gameState.currentInput.trim() === '') return;
    
    const userAnswer = parseInt(gameState.currentInput);
    const matchingQuestion = gameState.questions.find(q => q.answer === userAnswer);

    if (matchingQuestion) {
      const responseTime = Date.now() - (questionTimestamps.current[matchingQuestion.id] || Date.now());
      const points = calculateScore(10, gameState.combo, responseTime);
      const newCombo = gameState.combo + 1;

      setGameState(prev => ({
        ...prev,
        score: prev.score + points,
        combo: newCombo,
        maxCombo: Math.max(prev.maxCombo, newCombo),
        correctCount: prev.correctCount + 1,
        questionsSolved: prev.questionsSolved + 1,
        questions: prev.questions.filter(q => q.id !== matchingQuestion.id),
        currentInput: '',
      }));

      // 정답 기록
      setGameDetails(details => [
        ...details,
        {
          question: matchingQuestion.question,
          userAnswer,
          isCorrect: true,
          responseTimeMs: responseTime,
        },
      ]);

      // 목표 문제 수 달성 (타임어택 제외)
      if (difficulty !== 'timeAttack' && gameState.questionsSolved + 1 >= difficultyConfig.questionCount) {
        const playTime = Math.floor((Date.now() - gameState.startTime) / 1000);
        setTimeout(() => {
          onGameEnd({
            score: gameState.score + points,
            correctAnswers: gameState.correctCount + 1,
            wrongAnswers: gameState.wrongCount,
            maxCombo: Math.max(gameState.maxCombo, newCombo),
            playTimeSeconds: playTime,
            details: [...gameDetails, {
              question: matchingQuestion.question,
              userAnswer,
              isCorrect: true,
              responseTimeMs: responseTime,
            }],
          });
        }, 100);
      }
    } else {
      // 오답
      setGameState(prev => ({
        ...prev,
        combo: 0,
        currentInput: '',
      }));
    }
  }, [gameState, difficulty, difficultyConfig, gameDetails, onGameEnd]);

  // 게임 루프
  useEffect(() => {
    if (gameState.gameStatus !== 'playing') return;

    const gameLoop = () => {
      updateQuestions();
      addNewQuestion();
      animationFrameRef.current = requestAnimationFrame(gameLoop);
    };

    animationFrameRef.current = requestAnimationFrame(gameLoop);

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [gameState.gameStatus, updateQuestions, addNewQuestion]);

  // 키보드 입력
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (gameState.gameStatus !== 'playing') return;

      if (e.key >= '0' && e.key <= '9') {
        setGameState(prev => ({
          ...prev,
          currentInput: prev.currentInput + e.key,
        }));
      } else if (e.key === 'Enter') {
        submitAnswer();
      } else if (e.key === 'Backspace') {
        setGameState(prev => ({
          ...prev,
          currentInput: prev.currentInput.slice(0, -1),
        }));
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [gameState.gameStatus, gameState.currentInput, submitAnswer]);

  const handleNumberClick = (num: string) => {
    if (gameState.gameStatus !== 'playing') return;
    setGameState(prev => ({
      ...prev,
      currentInput: prev.currentInput + num,
    }));
  };

  const handleBackspace = () => {
    setGameState(prev => ({
      ...prev,
      currentInput: prev.currentInput.slice(0, -1),
    }));
  };

  if (gameState.gameStatus === 'ready') {
    return (
      <div className="min-h-screen bg-gradient-to-b from-green-400 to-blue-500 flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-md w-full text-center">
          <h1 className="text-4xl font-bold mb-4">준비되셨나요?</h1>
          <p className="text-xl mb-6 text-gray-600">
            {difficultyConfig.icon} {difficultyConfig.name}
          </p>
          <p className="text-lg mb-8 text-gray-700">
            떨어지는 문제의 정답을 입력하세요!<br />
            바닥에 3개 이상 닿으면 게임 오버!
          </p>
          <button
            onClick={startGame}
            className="w-full px-8 py-4 bg-gradient-to-r from-green-400 to-blue-500 text-white rounded-xl font-bold text-xl hover:from-green-500 hover:to-blue-600 transition-all transform hover:scale-105 shadow-lg mb-4"
          >
            🎮 게임 시작!
          </button>
          <button
            onClick={onBack}
            className="w-full px-8 py-4 bg-gray-300 text-gray-700 rounded-xl font-bold hover:bg-gray-400 transition-all"
          >
            취소
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen bg-gradient-to-b from-blue-500 to-purple-600 overflow-hidden">
      {/* 상단 UI */}
      <div className="absolute top-0 left-0 right-0 bg-black bg-opacity-50 text-white p-4 z-10">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <div className="text-2xl font-bold">
            점수: {gameState.score}
          </div>
          <div className="text-xl">
            ❤️ x {gameState.lives}
          </div>
          <div className="text-xl">
            🔥 콤보: {gameState.combo}
          </div>
          <div className="text-lg">
            {gameState.questionsSolved} / {difficultyConfig.questionCount === 999 ? '∞' : difficultyConfig.questionCount}
          </div>
        </div>
      </div>

      {/* 떨어지는 문제들 */}
      <div className="absolute inset-0 pt-20">
        {gameState.questions.map(question => (
          <div
            key={question.id}
            className="absolute bg-white rounded-lg shadow-lg px-6 py-4 text-3xl font-bold text-purple-600 animate-bounce-in"
            style={{
              left: `${question.x}%`,
              top: `${question.y}px`,
              transform: 'translateX(-50%)',
            }}
          >
            {question.question} = ?
          </div>
        ))}
      </div>

      {/* 하단 입력 UI */}
      <div className="absolute bottom-0 left-0 right-0 bg-white p-6 z-10">
        <div className="max-w-md mx-auto">
          <div className="bg-gray-100 rounded-lg p-4 mb-4 text-center">
            <div className="text-4xl font-bold text-purple-600 h-12">
              {gameState.currentInput || '답을 입력하세요'}
            </div>
          </div>
          
          <div className="grid grid-cols-3 gap-3 mb-3">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(num => (
              <button
                key={num}
                onClick={() => handleNumberClick(num.toString())}
                className="bg-purple-500 text-white rounded-lg py-4 text-2xl font-bold hover:bg-purple-600 active:scale-95 transition-all"
              >
                {num}
              </button>
            ))}
          </div>
          
          <div className="grid grid-cols-3 gap-3">
            <button
              onClick={handleBackspace}
              className="bg-gray-400 text-white rounded-lg py-4 text-xl font-bold hover:bg-gray-500 active:scale-95 transition-all"
            >
              ← 지우기
            </button>
            <button
              onClick={() => handleNumberClick('0')}
              className="bg-purple-500 text-white rounded-lg py-4 text-2xl font-bold hover:bg-purple-600 active:scale-95 transition-all"
            >
              0
            </button>
            <button
              onClick={submitAnswer}
              className="bg-green-500 text-white rounded-lg py-4 text-xl font-bold hover:bg-green-600 active:scale-95 transition-all"
            >
              ✓ 확인
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GameScreen;

