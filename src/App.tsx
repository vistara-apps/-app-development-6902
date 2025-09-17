import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { AppProvider } from '@/contexts/AppContext';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Dashboard } from '@/pages/Dashboard';
import { Monitors } from '@/pages/Monitors';
import { Alerts } from '@/pages/Alerts';
import { Settings } from '@/pages/Settings';

function App() {
  return (
    <AppProvider>
      <DashboardLayout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/monitors" element={<Monitors />} />
          <Route path="/alerts" element={<Alerts />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </DashboardLayout>
    </AppProvider>
  );
}

export default App;