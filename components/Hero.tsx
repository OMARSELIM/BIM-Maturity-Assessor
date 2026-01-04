import React from 'react';
import { Building2, Network, CheckCircle2, ArrowRight } from 'lucide-react';

interface HeroProps {
  onStart: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onStart }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] text-center px-4 max-w-5xl mx-auto space-y-12">
      <div className="space-y-6">
        <div className="inline-flex items-center space-x-2 bg-blue-50 text-blue-700 px-4 py-1.5 rounded-full text-sm font-medium border border-blue-100">
          <Network size={16} />
          <span>ISO 19650 & Digital Twin Assessment</span>
        </div>
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-slate-900">
          BIM Maturity <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">
            Level Assessor
          </span>
        </h1>
        <p className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
          Evaluate your project or organization against <strong>ISO 19650</strong> standards, 
          determine your <strong>BIM Level (2/3)</strong>, and discover your 
          <strong> Digital Twin</strong> readiness score in minutes.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full text-left">
        {[
          {
            title: "ISO 19650 Analysis",
            desc: "Check compliance with international information management standards.",
            icon: CheckCircle2
          },
          {
            title: "Maturity Leveling",
            desc: "Accurately gauge if you are at Level 1, 2, or ready for Level 3.",
            icon: Building2
          },
          {
            title: "AI Roadmap",
            desc: "Get a generated step-by-step guide to upgrade your digital workflows.",
            icon: Network
          }
        ].map((item, idx) => (
          <div key={idx} className="p-6 bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center mb-4 text-blue-600">
              <item.icon size={24} />
            </div>
            <h3 className="font-semibold text-lg text-slate-900 mb-2">{item.title}</h3>
            <p className="text-slate-500 text-sm">{item.desc}</p>
          </div>
        ))}
      </div>

      <button
        onClick={onStart}
        className="group relative inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-white transition-all duration-200 bg-blue-600 rounded-full hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-600"
      >
        Start Assessment
        <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
      </button>
    </div>
  );
};