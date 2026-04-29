import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  UserCheck, 
  Users, 
  ClipboardList, 
  Settings, 
  LogOut, 
  BookOpen,
  GraduationCap
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { cn } from '../lib/utils';

export const Sidebar: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navItems = [
    { name: 'Dashboard', icon: LayoutDashboard, path: '/app/dashboard', roles: ['admin', 'guru', 'staf', 'siswa'] },
    { name: 'Absensi Mandiri', icon: UserCheck, path: '/app/absensi-mandiri', roles: ['admin', 'guru', 'staf'] },
    { name: 'Absensi Siswa', icon: Users, path: '/app/absensi-siswa', roles: ['admin', 'guru'] },
    { name: 'Ujian Online', icon: BookOpen, path: '/app/ujian', roles: ['siswa'] },
    { name: 'Rekap Absensi', icon: ClipboardList, path: '/app/rekap', roles: ['admin', 'guru'] },
    { name: 'Data Siswa', icon: GraduationCap, path: '/app/data-siswa', roles: ['admin'] },
    { name: 'User Management', icon: Settings, path: '/app/user-management', roles: ['admin'] },
  ];

  const filteredItems = navItems.filter(item => item.roles.includes(user?.role || ''));

  return (
    <div className="w-64 bg-white border-r border-gray-200 flex flex-col h-screen fixed left-0 top-0 z-20">
      <div className="p-6 border-b border-gray-100">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-red-600 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-red-200">
            P
          </div>
          <div>
            <h1 className="font-black text-gray-900 leading-none">PRIMA</h1>
            <p className="text-[10px] text-red-600 font-bold tracking-widest uppercase">UNGGUL</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto p-4 space-y-2 mt-4">
        {filteredItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => cn(
              "flex items-center gap-3 px-4 py-3 rounded-2xl transition-all duration-200 group",
              isActive 
                ? "bg-red-50 text-red-600 shadow-sm" 
                : "text-gray-500 hover:bg-gray-50 hover:text-gray-900"
            )}
          >
            <item.icon size={20} className={cn(
              "transition-transform group-hover:scale-110",
              "group-[.active]:text-red-600"
            )} />
            <span className="font-semibold text-sm">{item.name}</span>
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-gray-100">
        <div className="p-4 bg-gray-50 rounded-2xl mb-4">
          <p className="text-xs text-gray-400 font-medium">Account</p>
          <p className="font-bold text-sm text-gray-900 truncate">{user?.nama}</p>
          <p className="text-[10px] text-red-500 font-black uppercase">{user?.role}</p>
        </div>
        <button
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-2 px-4 py-3 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-2xl transition-all font-bold text-sm"
        >
          <LogOut size={18} />
          Keluar Aplikasi
        </button>
      </div>
    </div>
  );
};
