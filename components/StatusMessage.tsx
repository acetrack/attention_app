
import React from 'react';
import { AttendanceStatus } from '../types';

interface StatusMessageProps {
  status: AttendanceStatus;
  aiGreeting: string;
}

export const StatusMessage: React.FC<StatusMessageProps> = ({ status, aiGreeting }) => {
  if (status === AttendanceStatus.IDLE) return null;

  return (
    <div className={`mt-6 p-4 rounded-xl text-center animate-in fade-in slide-in-from-top-4 duration-500
      ${status === AttendanceStatus.SUCCESS ? 'bg-emerald-50 text-emerald-800 border border-emerald-100' : ''}
      ${status === AttendanceStatus.ERROR ? 'bg-rose-50 text-rose-800 border border-rose-100' : ''}
      ${status === AttendanceStatus.ALREADY_ATTENDED ? 'bg-amber-50 text-amber-800 border border-amber-100' : ''}
    `}>
      {status === AttendanceStatus.SUCCESS && (
        <div className="space-y-2">
          <div className="flex items-center justify-center gap-2 font-bold text-lg">
            <i className="fas fa-check-circle text-emerald-500"></i>
            출석이 완료되었습니다!
          </div>
          <p className="text-sm italic opacity-90">{aiGreeting}</p>
        </div>
      )}
      
      {status === AttendanceStatus.ALREADY_ATTENDED && (
        <div className="space-y-1">
          <div className="flex items-center justify-center gap-2 font-bold text-lg">
            <i className="fas fa-info-circle text-amber-500"></i>
            이미 출석하셨습니다.
          </div>
          <p className="text-sm opacity-90">오늘은 이미 출석 체크가 완료되었습니다. 내일 다시 참여해 주세요!</p>
        </div>
      )}

      {status === AttendanceStatus.ERROR && (
        <div className="flex items-center justify-center gap-2 font-bold">
          <i className="fas fa-exclamation-triangle text-rose-500"></i>
          오류가 발생했습니다. 다시 시도해 주세요.
        </div>
      )}
    </div>
  );
};
