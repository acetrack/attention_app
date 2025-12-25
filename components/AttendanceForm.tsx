
import React, { useState } from 'react';
import { AttendanceStatus } from '../types';

interface AttendanceFormProps {
  status: AttendanceStatus;
  onSubmit: (name: string, studentId: string) => void;
}

export const AttendanceForm: React.FC<AttendanceFormProps> = ({ status, onSubmit }) => {
  const [name, setName] = useState('');
  const [studentId, setStudentId] = useState('');

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // 영어와 공백만 허용 (Only English letters and spaces)
    const value = e.target.value.replace(/[^a-zA-Z\s]/g, '');
    setName(value);
  };

  const handleStudentIdChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // 숫자만 허용 (Only numbers)
    const value = e.target.value.replace(/[^0-9]/g, '');
    setStudentId(value);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim() && studentId.trim()) {
      onSubmit(name.trim(), studentId.trim());
    }
  };

  const isSubmitting = status === AttendanceStatus.SUBMITTING;

  return (
    <form onSubmit={handleSubmit} className="space-y-6 bg-white p-8 rounded-2xl shadow-xl border border-slate-100">
      <div className="space-y-2">
        <label htmlFor="name" className="block text-sm font-semibold text-slate-700">이름 (Name - English Only)</label>
        <div className="relative">
          <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
            <i className="fas fa-user"></i>
          </span>
          <input
            id="name"
            type="text"
            required
            value={name}
            onChange={handleNameChange}
            disabled={isSubmitting}
            placeholder="e.g. John Doe"
            className="block w-full pl-10 pr-3 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all disabled:opacity-50"
          />
        </div>
        <p className="text-[10px] text-slate-400">※ 영문 이름만 입력 가능합니다.</p>
      </div>

      <div className="space-y-2">
        <label htmlFor="studentId" className="block text-sm font-semibold text-slate-700">학번 (Student ID - Numbers Only)</label>
        <div className="relative">
          <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
            <i className="fas fa-id-card"></i>
          </span>
          <input
            id="studentId"
            type="text"
            inputMode="numeric"
            required
            value={studentId}
            onChange={handleStudentIdChange}
            disabled={isSubmitting}
            placeholder="e.g. 20240001"
            className="block w-full pl-10 pr-3 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all disabled:opacity-50"
          />
        </div>
        <p className="text-[10px] text-slate-400">※ 숫자만 입력 가능합니다.</p>
      </div>

      <button
        type="submit"
        disabled={isSubmitting || !name.trim() || !studentId.trim()}
        className={`w-full py-4 rounded-xl font-bold text-white transition-all transform active:scale-95 shadow-lg flex items-center justify-center gap-2
          ${isSubmitting ? 'bg-indigo-400 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700 hover:shadow-indigo-200'}
        `}
      >
        {isSubmitting ? (
          <>
            <i className="fas fa-circle-notch fa-spin"></i>
            출석 처리 중...
          </>
        ) : (
          <>
            <i className="fas fa-check-circle"></i>
            출석하기 (Submit)
          </>
        )}
      </button>
    </form>
  );
};
