export interface AssessmentAnswers {
  role: string;
  projectScale: string;
  cdeUsage: string;
  namingConvention: string;
  fileFormats: string;
  collaborationFreq: string;
  assetDataStrategy: string;
  iotIntegration: string;
  historicalData: string;
}

export interface RoadmapStep {
  phase: string;
  title: string;
  description: string;
  timeline: string;
  impact: 'High' | 'Medium' | 'Low';
}

export interface AssessmentResult {
  bimMaturityLevel: number; // 0, 1, 2, or 3
  iso19650Score: number; // 0-100
  digitalTwinReadiness: number; // 0-100
  analysisSummary: string;
  strengths: string[];
  weaknesses: string[];
  roadmap: RoadmapStep[];
}

export enum AppState {
  INTRO = 'INTRO',
  FORM = 'FORM',
  LOADING = 'LOADING',
  RESULTS = 'RESULTS',
  ERROR = 'ERROR'
}