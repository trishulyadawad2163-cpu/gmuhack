import React from 'react';
import { AppState } from '../types';

interface HeaderProps {
  setAppState: (state: AppState) => void;
  currentState: AppState;
}

const Header: React.FC<HeaderProps> = ({ setAppState, currentState }) => {
  return (
    <header className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div 
            className="flex-shrink-0 flex items-center cursor-pointer gap-2" 
            onClick={() => setAppState(AppState.HOME)}
          >
            <svg className="h-8 w-8 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <span className="font-bold text-xl tracking-tight text-slate-900">
              LungScan <span className="text-blue-600">AI</span>
            </span>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex space-x-8">
            <button 
              onClick={() => setAppState(AppState.HOME)}
              className={`${currentState === AppState.HOME ? 'text-blue-600 font-semibold' : 'text-slate-600 hover:text-blue-500'} transition-colors`}
            >
              Overview
            </button>
            <button 
              onClick={() => setAppState(AppState.ANALYZE)}
              className={`${currentState === AppState.ANALYZE ? 'text-blue-600 font-semibold' : 'text-slate-600 hover:text-blue-500'} transition-colors`}
            >
              Screening Tool
            </button>
            <button 
              onClick={() => setAppState(AppState.REPORTS)}
              className={`${currentState === AppState.REPORTS ? 'text-blue-600 font-semibold' : 'text-slate-600 hover:text-blue-500'} transition-colors`}
            >
              Statistics
            </button>
          </nav>

          {/* CTA Button */}
          <div className="flex items-center">
            <button 
              onClick={() => setAppState(AppState.ANALYZE)}
              className="ml-4 px-4 py-2 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
            >
              Start Screening
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;