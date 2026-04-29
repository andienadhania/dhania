import React, { useState } from 'react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Lock, User as UserIcon, GraduationCap, Briefcase, ShieldCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Role } from '../types';
import { cn } from '../lib/utils';

export const LoginPage: React.FC = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<Role>('siswa');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsSubmitting(true);
    try {
      await login(username, password, role);
      navigate('/app/dashboard');
    } catch (err: any) {
      setError(err.message || 'Login gagal');
    } finally {
      setIsSubmitting(false);
    }
  };

  const roles = [
    { id: 'siswa', label: 'Siswa', icon: GraduationCap, desc: 'Akses Ujian & Bio' },
    { id: 'guru', label: 'Guru', icon: Briefcase, desc: 'Monitor & Absensi' },
    { id: 'admin', label: 'Admin', icon: ShieldCheck, desc: 'Full System Access' },
    { id: 'staf', label: 'Staf TU', icon: ShieldCheck, desc: 'Absensi Mandiri' },
  ];

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-6 relative overflow-hidden">
      {/* Background 3D blobs */}
      <div className="absolute top-0 left-0 w-full h-full -z-10 opacity-10">
        <motion.div 
          animate={{ x: [0, 100, 0], y: [0, 50, 0] }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute top-20 left-20 w-96 h-96 bg-red-400 rounded-full blur-[100px]"
        />
        <motion.div 
          animate={{ x: [0, -100, 0], y: [0, -50, 0] }}
          transition={{ duration: 15, repeat: Infinity }}
          className="absolute bottom-20 right-20 w-96 h-96 bg-red-200 rounded-full blur-[100px]"
        />
      </div>

      <div className="w-full max-w-5xl flex flex-col md:flex-row bg-white rounded-[3rem] shadow-2xl overflow-hidden border border-gray-100 min-h-[700px] perspective-1000">
        {/* Left Side: Branding */}
        <div className="flex-1 bg-red-600 p-12 text-white flex flex-col justify-between relative overflow-hidden">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="z-10"
          >
            <button 
              onClick={() => navigate('/')}
              className="group flex items-center gap-2 font-bold mb-12 hover:translate-x-[-4px] transition-transform"
            >
              <ArrowLeft size={20} />
              Kembali ke Lobby
            </button>
            <div className="flex items-center gap-4 mb-8">
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-red-600 font-black text-4xl shadow-xl">P</div>
              <h1 className="text-4xl font-black tracking-tighter leading-none">
                PRIMA <br /> UNGGUL
              </h1>
            </div>
            <h2 className="text-5xl font-black leading-tight mb-6 mt-12 tracking-tighter">
              MASUK <br /> APLIKASI
            </h2>
            <p className="text-red-100 text-lg max-w-xs font-medium leading-relaxed opacity-80">
              Silahkan login dengan kredensial yang telah diberikan oleh pihak sekolah.
            </p>
          </motion.div>

          <div className="text-sm font-bold text-red-200 z-10">
            © 2026 SMK PRIMA UNGGUL. Kota Tangerang Selatan.
          </div>

          {/* Decorative 3D elements in side pane */}
          <div className="absolute top-1/2 right-[-100px] w-96 h-96 border-[40px] border-white/10 rounded-full" />
        </div>

        {/* Right Side: Form */}
        <div className="flex-1 p-12 md:p-16 flex flex-col justify-center bg-white preserve-3d">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="w-full max-w-sm mx-auto"
          >
            <div className="mb-10">
              <h3 className="text-2xl font-black text-gray-900 mb-2">SELAMAT DATANG</h3>
              <p className="text-gray-500 font-semibold uppercase text-xs tracking-widest">Portal Akademik Terpadu</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-6">
              {/* Role Selection */}
              <div className="grid grid-cols-2 gap-3 mb-8">
                {roles.map((r) => (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => setRole(r.id as Role)}
                    className={cn(
                      "p-4 rounded-2xl border-2 flex flex-col items-center text-center transition-all duration-300",
                      role === r.id 
                        ? "bg-red-50 border-red-500 shadow-lg shadow-red-100 scale-[1.02]" 
                        : "bg-white border-gray-100 hover:border-gray-200"
                    )}
                  >
                    <r.icon size={24} className={role === r.id ? "text-red-600" : "text-gray-400"} />
                    <span className={cn(
                      "text-xs font-black mt-2 uppercase transition-colors",
                      role === r.id ? "text-red-700" : "text-gray-500"
                    )}>{r.label}</span>
                  </button>
                ))}
              </div>

              <div>
                <label className="text-xs font-black text-gray-400 uppercase tracking-widest pl-1 mb-2 block">Username / NISN</label>
                <div className="relative group">
                  <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-red-500 transition-colors" size={20} />
                  <input
                    type="text"
                    required
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 bg-gray-50 border-2 border-transparent focus:border-red-500/30 focus:bg-white rounded-2xl outline-none transition-all font-semibold text-gray-900 shadow-inner"
                    placeholder="Masukkan username"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-black text-gray-400 uppercase tracking-widest pl-1 mb-2 block">Password</label>
                <div className="relative group">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-red-500 transition-colors" size={20} />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 bg-gray-50 border-2 border-transparent focus:border-red-500/30 focus:bg-white rounded-2xl outline-none transition-all font-semibold text-gray-900 shadow-inner"
                    placeholder="••••••••"
                  />
                </div>
              </div>

              {error && (
                <motion.div 
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="p-4 bg-red-50 text-red-600 rounded-2xl text-sm font-bold border border-red-100"
                >
                  {error}
                </motion.div>
              )}

              <button
                disabled={isSubmitting}
                type="submit"
                className="w-full bg-red-600 hover:bg-red-700 text-white font-black py-4 rounded-2xl shadow-xl shadow-red-200 transition-all hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-2 group disabled:opacity-50"
              >
                {isSubmitting ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    LOG IN
                    <ArrowLeft size={20} className="rotate-180 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
};
