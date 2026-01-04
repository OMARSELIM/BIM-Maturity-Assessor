import React, { useState } from 'react';
import { Hero } from './components/Hero';
import { AssessmentForm } from './components/AssessmentForm';
import { ResultsDashboard } from './components/ResultsDashboard';
import { AppState, AssessmentAnswers, AssessmentResult } from './types';
import { analyzeBIMMaturity } from './services/geminiService';
import { AlertCircle } from 'lucide-react';

export default function App() {
  const [appState, setAppState] = useState<AppState>(AppState.INTRO);
  const [result, setResult] = useState<AssessmentResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleStart = () => {
    setAppState(AppState.FORM);
    setError(null);
  };

  const handleFormSubmit = async (answers: AssessmentAnswers) => {
    setAppState(AppState.LOADING);
    try {
      const analysisResult = await analyzeBIMMaturity(answers);
      setResult(analysisResult);
      setAppState(AppState.RESULTS);
    } catch (err) {
      console.error(err);
      setError("Failed to generate assessment. Please check your connection and try again. Ensure API Key is valid.");
      setAppState(AppState.ERROR);
    }
  };

  const handleRestart = () => {
    setResult(null);
    setAppState(AppState.INTRO);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-blue-100 selection:text-blue-900">
      
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">B</span>
            </div>
            <span className="font-bold text-xl tracking-tight text-slate-900">BIM<span className="text-slate-500">Assessor</span></span>
          </div>
          {appState !== AppState.INTRO && (
             <button onClick={handleRestart} className="text-sm font-medium text-slate-500 hover:text-blue-600 transition-colors">
               Start Over
             </button>
          )}
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8 md:py-12">
        {appState === AppState.INTRO && (
          <Hero onStart={handleStart} />
        )}

        {(appState === AppState.FORM || appState === AppState.LOADING) && (
          <div className="max-w-3xl mx-auto">
            <AssessmentForm 
              onSubmit={handleFormSubmit} 
              isSubmitting={appState === AppState.LOADING} 
            />
          </div>
        )}

        {appState === AppState.RESULTS && result && (
          <ResultsDashboard result={result} onRestart={handleRestart} />
        )}

        {appState === AppState.ERROR && (
           <div className="max-w-md mx-auto text-center p-8 bg-white rounded-2xl shadow-lg border border-red-100">
             <div className="w-16 h-16 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
               <AlertCircle size={32} />
             </div>
             <h3 className="text-xl font-bold text-slate-900 mb-2">Analysis Failed</h3>
             <p className="text-slate-600 mb-6">{error}</p>
             <button 
               onClick={handleRestart}
               className="px-6 py-2 bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-colors"
             >
               Try Again
             </button>
           </div>
        )}
      </main>
      
      <footer className="py-8 text-center text-slate-400 text-sm">
        <p>&copy; {new Date().getFullYear()} BIM Maturity Assessor. AI Analysis powered by Gemini.</p>
      </footer>
    </div>
  );
}