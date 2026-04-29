import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Users, Search, Plus, Edit2, Trash2, GraduationCap } from 'lucide-react';
import { Siswa } from '../../types';
import { cn } from '../../lib/utils';

export const SiswaDataPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  
  // Initial Mock Data
  const [siswas] = useState<Siswa[]>([
    { id: '1', nis: '12001', nama: 'Adhania Adha', kelas: 'XII', jurusan: 'TKJ' },
    { id: '2', nis: '12002', nama: 'Budi Santoso', kelas: 'XII', jurusan: 'DKV' },
    { id: '3', nis: '12003', nama: 'Citra Dewi', kelas: 'XI', jurusan: 'AK' },
    { id: '4', nis: '12004', nama: 'Dedi Kurniawan', kelas: 'XI', jurusan: 'MPLB' },
    { id: '5', nis: '12005', nama: 'Eka Putri', kelas: 'X', jurusan: 'BD' },
    { id: '6', nis: '12006', nama: 'Fajar Ramadhan', kelas: 'X', jurusan: 'BC' },
  ]);

  const filtered = siswas.filter(s => 
    s.nama.toLowerCase().includes(searchTerm.toLowerCase()) || 
    s.nis.includes(searchTerm)
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h1 className="text-4xl font-black text-gray-900 tracking-tighter mb-2 uppercase">DATA SISWA</h1>
          <p className="text-gray-500 font-medium">Kelola data peserta didik SMK Prima Unggul</p>
        </div>
        <button className="bg-red-600 text-white px-8 py-4 rounded-2xl font-black shadow-xl shadow-red-100 hover:bg-red-700 transition-all flex items-center gap-2 group">
          <Plus size={20} />
          TAMBAH SISWA
        </button>
      </div>

      <div className="bg-white rounded-[3rem] shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-8 border-b border-gray-100 flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input 
              type="text"
              placeholder="Cari berdasarkan nama atau NIS..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-6 py-4 bg-gray-50 rounded-2xl border-2 border-transparent focus:border-red-500/20 focus:bg-white outline-none transition-all font-bold text-gray-900"
            />
          </div>
          <div className="flex gap-2">
            <select className="bg-gray-50 px-6 py-4 rounded-2xl border-2 border-transparent font-black text-gray-600 uppercase text-xs tracking-tight outline-none focus:border-red-500/20">
              <option>Semua Jurusan</option>
              <option>TKJ</option>
              <option>DKV</option>
              <option>AK</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                <th className="px-8 py-6 text-[10px] font-black text-gray-400 uppercase tracking-widest">Informasi Siswa</th>
                <th className="px-8 py-6 text-[10px] font-black text-gray-400 uppercase tracking-widest text-center">NIS</th>
                <th className="px-8 py-6 text-[10px] font-black text-gray-400 uppercase tracking-widest text-center">Kelas</th>
                <th className="px-8 py-6 text-[10px] font-black text-gray-400 uppercase tracking-widest text-center">Jurusan</th>
                <th className="px-8 py-6 text-[10px] font-black text-gray-400 uppercase tracking-widest text-right">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((s) => (
                <tr key={s.id} className="border-b border-gray-50 hover:bg-red-50/10 transition-colors">
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center text-gray-400">
                        <GraduationCap size={24} />
                      </div>
                      <span className="font-bold text-gray-900">{s.nama}</span>
                    </div>
                  </td>
                  <td className="px-8 py-6 text-center">
                    <span className="font-mono font-bold text-gray-600 px-3 py-1 bg-gray-100 rounded-lg text-sm">{s.nis}</span>
                  </td>
                  <td className="px-8 py-6 text-center">
                    <span className="font-black text-gray-700 text-sm">{s.kelas}</span>
                  </td>
                  <td className="px-8 py-6 text-center">
                    <span className="bg-red-100 text-red-600 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tight">
                      {s.jurusan}
                    </span>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex justify-end gap-2">
                      <button className="p-3 bg-blue-50 text-blue-600 rounded-xl hover:bg-blue-100 transition-colors">
                        <Edit2 size={18} />
                      </button>
                      <button className="p-3 bg-red-50 text-red-600 rounded-xl hover:bg-red-100 transition-colors">
                        <Trash2 size={18} />
                      </button>
                    </div>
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
