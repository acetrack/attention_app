
import React, { useState, useEffect } from 'react';
import { AttendanceForm } from './components/AttendanceForm';
import { StatusMessage } from './components/StatusMessage';
import { AttendanceStatus, AttendanceRecord } from './types';
import { getAIGreeting } from './services/geminiService';
import { submitToGoogleSheet } from './services/sheetService';

const App: React.FC = () => {
  const [status, setStatus] = useState<AttendanceStatus>(AttendanceStatus.IDLE);
  const [aiGreeting, setAiGreeting] = useState('');
  const [recentRecords, setRecentRecords] = useState<AttendanceRecord[]>([]);

  // Load local history on mount
  useEffect(() => {
    const saved = localStorage.getItem('attendance_history');
    if (saved) {
      setRecentRecords(JSON.parse(saved));
    }
  }, []);

  const getTodayString = () => new Date().toISOString().split('T')[0];

  const handleAttendance = async (name: string, studentId: string) => {
    const today = getTodayString();
    
    // Check if this specific student ID already attended today on this device
    const lastAttendanceDate = localStorage.getItem(`attended_date_${studentId}`);
    
    if (lastAttendanceDate === today) {
      setStatus(AttendanceStatus.ALREADY_ATTENDED);
      setTimeout(() => setStatus(AttendanceStatus.IDLE), 5000);
      return;
    }

    setStatus(AttendanceStatus.SUBMITTING);
    
    try {
      const [greeting, success] = await Promise.all([
        getAIGreeting(name),
        submitToGoogleSheet(name, studentId)
      ]);

      if (success) {
        setAiGreeting(greeting);
        setStatus(AttendanceStatus.SUCCESS);
        
        // Save to local storage for duplication check
        localStorage.setItem(`attended_date_${studentId}`, today);
        
        // Add to recent activity UI
        const newRecord: AttendanceRecord = {
          id: Date.now().toString(),
          name,
          studentId,
          timestamp: new Date().toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' }),
          date: today
        };
        
        const updatedRecords = [newRecord, ...recentRecords].slice(0, 5);
        setRecentRecords(updatedRecords);
        localStorage.setItem('attendance_history', JSON.stringify(updatedRecords));

        // Reset to idle after 10 seconds
        setTimeout(() => {
          setStatus(AttendanceStatus.IDLE);
          setAiGreeting('');
        }, 10000);
      } else {
        setStatus(AttendanceStatus.ERROR);
      }
    } catch (error) {
      console.error("Attendance Process Error:", error);
      setStatus(AttendanceStatus.ERROR);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-gradient-to-br from-indigo-50 via-white to-slate-100">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-10 space-y-2">
          <div className="inline-block p-3 bg-indigo-600 text-white rounded-2xl shadow-xl mb-4">
            <i className="fas fa-university text-3xl"></i>
          </div>
          <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight">
            스마트 출석 시스템
          </h1>
          <p className="text-slate-500 font-medium">Smart Campus Attendance</p>
        </div>

        {/* Main Content */}
        <AttendanceForm status={status} onSubmit={handleAttendance} />
        
        <StatusMessage status={status} aiGreeting={aiGreeting} />

        {/* Footer/Recent Activity */}
        {recentRecords.length > 0 && (
          <div className="mt-12 w-full animate-in fade-in duration-1000">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">
              <span className="w-2 h-2 bg-indigo-400 rounded-full animate-pulse"></span>
              최근 나의 기록 (My Recent)
            </h3>
            <div className="space-y-3">
              {recentRecords.map((record) => (
                <div key={record.id} className="flex items-center justify-between bg-white/60 backdrop-blur-sm p-3 rounded-lg border border-white/40 shadow-sm text-sm">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center text-indigo-600 font-bold">
                      {record.name.charAt(0)}
                    </div>
                    <div>
                      <div className="font-semibold text-slate-700">{record.name}</div>
                      <div className="text-xs text-slate-400">{record.studentId}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs font-medium text-slate-600">{record.date}</div>
                    <div className="text-[10px] text-slate-400">{record.timestamp}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
      
      <footer className="mt-12 text-slate-400 text-xs text-center">
        &copy; 2024 Smart Campus Solution. Built with Gemini AI.
      </footer>
    </div>
  );
};

export default App;
