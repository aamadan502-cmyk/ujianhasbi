import { useState } from 'react';
import { 
  ClipboardList, 
  Search, 
  Calendar, 
  Download, 
  Filter, 
  CheckCircle2, 
  Clock, 
  X
} from 'lucide-react';
import { MockStore } from '../../services/store';
import { cn } from '../../lib/utils';

export default function SummaryPage() {
  const [activeTab, setActiveTab] = useState<'siswa' | 'karyawan'>('siswa');
  const [search, setSearch] = useState('');
  const allAttendance = MockStore.getAttendance();
  const examResults = MockStore.getExamResults();

  const filteredAttendance = allAttendance.filter(r => 
    r.type === activeTab && 
    (r.userName.toLowerCase().includes(search.toLowerCase()) || r.userId.includes(search))
  );

  return (
    <div className="p-10 max-w-7xl mx-auto pb-32">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-red-50 text-primary rounded-xl flex items-center justify-center">
              <ClipboardList size={22} />
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight">Rekapitulasi Sistem</h2>
          </div>
          <p className="text-gray-500 font-medium ml-13">Laporan terpusat untuk absensi dan hasil evaluasi belajar.</p>
        </div>
        <button className="bg-primary text-white px-8 py-4 rounded-2xl font-bold flex items-center gap-2 shadow-xl shadow-red-100 hover:scale-105 transition-transform">
           <Download size={20} /> Unduh Laporan PDF
        </button>
      </div>

      {/* Tabs */}
      <div className="bg-gray-100 p-1.5 rounded-2xl flex mb-8 w-fit">
        <button
          onClick={() => setActiveTab('siswa')}
          className={cn(
            "px-8 py-3 rounded-xl text-sm font-bold transition-all flex items-center gap-2",
            activeTab === 'siswa' ? "bg-white shadow-sm text-primary" : "text-gray-400 hover:text-gray-600"
          )}
        >
          Absensi Siswa
        </button>
        <button
          onClick={() => setActiveTab('karyawan')}
          className={cn(
            "px-8 py-3 rounded-xl text-sm font-bold transition-all flex items-center gap-2",
            activeTab === 'karyawan' ? "bg-white shadow-sm text-primary" : "text-gray-400 hover:text-gray-600"
          )}
        >
          Absensi Karyawan
        </button>
      </div>

      <div className="grid lg:grid-cols-4 gap-8">
        <div className="lg:col-span-3 space-y-8">
          {/* Main Table Card */}
          <div className="bg-white rounded-[2rem] border border-gray-100 shadow-sm overflow-hidden flex flex-col">
             <div className="p-8 border-b border-gray-50 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <h4 className="font-bold text-gray-500 uppercase tracking-widest text-[10px]">Data Kehadiran Terakhir</h4>
                <div className="relative">
                   <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" />
                   <input 
                    type="text" 
                    placeholder="Filter nama/id..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="pl-12 pr-6 py-3 bg-gray-50 border border-transparent rounded-xl text-sm w-64 focus:bg-white focus:border-gray-200 transition-all outline-none font-medium"
                   />
                </div>
             </div>

             <div className="overflow-x-auto">
               <table className="w-full text-left">
                 <thead>
                   <tr className="bg-gray-50/30">
                     <th className="px-8 py-5 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Waktu</th>
                     <th className="px-8 py-5 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Identitas</th>
                     <th className="px-8 py-5 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Jurusan</th>
                     <th className="px-8 py-5 text-[10px] font-bold text-gray-400 uppercase tracking-widest text-right">Status</th>
                   </tr>
                 </thead>
                 <tbody className="divide-y divide-gray-50">
                    {filteredAttendance.map((record) => (
                      <tr key={record.id} className="hover:bg-gray-50/20 transition-colors">
                        <td className="px-8 py-5 font-mono text-xs font-bold text-gray-400">
                           {record.date} <br />
                           <span className="text-[10px] opacity-60 font-sans">{new Date(record.timestamp).toLocaleTimeString('id-ID')}</span>
                        </td>
                        <td className="px-8 py-5">
                           <p className="font-bold text-sm tracking-tight">{record.userName}</p>
                           <p className="text-[10px] text-gray-400 lowercase">ID: {record.userId}</p>
                        </td>
                        <td className="px-8 py-5">
                           <span className="text-[10px] font-extrabold text-blue-600 bg-blue-50 px-2.5 py-1 rounded-md uppercase tracking-wider">
                              {record.major || 'UMUM'}
                           </span>
                        </td>
                        <td className="px-8 py-5 text-right">
                           <span className={cn(
                             "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider",
                             record.status === 'hadir' ? "text-green-600 bg-green-50" : "text-blue-600 bg-blue-50"
                           )}>
                              {record.status}
                           </span>
                        </td>
                      </tr>
                    ))}
                    {filteredAttendance.length === 0 && (
                      <tr>
                        <td colSpan={4} className="px-8 py-20 text-center text-gray-400 italic">Tidak ada data ditemukan.</td>
                      </tr>
                    )}
                 </tbody>
               </table>
             </div>
          </div>
        </div>

        {/* Exam Results Sidebar (only for student tab) */}
        <div className="lg:col-span-1 space-y-6">
           <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm">
              <h4 className="font-bold text-gray-500 uppercase tracking-widest text-[10px] mb-6 border-b border-gray-50 pb-4">Hasil Ujian Terkini</h4>
              <div className="space-y-4">
                 {examResults.slice(0, 10).map((res) => (
                   <div key={res.id} className="p-4 rounded-2xl bg-gray-50/50 border border-gray-50">
                      <div className="flex justify-between items-start mb-2">
                         <div>
                           <p className="text-sm font-bold tracking-tight">{res.studentName}</p>
                           <p className="text-[10px] text-gray-400 font-bold uppercase">{res.major}</p>
                         </div>
                         <div className={cn(
                           "text-xl font-extrabold",
                           res.score >= 50 ? "text-green-600" : "text-red-600"
                         )}>
                            {res.score}
                         </div>
                      </div>
                      <div className="flex items-center justify-between text-[10px] font-bold">
                        <span className="text-gray-400 italic">{new Date(res.timestamp).toLocaleDateString()}</span>
                        <span className={cn(
                          "px-2 py-0.5 rounded-full",
                          res.score >= 50 ? "text-green-600 bg-green-100/50" : "text-red-600 bg-red-100/50"
                        )}>
                          {res.status.toUpperCase()}
                        </span>
                      </div>
                   </div>
                 ))}
                 {examResults.length === 0 && <p className="text-xs text-gray-400 italic text-center py-10">Belum ada hasil ujian.</p>}
              </div>
           </div>

           <div className="bg-gray-100 p-8 rounded-[2rem]">
              <div className="flex items-center gap-3 mb-4">
                 <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-primary shadow-sm"><Filter size={18} /></div>
                 <h5 className="font-bold text-sm">Filter Tanggal</h5>
              </div>
              <p className="text-xs text-gray-400 leading-relaxed font-medium">Batas KKM Sistem: <span className="text-primary font-bold">50 Poin</span>. Laporan ini diperbarui secara otomatis setiap ada aktivitas masuk.</p>
           </div>
        </div>
      </div>
    </div>
  );
}
