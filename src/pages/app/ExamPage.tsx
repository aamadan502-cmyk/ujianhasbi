import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BookOpenCheck, Clock, CheckCircle2, XCircle, ChevronRight, ChevronLeft, Send, AlertTriangle, GraduationCap } from 'lucide-react';
import { EXAM_QUESTIONS } from '../../constants';
import { MockStore } from '../../services/store';
import { ExamResult } from '../../types';

export default function ExamPage() {
  const [step, setStep] = useState<'intro' | 'active' | 'result'>('intro');
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [timeLeft, setTimeLeft] = useState(60 * 60); // 60 minutes
  const [result, setResult] = useState<ExamResult | null>(null);

  const currentUser = MockStore.getCurrentUser();
  const filteredQuestions = EXAM_QUESTIONS.filter(q => q.major === 'GENERAL' || q.major === currentUser?.major);

  useEffect(() => {
    let timer: any;
    if (step === 'active' && timeLeft > 0) {
      timer = setInterval(() => setTimeLeft(t => t - 1), 1000);
    } else if (timeLeft === 0 && step === 'active') {
      handleSubmit();
    }
    return () => clearInterval(timer);
  }, [step, timeLeft]);

  const handleSelect = (qId: string, optIdx: number) => {
    setAnswers({ ...answers, [qId]: optIdx });
  };

  const handleSubmit = () => {
    if (!currentUser) return;

    let correct = 0;
    filteredQuestions.forEach(q => {
      if (answers[q.id] === q.correctAnswer) correct++;
    });

    const score = Math.round((correct / filteredQuestions.length) * 100);
    const finalResult: ExamResult = {
      studentId: currentUser.uid,
      studentName: currentUser.displayName,
      nisn: currentUser.nisn || '',
      major: currentUser.major || 'GENERAL',
      score,
      totalQuestions: filteredQuestions.length,
      correctAnswers: correct,
      timestamp: new Date().toISOString(),
      status: score >= 50 ? 'lulus' : 'tidak_lulus'
    };

    MockStore.saveExamResult(finalResult);
    setResult(finalResult);
    setStep('result');
  };

  const formatTime = (s: number) => {
    const mins = Math.floor(s / 60);
    const secs = s % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  if (step === 'intro') {
    return (
      <div className="p-10 max-w-4xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white p-12 rounded-[2.5rem] border border-gray-100 shadow-xl shadow-gray-200/50 text-center"
        >
          <div className="w-20 h-20 bg-red-50 text-primary rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-inner">
            <BookOpenCheck size={40} />
          </div>
          <h2 className="text-4xl font-extrabold tracking-tight mb-4">Ujian Online</h2>
          <p className="text-gray-500 mb-10 max-w-lg mx-auto leading-relaxed">
            Selamat datang di modul evaluasi belajar. Pastikan koneksi internet stabil dan cari tempat yang tenang untuk mengerjakan ujian.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10 text-left">
            <div className="p-4 bg-gray-50 rounded-2xl">
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Jumlah Soal</p>
              <p className="font-bold">{filteredQuestions.length} Soal</p>
            </div>
            <div className="p-4 bg-gray-50 rounded-2xl">
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Durasi</p>
              <p className="font-bold">60 Menit</p>
            </div>
            <div className="p-4 bg-gray-50 rounded-2xl">
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">KKM</p>
              <p className="font-bold text-primary">50 Poin</p>
            </div>
            <div className="p-4 bg-gray-50 rounded-2xl">
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Jurusan</p>
              <p className="font-bold">{currentUser?.major || 'UMUM'}</p>
            </div>
          </div>

          <button 
            onClick={() => setStep('active')}
            className="bg-primary text-white px-12 py-5 rounded-2xl font-bold flex items-center gap-3 mx-auto hover:scale-105 transition-transform shadow-xl shadow-red-200"
          >
            Mulai Ujian Sekarang <ChevronRight size={20} />
          </button>
        </motion.div>
      </div>
    );
  }

  if (step === 'active') {
    const q = filteredQuestions[currentIdx];
    const progress = ((currentIdx + 1) / filteredQuestions.length) * 100;

    return (
      <div className="p-10 max-w-5xl mx-auto">
        <div className="grid lg:grid-cols-3 gap-8 items-start">
          {/* Main Question Area */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white p-10 rounded-[2rem] border border-gray-100 shadow-sm relative overflow-hidden">
               <div className="absolute top-0 left-0 h-1 bg-red-100 w-full">
                 <motion.div initial={{ width: 0 }} animate={{ width: `${progress}%` }} className="h-full bg-primary" />
               </div>

               <div className="flex justify-between items-center mb-8">
                 <span className="text-xs font-bold text-primary uppercase tracking-[0.2em] bg-red-50 px-3 py-1 rounded-full">Soal {currentIdx + 1} / {filteredQuestions.length}</span>
                 <div className="flex items-center gap-2 text-gray-400 font-mono text-lg font-bold">
                   <Clock size={20} className="text-primary animate-pulse" /> {formatTime(timeLeft)}
                 </div>
               </div>

               <h3 className="text-2xl font-bold leading-relaxed mb-10 tracking-tight">{q.text}</h3>

               <div className="space-y-3">
                 {q.options.map((opt, i) => (
                   <button
                    key={i}
                    onClick={() => handleSelect(q.id, i)}
                    className={cn(
                      "w-full text-left p-5 rounded-2xl border transition-all flex items-center justify-between group",
                      answers[q.id] === i 
                        ? "border-primary bg-red-50/30 text-primary shadow-sm" 
                        : "border-gray-100 hover:border-gray-200 hover:bg-gray-50"
                    )}
                   >
                     <div className="flex items-center gap-4">
                        <div className={cn(
                          "w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold transition-colors",
                          answers[q.id] === i ? "bg-primary text-white" : "bg-gray-100 text-gray-400"
                        )}>
                          {String.fromCharCode(65 + i)}
                        </div>
                        <span className="font-medium">{opt}</span>
                     </div>
                     {answers[q.id] === i && <CheckCircle2 size={20} className="text-primary" />}
                   </button>
                 ))}
               </div>
            </div>

            <div className="flex justify-between items-center">
              <button 
                disabled={currentIdx === 0}
                onClick={() => setCurrentIdx(currentIdx - 1)}
                className="flex items-center gap-2 px-6 py-3 font-bold text-gray-400 hover:text-gray-600 disabled:opacity-30"
              >
                <ChevronLeft /> Sebelumnya
              </button>
              
              {currentIdx === filteredQuestions.length - 1 ? (
                <button 
                  onClick={() => { if(confirm('Selesaikan ujian?')) handleSubmit() }}
                  className="bg-primary text-white px-8 py-4 rounded-2xl font-bold flex items-center gap-2 shadow-lg shadow-red-100"
                >
                  <Send size={20} /> Selesaikan Ujian
                </button>
              ) : (
                <button 
                  onClick={() => setCurrentIdx(currentIdx + 1)}
                  className="bg-black text-white px-8 py-4 rounded-2xl font-bold flex items-center gap-2 shadow-lg shadow-gray-200"
                >
                  Selanjutnya <ChevronRight />
                </button>
              )}
            </div>
          </div>

          {/* Sidebar / Quick Navigator */}
          <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm">
            <h4 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-6">Navigasi Soal</h4>
            <div className="grid grid-cols-5 gap-2">
              {filteredQuestions.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentIdx(i)}
                  className={cn(
                    "aspect-square rounded-xl text-xs font-bold transition-all",
                    currentIdx === i ? "ring-2 ring-primary ring-offset-2 z-10" : "",
                    answers[filteredQuestions[i].id] !== undefined ? "bg-primary text-white" : "bg-gray-100 text-gray-400"
                  )}
                >
                  {i + 1}
                </button>
              ))}
            </div>
            <div className="mt-8 pt-8 border-t border-gray-50">
               <div className="flex items-center gap-3 text-orange-500 bg-orange-50 p-4 rounded-xl">
                 <AlertTriangle size={24} className="shrink-0" />
                 <p className="text-[11px] font-medium leading-tight">Jawaban yang sudah dipilih tersimpan secara otomatis di sistem.</p>
               </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (step === 'result' && result) {
    const isPassed = result.status === 'lulus';
    return (
      <div className="p-10 max-w-2xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white p-12 rounded-[2.5rem] border border-gray-100 shadow-2xl text-center"
        >
          <div className={cn(
            "w-24 h-24 rounded-[2rem] flex items-center justify-center mx-auto mb-8 shadow-lg",
            isPassed ? "bg-green-50 text-green-600 shadow-green-100" : "bg-red-50 text-red-600 shadow-red-100"
          )}>
            {isPassed ? <CheckCircle2 size={48} /> : <XCircle size={48} />}
          </div>

          <h3 className="text-3xl font-extrabold mb-2">Hasil Ujian Anda</h3>
          <p className="text-gray-400 font-medium mb-10">Berikut adalah rekapitulasi nilai yang didapatkan.</p>

          <div className="grid grid-cols-2 gap-4 mb-10">
            <div className="p-6 bg-gray-50 rounded-3xl">
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Skor Akhir</p>
              <p className={cn("text-4xl font-extrabold", isPassed ? "text-green-600" : "text-red-600")}>{result.score}</p>
            </div>
            <div className="p-6 bg-gray-50 rounded-3xl text-left">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400 font-medium italic">Benar:</span>
                  <span className="font-bold text-green-600">{result.correctAnswers}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400 font-medium italic">Salah:</span>
                  <span className="font-bold text-red-600">{result.totalQuestions - result.correctAnswers}</span>
                </div>
              </div>
            </div>
          </div>

          <div className={cn(
            "p-6 rounded-3xl mb-10 flex items-center gap-4 text-left font-bold",
            isPassed ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"
          )}>
            <div className="w-12 h-12 bg-white/50 rounded-2xl flex items-center justify-center">
              <GraduationCap />
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-widest opacity-60">Status Kelulusan</p>
              <p className="text-xl italic">{isPassed ? 'Selamat! Anda dinyatakan LULUS.' : 'Maaf, Anda belum mencapai KKM.'}</p>
            </div>
          </div>

          <button 
            onClick={() => window.location.reload()}
            className="text-gray-500 font-bold hover:text-primary transition-colors py-4 px-8"
          >
            Kembali ke Dashboard
          </button>
        </motion.div>
      </div>
    );
  }

  return null;
}

function cn(...classes: string[]) {
  return classes.filter(Boolean).join(' ');
}
