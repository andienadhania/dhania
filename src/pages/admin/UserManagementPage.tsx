import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Settings, Shield, Edit, Trash2, Plus, Search, UserCheck } from 'lucide-react';
import { Role } from '../../types';
import { cn } from '../../lib/utils';

export const UserManagementPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const users = [
    { id: '1', nama: 'Administrator', username: 'admin', role: 'admin' as Role, email: 'admin@pu.sch.id' },
    { id: '2', nama: 'Guru Penguji', username: 'guru', role: 'guru' as Role, email: 'guru@pu.sch.id' },
    { id: '3', nama: 'Staf TU', username: 'staf', role: 'staf' as Role, email: 'staf@pu.sch.id' },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h1 className="text-4xl font-black text-gray-900 tracking-tighter mb-2 uppercase">USER MANAGEMENT</h1>
          <p className="text-gray-500 font-medium">Sinkronisasi data dengan Supabase Auth</p>
        </div>
        <button className="bg-red-600 text-white px-8 py-4 rounded-2xl font-black shadow-xl shadow-red-100 hover:bg-red-700 transition-all flex items-center gap-2">
          <Plus size={20} />
          TAMBAH USER BARU
        </button>
      </div>

      <div className="bg-white rounded-[3rem] shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-8 border-b border-gray-100">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input 
              type="text"
              placeholder="Cari user berdasarkan nama atau email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-6 py-4 bg-gray-50 rounded-2xl border-2 border-transparent focus:border-red-500/20 outline-none transition-all font-bold"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-8">
          {users.map((u) => (
            <motion.div
              layout
              key={u.id}
              className="p-6 bg-gray-50 rounded-[2.5rem] border-2 border-transparent hover:border-red-200 transition-all group"
            >
              <div className="flex justify-between items-start mb-6">
                 <div className="w-14 h-14 bg-white rounded-2xl shadow-sm flex items-center justify-center text-red-600 group-hover:scale-110 transition-transform">
                   {u.role === 'admin' ? <Shield size={28} /> : <UserCheck size={28} />}
                 </div>
                 <div className="flex gap-2">
                   <button className="p-2 bg-white text-gray-400 hover:text-blue-600 rounded-lg shadow-sm transition-colors">
                     <Edit size={16} />
                   </button>
                   <button className="p-2 bg-white text-gray-400 hover:text-red-600 rounded-lg shadow-sm transition-colors">
                     <Trash2 size={16} />
                   </button>
                 </div>
              </div>
              <h4 className="text-xl font-black text-gray-900 tracking-tight mb-1">{u.nama}</h4>
              <p className="text-xs font-bold text-gray-400 uppercase mb-4 tracking-widest">{u.username}</p>
              
              <div className="bg-white p-4 rounded-2xl border border-gray-100">
                <span className={cn(
                  "px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter",
                  u.role === 'admin' ? "bg-red-600 text-white" : "bg-blue-100 text-blue-600"
                )}>
                  ROLE: {u.role}
                </span>
                <p className="mt-3 text-xs font-medium text-gray-500 truncate">{u.email}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
