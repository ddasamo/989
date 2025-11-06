import React from 'react';
import { Student } from '../types';
import { getGameSessions, getStatistics } from '../utils/storage';

interface StatisticsProps {
  student: Student;
  onBack: () => void;
}

const Statistics: React.FC<StatisticsProps> = ({ student, onBack }) => {
  const sessions = getGameSessions(student.id);
  const stats = getStatistics(student.id);

  const totalGames = sessions.length;
  const totalScore = sessions.reduce((sum, s) => sum + s.score, 0);
  const avgScore = totalGames > 0 ? Math.floor(totalScore / totalGames) : 0;
  const highScore = sessions.length > 0 ? Math.max(...sessions.map(s => s.score)) : 0;
  const totalCorrect = sessions.reduce((sum, s) => sum + s.correctAnswers, 0);
  const totalWrong = sessions.reduce((sum, s) => sum + s.wrongAnswers, 0);
  const totalQuestions = totalCorrect + totalWrong;
  const overallAccuracy = totalQuestions > 0 ? (totalCorrect / totalQuestions) * 100 : 0;

  // 최근 게임 기록 (최대 5개)
  const recentSessions = [...sessions]
    .sort((a, b) => new Date(b.playedAt).getTime() - new Date(a.playedAt).getTime())
    .slice(0, 5);

  // 구간별 통계 (2단~9단)
  const tableStats = Array.from({ length: 8 }, (_, i) => {
    const table = i + 2;
    const stat = stats.find(s => s.multiplicationTable === table);
    return {
      table,
      accuracy: stat ? stat.accuracyRate : 0,
      attempts: stat ? stat.totalAttempts : 0,
    };
  });

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-500 to-purple-600 p-4 overflow-auto">
      <div className="max-w-4xl mx-auto">
        {/* 헤더 */}
        <div className="bg-white rounded-3xl shadow-2xl p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <span className="text-5xl">{student.avatar}</span>
              <div>
                <h1 className="text-2xl font-bold text-gray-800">{student.name}의 기록</h1>
                <p className="text-gray-600">{student.grade}학년 {student.class}반</p>
              </div>
            </div>
            <button
              onClick={onBack}
              className="px-6 py-3 bg-gray-300 text-gray-700 rounded-xl font-bold hover:bg-gray-400 transition-all"
            >
              ← 뒤로
            </button>
          </div>

          {/* 전체 통계 */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-gradient-to-br from-purple-100 to-purple-200 rounded-xl p-4 text-center">
              <div className="text-3xl font-bold text-purple-600">{totalGames}</div>
              <div className="text-sm text-gray-700 font-semibold">총 게임 수</div>
            </div>
            <div className="bg-gradient-to-br from-blue-100 to-blue-200 rounded-xl p-4 text-center">
              <div className="text-3xl font-bold text-blue-600">{highScore}</div>
              <div className="text-sm text-gray-700 font-semibold">최고 점수</div>
            </div>
            <div className="bg-gradient-to-br from-green-100 to-green-200 rounded-xl p-4 text-center">
              <div className="text-3xl font-bold text-green-600">{avgScore}</div>
              <div className="text-sm text-gray-700 font-semibold">평균 점수</div>
            </div>
            <div className="bg-gradient-to-br from-yellow-100 to-yellow-200 rounded-xl p-4 text-center">
              <div className="text-3xl font-bold text-yellow-600">{overallAccuracy.toFixed(1)}%</div>
              <div className="text-sm text-gray-700 font-semibold">전체 정답률</div>
            </div>
          </div>
        </div>

        {/* 구간별 정답률 */}
        <div className="bg-white rounded-3xl shadow-2xl p-6 mb-6">
          <h2 className="text-xl font-bold mb-4 text-gray-800">📊 구간별 정답률</h2>
          <div className="space-y-3">
            {tableStats.map(({ table, accuracy, attempts }) => (
              <div key={table}>
                <div className="flex justify-between mb-1">
                  <span className="font-semibold text-gray-700">{table}단</span>
                  <span className="text-sm text-gray-600">
                    {accuracy.toFixed(1)}% ({attempts}번 연습)
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all ${
                      accuracy >= 90 ? 'bg-green-500' :
                      accuracy >= 70 ? 'bg-yellow-500' :
                      accuracy >= 50 ? 'bg-orange-500' : 'bg-red-500'
                    }`}
                    style={{ width: `${accuracy}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
          
          {tableStats.filter(t => t.accuracy < 70 && t.attempts > 0).length > 0 && (
            <div className="mt-4 bg-yellow-50 border-2 border-yellow-300 rounded-xl p-4">
              <h3 className="font-bold text-yellow-800 mb-2">💡 추천 학습</h3>
              <p className="text-yellow-700">
                {tableStats
                  .filter(t => t.accuracy < 70 && t.attempts > 0)
                  .map(t => `${t.table}단`)
                  .join(', ')}
                {' '}을(를) 더 연습해보세요!
              </p>
            </div>
          )}
        </div>

        {/* 최근 게임 기록 */}
        <div className="bg-white rounded-3xl shadow-2xl p-6">
          <h2 className="text-xl font-bold mb-4 text-gray-800">🎮 최근 게임 기록</h2>
          
          {recentSessions.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              아직 플레이한 게임이 없어요!<br />
              첫 게임을 시작해보세요 🎮
            </div>
          ) : (
            <div className="space-y-3">
              {recentSessions.map((session, index) => {
                const accuracy = session.totalQuestions > 0
                  ? (session.correctAnswers / session.totalQuestions) * 100
                  : 0;
                const date = new Date(session.playedAt);
                
                return (
                  <div
                    key={session.id}
                    className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-4 flex items-center justify-between"
                  >
                    <div className="flex items-center gap-3">
                      <div className="bg-purple-500 text-white rounded-full w-10 h-10 flex items-center justify-center font-bold">
                        {index + 1}
                      </div>
                      <div>
                        <div className="font-bold text-gray-800">
                          점수: {session.score}점
                        </div>
                        <div className="text-sm text-gray-600">
                          {date.toLocaleDateString()} {date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-purple-600">
                        {accuracy.toFixed(1)}%
                      </div>
                      <div className="text-sm text-gray-600">
                        {session.correctAnswers}/{session.totalQuestions}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Statistics;

