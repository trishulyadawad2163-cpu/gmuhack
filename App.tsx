import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import AnalysisSection from './components/AnalysisSection';
import ArchitectureDiagram from './components/ArchitectureDiagram';
import ImpactCharts from './components/ImpactCharts';
import { AppState } from './types';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.HOME);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      <Header setAppState={setAppState} currentState={appState} />

      <main className="flex-grow">
        {appState === AppState.HOME && (
          <>
            <Hero setAppState={setAppState} />
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
              <div className="text-center mb-12">
                <h2 className="text-base text-blue-600 font-semibold tracking-wide uppercase">How It Works</h2>
                <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                  AI-Powered Analysis in 5 Seconds
                </p>
                <p className="mt-4 max-w-2xl text-xl text-slate-500 mx-auto">
                  Our system processes chest X-rays using advanced computer vision to identify abnormalities that might be missed.
                </p>
              </div>
              <ArchitectureDiagram />
              
               <div className="mt-24">
                <h2 className="text-3xl font-extrabold text-slate-900 text-center mb-8">Why It Matters</h2>
                <ImpactCharts />
              </div>
            </div>
          </>
        )}

        {appState === AppState.ANALYZE && (
           <div className="animate-fade-in">
             <AnalysisSection />
           </div>
        )}

        {appState === AppState.REPORTS && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
             <div className="mb-12 text-center">
               <h2 className="text-3xl font-extrabold text-slate-900">Impact Analysis & Statistics</h2>
               <p className="mt-4 text-xl text-slate-500">The data behind the lung cancer crisis and how early detection changes the outcome.</p>
             </div>
             <ImpactCharts />
             <div className="mt-12 bg-white rounded-xl shadow-sm p-8 border border-slate-100">
               <h3 className="text-2xl font-bold text-slate-900 mb-4">Code Rush Hackathon Project Details</h3>
               <div className="grid md:grid-cols-2 gap-8">
                 <div>
                   <h4 className="font-semibold text-slate-800">Team: The Unoriginals</h4>
                   <ul className="list-disc pl-5 mt-2 space-y-1 text-slate-600">
                     <li>Trishul</li>
                     <li>Laxmi</li>
                     <li>Sagar</li>
                   </ul>
                 </div>
                 <div>
                   <h4 className="font-semibold text-slate-800">Tech Stack</h4>
                   <p className="mt-2 text-slate-600">
                     React, TypeScript, Tailwind CSS, Recharts, Google Gemini API (Simulated Backend).
                   </p>
                 </div>
               </div>
             </div>
          </div>
        )}
      </main>

      <footer className="bg-white border-t border-slate-200 mt-auto">
        <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <p className="text-slate-400 text-sm">
            &copy; 2025 LungScan AI. Code Rush Hackathon.
          </p>
          <div className="flex space-x-6">
            <span className="text-slate-400 text-sm">Team: The Unoriginals</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;