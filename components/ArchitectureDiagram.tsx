import React from 'react';

const ArchitectureDiagram: React.FC = () => {
  return (
    <div className="w-full py-12 bg-white rounded-2xl shadow-sm border border-slate-100 my-8">
      <div className="text-center mb-10">
        <h3 className="text-2xl font-bold text-slate-900">System Architecture</h3>
        <p className="text-slate-500 mt-2">How LungScan AI processes data in under 5 seconds</p>
      </div>
      
      <div className="flex flex-col md:flex-row items-center justify-center gap-4 px-4 overflow-x-auto pb-4">
        
        {/* Step 1: Upload */}
        <div className="flex flex-col items-center min-w-[140px]">
          <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center border-2 border-blue-200 mb-3 shadow-sm">
             <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg>
          </div>
          <span className="font-semibold text-slate-800">1. Upload</span>
          <span className="text-xs text-slate-500 mt-1">Chest X-Ray</span>
        </div>

        {/* Arrow */}
        <div className="hidden md:block w-12 h-[2px] bg-slate-300 relative">
           <div className="absolute right-0 top-1/2 transform -translate-y-1/2 -mt-[4px] border-t-4 border-t-transparent border-b-4 border-b-transparent border-l-8 border-l-slate-300"></div>
        </div>
        <div className="md:hidden h-8 w-[2px] bg-slate-300 my-2"></div>

        {/* Step 2: Preprocess */}
        <div className="flex flex-col items-center min-w-[140px]">
          <div className="w-16 h-16 bg-indigo-50 rounded-full flex items-center justify-center border-2 border-indigo-200 mb-3 shadow-sm">
             <svg className="w-8 h-8 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" /></svg>
          </div>
          <span className="font-semibold text-slate-800">2. Preprocess</span>
          <span className="text-xs text-slate-500 mt-1">Resize & Normalize</span>
        </div>

        {/* Arrow */}
        <div className="hidden md:block w-12 h-[2px] bg-slate-300 relative">
           <div className="absolute right-0 top-1/2 transform -translate-y-1/2 -mt-[4px] border-t-4 border-t-transparent border-b-4 border-b-transparent border-l-8 border-l-slate-300"></div>
        </div>
        <div className="md:hidden h-8 w-[2px] bg-slate-300 my-2"></div>

        {/* Step 3: AI Analysis */}
        <div className="flex flex-col items-center min-w-[140px]">
          <div className="w-16 h-16 bg-purple-50 rounded-full flex items-center justify-center border-2 border-purple-200 mb-3 shadow-sm animate-pulse">
             <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
          </div>
          <span className="font-semibold text-slate-800">3. AI Model</span>
          <span className="text-xs text-slate-500 mt-1">DenseNet121 Inference</span>
        </div>

        {/* Arrow */}
        <div className="hidden md:block w-12 h-[2px] bg-slate-300 relative">
           <div className="absolute right-0 top-1/2 transform -translate-y-1/2 -mt-[4px] border-t-4 border-t-transparent border-b-4 border-b-transparent border-l-8 border-l-slate-300"></div>
        </div>
        <div className="md:hidden h-8 w-[2px] bg-slate-300 my-2"></div>

        {/* Step 4: Visuals */}
        <div className="flex flex-col items-center min-w-[140px]">
          <div className="w-16 h-16 bg-pink-50 rounded-full flex items-center justify-center border-2 border-pink-200 mb-3 shadow-sm">
             <svg className="w-8 h-8 text-pink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
          </div>
          <span className="font-semibold text-slate-800">4. Visualization</span>
          <span className="text-xs text-slate-500 mt-1">Grad-CAM Heatmap</span>
        </div>

        {/* Arrow */}
        <div className="hidden md:block w-12 h-[2px] bg-slate-300 relative">
           <div className="absolute right-0 top-1/2 transform -translate-y-1/2 -mt-[4px] border-t-4 border-t-transparent border-b-4 border-b-transparent border-l-8 border-l-slate-300"></div>
        </div>
        <div className="md:hidden h-8 w-[2px] bg-slate-300 my-2"></div>

        {/* Step 5: Report */}
        <div className="flex flex-col items-center min-w-[140px]">
          <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center border-2 border-emerald-200 mb-3 shadow-sm">
             <svg className="w-8 h-8 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
          </div>
          <span className="font-semibold text-slate-800">5. Report</span>
          <span className="text-xs text-slate-500 mt-1">Risk Score & PDF</span>
        </div>

      </div>
      
      <div className="mt-8 text-center">
        <span className="inline-block px-3 py-1 bg-slate-100 text-slate-600 text-xs font-semibold tracking-wide uppercase rounded-full">
          Total Time: &lt; 5 Seconds
        </span>
      </div>
    </div>
  );
};

export default ArchitectureDiagram;