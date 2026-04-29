import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Clock, Send, ChevronRight, ChevronLeft, AlertTriangle } from 'lucide-react';
import { AntiCheatAlarm } from '../../components/AntiCheatAlarm';
import { useAuth } from '../../context/AuthContext';
import { Soal } from '../../types';
import { cn } from '../../lib/utils';
import confetti from 'canvas-confetti';

const SEED_SOAL: Soal[] = [
  { id: '1', pertanyaan: 'Apakah fungsi utama dari Router dalam sebuah jaringan?', pilihan: ['Menghubungkan jaringan yang berbeda', 'Menyimpan file website', 'Mengatur tegangan listrik', 'Mencetak dokumen'], jawabanBenar: 0, bobot: 'mudah', jurusan: 'TKJ' },
  { id: '2', pertanyaan: 'Shortcut untuk membatalkan perintah (Undo) pada Photoshop adalah?', pilihan: ['Ctrl+P', 'Ctrl+Z', 'Ctrl+S', 'Ctrl+O'], jawabanBenar: 1, bobot: 'mudah', jurusan: 'DKV' },
  { id: '3', pertanyaan: 'Dalam akuntansi, sisi kiri sebuah akun disebut?', pilihan: ['Kredit', 'Saldo', 'Debit', 'Ekuitas'], jawabanBenar: 2, bobot: 'mudah', jurusan: 'AK' },
  // ... Adding more to reach around 30 varied questions or just repeat/generate for the demo
];

// Generate 30 questions by duplicating and modifying the seeds
const generate30Soal = (jurusan: string): Soal[] => {
  const result: Soal[] = [];
  for (let i = 1; i <= 30; i++) {
    result.push({
      id: `${i}`,
      pertanyaan: `[${i}] Pertanyaan materi ${jurusan} - Soal Nomor ${i}. Manakah jawaban yang paling tepat?`,
      pilihan: ['Opsi A (Benar)', 'Opsi B', 'Opsi C', 'Opsi D'],
      jawabanBenar: 0,
      bobot: i % 5 === 0 ? 'sulit' : 'mudah',
      jurusan: jurusan
    });
  }
  return result;
};

