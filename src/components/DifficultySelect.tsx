import React from 'react';
import { Difficulty, DifficultyLevel } from '../types';
import { DIFFICULTIES } from '../utils/gameLogic';

interface DifficultySelectProps {
  onSelectDifficulty: (difficulty: DifficultyLevel) => void;
  onBack: () => void;
}

const DifficultySelect: React.FC<DifficultySelectProps> = ({ onSelectDifficulty, onBack }) => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-400 to-pink-500 flex items-center justify-center p-4">
      <div className="max-w-4xl w-full">
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold text-white mb-2">
            난이도 선택
          </h1>
          <p className="text-white text-lg">
            원하는 난이도를 선택하세요!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
          {DIFFICULTIES.map((difficulty: Difficulty) => (
            <button
              key={difficulty.id}
              onClick={() => onSelectDifficulty(difficulty.id)}
              className="bg-white rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all transform hover:scale-105 hover:-translate-y-1"
            >
              <div className="text-6xl mb-3 text-center">
                {difficulty.icon}
              </div>
              <h3 className="text-2xl font-bold mb-2 text-gray-800 text-center">
                {difficulty.name}
              </h3>
              <p className="text-gray-600 mb-3 text-center">
                {difficulty.description}
              </p>
              <div className="bg-gradient-to-r from-purple-100 to-pink-100 rounded-lg p-3 text-sm">
                <div className="flex justify-between mb-1">
                  <span className="text-gray-700">문제 수:</span>
                  <span className="font-bold text-purple-700">
                    {difficulty.questionCount === 999 ? '무제한' : `${difficulty.questionCount}개`}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-700">속도:</span>
                  <span className="font-bold text-purple-700">
                    {difficulty.speed}초
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>

        <button
          onClick={onBack}
          className="w-full max-w-md mx-auto block px-6 py-4 bg-white text-gray-700 rounded-xl font-bold text-lg hover:bg-gray-100 transition-all shadow-lg"
        >
          ← 뒤로 가기
        </button>
      </div>
    </div>
  );
};

export default DifficultySelect;

