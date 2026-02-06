import React, { useState } from 'react';
import LandingPage from './components/LandingPage'; // Import the new full page
import AdminDashboard from './components/AdminDashboard';
import { RefreshCcw } from 'lucide-react';

function App() {
  const [isAdminView, setIsAdminView] = useState(false);

  return (
    <div className="relative">
      
      {/* TOGGLE: Show Full Landing Page vs Admin Dashboard */}
      {isAdminView ? <AdminDashboard /> : <LandingPage />}

      {/* Floating Demo Toggle */}
      <button 
        onClick={() => setIsAdminView(!isAdminView)}
        className="fixed bottom-6 right-6 z-50 bg-grace-navy text-white p-4 rounded-full shadow-2xl hover:bg-grace-gold transition-colors group"
      >
        <RefreshCcw size={24} className={`transition-transform duration-500 ${isAdminView ? 'rotate-180' : ''}`} />
        <span className="absolute right-full mr-4 top-1/2 -translate-y-1/2 bg-black/80 text-white text-xs px-3 py-1 rounded opacity-0 group-hover:opacity-100 whitespace-nowrap pointer-events-none transition-opacity">
          Switch to {isAdminView ? 'Client' : 'Admin'} View
        </span>
      </button>

    </div>
  );
}

export default App;