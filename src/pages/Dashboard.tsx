import React from 'react';
import { motion } from 'motion/react';
import { useAuth } from '../context/AuthContext';
import { 
  Users, 
  Calendar, 
  BookOpen, 
  TrendingUp, 
  Clock, 
  MapPin, 
  GraduationCap,
  ArrowRight
} from 'lucide-react';
import { cn } from '../lib/utils';
import { useNavigate } from 'react-router-dom';

export const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const currentTime = new Date();
  const dateString = currentTime.toLocaleDateString('id-ID', { 
    weekday: 'long', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });

  const stats = [
    { label: 'Siswa Hadir', value: '852', icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Ujian Berlangsung', value: '4', icon: BookOpen, color: 'text-red-600', bg: 'bg-red-50' },
    { label: 'Guru Piket', value: '12', icon: GraduationCap, color: 'text-green-600', bg: 'bg-green-50' },
    { label: 'Efisiensi Belajar', value: '94%', icon: TrendingUp, color: 'text-purple-600', bg: 'bg-purple-50' },
  ];

  return (
    <div className="space-y-10">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h1 className="text-4xl font-black text-gray-900 tracking-tighter mb-2 uppercase">DASHBOARD {user?.role}</h1>
          <p className="text-gray-500 font-medium flex items-center gap-2">
            <Calendar size={18} /> {dateString} • <MapPin size={18} /> Kota Tangerang Selatan
          </p>
        </div>
        <div className="bg-white px-6 py-4 rounded-[2rem] shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="text-right">
            <p className="text-xs font-black text-gray-400 uppercase leading-none">Waktu Server</p>
            <p className="text-2xl font-black text-gray-900 font-mono tracking-tighter">
              {currentTime.getHours().toString().padStart(2, '0')}:{currentTime.getMinutes().toString().padStart(2, '0')}
            </p>
          </div>
          <Clock className="text-red-600" size={32} />
        </div>
      </div>

      {/* Hero Welcome */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-red-600 rounded-[3rem] p-10 text-white relative overflow-hidden shadow-2xl shadow-red-200"
      >
        <div className="relative z-10 max-w-2xl">
          <h2 className="text-5xl font-black mb-4 leading-tight tracking-tighter">
            SELAMAT DATANG DATANG <br /> {user?.nama.toUpperCase()}!
          </h2>
          <p className="text-red-100 text-lg font-medium opacity-80 mb-8 leading-relaxed">
            {user?.role === 'siswa' 
              ? `Anda terdaftar di jurusan ${user.jurusan}. Pastikan koneksi internet stabil sebelum memulai ujian.` 
              : `Kelola data absensi dan monitor aktivitas akademik hari ini di SMK Prima Unggul.`
            }
          </p>
          {user?.role === 'siswa' && (
            <button 
              onClick={() => navigate('/app/ujian')}
              className="bg-white text-red-600 px-10 py-4 rounded-2xl font-black text-lg hover:scale-105 transition-all shadow-xl flex items-center gap-3 group"
            >
              MULAI UJIAN ONLINE
              <ArrowRight size={24} className="group-hover:translate-x-1 transition-transform" />
            </button>
          )}
        </div>
        {/* Background Decorative */}
        <div className="absolute top-0 right-[-100px] w-96 h-96 border-[50px] border-white/5 rounded-full" />
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100 flex items-center gap-6 group hover:shadow-xl transition-shadow"
          >
            <div className={cn("w-16 h-16 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-110", stat.bg, stat.color)}>
              <stat.icon size={28} />
            </div>
            <div>
              <p className="text-xs font-black text-gray-400 uppercase tracking-widest mb-1">{stat.label}</p>
              <p className="text-3xl font-black text-gray-900 tracking-tighter leading-none">{stat.value}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Recent Activity / Announcements */}
      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <h3 className="text-xl font-black text-gray-900 tracking-tight flex items-center gap-3">
            PENGUMUMAN TERKINI
            <span className="w-2 h-2 bg-red-600 rounded-full animate-ping" />
          </h3>
          {[1, 2].map((n) => (
            <div key={n} className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100 group cursor-default hover:border-red-200 transition-colors">
              <div className="flex justify-between items-start mb-4">
                <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-[10px] font-black uppercase">Akademik</span>
                <span className="text-xs font-bold text-gray-400">29 April 2026</span>
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-red-600 transition-colors">Jadwal Ujian SMK Prima Unggul Tangerang Selatan</h4>
              <p className="text-gray-500 font-medium leading-relaxed">
                Kepada seluruh siswa, mohon diperhatikan jadwal ujian untuk minggu ini. Pastikan akun Supabase anda aktif dan tidak ada kendala koneksi.
              </p>
            </div>
          ))}
        </div>

        <div className="space-y-6">
          <h3 className="text-xl font-black text-gray-900 tracking-tight">PROGRESS HARIAN</h3>
          <div className="bg-white p-8 rounded-[3rem] shadow-sm border border-gray-100">
            <div className="space-y-8">
              {[
                { label: 'Absensi Karyawan', p: 80 },
                { label: 'Absensi Siswa', p: 65 },
                { label: 'Log Ujian', p: 40 },
              ].map(item => (
                <div key={item.label}>
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-sm font-black text-gray-700 uppercase tracking-tight">{item.label}</span>
                    <span className="text-sm font-black text-red-600">{item.p}%</span>
                  </div>
                  <div className="h-4 bg-gray-100 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${item.p}%` }}
                      transition={{ duration: 1, delay: 0.5 }}
                      className="h-full bg-red-600"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
