import { motion } from 'motion/react';
import { BookOpen, GraduationCap, Users, Clock, MapPin, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const majors = [
  { id: 'TKJ', name: 'Teknik Komputer & Jaringan', icon: BookOpen },
  { id: 'DKV', name: 'Desain Komunikasi Visual', icon: BookOpen },
  { id: 'AK', name: 'Akuntansi', icon: BookOpen },
  { id: 'BC', name: 'Broadcasting', icon: BookOpen },
  { id: 'MPLB', name: 'Manajemen Perkantoran dan Layanan Bisnis', icon: BookOpen },
  { id: 'BD', name: 'Bisnis Digital', icon: BookOpen },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-6 py-6 border-b border-gray-100">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center text-white font-bold text-xl">
            S
          </div>
          <span className="font-bold text-xl tracking-tight">SMK Prima Unggul</span>
        </div>
        <Link 
          to="/login"
          className="bg-primary text-white px-6 py-2 rounded-full font-medium hover:bg-red-700 transition-colors"
        >
          Login Portal
        </Link>
      </nav>

      {/* Hero Section */}
      <header className="relative py-24 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-6xl font-extrabold leading-[1.1] mb-6 tracking-tight">
              Membangun Generasi <br />
              <span className="text-primary underline decoration-4 underline-offset-8">Unggul & Berkarakter</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-lg leading-relaxed">
              Selamat datang di Portal Digital SMK Prima Unggul. Wadah inovatif untuk ujian online, 
              absensi digital, dan manajemen data pendidikan terpadu.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link 
                to="/login" 
                className="bg-primary text-white px-8 py-4 rounded-xl font-bold flex items-center gap-2 hover:scale-105 transition-transform"
              >
                Mulai Sekarang <ArrowRight size={20} />
              </Link>
              <div className="flex items-center gap-2 px-6 py-4 rounded-xl border border-gray-200 text-gray-700 font-medium font-mono text-sm">
                <MapPin className="text-primary" size={18} /> Tangerang Selatan
              </div>
            </div>
          </motion.div>

          {/* Abstract Hero Image/Deco */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="hidden lg:block relative"
          >
            <div className="absolute -top-20 -right-20 w-80 h-80 bg-red-100 rounded-full blur-3xl opacity-60" />
            <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-red-50 rounded-full blur-3xl opacity-60" />
            <div className="relative z-10 grid grid-cols-2 gap-4">
              <div className="bg-white p-8 rounded-3xl shadow-2xl border border-gray-100 transform -rotate-3">
                <GraduationCap className="text-primary w-12 h-12 mb-4" />
                <h3 className="text-2xl font-bold mb-1">98%</h3>
                <p className="text-gray-500 text-sm">Kelulusan Siswa</p>
              </div>
              <div className="bg-white p-8 rounded-3xl shadow-2xl border border-gray-100 transform rotate-6 mt-12">
                <Users className="text-primary w-12 h-12 mb-4" />
                <h3 className="text-2xl font-bold mb-1">1200+</h3>
                <p className="text-gray-500 text-sm">Siswa Aktif</p>
              </div>
            </div>
          </motion.div>
        </div>
      </header>

      {/* Majors Section */}
      <section className="py-24 bg-gray-50 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Pilihan Jurusan Unggulan</h2>
            <p className="text-gray-500">Mempersiapkan tenaga kerja profesional di berbagai bidang industri modern.</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {majors.map((major) => (
              <motion.div
                key={major.id}
                whileHover={{ y: -5 }}
                className="bg-white p-8 rounded-2xl border border-gray-100 hover:shadow-xl transition-all"
              >
                <div className="w-12 h-12 bg-red-50 text-primary rounded-xl flex items-center justify-center mb-6">
                  <major.icon />
                </div>
                <h3 className="text-xl font-bold mb-2">{major.name}</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-4">
                  Program keahlian fokus pada kompetensi kurikulum merdeka dan kebutuhan industri era digital.
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-gray-100 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2 opacity-50">
            <Clock size={16} /> <span className="text-sm font-medium">Ujian Online & Absensi • {new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
          </div>
          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} SMK Prima Unggul. Built by Expert Programmer.
          </p>
        </div>
      </footer>
    </div>
  );
}
