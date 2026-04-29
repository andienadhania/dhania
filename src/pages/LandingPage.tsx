import React from 'react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { GraduationCap, BookOpen, Users, ArrowRight, ShieldCheck, Zap } from 'lucide-react';

export const LandingPage: React.FC = () => {
  const navigate = useNavigate();

  const majors = [
    { code: 'TKJ', name: 'Teknik Komputer & Jaringan', icon: Zap, color: 'bg-blue-500' },
    { code: 'DKV', name: 'Desain Komunikasi Visual', icon: Users, color: 'bg-purple-500' },
    { code: 'AK', name: 'Akuntansi', icon: ShieldCheck, color: 'bg-green-500' },
    { code: 'BC', name: 'Broadcasting', icon: Zap, color: 'bg-yellow-500' },
    { code: 'MPLB', name: 'Manaj. Perkantoran & L. Bisnis', icon: GraduationCap, color: 'bg-orange-500' },
    { code: 'BD', name: 'Bisnis Digital', icon: BookOpen, color: 'bg-red-500' },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section with 3D Float */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-red-600 rounded-xl flex items-center justify-center text-white font-bold text-xl">P</div>
            <span className="font-black text-xl tracking-tighter">PRIMA UNGGUL</span>
          </div>
          <button 
            onClick={() => navigate('/login')}
            className="bg-red-600 text-white px-6 py-2.5 rounded-full font-bold hover:bg-red-700 transition-all flex items-center gap-2 group"
          >
            Masuk Aplikasi
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </nav>

      <section className="pt-32 pb-20 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="bg-red-100 text-red-600 px-4 py-1.5 rounded-full text-sm font-bold tracking-wide uppercase mb-6 inline-block">
              Portal Akademik Digital
            </span>
            <h1 className="text-6xl md:text-8xl font-black text-gray-900 leading-[0.9] tracking-tighter mb-8">
              BERADA DI <br />
              <span className="text-red-600">MASA DEPAN</span> <br />
              PENDIDIKAN.
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-lg font-medium leading-relaxed">
              SMK Prima Unggul menghadirkan sistem ujian dan absensi terintegrasi. 
              Membangun kompetensi siswa di era digital dengan teknologi terdepan.
            </p>
            <div className="flex flex-wrap gap-4">
              <button 
                onClick={() => navigate('/login')}
                className="bg-gray-900 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-black transition-all"
              >
                Mulai Sekarang
              </button>
              <div className="flex items-center gap-4 px-6 border border-gray-200 rounded-2xl bg-gray-50">
                <div className="text-center">
                  <p className="text-2xl font-black text-gray-900 leading-none">6+</p>
                  <p className="text-xs text-gray-500 font-bold uppercase">Jurusan</p>
                </div>
                <div className="w-[1px] h-8 bg-gray-200" />
                <div className="text-center">
                  <p className="text-2xl font-black text-gray-900 leading-none">100%</p>
                  <p className="text-xs text-gray-500 font-bold uppercase">Digital</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: 10 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, type: 'spring' }}
            className="relative perspective-1000"
          >
            <div className="relative z-10 w-full aspect-square bg-gradient-to-br from-red-600 to-red-400 rounded-[3rem] shadow-2xl rotate-3 transform-gpu flex items-center justify-center overflow-hidden">
               {/* 3D-ish decorative elements */}
               <motion.div 
                 animate={{ rotate: 360 }}
                 transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                 className="absolute inset-0 border-[40px] border-white/10 rounded-full scale-150"
               />
               <GraduationCap size={180} className="text-white relative z-20 drop-shadow-2xl" />
            </div>
            {/* Float cards */}
            <motion.div 
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -top-10 -right-10 bg-white p-6 rounded-3xl shadow-xl z-20 border border-gray-100"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center text-white"><ShieldCheck size={20}/></div>
                <div>
                  <p className="font-black text-gray-900">Anti-Cheat AI</p>
                  <p className="text-xs text-gray-500">Secure Examination</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Jurusan Grid */}
      <section className="py-20 bg-gray-50 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-gray-900 tracking-tight mb-4">PILIHAN JURUSAN</h2>
            <p className="text-gray-500 font-medium">Banyak Program Kehlian Unggulan untuk Masa Depan Anda</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {majors.map((m, i) => (
              <motion.div
                key={m.code}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-8 rounded-[2.5rem] shadow-sm hover:shadow-xl transition-shadow border border-gray-100 group cursor-default"
              >
                <div className={`${m.color} w-14 h-14 rounded-2xl flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform`}>
                  <m.icon size={28} />
                </div>
                <h3 className="text-xs font-black text-red-600 tracking-widest uppercase mb-2">{m.code}</h3>
                <h4 className="text-xl font-bold text-gray-900 leading-tight">{m.name}</h4>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <footer className="py-12 border-t border-gray-100 text-center">
        <p className="font-bold text-gray-400">© 2026 SMK PRIMA UNGGUL. Kota Tangerang Selatan.</p>
      </footer>
    </div>
  );
};
