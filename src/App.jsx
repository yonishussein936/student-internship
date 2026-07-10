import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ToastProvider } from './context/ToastContext';
import CompanyDashboard from './pages/CompanyDashboard/CompanyDashboard';
import Internships from './pages/Internships/Internships';
import Applications from './pages/Applications/Applications';
import Attendance from './pages/Attendance/Attendance';
import Evaluations from './pages/Evaluations/Evaluations';
import Reports from './pages/Reports/Reports';
import Settings from './pages/Settings/Settings';

export default function App() {
  return (
    <ToastProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<CompanyDashboard />} />
          <Route path="/internships" element={<Internships />} />
          <Route path="/applications" element={<Applications />} />
          <Route path="/attendance" element={<Attendance />} />
          <Route path="/evaluations" element={<Evaluations />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </BrowserRouter>
    </ToastProvider>
  );
}
