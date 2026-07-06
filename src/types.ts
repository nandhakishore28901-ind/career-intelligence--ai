export interface JobListing {
  id: string;
  companyName: string;
  jobRole: string;
  salary: string;
  matchScore: number;
  requiredSkills: string[];
  missingSkills: string[];
  location: string;
  experience: string; // e.g. "Entry", "Mid", "Senior"
  remote: boolean;
  type: string; // e.g. "Full-time", "Contract", "Internship"
  description: string;
}

export interface StudentProfile {
  id: string;
  name: string;
  email: string;
  skills: string[];
  resumeScore: number;
  expectedSalary: string;
  matchScore: number;
  jobsApplied: number;
}

export interface SkillGapItem {
  name: string;
  currentLevel: number; // 0 to 100
  requiredLevel: number; // 0 to 100
  priority: 'High' | 'Medium' | 'Low';
  difficulty: 'Easy' | 'Medium' | 'Hard';
  estimatedHours: number;
  resources: string[];
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: string;
}

export interface ResumeAnalysisResult {
  overallScore: number;
  atsScore: number;
  grammarScore: number;
  keywordMatchScore: number;
  matchedKeywords: string[];
  missingKeywords: string[];
  formattingScore: number;
  suggestions: {
    category: string;
    description: string;
    impact: 'High' | 'Medium' | 'Low';
  }[];
}

export interface PerformanceStats {
  traditionalTimeSeconds: number; // e.g. 1080s (18 mins)
  gpuAcceleratedTimeSeconds: number; // e.g. 120s (2 mins)
  speedup: number; // e.g. 9.0x
  recordCount: number; // 1,500 records simulated (1000 jobs, 500 profiles)
}
