
export interface AttendanceRecord {
  id: string;
  name: string;
  studentId: string;
  timestamp: string;
}

export interface ApiResponse {
  status: 'success' | 'error';
  message: string;
}

export enum AttendanceStatus {
  IDLE = 'IDLE',
  SUBMITTING = 'SUBMITTING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}
