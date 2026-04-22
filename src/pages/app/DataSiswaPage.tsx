import { useState } from 'react';
import { 
  Users, 
  Search, 
  Plus, 
  Trash2, 
  Edit2, 
  GraduationCap, 
  Download,
  Filter
} from 'lucide-react';
import { MockStore } from '../../services/store';
import { StudentData } from '../../types';
import { cn } from '../../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

export default function DataSiswaPage() {
  const [students, setStudents] = useState<StudentData[]>(MockStore.getAllStudents());
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [search, setSearch] = useState('');
  
  const [newStudent, setNewStudent] = useState<StudentData>({
    nisn: '',
    name: '',
    class: 'X',
    major: 'TKJ'
  });

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    MockStore.addStudent(newStudent);
    setStudents(MockStore.getAllStudents());
    setIsModalOpen(false);
    setNewStudent({ nisn: '', name: '', class: 'X', major: 'TKJ' });
  };

  const filtered = students.filter(s => 
    s.name.toLowerCase().includes(search.toLowerCase()) || 
    s.nisn.includes(search)
  );

  return (
    <div className="p-10 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-red-50 text-primary rounded-xl flex items-center justify-center">
              <GraduationCap />
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight">Data Induk Siswa</h2>
          </div>
          <p className="text-gray-500 font-medium ml-13">Kelola basis data siswa SMK Prima Unggul Digital.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="bg-gray-100 text-gray-600 px-6 py-3.5 rounded-2xl font-bold flex items-center gap-2 hover:bg-gray-200 transition-colors">
            <Download size={20} /> Export Excel
          </button>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="bg-primary text-white px-6 py-3.5 rounded-2xl font-bold flex items-center gap-2 hover:scale-105 transition-transform shadow-lg shadow-red-100"
          >
            <Plus size={20} /> Input Siswa Baru
          </button>
        </div>
      </div>

      <div className="bg-white rounded-[2rem] border border-gray-100 shadow-sm overflow-hidden min-h-[600px] flex flex-col">
        <div className="p-8 border-b border-gray-50 flex flex-col md:flex-row md:items-center justify-between gap-4">
           <div className="flex items-center gap-6">
             <div className="relative">
                <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" />
                <input 
                  type="text" 
                  placeholder="Cari NISN atau Nama..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="pl-12 pr-6 py-4 bg-gray-50 border border-transparent rounded-2xl text-sm w-full md:w-80 focus:bg-white focus:border-gray-200 transition-all focus:outline-none font-bold"
                />
             </div>
             <button className="p-4 bg-gray-50 rounded-2xl text-gray-400 hover:text-primary transition-all">
                <Filter size={20} />
             </button>
           </div>
           <div>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest leading-none">Total Terdata: <span className="text-primary">{students.length} Siswa</span></p>
           </div>
        </div>

        <div className="flex-1 overflow-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-gray-50/50 sticky top-0 z-10">
              <tr>
                <th className="px-8 py-5 text-[10px] font-extrabold text-gray-400 uppercase tracking-widest border-b border-gray-50">NISN</th>
                <th className="px-8 py-5 text-[10px] font-extrabold text-gray-400 uppercase tracking-widest border-b border-gray-50">Nama Lengkap</th>
                <th className="px-8 py-5 text-[10px] font-extrabold text-gray-400 uppercase tracking-widest border-b border-gray-50">Kelas</th>
                <th className="px-8 py-5 text-[10px] font-extrabold text-gray-400 uppercase tracking-widest border-b border-gray-50">Kompetensi Keahlian</th>
                <th className="px-8 py-5 text-[10px] font-extrabold text-gray-400 uppercase tracking-widest border-b border-gray-50 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.map((student) => (
                <tr key={student.nisn} className="hover:bg-gray-50/40 transition-colors">
                  <td className="px-8 py-5 font-mono text-xs font-bold text-gray-400">{student.nisn}</td>
                  <td className="px-8 py-5 font-bold text-sm tracking-tight">{student.name}</td>
                  <td className="px-8 py-5">
                    <span className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center text-xs font-bold text-gray-600">
                      {student.class}
                    </span>
                  </td>
                  <td className="px-8 py-5">
                    <span className="px-3 py-1 bg-red-50 text-primary text-[10px] font-extrabold uppercase tracking-wider rounded-full">
                      {student.major}
                    </span>
                  </td>
                  <td className="px-8 py-5 text-right">
                    <div className="flex items-center justify-end gap-2">
                       <button className="p-2.5 text-gray-300 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all">
                          <Edit2 size={16} />
                       </button>
                       <button className="p-2.5 text-gray-300 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all">
                          <Trash2 size={16} />
                       </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-8 py-32 text-center">
                    <div className="flex flex-col items-center opacity-30">
                       <GraduationCap size={48} className="mb-4" />
                       <p className="font-bold">Belum ada data siswa yang tersedia.</p>
                       <p className="text-xs uppercase tracking-widest italic">Tambahkan data melalui tombol 'Input Siswa Baru'</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
            <motion.div 
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               exit={{ opacity: 0 }}
               onClick={() => setIsModalOpen(false)}
               className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative bg-white w-full max-w-xl rounded-[2.5rem] p-10 shadow-2xl overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-8 opacity-5">
                 <GraduationCap size={120} />
              </div>

              <h3 className="text-3xl font-extrabold mb-8 tracking-tight">Input Siswa</h3>
              <form onSubmit={handleAdd} className="space-y-5">
                <div className="grid grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <label className="text-[10px] font-extrabold text-gray-400 uppercase tracking-[0.2em] ml-1">NISN (Nomor Induk)</label>
                    <input 
                      required
                      type="text"
                      placeholder="Masukkan 10 digit NISN"
                      value={newStudent.nisn}
                      onChange={(e) => setNewStudent({...newStudent, nisn: e.target.value})}
                      className="w-full bg-gray-50 border border-transparent rounded-2xl px-6 py-4 focus:bg-white focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none font-bold"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-extrabold text-gray-400 uppercase tracking-[0.2em] ml-1">Kelas</label>
                    <select 
                      required
                      value={newStudent.class}
                      onChange={(e) => setNewStudent({...newStudent, class: e.target.value})}
                      className="w-full bg-gray-50 border border-transparent rounded-2xl px-6 py-4 focus:bg-white focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none font-bold appearance-none text-gray-700"
                    >
                      <option value="X">Kelas X</option>
                      <option value="XI">Kelas XI</option>
                      <option value="XII">Kelas XII</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-extrabold text-gray-400 uppercase tracking-[0.2em] ml-1">Nama Lengkap Siswa</label>
                  <input 
                    required
                    type="text"
                    placeholder="Contoh: Muhammad Rafli"
                    value={newStudent.name}
                    onChange={(e) => setNewStudent({...newStudent, name: e.target.value})}
                    className="w-full bg-gray-50 border border-transparent rounded-2xl px-6 py-4 focus:bg-white focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none font-bold"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-extrabold text-gray-400 uppercase tracking-[0.2em] ml-1">Kompetensi Keahlian (Jurusan)</label>
                  <select 
                    required
                    value={newStudent.major}
                    onChange={(e) => setNewStudent({...newStudent, major: e.target.value})}
                    className="w-full bg-gray-50 border border-transparent rounded-2xl px-6 py-4 focus:bg-white focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none font-bold appearance-none text-gray-700"
                  >
                    <option value="TKJ">Teknik Komputer & Jaringan</option>
                    <option value="DKV">Desain Komunikasi Visual</option>
                    <option value="AK">Akuntansi</option>
                    <option value="BC">Broadcasting</option>
                    <option value="MPLB">Manajemen Perkantoran</option>
                    <option value="BD">Bisnis Digital</option>
                  </select>
                </div>

                <div className="pt-6 flex gap-4">
                  <button 
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="flex-1 px-8 py-4 rounded-2xl font-bold text-gray-400 hover:bg-gray-100 transition-colors"
                  >
                    Batalkan
                  </button>
                  <button 
                    type="submit"
                    className="flex-1 bg-primary text-white px-8 py-4 rounded-2xl font-bold shadow-xl shadow-red-200 hover:scale-[1.02] active:scale-[0.98] transition-all"
                  >
                    Simpan Data Siswa
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
