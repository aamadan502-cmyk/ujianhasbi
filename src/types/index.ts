export type UserRole = 'admin' | 'guru' | 'staff' | 'student';

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  role: UserRole;
  nisn?: string;
  major?: string;
  majorName?: string;
  createdAt: any;
}

export interface StudentData {
  nisn: string;
  name: string;
  class: string;
  major: string;
}

export interface AttendanceRecord {
  id?: string;
  userId: string;
  userName: string;
  userRole: UserRole;
  date: string;
  timestamp: any;
  status: 'hadir' | 'izin' | 'sakit' | 'alfa';
  type: 'siswa' | 'karyawan';
  major?: string;
}

export interface Question {
  id: string;
  text: string;
  options: string[];
  correctAnswer: number;
  difficulty: 'easy' | 'hard';
  major: string;
}

export interface ExamResult {
  id?: string;
  studentId: string;
  studentName: string;
  nisn: string;
  major: string;
  score: number;
  totalQuestions: number;
  correctAnswers: number;
  timestamp: any;
  status: 'lulus' | 'tidak_lulus';
}
