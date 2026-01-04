import React, { useState } from 'react';
import { AssessmentAnswers } from '../types';
import { ChevronRight, ChevronLeft, Check } from 'lucide-react';

interface AssessmentFormProps {
  onSubmit: (answers: AssessmentAnswers) => void;
  isSubmitting: boolean;
}

const QUESTIONS = [
  {
    id: 'role',
    label: 'Organization Role',
    description: 'What best describes your organization or team?',
    options: ['Architectural Design', 'Structural/MEP Engineering', 'General Contractor', 'Client/Owner', 'Facility Management']
  },
  {
    id: 'projectScale',
    label: 'Project Scale',
    description: 'What is the typical scale of projects you deliver?',
    options: ['Small Residential (<$5M)', 'Mid-size Commercial ($5M-$50M)', 'Large Infrastructure/Mixed Use ($50M+)', 'Mega Projects ($500M+)']
  },
  {
    id: 'cdeUsage',
    label: 'CDE Strategy (ISO 19650)',
    description: 'How do you manage the Common Data Environment?',
    options: [
      'We use local servers / email / Dropbox.',
      'We use a cloud platform (e.g. ACC, Aconex) but without strict workflows.',
      'We use a CDE with strict WIP, Shared, Published, Archived states (ISO 19650).',
      'We have an integrated CDE with automated compliance checking.'
    ]
  },
  {
    id: 'namingConvention',
    label: 'Naming Conventions',
    description: 'How standardized are your file and object names?',
    options: [
      'Ad-hoc or inconsistent naming.',
      'Company-specific standard used internally.',
      'Project-specific standard agreed with some partners.',
      'Strict ISO 19650 national annex compliance enforced across all disciplines.'
    ]
  },
  {
    id: 'fileFormats',
    label: 'Interoperability',
    description: 'What is your approach to file exchange?',
    options: [
      'Native formats only (RVT, DWG, etc.).',
      'Native + PDF.',
      'OpenBIM (IFC, BCF) required for coordination.',
      'OpenBIM (IFC, COBie) validated and used for asset data handover.'
    ]
  },
  {
    id: 'collaborationFreq',
    label: 'Collaboration Frequency',
    description: 'How often does federated model coordination occur?',
    options: [
      'End of design stages only.',
      'Monthly.',
      'Weekly / Bi-weekly coordination meetings.',
      'Continuous / Real-time cloud collaboration.'
    ]
  },
  {
    id: 'assetDataStrategy',
    label: 'Asset Data (BIM to FM)',
    description: 'How is asset information handled?',
    options: [
      'Geometry only, no data requirements.',
      'Some data in parameters, but not structured.',
      'Structured data (Cobie/Classifications) delivered at handover.',
      'Digital O&M connected directly to model elements.'
    ]
  },
  {
    id: 'iotIntegration',
    label: 'Digital Twin & IoT',
    description: 'Current status of live data integration?',
    options: [
      'No live data integration.',
      'Exploring sensors/BMS integration.',
      'Dashboard showing live BMS data separate from 3D.',
      'Bi-directional link between 3D model and live IoT/Sensor data.'
    ]
  }
];

export const AssessmentForm: React.FC<AssessmentFormProps> = ({ onSubmit, isSubmitting }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Partial<AssessmentAnswers>>({});

  const handleOptionSelect = (key: string, value: string) => {
    setAnswers(prev => ({ ...prev, [key]: value }));
  };

  const handleNext = () => {
    if (currentStep < QUESTIONS.length - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      onSubmit(answers as AssessmentAnswers);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const currentQuestion = QUESTIONS[currentStep];
  const progress = ((currentStep + 1) / QUESTIONS.length) * 100;

  if (isSubmitting) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] space-y-6">
        <div className="w-16 h-16 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
        <h2 className="text-xl font-semibold text-slate-800">Analyzing Architecture...</h2>
        <p className="text-slate-500">Comparing against ISO 19650 & BIM Maturity Levels</p>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto w-full bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden min-h-[600px] flex flex-col">
      {/* Progress Bar */}
      <div className="w-full h-2 bg-slate-100">
        <div 
          className="h-full bg-blue-600 transition-all duration-500 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="p-8 flex-1 flex flex-col">
        <div className="mb-8">
          <span className="text-xs font-bold tracking-wider text-blue-600 uppercase mb-2 block">
            Question {currentStep + 1} of {QUESTIONS.length}
          </span>
          <h2 className="text-2xl font-bold text-slate-900 mb-2">{currentQuestion.label}</h2>
          <p className="text-slate-500 text-lg">{currentQuestion.description}</p>
        </div>

        <div className="space-y-3 flex-1">
          {currentQuestion.options.map((option, idx) => {
            const isSelected = answers[currentQuestion.id as keyof AssessmentAnswers] === option;
            return (
              <button
                key={idx}
                onClick={() => handleOptionSelect(currentQuestion.id, option)}
                className={`w-full text-left p-4 rounded-xl border-2 transition-all duration-200 flex items-center justify-between group ${
                  isSelected 
                    ? 'border-blue-600 bg-blue-50 text-blue-900' 
                    : 'border-slate-100 hover:border-blue-200 hover:bg-slate-50 text-slate-700'
                }`}
              >
                <span className="font-medium">{option}</span>
                {isSelected && <Check className="w-5 h-5 text-blue-600" />}
              </button>
            );
          })}
        </div>

        <div className="mt-8 flex justify-between pt-6 border-t border-slate-100">
          <button
            onClick={handleBack}
            disabled={currentStep === 0}
            className={`flex items-center px-4 py-2 rounded-lg font-medium transition-colors ${
              currentStep === 0 
                ? 'text-slate-300 cursor-not-allowed' 
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <ChevronLeft className="w-4 h-4 mr-1" />
            Back
          </button>
          
          <button
            onClick={handleNext}
            disabled={!answers[currentQuestion.id as keyof AssessmentAnswers]}
            className={`flex items-center px-6 py-3 rounded-xl font-bold text-white transition-all transform ${
              !answers[currentQuestion.id as keyof AssessmentAnswers]
                ? 'bg-slate-300 cursor-not-allowed'
                : 'bg-blue-600 hover:bg-blue-700 hover:scale-105 shadow-lg shadow-blue-200'
            }`}
          >
            {currentStep === QUESTIONS.length - 1 ? 'Complete Analysis' : 'Next Question'}
            {currentStep !== QUESTIONS.length - 1 && <ChevronRight className="w-4 h-4 ml-1" />}
          </button>
        </div>
      </div>
    </div>
  );
};