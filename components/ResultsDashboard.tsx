import React from 'react';
import { AssessmentResult } from '../types';
import { 
  Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, Tooltip, Cell
} from 'recharts';
import { Download, Share2, Layers, ShieldCheck, Cpu, ArrowRight } from 'lucide-react';

interface ResultsDashboardProps {
  result: AssessmentResult;
  onRestart: () => void;
}

export const ResultsDashboard: React.FC<ResultsDashboardProps> = ({ result, onRestart }) => {
  
  const radarData = [
    { subject: 'ISO 19650', A: result.iso19650Score, fullMark: 100 },
    { subject: 'Digital Twin', A: result.digitalTwinReadiness, fullMark: 100 },
    { subject: 'BIM Maturity', A: (result.bimMaturityLevel / 3) * 100, fullMark: 100 },
    { subject: 'Data Structured', A: Math.min(result.iso19650Score + 10, 100), fullMark: 100 }, // Simulated metric derived
    { subject: 'Collaboration', A: Math.min(result.bimMaturityLevel * 33, 100), fullMark: 100 },
  ];

  const getLevelColor = (level: number) => {
    if (level === 0) return 'text-red-500';
    if (level === 1) return 'text-orange-500';
    if (level === 2) return 'text-blue-600';
    return 'text-emerald-600';
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-fade-in pb-12">
      
      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
        <div>
          <h2 className="text-3xl font-bold text-slate-900">Assessment Report</h2>
          <p className="text-slate-500 mt-1">Generated on {new Date().toLocaleDateString()}</p>
        </div>
        <div className="flex space-x-3 mt-4 md:mt-0">
          <button onClick={onRestart} className="px-4 py-2 text-slate-600 hover:bg-slate-50 rounded-lg border border-slate-200 transition-colors">
            New Assessment
          </button>
          <button className="flex items-center px-4 py-2 bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-colors shadow-lg">
            <Download className="w-4 h-4 mr-2" />
            Export PDF
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Main Score Card */}
        <div className="md:col-span-1 bg-gradient-to-br from-slate-900 to-slate-800 text-white p-8 rounded-3xl shadow-xl flex flex-col justify-between relative overflow-hidden">
          <div className="relative z-10">
            <h3 className="text-slate-400 text-sm font-semibold uppercase tracking-wider mb-2">Current Maturity</h3>
            <div className="flex items-baseline space-x-2">
              <span className="text-6xl font-bold">Level {result.bimMaturityLevel}</span>
            </div>
            <p className="mt-4 text-slate-300 text-sm leading-relaxed border-t border-slate-700 pt-4">
              {result.analysisSummary}
            </p>
          </div>
          
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500 rounded-full mix-blend-overlay filter blur-3xl opacity-20 -mr-16 -mt-16"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-cyan-500 rounded-full mix-blend-overlay filter blur-3xl opacity-20 -ml-16 -mb-16"></div>
        </div>

        {/* Radar Chart */}
        <div className="md:col-span-2 bg-white p-6 rounded-3xl shadow-sm border border-slate-200">
          <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center">
            <Layers className="w-5 h-5 mr-2 text-blue-600" />
            Performance Dimensions
          </h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                <PolarGrid stroke="#e2e8f0" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#64748b', fontSize: 12 }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                <Radar
                  name="Organization"
                  dataKey="A"
                  stroke="#2563eb"
                  strokeWidth={3}
                  fill="#3b82f6"
                  fillOpacity={0.2}
                />
                <Tooltip />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 flex items-center space-x-4">
          <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl">
            <ShieldCheck size={32} />
          </div>
          <div>
            <p className="text-sm text-slate-500 font-medium">ISO 19650 Compliance</p>
            <p className="text-3xl font-bold text-slate-900">{result.iso19650Score}%</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-200 flex items-center space-x-4">
          <div className="p-3 bg-cyan-50 text-cyan-600 rounded-xl">
            <Cpu size={32} />
          </div>
          <div>
            <p className="text-sm text-slate-500 font-medium">Digital Twin Readiness</p>
            <p className="text-3xl font-bold text-slate-900">{result.digitalTwinReadiness}%</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-200 flex flex-col justify-center">
          <p className="text-sm text-slate-500 font-medium mb-2">Next Milestone</p>
          <div className="flex items-center text-blue-600 font-bold">
            BIM Level {Math.min(result.bimMaturityLevel + 1, 3)}
            <ArrowRight className="ml-2 w-4 h-4" />
          </div>
        </div>
      </div>

      {/* Strengths & Weaknesses */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <h3 className="font-bold text-slate-900 mb-4">Key Strengths</h3>
          <div className="space-y-3">
            {result.strengths.map((s, i) => (
              <div key={i} className="flex items-start p-3 bg-emerald-50 text-emerald-800 rounded-lg border border-emerald-100">
                <div className="mt-1 w-2 h-2 rounded-full bg-emerald-500 mr-3 flex-shrink-0" />
                <p className="text-sm">{s}</p>
              </div>
            ))}
          </div>
        </div>
        <div>
          <h3 className="font-bold text-slate-900 mb-4">Areas for Improvement</h3>
          <div className="space-y-3">
            {result.weaknesses.map((w, i) => (
              <div key={i} className="flex items-start p-3 bg-amber-50 text-amber-900 rounded-lg border border-amber-100">
                <div className="mt-1 w-2 h-2 rounded-full bg-amber-500 mr-3 flex-shrink-0" />
                <p className="text-sm">{w}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Strategic Roadmap */}
      <div className="pt-8 border-t border-slate-200">
        <h2 className="text-2xl font-bold text-slate-900 mb-8">Transformation Roadmap</h2>
        <div className="relative border-l-2 border-slate-200 ml-4 space-y-12">
          {result.roadmap.map((step, idx) => (
            <div key={idx} className="relative pl-8">
              <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-white border-4 border-blue-600" />
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-2">
                <div>
                  <span className="inline-block px-3 py-1 bg-blue-100 text-blue-800 text-xs font-bold rounded-full mb-2">
                    {step.phase}
                  </span>
                  <h4 className="text-xl font-bold text-slate-900">{step.title}</h4>
                </div>
                <div className="flex items-center space-x-4 mt-2 sm:mt-0">
                   <div className="text-sm text-slate-500 text-right">
                     <div className="font-semibold">{step.timeline}</div>
                   </div>
                   <span className={`px-2 py-1 text-xs font-bold rounded uppercase ${
                     step.impact === 'High' ? 'bg-purple-100 text-purple-700' :
                     step.impact === 'Medium' ? 'bg-blue-50 text-blue-600' : 'bg-slate-100 text-slate-600'
                   }`}>
                     {step.impact} Impact
                   </span>
                </div>
              </div>
              <p className="text-slate-600 leading-relaxed max-w-3xl">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};