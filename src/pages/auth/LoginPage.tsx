import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GraduationCap, Briefcase, Mail, Lock, User, Hash, BriefcaseBusiness, ArrowLeft, AlertCircle } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { MockStore } from '../../services/store';

const majors = [
  { id: 'TKJ', name: 'Teknik Komputer & Jaringan' },
  { id: 'DKV', name: 'Desain Komunikasi Visual' },
  { id: 'AK', name: 'Akuntansi' },
  { id: 'BC', name: 'Broadcasting' },
  { id: 'MPLB', name: 'Manajemen Perkantoran dan Layanan Bisnis' },
  { id: 'BD', name: 'Bisnis Digital' },
];

export default function LoginPage() {
  const [activeTab, setActiveTab] = useState<'student' | 'staff'>('student');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const [id, setId] = useState('');
  const [password, setPassword] = useState('');
  const [selectedMajor, setSelectedMajor] = useState('');
  
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    // Mock login logic
    try {
      const user = MockStore.login(id, password);
      if (user) {
        if (activeTab === 'student' && user.role !== 'student') {
          throw new Error('User bukan siswa.');
        }
        if (activeTab === 'staff' && (user.role === 'student')) {
          throw new Error('User bukan guru/staff.');
        }
        navigate('/app');
      } else {
        throw new Error('Username atau Password salah.');
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:20px_20px]">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden"
      >
        <div className="p-8 pb-4">
          <Link to="/" className="flex items-center gap-2 text-gray-400 hover:text-primary transition-colors mb-8 text-sm font-medium">
            <ArrowLeft size={16} /> Kembali ke Beranda
          </Link>
          
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-red-50 text-primary rounded-2xl flex items-center justify-center mx-auto mb-4">
              {activeTab === 'student' ? <GraduationCap size={32} /> : <BriefcaseBusiness size={32} />}
            </div>
            <h1 className="text-3xl font-bold tracking-tight">Portal Login</h1>
            <p className="text-gray-500 text-sm mt-1">Sistem Ujian & Absensi SMK Prima Unggul</p>
          </div>

          {/* Tab Switcher */}
          <div className="bg-gray-100 p-1.5 rounded-2xl flex mb-8">
            <button
              onClick={() => setActiveTab('student')}
              className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold transition-all ${
                activeTab === 'student' ? 'bg-white shadow-sm text-primary' : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <User size={18} /> Siswa
            </button>
            <button
              onClick={() => setActiveTab('staff')}
              className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold transition-all ${
                activeTab === 'staff' ? 'bg-white shadow-sm text-primary' : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <Briefcase size={18} /> Guru & Staff
            </button>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            {error && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-4 bg-red-50 border border-red-100 rounded-xl flex items-start gap-3 text-red-600 text-sm font-medium"
              >
                <AlertCircle size={18} className="shrink-0 mt-0.5" />
                {error}
              </motion.div>
            )}

            <AnimatePresence mode="wait">
              {activeTab === 'student' ? (
                <motion.div
                  key="student-fields"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  className="space-y-4"
                >
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1">Username / NISN</label>
                    <div className="relative">
                      <Hash className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                      <input 
                        required
                        type="text" 
                        value={id}
                        onChange={(e) => setId(e.target.value)}
                        placeholder="Masukkan NISN anda"
                        className="w-full bg-gray-50 border border-gray-100 rounded-xl py-4 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-medium"
                      />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1">Jurusan</label>
                    <select 
                      required
                      value={selectedMajor}
                      onChange={(e) => setSelectedMajor(e.target.value)}
                      className="w-full bg-gray-50 border border-gray-100 rounded-xl py-4 px-4 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-medium appearance-none"
                    >
                      <option value="">Pilih Jurusan</option>
                      {majors.map(m => <option key={m.id} value={m.id}>{m.name}</option>)}
                    </select>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="staff-fields"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  className="space-y-4"
                >
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1">Email Karyawan</label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                      <input 
                        required
                        type="email" 
                        value={id}
                        onChange={(e) => setId(e.target.value)}
                        placeholder="email@smkpu.sch.id"
                        className="w-full bg-gray-50 border border-gray-100 rounded-xl py-4 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-medium"
                      />
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1">Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input 
                  required
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-gray-50 border border-gray-100 rounded-xl py-4 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-medium"
                />
              </div>
            </div>

            <button 
              type="submit"
              disabled={isLoading}
              className="w-full bg-primary text-white py-4 rounded-xl font-bold shadow-lg shadow-red-200 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-70 flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>Masuk ke Akun</>
              )}
            </button>
          </form>
        </div>

        <div className="bg-gray-50 p-6 border-t border-gray-100 text-center">
          <p className="text-xs text-gray-500 leading-relaxed">
            Lupa password? Hubungi Admin IT SMK Prima Unggul <br />
            atau wali kelas anda masing-masing.
          </p>
        </div>
      </motion.div>
    </div>
  );
}
