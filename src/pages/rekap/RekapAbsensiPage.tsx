import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ClipboardList, Filter, Download, User as UserIcon, Calendar } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { cn } from '../../lib/utils';

export const RekapAbsensiPage: React.FC = () => {
  const { user } = useAuth();
  const [tab, setTab] = useState<'karyawan' | 'siswa'>('siswa');

  const rekapData = [
    { id: '1', nama: 'Adhania Adha', role: 'Siswa', tanggal: '29/04/2026', status: 'Hadir', waktu: '07:15' },
    { id: '2', nama: 'Budi Santoso', role: 'Siswa', tanggal: '29/04/2026', status: 'Hadir', waktu: '07:20' },
    { id: '3', nama: 'Guru Penguji', role: 'Guru', tanggal: '29/04/2026', status: 'Hadir', waktu: '06:55' },
  ];

  const filtered = rekapData.filter(d => 
    tab === 'siswa' ? d.role === 'Siswa' : d.role !== 'Siswa'
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h1 className="text-4xl font-black text-gray-900 tracking-tighter mb-2 uppercase">REKAP ABSENSI</h1>
          <p className="text-gray-500 font-medium">Laporan kehadiran harian SMK Prima Unggul</p>
        </div>
        <button className="bg-gray-900 text-white px-8 py-4 rounded-2xl font-black shadow-xl hover:bg-black transition-all flex items-center gap-2 group">
          <Download size={20} />
          EXPORT DATA
        </button>
      </div>

      <div className="bg-white rounded-[3rem] shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-4 bg-gray-50 border-b border-gray-100 flex gap-2">
          <button 
            onClick={() => setTab('siswa')}
            className={cn(
              "flex-1 py-4 rounded-2xl font-black text-sm transition-all",
              tab === 'siswa' ? "bg-white text-red-600 shadow-sm" : "text-gray-400 hover:text-gray-600"
            )}
          >
            ABSENSI SISWA
          </button>
          <button 
            onClick={() => setTab('karyawan')}
            className={cn(
              "flex-1 py-4 rounded-2xl font-black text-sm transition-all",
              tab === 'karyawan' ? "bg-white text-red-600 shadow-sm" : "text-gray-400 hover:text-gray-600"
            )}
          >
            ABSENSI KARYAWAN
          </button>
        </div>

        <div className="p-8 border-b border-gray-100 flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input 
              type="date"
              className="w-full pl-12 pr-6 py-4 bg-gray-50 rounded-2xl border-2 border-transparent focus:border-red-500/20 outline-none transition-all font-bold text-gray-900"
            />
          </div>
          <div className="flex gap-2">
            <button className="flex items-center gap-2 px-6 py-4 bg-gray-100 rounded-2xl font-black text-gray-600 text-xs uppercase transition-colors hover:bg-gray-200">
              <Filter size={18} /> FILTER ADVANCED
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                <th className="px-8 py-6 text-[10px] font-black text-gray-400 uppercase tracking-widest">Nama Lengkap</th>
                <th className="px-8 py-6 text-[10px] font-black text-gray-400 uppercase tracking-widest text-center">Tanggal</th>
                <th className="px-8 py-6 text-[10px] font-black text-gray-400 uppercase tracking-widest text-center">Waktu</th>
                <th className="px-8 py-6 text-[10px] font-black text-gray-400 uppercase tracking-widest text-center">Status</th>
                <th className="px-8 py-6 text-[10px] font-black text-gray-400 uppercase tracking-widest text-right">Keterangan</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((d) => (
                <tr key={d.id} className="border-b border-gray-50 hover:bg-red-50/10 transition-colors">
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center text-gray-400">
                        <UserIcon size={20} />
                      </div>
                      <div>
                        <p className="font-bold text-gray-900">{d.nama}</p>
                        <p className="text-[10px] text-gray-400 font-bold uppercase">{d.role}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6 text-center font-bold text-gray-600 text-sm">{d.tanggal}</td>
                  <td className="px-8 py-6 text-center font-mono font-bold text-gray-900">{d.waktu}</td>
                  <td className="px-8 py-6 text-center">
                    <span className="bg-green-100 text-green-600 px-3 py-1 rounded-full text-[10px] font-black uppercase">
                      {d.status}
                    </span>
                  </td>
                  <td className="px-8 py-6 text-right text-xs text-gray-400 font-medium italic">
                    Lokasi: SMK Prima Unggul (Verified)
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
