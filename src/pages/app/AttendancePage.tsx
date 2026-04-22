import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  CheckCircle2, 
  Clock, 
  MapPin, 
  Calendar, 
  Users, 
  UserCheck, 
  History, 
  Search,
  BookOpen
} from 'lucide-react';
import { MockStore } from '../../services/store';
import { AttendanceRecord, UserProfile } from '../../types';
import { cn } from '../../lib/utils';

export default function AttendancePage() {
  const currentUser = MockStore.getCurrentUser();
  const [records, setRecords] = useState<AttendanceRecord[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  // For Student attendance (Guru/Admin only)
  const [search, setSearch] = useState('');
  const [selectedStudentId, setSelectedStudentId] = useState<string | null>(null);

  useEffect(() => {
    fetchRecords();
  }, []);

  const fetchRecords = () => {
    const all = MockStore.getAttendance();
    if (currentUser?.role === 'admin' || currentUser?.role === 'guru') {
      setRecords(all);
    } else {
      setRecords(all.filter(r => r.userId === currentUser?.uid));
    }
  };

  const handleSelfAbsen = async (status: AttendanceRecord['status']) => {
    if (!currentUser) return;
    setIsLoading(true);
    
    const record: AttendanceRecord = {
      userId: currentUser.uid,
      userName: currentUser.displayName,
      userRole: currentUser.role,
      date: new Date().toISOString().split('T')[0],
      timestamp: new Date().toISOString(),
      status,
      type: currentUser.role === 'student' ? 'siswa' : 'karyawan',
      major: currentUser.major
    };

    MockStore.saveAttendance(record);
    
    setTimeout(() => {
      setSuccess(true);
      setIsLoading(false);
      fetchRecords();
      setTimeout(() => setSuccess(false), 3000);
    }, 1000);
  };

  const isStaff = currentUser?.role === 'admin' || currentUser?.role === 'guru' || currentUser?.role === 'staff';
  const isTeacher = currentUser?.role === 'admin' || currentUser?.role === 'guru';

  return (
    <div className="p-10 max-w-7xl mx-auto pb-24">
      <div className="flex justify-between items-end mb-10">
        <div>
          <h2 className="text-3xl font-extrabold tracking-tight">Presensi Kehadiran</h2>
          <p className="text-gray-500 font-medium">SMK Prima Unggul — Kota Tangerang Selatan</p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-100 rounded-2xl shadow-sm text-sm font-bold text-gray-500">
           <Calendar size={16} className="text-primary" /> {new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Absen Form */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm">
            <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
              <UserCheck size={22} className="text-primary" /> 
              {isStaff ? 'Absensi Mandiri Karyawan' : 'Absensi Siswa'}
            </h3>

            <div className="space-y-4">
              <div className="p-5 bg-gray-50 rounded-2xl border border-gray-50 flex items-center gap-4">
                 <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-primary">
                    <Clock />
                 </div>
                 <div>
                   <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest leading-none mb-1">Waktu Sekarang</p>
                   <p className="text-xl font-mono font-bold">{new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })} WIB</p>
                 </div>
              </div>

              <div className="p-5 bg-gray-50 rounded-2xl border border-gray-50 flex items-center gap-4">
                 <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-primary">
                    <MapPin />
                 </div>
                 <div>
                   <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest leading-none mb-1">Lokasi Presensi</p>
                   <p className="text-sm font-bold">Kampus SMK Prima Unggul</p>
                 </div>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-4">
                <button 
                  disabled={isLoading}
                  onClick={() => handleSelfAbsen('hadir')}
                  className="bg-green-600 text-white py-4 rounded-xl font-bold flex flex-col items-center gap-1 hover:scale-105 active:scale-95 transition-all shadow-lg shadow-green-100"
                >
                  <CheckCircle2 size={24} />
                  <span>Hadir</span>
                </button>
                <button 
                  disabled={isLoading}
                  onClick={() => handleSelfAbsen('izin')}
                  className="bg-blue-600 text-white py-4 rounded-xl font-bold flex flex-col items-center gap-1 hover:scale-105 active:scale-95 transition-all shadow-lg shadow-blue-100"
                >
                  <History size={24} />
                  <span>Izin / Sakit</span>
                </button>
              </div>
            </div>

            {success && (
              <motion.p 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-6 text-center text-green-600 font-bold text-sm bg-green-50 p-4 rounded-2xl"
              >
                Berhasil mencatat kehadiran!
              </motion.p>
            )}
          </div>

          {isTeacher && (
             <div className="bg-primary p-8 rounded-[2rem] text-white shadow-xl shadow-red-100">
                <BookOpen className="mb-4 opacity-50" size={32} />
                <h4 className="text-xl font-bold mb-2 tracking-tight">Admin Fitur</h4>
                <p className="text-sm opacity-80 leading-relaxed mb-6 italic font-medium">Sebagai Guru/Admin, Anda dapat melihat rekapitulasi data kehadiran siswa di kolom sebelah kanan.</p>
                <div className="w-full h-1 bg-white/20 rounded-full overflow-hidden">
                   <div className="w-2/3 h-full bg-white" />
                </div>
             </div>
          )}
        </div>

        {/* Records Table */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-[2rem] border border-gray-100 shadow-sm overflow-hidden flex flex-col h-full min-h-[600px]">
             <div className="p-8 border-b border-gray-50 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                   <h3 className="text-lg font-bold">Riwayat Presensi</h3>
                   <p className="text-xs text-gray-400 font-medium tracking-tight">Daftar kehadiran yang tercatat hari ini.</p>
                </div>
                <div className="relative">
                   <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" />
                   <input 
                    type="text" 
                    placeholder="Cari Nama / NISN..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="pl-12 pr-4 py-3 bg-gray-50 border border-transparent rounded-xl text-sm focus:bg-white focus:border-gray-200 transition-all focus:outline-none"
                   />
                </div>
             </div>

             <div className="flex-1 overflow-auto">
               <table className="w-full text-left">
                 <thead className="bg-gray-50/50 sticky top-0 z-10">
                   <tr>
                     <th className="px-8 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest border-b border-gray-50">Pengguna</th>
                     <th className="px-8 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest border-b border-gray-50">Tipe</th>
                     <th className="px-8 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest border-b border-gray-50">Waktu</th>
                     <th className="px-8 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest border-b border-gray-50 text-right">Status</th>
                   </tr>
                 </thead>
                 <tbody className="divide-y divide-gray-50">
                   {records
                    .filter(r => r.userName.toLowerCase().includes(search.toLowerCase()))
                    .map((record) => (
                     <tr key={record.id} className="hover:bg-gray-50/30 transition-colors">
                       <td className="px-8 py-5">
                          <div className="flex items-center gap-3">
                             <div className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center text-gray-400">
                                {record.type === 'siswa' ? <Users size={16} /> : <UserCheck size={16} />}
                             </div>
                             <div>
                               <p className="text-sm font-bold leading-tight">{record.userName}</p>
                               <p className="text-[10px] text-gray-400 italic">#{record.userId}</p>
                             </div>
                          </div>
                       </td>
                       <td className="px-8 py-5">
                          <span className={cn(
                            "text-[10px] font-bold uppercase tracking-widest",
                            record.type === 'siswa' ? "text-blue-500" : "text-amber-500"
                          )}>
                            {record.type}
                          </span>
                       </td>
                       <td className="px-8 py-5 text-xs font-mono font-bold text-gray-400">
                          {new Date(record.timestamp).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}
                       </td>
                       <td className="px-8 py-5 text-right">
                          <span className={cn(
                            "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider",
                            record.status === 'hadir' ? "bg-green-50 text-green-600" : "bg-blue-50 text-blue-600"
                          )}>
                            {record.status}
                          </span>
                       </td>
                     </tr>
                   ))}
                   {records.length === 0 && (
                     <tr>
                       <td colSpan={4} className="px-8 py-20 text-center text-gray-400 italic">
                          Belum ada data presensi yang masuk.
                       </td>
                     </tr>
                   )}
                 </tbody>
               </table>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
