import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Clock, MapPin, CheckCircle2, Calendar } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { cn } from '../../lib/utils';

export const AbsensiMandiriPage: React.FC = () => {
  const { user } = useAuth();
  const [hasAbsen, setHasAbsen] = useState(false);
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const handleAbsen = () => {
    setHasAbsen(true);
    // In real app, save to Supabase
  };

  return (
    <div className="max-w-4xl mx-auto py-10 space-y-10">
      <div className="text-center">
        <h1 className="text-4xl font-black text-gray-900 tracking-tighter mb-2 uppercase">ABSENSI MANDIRI</h1>
        <p className="text-gray-500 font-medium">Khusus Guru dan Tenaga Kependidikan SMK Prima Unggul</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Left: Clock & Action */}
        <div className="bg-white p-10 rounded-[3rem] shadow-xl border border-gray-100 flex flex-col items-center justify-center text-center">
          <div className="w-20 h-20 bg-red-50 rounded-3xl flex items-center justify-center text-red-600 mb-6">
            <Clock size={40} />
          </div>
          <p className="text-sm font-black text-gray-400 uppercase tracking-widest mb-2">Waktu Lokal</p>
          <h2 className="text-6xl font-black text-gray-900 font-mono tracking-tighter mb-4">
            {time.getHours().toString().padStart(2, '0')}:{time.getMinutes().toString().padStart(2, '0')}
            <span className="text-3xl text-gray-300">:{time.getSeconds().toString().padStart(2, '0')}</span>
          </h2>
          <p className="text-gray-500 font-bold flex items-center gap-2 mb-10">
            <Calendar size={18} /> {time.toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long' })}
          </p>

          {!hasAbsen ? (
            <button 
              onClick={handleAbsen}
              className="w-full bg-red-600 text-white font-black py-5 rounded-2xl shadow-xl shadow-red-200 hover:bg-red-700 hover:scale-[1.02] transition-all text-xl"
            >
              KONFIRMASI KEHADIRAN
            </button>
          ) : (
            <div className="w-full bg-green-50 border-2 border-green-500 p-6 rounded-2xl flex items-center justify-center gap-4 text-green-600 font-black">
              <CheckCircle2 size={32} />
              <div>
                <p className="text-lg uppercase leading-none">BERHASIL ABSEN</p>
                <p className="text-xs opacity-75">Tercatat pada {time.toLocaleTimeString()}</p>
              </div>
            </div>
          )}
        </div>

        {/* Right: Info & Stats */}
        <div className="space-y-6">
          <div className="bg-gray-900 text-white p-8 rounded-[3rem] relative overflow-hidden shadow-2xl">
            <h3 className="text-xs font-black text-red-400 uppercase tracking-widest mb-6">Informasi Lokasi</h3>
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center">
                <MapPin size={24} className="text-red-500" />
              </div>
              <div>
                <p className="font-bold text-lg leading-tight">SMK Prima Unggul</p>
                <p className="text-sm text-gray-400">Jl. Prima No. 1, Kota Tangerang Selatan</p>
              </div>
            </div>
            <div className="mt-8 p-4 bg-white/5 rounded-2xl border border-white/10">
              <p className="text-[10px] font-black text-gray-500 uppercase mb-2">Status Koordinat</p>
              <p className="text-green-500 font-bold flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" /> Di Dalam Radius
              </p>
            </div>
          </div>

          <div className="bg-white p-8 rounded-[3rem] shadow-sm border border-gray-100">
            <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-6 border-b border-gray-50 pb-4">Riwayat 7 Hari Terakhir</h3>
            <div className="space-y-4">
              {[1, 2, 3, 4, 5].map(i => (
                <div key={i} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full" />
                    <span className="text-sm font-bold text-gray-700">Senin, {20 + i} April</span>
                  </div>
                  <span className="text-xs font-black text-gray-400">07:1{i} WIB</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
