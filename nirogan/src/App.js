import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import './index.css';

import LoginScreen from './pages/LoginScreen';
import AbhaLinkScreen from './pages/AbhaLinkScreen';
import HomeScreen from './pages/HomeScreen';
import SymptomsScreen from './pages/SymptomsScreen';
import CameraScanScreen from './pages/CameraScanScreen';
import ProcessingScreen from './pages/ProcessingScreen';
import ResultsScreen from './pages/ResultsScreen';
import VitalsHistoryScreen from './pages/VitalsHistoryScreen';
import ProfileScreen from './pages/ProfileScreen';
import AppointmentsScreen from './pages/AppointmentsScreen';
import BottomNav from './components/BottomNav';

export default function App() {
  return (
    <BrowserRouter>
      <div className="app-container">
        <Routes>
          <Route path="/" element={<LoginScreen />} />
          <Route path="/abha-link" element={<AbhaLinkScreen />} />
          <Route path="/home" element={<HomeScreen />} />
          <Route path="/symptoms" element={<SymptomsScreen />} />
          <Route path="/scan" element={<CameraScanScreen />} />
          <Route path="/processing" element={<ProcessingScreen />} />
          <Route path="/results" element={<ResultsScreen />} />
          <Route path="/vitals-history" element={<VitalsHistoryScreen />} />
          <Route path="/appointments" element={<AppointmentsScreen />} />
          <Route path="/profile" element={<ProfileScreen />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <BottomNav />
      </div>
    </BrowserRouter>
  );
}
