import React, { useState, useCallback } from 'react';
import { analyzeXRay } from '../services/geminiService';
import { AnalysisResult } from '../types';

const AnalysisSection: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [dragActive, setDragActive] = useState(false);

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleFile = (selectedFile: File) => {
    setFile(selectedFile);
    setResult(null); // Reset previous result
    const reader = new FileReader();
    reader.onloadend = () => {
      setImagePreview(reader.result as string);
    };
    reader.readAsDataURL(selectedFile);
  };

  const handleAnalysis = async () => {
    if (!imagePreview) return;

    setIsAnalyzing(true);
    try {
      // Extract base64 part
      const base64Data = imagePreview.split(',')[1];
      const analysisData = await analyzeXRay(base64Data);
      setResult(analysisData);
    } catch (error) {
      console.error("Analysis failed", error);
      alert("Analysis failed. Please try again.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const reset = () => {
    setFile(null);
    setImagePreview(null);
    setResult(null);
  };

  const getRiskColor = (score: number) => {
    if (score < 30) return 'text-emerald-600 bg-emerald-50 border-emerald-200';
    if (score < 70) return 'text-yellow-600 bg-yellow-50 border-yellow-200';
    return 'text-red-600 bg-red-50 border-red-200';
  };

  const getRiskLabel = (score: number) => {
    if (score < 30) return 'Low Risk';
    if (score < 70) return 'Moderate Risk';
    return 'High Risk';
  };

  return (
    <div className="w-full max-w-5xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold text-slate-900">AI Screening Tool</h2>
        <p className="text-slate-500 mt-2">Upload a Chest X-Ray for instant analysis</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left Column: Upload & Preview */}
        <div className="flex flex-col gap-6">
          {!imagePreview ? (
            <div 
              className={`relative flex flex-col items-center justify-center w-full h-80 border-2 border-dashed rounded-2xl transition-colors ${dragActive ? 'border-blue-500 bg-blue-50' : 'border-slate-300 bg-slate-50 hover:bg-slate-100'}`}
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
            >
              <div className="flex flex-col items-center justify-center pt-5 pb-6">
                <svg className="w-12 h-12 mb-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" /></svg>
                <p className="mb-2 text-sm text-slate-500"><span className="font-semibold text-blue-600">Click to upload</span> or drag and drop</p>
                <p className="text-xs text-slate-400">DICOM, JPG, PNG (Max 10MB)</p>
              </div>
              <input type="file" className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" onChange={handleChange} accept="image/*" />
            </div>
          ) : (
            <div className="relative w-full h-auto bg-black rounded-2xl overflow-hidden shadow-lg border border-slate-200 group">
               {/* Simulated Heatmap Overlay */}
               {result && result.riskScore > 30 && (
                <div className="absolute inset-0 z-10 opacity-30 pointer-events-none bg-gradient-to-tr from-transparent via-red-500 to-transparent mix-blend-overlay animate-pulse"></div>
              )}
              <img src={imagePreview} alt="X-Ray Preview" className="w-full h-auto object-cover" />
              
              <button 
                onClick={reset}
                className="absolute top-4 right-4 bg-white/90 p-2 rounded-full text-slate-700 hover:text-red-500 hover:bg-white transition-all shadow-md z-20"
                title="Remove Image"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
              
              {/* Scan Overlay Effect */}
              {isAnalyzing && (
                 <div className="absolute inset-0 z-20 bg-blue-500/10">
                    <div className="w-full h-1 bg-blue-400 shadow-[0_0_15px_rgba(59,130,246,1)] animate-[scan_1.5s_ease-in-out_infinite]"></div>
                 </div>
              )}
            </div>
          )}

          {imagePreview && !result && (
            <button
              onClick={handleAnalysis}
              disabled={isAnalyzing}
              className={`w-full py-4 rounded-xl font-bold text-lg shadow-lg transition-all transform hover:-translate-y-1 ${isAnalyzing ? 'bg-slate-200 text-slate-400 cursor-not-allowed' : 'bg-blue-600 text-white hover:bg-blue-700 hover:shadow-blue-500/25'}`}
            >
              {isAnalyzing ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-5 w-5 text-current" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Processing Image...
                </span>
              ) : 'Run Analysis'}
            </button>
          )}
        </div>

        {/* Right Column: Results */}
        <div className="flex flex-col h-full">
          {result ? (
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden flex flex-col h-full animate-fadeIn">
              <div className="p-6 border-b border-slate-100 bg-slate-50/50">
                <div className="flex justify-between items-start">
                   <div>
                     <h3 className="text-sm uppercase tracking-wide text-slate-500 font-semibold mb-1">Diagnosis Status</h3>
                     <h2 className="text-2xl font-bold text-slate-900">{result.diagnosis}</h2>
                   </div>
                   <div className={`px-4 py-2 rounded-lg border flex flex-col items-center ${getRiskColor(result.riskScore)}`}>
                      <span className="text-xs font-bold uppercase tracking-wider">Risk Score</span>
                      <span className="text-2xl font-black">{result.riskScore}%</span>
                   </div>
                </div>
              </div>

              <div className="p-6 flex-grow overflow-y-auto space-y-6">
                
                {/* Visual Findings */}
                <div>
                   <h4 className="flex items-center gap-2 font-semibold text-slate-800 mb-3">
                     <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                     AI Visual Findings
                   </h4>
                   <ul className="space-y-2">
                     {result.findings.map((finding, idx) => (
                       <li key={idx} className="flex items-start gap-2 text-slate-600 bg-slate-50 p-2 rounded-md text-sm">
                         <span className="mt-1 w-1.5 h-1.5 rounded-full bg-blue-400 flex-shrink-0"></span>
                         {finding}
                       </li>
                     ))}
                   </ul>
                </div>

                {/* Recommendations */}
                <div>
                   <h4 className="flex items-center gap-2 font-semibold text-slate-800 mb-3">
                     <svg className="w-5 h-5 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" /></svg>
                     Recommended Next Steps
                   </h4>
                   <ul className="space-y-2">
                     {result.recommendations.map((rec, idx) => (
                       <li key={idx} className="flex items-start gap-2 text-slate-600 text-sm">
                          <span className="mt-1 text-emerald-500">✓</span>
                          {rec}
                       </li>
                     ))}
                   </ul>
                </div>
              </div>

              {/* Actions */}
              <div className="p-6 bg-slate-50 border-t border-slate-100 flex gap-4">
                 <button className="flex-1 py-2 px-4 bg-white border border-slate-200 rounded-lg text-slate-700 font-medium hover:bg-slate-50 hover:text-blue-600 transition-colors shadow-sm flex items-center justify-center gap-2">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                    Download Report
                 </button>
                 <button onClick={reset} className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium transition-colors shadow-sm">
                    New Scan
                 </button>
              </div>
            </div>
          ) : (
            <div className="h-full bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200 flex flex-col items-center justify-center p-8 text-center text-slate-400">
               <svg className="w-16 h-16 mb-4 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
               <p className="font-medium">Analysis results will appear here</p>
               <p className="text-sm mt-1">Upload an X-ray to start</p>
            </div>
          )}
        </div>
      </div>
      
      <div className="mt-10 text-xs text-center text-slate-400 max-w-2xl mx-auto">
        <p><strong>Disclaimer:</strong> This is a demonstration project for the Code Rush Hackathon. 
        The AI analysis is simulated using a Large Language Model and is not a certified medical diagnostic tool. 
        Do not use for actual medical decisions.</p>
      </div>

       <style>{`
        @keyframes scan {
          0% { transform: translateY(-100%); opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { transform: translateY(400%); opacity: 0; }
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.4s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default AnalysisSection;