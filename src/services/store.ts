import { UserProfile, UserRole, AttendanceRecord, StudentData, ExamResult } from '../types';

const STORAGE_KEYS = {
  USERS: 'smk_pu_users',
  STUDENTS: 'smk_pu_students',
  ATTENDANCE: 'smk_pu_attendance',
  EXAM_RESULTS: 'smk_pu_exam_results',
  CURRENT_USER: 'smk_pu_session'
};

// Initial Admin
const DEFAULT_ADMIN: UserProfile = {
  uid: 'admin-1',
  email: 'admin@smkpu.sch.id',
  displayName: 'Super Admin',
  role: 'admin',
  createdAt: new Date().toISOString()
};

export class MockStore {
  private static get<T>(key: string, defaultValue: T): T {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : defaultValue;
  }

  private static set(key: string, data: any) {
    localStorage.setItem(key, JSON.stringify(data));
  }

  static initialize() {
    if (!localStorage.getItem(STORAGE_KEYS.USERS)) {
      const initialUsers: UserProfile[] = [
        DEFAULT_ADMIN,
        {
          uid: 'guru-1',
          email: 'guru@smkpu.sch.id',
          displayName: 'Bp. Guru Pengajar',
          role: 'guru',
          createdAt: new Date().toISOString()
        },
        {
          uid: 'siswa-1',
          email: 'rafli@student.smkpu.sch.id',
          displayName: 'Muhammad Rafli',
          role: 'student',
          nisn: '1234567890',
          major: 'TKJ',
          createdAt: new Date().toISOString()
        }
      ];
      this.set(STORAGE_KEYS.USERS, initialUsers);
    }
    if (!localStorage.getItem(STORAGE_KEYS.STUDENTS)) {
      this.set(STORAGE_KEYS.STUDENTS, [
        { nisn: '1234567890', name: 'Muhammad Rafli', class: 'XII', major: 'TKJ' }
      ]);
    }
  }

  // Auth
  static login(id: string, pass: string): UserProfile | null {
    const users = this.get<UserProfile[]>(STORAGE_KEYS.USERS, []);
    // Simple mock logic: accept any login for initialized accounts for demo
    const user = users.find(u => 
      (u.email && u.email.toLowerCase() === id.toLowerCase()) || 
      (u.nisn && u.nisn === id)
    );
    
    if (user) {
      // Basic check: default password 'smkpu123'
      if (pass === 'smkpu123' || pass === 'admin123' || pass === id) {
        this.set(STORAGE_KEYS.CURRENT_USER, user);
        return user;
      }
    }
    return null;
  }

  static logout() {
    localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
  }

  static getCurrentUser(): UserProfile | null {
    return this.get<UserProfile | null>(STORAGE_KEYS.CURRENT_USER, null);
  }

  // Users Management
  static getAllUsers() {
    return this.get<UserProfile[]>(STORAGE_KEYS.USERS, []);
  }

  static addUser(user: UserProfile) {
    const users = this.getAllUsers();
    this.set(STORAGE_KEYS.USERS, [...users, user]);
  }

  static deleteUser(uid: string) {
    const users = this.getAllUsers();
    this.set(STORAGE_KEYS.USERS, users.filter(u => u.uid !== uid));
  }

  // Students
  static getAllStudents() {
    return this.get<StudentData[]>(STORAGE_KEYS.STUDENTS, []);
  }

  static addStudent(student: StudentData) {
    const students = this.getAllStudents();
    this.set(STORAGE_KEYS.STUDENTS, [...students, student]);
  }

  // Attendance
  static saveAttendance(record: AttendanceRecord) {
    const records = this.get<AttendanceRecord[]>(STORAGE_KEYS.ATTENDANCE, []);
    this.set(STORAGE_KEYS.ATTENDANCE, [...records, { ...record, id: Date.now().toString() }]);
  }

  static getAttendance() {
    return this.get<AttendanceRecord[]>(STORAGE_KEYS.ATTENDANCE, []);
  }

  // Exams
  static saveExamResult(result: ExamResult) {
    const results = this.get<ExamResult[]>(STORAGE_KEYS.EXAM_RESULTS, []);
    this.set(STORAGE_KEYS.EXAM_RESULTS, [...results, { ...result, id: Date.now().toString() }]);
  }

  static getExamResults() {
    return this.get<ExamResult[]>(STORAGE_KEYS.EXAM_RESULTS, []);
  }
}
