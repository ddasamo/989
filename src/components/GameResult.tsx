import React from 'react';
import { GameResult as GameResultType } from './GameScreen';
import { calculateStars } from '../utils/gameLogic';

interface GameResultProps {
  result: GameResultType;
  onPlayAgain: () => void;
  onMainMenu: () => void;
}

const GameResult: React.FC<GameResultProps> = ({ result, onPlayAgain, onMainMenu }) => {
  const totalQuestions = result.correctAnswers + result.wrongAnswers;
  const accuracy = totalQuestions > 0 ? (result.correctAnswers / totalQuestions) * 100 : 0;
  const stars = calculateStars(result.correctAnswers, totalQuestions, result.score);
  
  const wrongQuestions = result.details
    .filter(d => !d.isCorrect)
    .map(d => d.question)
    .slice(0, 5); // 최대 5개만 표시

  return (
    <div className="min-h-screen bg-gradient-to-b from-yellow-400 to-orange-500 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-2xl w-full">
        <div className="text-center mb-6">
          <h1 className="text-4xl font-bold mb-4 text-gray-800">
            게임 종료!
          </h1>
          
          {/* 별 표시 */}
          <div className="flex justify-center gap-2 mb-4">
            {[...Array(3)].map((_, i) => (
              <span key={i} className="text-6xl">
                {i < stars ? '⭐' : '☆'}
              </span>
            ))}
          </div>

          {stars === 3 && (
            <p className="text-2xl font-bold text-yellow-600 mb-2">
              🎉 완벽해요! 🎉
            </p>
          )}
          {stars === 2 && (
            <p className="text-xl font-bold text-blue-600 mb-2">
              👍 잘했어요!
            </p>
          )}
          {stars === 1 && (
            <p className="text-xl font-bold text-green-600 mb-2">
              💪 좋아요!
            </p>
          )}
        </div>

        {/* 점수 및 통계 */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-gradient-to-br from-purple-100 to-purple-200 rounded-xl p-4 text-center">
            <div className="text-4xl font-bold text-purple-600">{result.score}</div>
            <div className="text-gray-700 font-semibold">총 점수</div>
          </div>
          
          <div className="bg-gradient-to-br from-blue-100 to-blue-200 rounded-xl p-4 text-center">
            <div className="text-4xl font-bold text-blue-600">{accuracy.toFixed(1)}%</div>
            <div className="text-gray-700 font-semibold">정답률</div>
          </div>
          
          <div className="bg-gradient-to-br from-green-100 to-green-200 rounded-xl p-4 text-center">
            <div className="text-4xl font-bold text-green-600">{result.correctAnswers}</div>
            <div className="text-gray-700 font-semibold">맞힌 문제</div>
          </div>
          
          <div className="bg-gradient-to-br from-red-100 to-red-200 rounded-xl p-4 text-center">
            <div className="text-4xl font-bold text-red-600">{result.wrongAnswers}</div>
            <div className="text-gray-700 font-semibold">틀린 문제</div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-gradient-to-br from-yellow-100 to-yellow-200 rounded-xl p-4 text-center">
            <div className="text-3xl font-bold text-yellow-600">🔥 {result.maxCombo}</div>
            <div className="text-gray-700 font-semibold">최고 콤보</div>
          </div>
          
          <div className="bg-gradient-to-br from-pink-100 to-pink-200 rounded-xl p-4 text-center">
            <div className="text-3xl font-bold text-pink-600">⏱️ {result.playTimeSeconds}초</div>
            <div className="text-gray-700 font-semibold">플레이 시간</div>
          </div>
        </div>

        {/* 틀린 문제 */}
        {wrongQuestions.length > 0 && (
          <div className="bg-red-50 rounded-xl p-4 mb-6">
            <h3 className="font-bold text-lg mb-2 text-red-700">
              😅 틀린 문제 (다시 연습해보세요!)
            </h3>
            <div className="flex flex-wrap gap-2">
              {wrongQuestions.map((q, i) => (
                <span key={i} className="bg-red-200 text-red-700 px-3 py-1 rounded-lg font-semibold">
                  {q}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* 버튼 */}
        <div className="flex gap-3">
          <button
            onClick={onPlayAgain}
            className="flex-1 px-6 py-4 bg-gradient-to-r from-green-400 to-blue-500 text-white rounded-xl font-bold text-lg hover:from-green-500 hover:to-blue-600 transition-all transform hover:scale-105 shadow-lg"
          >
            🔄 다시 하기
          </button>
          <button
            onClick={onMainMenu}
            className="flex-1 px-6 py-4 bg-gray-300 text-gray-700 rounded-xl font-bold text-lg hover:bg-gray-400 transition-all"
          >
            🏠 메인으로
          </button>
        </div>
      </div>
    </div>
  );
};

export default GameResult;

