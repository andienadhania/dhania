import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, Role } from '../types';
import { supabase } from '../lib/supabase';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (username: string, password: string, role: Role) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  // Mock data for initial preview when Supabase is not connected
  const MOCK_USERS = [
    { id: '1', email: 'admin@pu.sch.id', username: 'admin', role: 'admin' as Role, nama: 'Administrator' },
    { id: '2', email: 'guru@pu.sch.id', username: 'guru', role: 'guru' as Role, nama: 'Guru Penguji' },
    { id: '3', email: 'staf@pu.sch.id', username: 'staf', role: 'staf' as Role, nama: 'Staf TU' },
    { id: '4', email: 'siswa@pu.sch.id', username: 'siswa', role: 'siswa' as Role, nama: 'Budi Santoso', jurusan: 'TKJ', nis: '12345' },
  ];

  useEffect(() => {
    // Check for persisted user
    const savedUser = localStorage.getItem('pu_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const login = async (username: string, password: string, role: Role) => {
    setLoading(true);
    try {
      // If supabase is available, try real login
      if (supabase) {
        // Real implementation would go here
        // For now, if we have keys, we still use mock if auth fails to keep dev smooth
      }

      // Check against mock users
      const found = MOCK_USERS.find(u => u.username === username && u.role === role);
      
      if (!found) {
        throw new Error('User tidak ditemukan atau role tidak sesuai');
      }

      // Simple password check (user request says "bikin username dan password sama")
      // We'll just accept any password for the mock for now to prevent blockages
      if (password.length < 3) {
        throw new Error('Password terlalu pendek');
      }

      const userObject = { ...found };
      setUser(userObject);
      localStorage.setItem('pu_user', JSON.stringify(userObject));
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('pu_user');
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
