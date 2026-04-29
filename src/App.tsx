/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { AppLayout } from './components/AppLayout';
import { LandingPage } from './pages/LandingPage';
import { LoginPage } from './pages/LoginPage';
import { Dashboard } from './pages/Dashboard';
import { ExamPage } from './pages/student/ExamPage';
import { SiswaDataPage } from './pages/admin/SiswaDataPage';
import { AbsensiSiswaPage } from './pages/guru/AbsensiSiswaPage';
import { AbsensiMandiriPage } from './pages/absensi/AbsensiMandiriPage';
import { RekapAbsensiPage } from './pages/rekap/RekapAbsensiPage';
import { UserManagementPage } from './pages/admin/UserManagementPage';

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />

          {/* Protected App Routes */}
          <Route path="/app" element={<AppLayout />}>
            <Route index element={<Navigate to="/app/dashboard" replace />} />
            <Route path="dashboard" element={<Dashboard />} />
            
            {/* Student Routes */}
            <Route path="ujian" element={<ExamPage />} />

            {/* Attendance Routes */}
            <Route path="absensi-mandiri" element={<AbsensiMandiriPage />} />
            <Route path="absensi-siswa" element={<AbsensiSiswaPage />} />
            <Route path="rekap" element={<RekapAbsensiPage />} />
            <Route path="data-siswa" element={<SiswaDataPage />} />
            <Route path="user-management" element={<UserManagementPage />} />
            
            {/* Fallback for other routes */}
            <Route path="*" element={<div className="p-20 text-center font-black text-4xl text-gray-200">MENU SEDANG DIKEMBANGKAN</div>} />
          </Route>

          {/* Catch all */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}
