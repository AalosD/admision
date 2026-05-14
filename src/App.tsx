/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import Sidebar from './components/Sidebar';
import AdmissionNotice from './components/AdmissionNotice';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import AddTicket from './components/AddTicket';
import UploadPhoto from './components/UploadPhoto';

export type ViewType = 'notice' | 'login' | 'inicio' | 'dashboard' | 'addTicket' | 'uploadPhoto';

export default function App() {
  const [currentView, setCurrentView] = useState<ViewType>('notice');
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleViewChange = (view: ViewType) => {
    // If they click 'login' but are already logged in, show dashboard
    if (view === 'login' && isLoggedIn) {
      setCurrentView('dashboard');
    } else {
      setCurrentView(view);
    }
  };

  const handleLogin = () => {
    setIsLoggedIn(true);
    setCurrentView('dashboard');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentView('notice');
  };

  return (
    <div className="flex flex-col h-screen bg-[#F0F2F5] overflow-hidden">
      {/* Global Top Bar */}
      <div className="h-12 bg-[#2D3958] w-full flex items-center px-4 shrink-0 shadow-md z-50">
        <span className="text-white font-bold tracking-wider text-sm">SIPD</span>
      </div>
      
      <div className="flex flex-1 overflow-hidden">
        <Sidebar 
          activeView={currentView} 
          onViewChange={handleViewChange} 
          onLogout={handleLogout}
        />
        <main className="flex-1 overflow-y-auto">
          {currentView === 'notice' && (
            <AdmissionNotice onActionClick={() => handleViewChange('login')} />
          )}
          {currentView === 'inicio' && (
            <AdmissionNotice onActionClick={() => handleViewChange('login')} />
          )}
          {currentView === 'login' && (
            <Login onContinue={handleLogin} />
          )}
          {currentView === 'dashboard' && (
            <Dashboard 
              onAddTicket={() => handleViewChange('addTicket')} 
              onUploadPhoto={() => handleViewChange('uploadPhoto')}
            />
          )}
          {currentView === 'addTicket' && (
            <AddTicket 
              onBack={() => handleViewChange('dashboard')} 
              onAddTicket={() => handleViewChange('addTicket')} 
              onUploadPhoto={() => handleViewChange('uploadPhoto')}
            />
          )}
          {currentView === 'uploadPhoto' && (
            <UploadPhoto 
              onBack={() => handleViewChange('dashboard')} 
              onAddTicket={() => handleViewChange('addTicket')} 
              onUploadPhoto={() => handleViewChange('uploadPhoto')}
            />
          )}
        </main>
      </div>
    </div>
  );
}


