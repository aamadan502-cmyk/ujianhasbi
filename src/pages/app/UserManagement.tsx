import { useState } from 'react';
import { UserPlus, Search, Trash2, Edit2, Shield, User, GraduationCap } from 'lucide-react';
import { MockStore } from '../../services/store';
import { UserProfile, UserRole } from '../../types';
import { motion, AnimatePresence } from 'motion/react';

export default function UserManagement() {
  const [users, setUsers] = useState<UserProfile[]>(MockStore.getAllUsers());
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newUser, setNewUser] = useState({
    email: '',
    displayName: '',
    role: 'student' as UserRole,
    nisn: '',
    major: ''
  });

  const handleAddUser = (e: React.FormEvent) => {
    e.preventDefault();
    const user: UserProfile = {
      uid: Math.random().toString(36).substr(2, 9),
      ...newUser,
      createdAt: new Date().toISOString()
    };
    MockStore.addUser(user);
    setUsers(MockStore.getAllUsers());
    setIsModalOpen(false);
    setNewUser({ email: '', displayName: '', role: 'student', nisn: '', major: '' });
  };

  const handleDelete = (uid: string) => {
    if (confirm('Hapus user ini?')) {
      MockStore.deleteUser(uid);
      setUsers(MockStore.getAllUsers());
    }
  };

  return (
    <div className="p-10 max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">User Management</h2>
          <p className="text-gray-500">Kelola semua akses pengguna sistem SMK Prima Unggul.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-primary text-white px-6 py-3 rounded-2xl font-bold flex items-center gap-2 hover:scale-105 transition-transform shadow-lg shadow-red-100"
        >
          <UserPlus size={20} /> Tambah User
        </button>
      </div>

      {/* Stats Bar */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
         <div className="bg-white p-4 rounded-2xl border border-gray-100">
           <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Admin</p>
           <p className="text-xl font-bold">{users.filter(u => u.role === 'admin').length}</p>
         </div>
         <div className="bg-white p-4 rounded-2xl border border-gray-100">
           <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Guru</p>
           <p className="text-xl font-bold">{users.filter(u => u.role === 'guru').length}</p>
         </div>
         <div className="bg-white p-4 rounded-2xl border border-gray-100">
           <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Staff</p>
           <p className="text-xl font-bold">{users.filter(u => u.role === 'staff').length}</p>
         </div>
         <div className="bg-white p-4 rounded-2xl border border-gray-100">
           <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Siswa</p>
           <p className="text-xl font-bold">{users.filter(u => u.role === 'student').length}</p>
         </div>
      </div>

      <div className="bg-white rounded-3xl border border-gray-100 overflow-hidden shadow-sm">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-gray-50/50 border-b border-gray-50">
              <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase">User</th>
              <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase">Role</th>
              <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase">ID/Email</th>
              <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {users.map((user) => (
              <tr key={user.uid} className="hover:bg-gray-50/30 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-gray-100 flex items-center justify-center text-gray-400">
                      {user.role === 'admin' ? <Shield size={18} /> : user.role === 'student' ? <GraduationCap size={18} /> : <User size={18} />}
                    </div>
                    <span className="font-bold text-sm tracking-tight">{user.displayName}</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                    user.role === 'admin' ? 'bg-red-50 text-red-600' :
                    user.role === 'guru' ? 'bg-blue-50 text-blue-600' :
                    user.role === 'staff' ? 'bg-orange-50 text-orange-600' :
                    'bg-green-50 text-green-600'
                  }`}>
                    {user.role}
                  </span>
                </td>
                <td className="px-6 py-4 font-mono text-xs text-gray-500">
                  {user.role === 'student' ? user.nisn : user.email}
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <button className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"><Edit2 size={16} /></button>
                    <button 
                      onClick={() => handleDelete(user.uid)}
                      className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"><Trash2 size={16} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Simple Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-black/20 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl p-8"
            >
              <h3 className="text-2xl font-bold mb-6">Tambah Pengguna Baru</h3>
              <form onSubmit={handleAddUser} className="space-y-4">
                <div className="space-y-1.5">
                   <label className="text-xs font-bold text-gray-400 uppercase ml-1">Nama Lengkap</label>
                   <input 
                    required
                    type="text"
                    value={newUser.displayName}
                    onChange={(e) => setNewUser({...newUser, displayName: e.target.value})}
                    placeholder="Masukkan nama..."
                    className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/20"
                   />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-gray-400 uppercase ml-1">Role</label>
                    <select 
                      value={newUser.role}
                      onChange={(e) => setNewUser({...newUser, role: e.target.value as UserRole})}
                      className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 focus:outline-none"
                    >
                      <option value="student">Siswa</option>
                      <option value="guru">Guru</option>
                      <option value="staff">Staff</option>
                      <option value="admin">Admin</option>
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-gray-400 uppercase ml-1">{newUser.role === 'student' ? 'NISN' : 'Email'}</label>
                    <input 
                      required
                      type={newUser.role === 'student' ? 'text' : 'email'}
                      value={newUser.role === 'student' ? newUser.nisn : newUser.email}
                      onChange={(e) => newUser.role === 'student' ? setNewUser({...newUser, nisn: e.target.value, email: e.target.value + '@student.smkpu.sch.id'}) : setNewUser({...newUser, email: e.target.value})}
                      className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 focus:outline-none"
                    />
                  </div>
                </div>
                {newUser.role === 'student' && (
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-gray-400 uppercase ml-1">Jurusan</label>
                    <select 
                      required
                      value={newUser.major}
                      onChange={(e) => setNewUser({...newUser, major: e.target.value})}
                      className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 focus:outline-none"
                    >
                      <option value="">Pilih Jurusan</option>
                      <option value="TKJ">TKJ</option>
                      <option value="DKV">DKV</option>
                      <option value="AK">AK</option>
                      <option value="BC">BC</option>
                      <option value="MPLB">MPLB</option>
                      <option value="BD">BD</option>
                    </select>
                  </div>
                )}
                <div className="pt-4 flex gap-3">
                   <button 
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="flex-1 px-6 py-3 rounded-xl font-bold text-gray-500 hover:bg-gray-50 transition-colors"
                   >
                     Batal
                   </button>
                   <button 
                    type="submit"
                    className="flex-1 bg-primary text-white px-6 py-3 rounded-xl font-bold shadow-lg shadow-red-100 hover:scale-[1.02] active:scale-[0.98] transition-all"
                   >
                     Simpan User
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
