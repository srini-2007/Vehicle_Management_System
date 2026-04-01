import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar.jsx';
import TopBar from './components/TopBar.jsx';
import NotificationCenter from './components/NotificationCenter.jsx';
import CrashAlertModal from './components/CrashAlertModal.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Media from './pages/Media.jsx';
import Apps from './pages/Apps.jsx';
import Connectivity from './pages/Connectivity.jsx';
import Gps from './pages/Gps.jsx';
import Vehicle from './pages/Vehicle.jsx';
import Alerts from './pages/Alerts.jsx';

export default function App() {
  return (
    <div className="app-shell">
      <Sidebar />
      <div className="app-main">
        <TopBar />
        <div className="app-content">
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/media" element={<Media />} />
            <Route path="/apps" element={<Apps />} />
            <Route path="/connectivity" element={<Connectivity />} />
            <Route path="/gps" element={<Gps />} />
            <Route path="/vehicle" element={<Vehicle />} />
            <Route path="/alerts" element={<Alerts />} />
          </Routes>
        </div>
      </div>
      <NotificationCenter />
      <CrashAlertModal />
    </div>
  );
}
