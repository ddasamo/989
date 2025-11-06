import React from 'react';
import { Student } from '../types';

interface MainMenuProps {
  student: Student;
  onStartGame: () => void;
  onViewStats: () => void;
  onLogout: () => void;
}

const MainMenu: React.FC<MainMenuProps> = ({ student, onStartGame, onViewStats, onLogout }) => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-500 to-purple-600 flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        {/* 학생 프로필 */}
        <div className="bg-white rounded-3xl shadow-2xl p-6 mb-6 text-center">
          <div className="text-6xl mb-3">{student.avatar}</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-1">
            {student.name}
          </h2>
          <p className="text-gray-600">
            {student.grade}학년 {student.class}반
          </p>
        </div>

        {/* 메뉴 버튼들 */}
        <div className="space-y-4">
          <button
            onClick={onStartGame}
            className="w-full px-8 py-6 bg-gradient-to-r from-green-400 to-blue-500 text-white rounded-2xl font-bold text-2xl hover:from-green-500 hover:to-blue-600 transition-all transform hover:scale-105 shadow-xl"
          >
            🎮 게임 시작
          </button>

          <button
            onClick={onViewStats}
            className="w-full px-8 py-6 bg-gradient-to-r from-purple-400 to-pink-500 text-white rounded-2xl font-bold text-2xl hover:from-purple-500 hover:to-pink-600 transition-all transform hover:scale-105 shadow-xl"
          >
            📊 내 기록 보기
          </button>

          <button
            onClick={onLogout}
            className="w-full px-8 py-4 bg-white text-gray-700 rounded-2xl font-bold text-lg hover:bg-gray-100 transition-all shadow-lg"
          >
            ← 로그아웃
          </button>
        </div>

        {/* 게임 설명 */}
        <div className="mt-6 bg-white bg-opacity-20 backdrop-blur-sm rounded-2xl p-4 text-white">
          <h3 className="font-bold mb-2">🎯 게임 방법</h3>
          <ul className="text-sm space-y-1">
            <li>• 떨어지는 문제의 정답을 입력하세요</li>
            <li>• 바닥에 닿기 전에 풀어야 해요</li>
            <li>• 연속으로 맞추면 콤보 보너스!</li>
            <li>• 3개 이상 놓치면 게임 오버</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default MainMenu;

