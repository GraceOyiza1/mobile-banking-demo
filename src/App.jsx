import React, { useState } from 'react';
import Dashboard from './components/Dashboard';
import Receipt from './components/Receipt';

export default function App() {
  const [currentView, setCurrentView] = useState('dashboard');

  return (
    <div className="min-h-screen bg-zinc-950 py-8 px-4 flex flex-col items-center space-y-6">

      {/* Dev Switcher View Bar for the Interviewer */}
      <div className="bg-zinc-900 p-1.5 rounded-xl border border-zinc-800 flex gap-2 shadow-xl z-50">
        <button
          onClick={() => setCurrentView('dashboard')}
          className={`px-4 py-2 text-xs font-bold rounded-lg transition-all ${currentView === 'dashboard' ? 'bg-red-600 text-white shadow' : 'text-zinc-400 hover:text-white'
            }`}
        >
          View 1: Banking Dashboard
        </button>
        <button
          onClick={() => setCurrentView('receipt')}
          className={`px-4 py-2 text-xs font-bold rounded-lg transition-all ${currentView === 'receipt' ? 'bg-red-600 text-white shadow' : 'text-zinc-400 hover:text-white'
            }`}
        >
          View 2: Transaction Receipt
        </button>
      </div>

      {/* Mobile Frame Container */}
      <div className="w-full max-w-md bg-white rounded-[2.5rem] shadow-2xl overflow-hidden border border-zinc-800">
        {currentView === 'dashboard' ? <Dashboard /> : <Receipt />}
      </div>
    </div>
  );
}