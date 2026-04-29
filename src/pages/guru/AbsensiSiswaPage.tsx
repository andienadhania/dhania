import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Users, CheckCircle, XCircle, Clock, MapPin, Search } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { cn } from '../../lib/utils';

export const AbsensiSiswaPage: React.FC = () => {
  const { user } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  
  // Initial Mock Data
  const [siswas, setSiswas] = useState([
    { id: '1', nis: '12001', nama: 'Adhania Adha', kelas: 'XII', status: 'hadir' },
    { id: '2', nis: '12002', nama: 'Budi Santoso', kelas: 'XII', status: '' },
    { id: '3', nis: '12003', nama: 'Citra Dewi', kelas: 'XI', status: '' },
    { id: '4', nis: '12004', nama: 'Dedi Kurniawan', kelas: 'XI', status: '' },
  ]);

  const setStatus = (id: string, status: string) => {
    setSiswas(prev => prev.map(s => s.id === id ? { ...s, status } : s));
  };

  const filtered = siswas.filter(s => 
    s.nama.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h1 className="text-4xl font-black text-gray-900 tracking-tighter mb-2 uppercase">ABSENSI SISWA</h1>
          <p className="text-gray-500 font-medium">Pengisian kehadiran harian oleh {user?.nama}</p>
        </div>
        <div className="bg-white px-6 py-4 rounded-[2rem] shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="text-right">
            <p className="text-xs font-black text-gray-400 uppercase leading-none">Status Sesi</p>
            <p className="text-lg font-black text-green-600 uppercase">AKTIF</p>
          </div>
          <div className="w-10 h-10 bg-green-50 rounded-xl flex items-center justify-center text-green-600">
            <CheckCircle size={24} />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-[3rem] shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-8 border-b border-gray-100 flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input 
              type="text"
              placeholder="Cari nama siswa..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-6 py-4 bg-gray-50 rounded-2xl border-2 border-transparent focus:border-red-500/20 focus:bg-white outline-none transition-all font-bold text-gray-900"
            />
          </div>
          <button className="bg-red-600 text-white px-10 py-4 rounded-2xl font-black shadow-xl shadow-red-100 hover:bg-red-700 transition-all">
            SIMPAN REKAP HARI INI
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-8">
          {filtered.map((s) => (
            <motion.div
              layout
              key={s.id}
              className={cn(
                "p-6 rounded-[2rem] border-2 transition-all flex items-center justify-between",
                s.status === 'hadir' ? "border-green-500 bg-green-50/30" : 
                s.status === 'izin' ? "border-blue-500 bg-blue-50/30" :
                s.status === 'sakit' ? "border-yellow-500 bg-yellow-50/30" :
                s.status === 'alpha' ? "border-red-500 bg-red-50/30" : "border-gray-100 bg-white"
              )}
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center font-black text-xs text-gray-400">
                  {s.nis.slice(-2)}
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 leading-tight">{s.nama}</h4>
                  <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">{s.kelas} • NIS {s.nis}</p>
                </div>
              </div>

              <div className="flex gap-2">
                {[
                  { label: 'H', id: 'hadir', color: 'bg-green-600' },
                  { label: 'I', id: 'izin', color: 'bg-blue-600' },
                  { label: 'S', id: 'sakit', color: 'bg-yellow-600' },
                  { label: 'A', id: 'alpha', color: 'bg-red-600' },
                ].map(b => (
                  <button
                    key={b.id}
                    onClick={() => setStatus(s.id, b.id)}
                    className={cn(
                      "w-10 h-10 rounded-xl font-black text-xs transition-all flex items-center justify-center",
                      s.status === b.id 
                        ? `${b.color} text-white scale-110 shadow-lg` 
                        : "bg-gray-100 text-gray-400 hover:bg-gray-200"
                    )}
                  >
                    {b.label}
                  </button>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
