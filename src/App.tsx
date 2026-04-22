import { BrowserRouter as Router, Routes, Route, Navigate, Link, useLocation, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  Users, 
  ClipboardCheck, 
  History, 
  LogOut, 
  UserCircle, 
  ClipboardList, 
  BookOpenCheck,
  UserPlus,
  Building2,
  CalendarDays
} from 'lucide-react';
import LandingPage from './pages/landing/LandingPage';
import LoginPage from './pages/auth/LoginPage';
import UserManagement from './pages/app/UserManagement';
import ExamPage from './pages/app/ExamPage';
import AttendancePage from './pages/app/AttendancePage';
import DataSiswaPage from './pages/app/DataSiswaPage';
import SummaryPage from './pages/app/SummaryPage';
import { MockStore } from './services/store';
import { UserProfile, UserRole } from './types';
import { cn } from './lib/utils';

// Dashboard Components
const AdminDashboard = () => (
  <div className="p-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
    {[
      { label: 'Total User', value: MockStore.getAllUsers().length, icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
      { label: 'Total Siswa', value: MockStore.getAllStudents().length, icon: UserCircle, color: 'text-green-600', bg: 'bg-green-50' },
      { label: 'Absensi Hari Ini', value: 0, icon: ClipboardCheck, color: 'text-red-600', bg: 'bg-red-50' },
      { label: 'Ujian Selesai', value: 0, icon: BookOpenCheck, color: 'text-orange-600', bg: 'bg-orange-50' },
    ].map((item, i) => (
      <div key={i} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
        <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center mb-4", item.bg, item.color)}>
          <item.icon size={24} />
        </div>
        <p className="text-gray-500 text-sm font-medium">{item.label}</p>
        <p className="text-3xl font-bold mt-1">{item.value}</p>
      </div>
    ))}
  </div>
);

const AppLayout = ({ children, user }: { children: React.ReactNode, user: UserProfile | null }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const role = user?.role || 'student';

  const handleLogout = () => {
    MockStore.logout();
    navigate('/login');
  };

  const menuItems = {
    admin: [
      { path: '/app', label: 'Dashboard', icon: LayoutDashboard },
      { path: '/app/absensi-karyawan', label: 'Absensi Karyawan', icon: ClipboardCheck },
      { path: '/app/absensi-siswa', label: 'Absensi Siswa', icon: ClipboardList },
      { path: '/app/rekap', label: 'Rekap Absensi', icon: History },
      { path: '/app/siswa', label: 'Data Siswa', icon: Users },
      { path: '/app/users', label: 'User Management', icon: UserPlus },
    ],
    guru: [
      { path: '/app', label: 'Dashboard', icon: LayoutDashboard },
      { path: '/app/absensi-karyawan', label: 'Absensi Karyawan', icon: ClipboardCheck },
      { path: '/app/absensi-siswa', label: 'Absensi Siswa', icon: ClipboardList },
      { path: '/app/rekap', label: 'Rekap Siswa', icon: History },
    ],
    staff: [
      { path: '/app', label: 'Dashboard', icon: LayoutDashboard },
      { path: '/app/absensi-karyawan', label: 'Absensi Karyawan', icon: ClipboardCheck },
    ],
    student: [
      { path: '/app', label: 'Dashboard', icon: LayoutDashboard },
      { path: '/app/absen', label: 'Lakukan Absen', icon: ClipboardCheck },
      { path: '/app/ujian', label: 'Ujian Online', icon: BookOpenCheck },
    ]
  };

  const currentMenu = menuItems[role as keyof typeof menuItems] || menuItems.student;

  return (
    <div className="flex h-screen bg-[#FDFDFD]">
      {/* Sidebar */}
      <aside className="w-72 bg-white border-r border-gray-100 flex flex-col shadow-[1px_0_0_rgb(0,0,0,0.02)]">
        <div className="p-8 flex items-center gap-3">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-red-100">
            P
          </div>
          <div className="leading-tight">
            <h1 className="font-extrabold text-lg tracking-tight">SMK Prima</h1>
            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest leading-none">Unggul Digital</p>
          </div>
        </div>

        <nav className="flex-1 px-4 space-y-1">
          <div className="px-4 mb-4">
            <p className="text-[10px] font-bold text-gray-300 uppercase tracking-[0.2em]">Sistem Navigasi</p>
          </div>
          {currentMenu.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                "flex items-center gap-3 px-4 py-3.5 rounded-2xl text-sm font-bold transition-all group",
                location.pathname === item.path 
                  ? "bg-red-50 text-primary" 
                  : "text-gray-400 hover:text-gray-600 hover:bg-gray-50"
              )}
            >
              <item.icon size={20} className={cn(
                "transition-colors",
                location.pathname === item.path ? "text-primary" : "text-gray-300 group-hover:text-gray-400"
              )} />
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="p-6 border-t border-gray-50">
          <button 
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl text-sm font-bold text-gray-400 hover:text-red-600 hover:bg-red-50 transition-all"
          >
            <LogOut size={20} />
            Logout System
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-20 bg-white/80 backdrop-blur-md border-b border-gray-100 px-10 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-6">
             <div className="flex items-center gap-2 px-4 py-2 bg-gray-50 rounded-full text-xs font-bold text-gray-500">
               <Building2 size={14} className="text-primary" />
               Kota Tangerang Selatan
             </div>
             <div className="flex items-center gap-2 px-4 py-2 bg-gray-50 rounded-full text-xs font-bold text-gray-500">
               <CalendarDays size={14} className="text-primary" />
               {new Date().toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
             </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-sm font-bold">{user?.displayName || 'Guest'}</p>
              <p className="text-[10px] font-bold text-primary uppercase tracking-widest">{user?.role || 'Role'}</p>
            </div>
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-red-600 to-red-400 border-2 border-white shadow-md" />
          </div>
        </header>

        <main className="flex-1 overflow-auto bg-[#FDFDFD]">
          {children}
        </main>
      </div>
    </div>
  );
};

export default function App() {
  const [user, setUser] = useState<UserProfile | null>(MockStore.getCurrentUser());

  useEffect(() => {
    const checkUser = () => {
      setUser(MockStore.getCurrentUser());
    };
    window.addEventListener('storage', checkUser);
    // Poll for changes since storage event only fires on other tabs
    const interval = setInterval(checkUser, 1000);
    return () => {
      window.removeEventListener('storage', checkUser);
      clearInterval(interval);
    };
  }, []);

  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        
        {/* App Routes */}
        <Route 
          path="/app/*" 
          element={
            user ? (
              <AppLayout user={user}>
                <Routes>
                  <Route path="/" element={<AdminDashboard />} />
                  <Route path="/absensi-karyawan" element={<AttendancePage />} />
                  <Route path="/absensi-siswa" element={user.role === 'student' ? <AttendancePage /> : <AttendancePage />} />
                  <Route path="/rekap" element={<SummaryPage />} />
                  <Route path="/siswa" element={<DataSiswaPage />} />
                  <Route path="/users" element={<UserManagement />} />
                  <Route path="/absen" element={<AttendancePage />} />
                  <Route path="/ujian" element={<ExamPage />} />
                </Routes>
              </AppLayout>
            ) : <Navigate to="/login" replace />
          } 
        />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}
