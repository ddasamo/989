import React, { useState } from 'react';
import { Student } from '../types';
import { getStudents, setCurrentStudent, saveStudent } from '../utils/storage';
import { AVATARS } from '../utils/gameLogic';

interface StudentLoginProps {
  onLogin: (student: Student) => void;
}

const StudentLogin: React.FC<StudentLoginProps> = ({ onLogin }) => {
  const [showRegister, setShowRegister] = useState(false);
  const [name, setName] = useState('');
  const [grade, setGrade] = useState('2');
  const [className, setClassName] = useState('1');
  const [studentNumber, setStudentNumber] = useState('');
  const [selectedAvatar, setSelectedAvatar] = useState(AVATARS[0]);
  
  const students = getStudents();

  const handleSelectStudent = (student: Student) => {
    setCurrentStudent(student);
    onLogin(student);
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!name.trim()) {
      alert('이름을 입력해주세요!');
      return;
    }

    const newStudent: Student = {
      id: `student_${Date.now()}`,
      name: name.trim(),
      grade: parseInt(grade),
      class: className,
      studentNumber: studentNumber || '1',
      avatar: selectedAvatar,
      createdAt: new Date().toISOString(),
    };

    saveStudent(newStudent);
    setCurrentStudent(newStudent);
    onLogin(newStudent);
  };

  if (showRegister) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-blue-400 to-purple-500 flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-md w-full">
          <h2 className="text-3xl font-bold text-center mb-6 text-purple-600">
            👋 새 학생 등록
          </h2>
          
          <form onSubmit={handleRegister} className="space-y-4">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">
                이름 *
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-purple-500 focus:outline-none text-lg"
                placeholder="이름을 입력하세요"
                required
              />
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">
                  학년
                </label>
                <select
                  value={grade}
                  onChange={(e) => setGrade(e.target.value)}
                  className="w-full px-3 py-3 border-2 border-gray-300 rounded-lg focus:border-purple-500 focus:outline-none"
                >
                  {[1, 2, 3, 4, 5, 6].map(g => (
                    <option key={g} value={g}>{g}학년</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">
                  반
                </label>
                <input
                  type="text"
                  value={className}
                  onChange={(e) => setClassName(e.target.value)}
                  className="w-full px-3 py-3 border-2 border-gray-300 rounded-lg focus:border-purple-500 focus:outline-none"
                  placeholder="1"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">
                  번호
                </label>
                <input
                  type="text"
                  value={studentNumber}
                  onChange={(e) => setStudentNumber(e.target.value)}
                  className="w-full px-3 py-3 border-2 border-gray-300 rounded-lg focus:border-purple-500 focus:outline-none"
                  placeholder="1"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">
                아바타 선택
              </label>
              <div className="grid grid-cols-8 gap-2">
                {AVATARS.map(avatar => (
                  <button
                    key={avatar}
                    type="button"
                    onClick={() => setSelectedAvatar(avatar)}
                    className={`text-3xl p-2 rounded-lg transition-all ${
                      selectedAvatar === avatar
                        ? 'bg-purple-500 scale-110'
                        : 'bg-gray-100 hover:bg-gray-200'
                    }`}
                  >
                    {avatar}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex gap-3 pt-4">
              <button
                type="button"
                onClick={() => setShowRegister(false)}
                className="flex-1 px-6 py-3 bg-gray-300 text-gray-700 rounded-lg font-bold hover:bg-gray-400 transition-colors"
              >
                취소
              </button>
              <button
                type="submit"
                className="flex-1 px-6 py-3 bg-purple-500 text-white rounded-lg font-bold hover:bg-purple-600 transition-colors"
              >
                등록하기
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-400 to-purple-500 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-2xl w-full">
        <h1 className="text-4xl font-bold text-center mb-2 text-purple-600">
          🎮 구구단 산성비 게임
        </h1>
        <p className="text-center text-gray-600 mb-8">
          재미있게 구구단을 배워봐요!
        </p>

        {students.length > 0 ? (
          <>
            <h2 className="text-xl font-bold mb-4 text-gray-700">
              👤 학생 선택
            </h2>
            <div className="grid grid-cols-2 gap-4 mb-6">
              {students.map(student => (
                <button
                  key={student.id}
                  onClick={() => handleSelectStudent(student)}
                  className="p-4 bg-gradient-to-r from-blue-100 to-purple-100 rounded-xl hover:from-blue-200 hover:to-purple-200 transition-all transform hover:scale-105 flex items-center gap-3"
                >
                  <span className="text-4xl">{student.avatar}</span>
                  <div className="text-left">
                    <div className="font-bold text-lg">{student.name}</div>
                    <div className="text-sm text-gray-600">
                      {student.grade}학년 {student.class}반
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </>
        ) : (
          <div className="text-center py-8 text-gray-500 mb-6">
            아직 등록된 학생이 없어요!<br />
            새 학생을 등록해주세요.
          </div>
        )}

        <button
          onClick={() => setShowRegister(true)}
          className="w-full px-6 py-4 bg-gradient-to-r from-green-400 to-blue-500 text-white rounded-xl font-bold text-lg hover:from-green-500 hover:to-blue-600 transition-all transform hover:scale-105 shadow-lg"
        >
          ➕ 새 학생 등록
        </button>
      </div>
    </div>
  );
};

export default StudentLogin;

