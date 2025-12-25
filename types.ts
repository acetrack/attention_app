
export interface AttendanceRecord {
  id: string;
  name: string;
  studentId: string;
  timestamp: string;
  date: string; // YYYY-MM-DD
}

export interface ApiResponse {
  status: 'success' | 'error';
  message: string;
}

export enum AttendanceStatus {
  IDLE = 'IDLE',
  SUBMITTING = 'SUBMITTING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR',
  ALREADY_ATTENDED = 'ALREADY_ATTENDED'
}