export const ExamPage: React.FC = () => {
  const { user } = useAuth();
  const [soals] = useState<Soal[]>(generate30Soal(user?.jurusan || 'Umum'));
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [timeLeft, setTimeLeft] = useState(60 * 45); // 45 minutes
  const [isFinished, setIsFinished] = useState(false);
  const [score, setScore] = useState(0);
  const [warnings, setWarnings] = useState(0);

  useEffect(() => {
    if (timeLeft > 0 && !isFinished) {
      const timer = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
      return () => clearInterval(timer);
    } else if (timeLeft === 0 && !isFinished) {
      finishExam();
    }
  }, [timeLeft, isFinished]);

  const handleSelect = (idx: number) => {
    setAnswers(prev => ({ ...prev, [soals[currentIndex].id]: idx }));
  };

  const finishExam = () => {
    let correctCount = 0;
    soals.forEach(s => {
      if (answers[s.id] === s.jawabanBenar) correctCount++;
    });
    const finalScore = Math.round((correctCount / soals.length) * 100);
    setScore(finalScore);
    setIsFinished(true);
    confetti({ particleCount: 150, spread: 70, origin: { y: 0.6 } });
  };

  const formatTime = (s: number) => {
    const mins = Math.floor(s / 60);
    const secs = s % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  if (isFinished) {
    return (
      <div className="max-w-3xl mx-auto py-20 text-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white p-12 rounded-[3rem] shadow-2xl border border-gray-100"
        >
          <div className="w-24 h-24 bg-red-100 rounded-full flex items-center justify-center text-red-600 mx-auto mb-8">
            <Send size={40} />
          </div>
          <h2 className="text-4xl font-black text-gray-900 mb-2 uppercase">Ujian Selesai</h2>
          <p className="text-gray-500 font-bold mb-10 tracking-widest uppercase text-sm">Hasil Rekapitulasi Otomatis</p>
          
          <div className="grid grid-cols-2 gap-8 mb-10">
            <div className="bg-gray-50 p-6 rounded-3xl">
              <p className="text-xs font-black text-gray-400 uppercase mb-1">Skor Akhir</p>
              <p className={cn("text-6xl font-black", score >= 50 ? "text-green-500" : "text-red-500")}>
                {score}
              </p>
            </div>
            <div className="bg-gray-50 p-6 rounded-3xl">
              <p className="text-xs font-black text-gray-400 uppercase mb-1">Status</p>
              <p className={cn("text-2xl font-black mt-2 uppercase", score >= 50 ? "text-green-600" : "text-red-600")}>
                {score >= 50 ? 'LULUS (KKM 50)' : 'TIDAK LULUS'}
              </p>
            </div>
          </div>

          {warnings > 0 && (
            <div className="bg-red-50 p-4 rounded-2xl border border-red-100 mb-8 flex items-center gap-3 justify-center text-red-600 font-bold">
              <AlertTriangle size={20} />
              <span>Terdeteksi {warnings} kali percobaan kecurangan.</span>
            </div>
          )}

          <button 
            onClick={() => window.location.href = '/app/dashboard'}
            className="bg-red-600 text-white font-black px-12 py-4 rounded-2xl hover:bg-red-700 transition-all shadow-xl shadow-red-100"
          >
            KEMBALI KE DASHBOARD
          </button>
        </motion.div>
      </div>
    );
  }

  const currentSoal = soals[currentIndex];

  return (
    <div className="max-w-6xl mx-auto">
      <AntiCheatAlarm isActive={!isFinished} onWarning={(count) => setWarnings(count)} />

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Left: Question Content */}
        <div className="flex-1 space-y-6">
          <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100 min-h-[400px] flex flex-col">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-4">
                <span className="bg-red-600 text-white w-10 h-10 rounded-xl flex items-center justify-center font-black text-lg">
                  {currentIndex + 1}
                </span>
                <div>
                  <h4 className="font-black text-gray-900 tracking-tight">NOMOR URUT</h4>
                  <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">PROGRES: {Math.round((Object.keys(answers).length / soals.length) * 100)}%</p>
                </div>
              </div>
              <div className={cn(
                "px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest",
                currentSoal.bobot === 'sulit' ? "bg-orange-100 text-orange-600" : "bg-blue-100 text-blue-600"
              )}>
                Level: {currentSoal.bobot}
              </div>
            </div>

            <div className="flex-1">
              <h3 className="text-2xl font-bold text-gray-800 leading-relaxed mb-10">
                {currentSoal.pertanyaan}
              </h3>

              <div className="grid grid-cols-1 gap-4">
                {currentSoal.pilihan.map((p, i) => (
                  <button
                    key={i}
                    onClick={() => handleSelect(i)}
                    className={cn(
                      "w-full p-6 text-left rounded-2xl border-2 transition-all flex items-center gap-4 group",
                      answers[currentSoal.id] === i 
                        ? "border-red-600 bg-red-50 text-red-700 shadow-md scale-[1.01]" 
                        : "border-gray-100 hover:border-gray-200"
                    )}
                  >
                    <div className={cn(
                      "w-8 h-8 rounded-lg flex items-center justify-center font-black text-sm",
                      answers[currentSoal.id] === i 
                        ? "bg-red-600 text-white" 
                        : "bg-gray-100 text-gray-400 group-hover:bg-gray-200"
                    )}>
                      {String.fromCharCode(65 + i)}
                    </div>
                    <span className="font-bold flex-1">{p}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-12 flex justify-between pt-8 border-t border-gray-50">
              <button
                disabled={currentIndex === 0}
                onClick={() => setCurrentIndex(prev => prev - 1)}
                className="flex items-center gap-2 px-6 py-3 font-black text-gray-400 hover:text-gray-900 transition-colors disabled:opacity-20"
              >
                <ChevronLeft size={24} /> SEBELUMNYA
              </button>
              <button
                onClick={() => {
                  if (currentIndex < soals.length - 1) {
                    setCurrentIndex(prev => prev + 1);
                  } else {
                    if (confirm('Apakah Anda yakin ingin mengakhiri ujian?')) {
                      finishExam();
                    }
                  }
                }}
                className={cn(
                  "flex items-center gap-2 px-8 py-3 rounded-2xl font-black transition-all",
                  currentIndex === soals.length - 1
                    ? "bg-green-600 text-white hover:bg-green-700"
                    : "bg-red-600 text-white hover:bg-red-700"
                )}
              >
                {currentIndex === soals.length - 1 ? 'SELESAI UJIAN' : 'BERIKUTNYA'}
                {currentIndex < soals.length - 1 && <ChevronRight size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Right: Info Sidebar */}
        <div className="w-full lg:w-80 space-y-6">
          <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100 text-center">
            <Clock className="text-red-600 mx-auto mb-3" size={32} />
            <p className="text-xs font-black text-gray-400 uppercase tracking-widest mb-1">Sisa Waktu</p>
            <p className="text-4xl font-black text-gray-900 font-mono tracking-tighter">
              {formatTime(timeLeft)}
            </p>
          </div>

          <div className="bg-white p-6 rounded-[2.5rem] shadow-sm border border-gray-100">
            <h4 className="font-bold text-gray-900 border-b border-gray-50 pb-4 mb-4 text-sm flex items-center justify-between">
              NAVIGASI SOAL
              <span className="text-[10px] bg-red-100 text-red-600 px-2 py-0.5 rounded-full">{Object.keys(answers).length}/30</span>
            </h4>
            <div className="grid grid-cols-5 gap-2">
              {soals.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentIndex(i)}
                  className={cn(
                    "w-10 h-10 rounded-xl text-[10px] font-black transition-all border-2 flex items-center justify-center",
                    currentIndex === i 
                      ? "border-red-600 bg-red-600 text-white shadow-lg shadow-red-200 scale-110" 
                      : answers[soals[i].id] !== undefined
                        ? "border-green-500 bg-green-50 text-green-600"
                        : "border-gray-100 bg-gray-50 text-gray-400 hover:border-gray-200"
                  )}
                >
                  {i + 1}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-red-600 p-8 rounded-[2.5rem] text-white shadow-xl shadow-red-100">
            <h5 className="font-black text-red-200 text-[10px] tracking-widest uppercase mb-4">Informasi Peserta</h5>
            <p className="font-bold text-lg mb-1">{user?.nama}</p>
            <p className="text-xs font-medium text-red-100 opacity-80 uppercase mb-4 tracking-wider">{user?.jurusan} • NIS: {user?.nis}</p>
            <div className="w-full h-[1px] bg-white/20 mb-4" />
            <div className="flex items-center gap-3 text-red-100 text-[10px] font-bold">
              <AlertTriangle size={14} /> JANGAN TUTUP JENDELA
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
