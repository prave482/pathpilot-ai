export interface ResumeData {
  name: string;
  email: string;
  phone: string;
  summary: string;
  skills: string[];
  experience: ExperienceItem[];
  education: EducationItem[];
}

export interface ExperienceItem {
  title: string;
  company: string;
  duration: string;
  description: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  year: string;
}

export interface CareerMatch {
  role: string;
  match_percentage: number;
  why_fit: string;
  matched_skills: string[];
  missing_skills: string[];
  avg_salary: string;
  growth_outlook: string;
}

export interface SkillGap {
  role: string;
  has_skills: SkillItem[];
  needs_skills: SkillItem[];
  gap_skills: SkillItem[];
}

export interface SkillItem {
  name: string;
  level: number;
  category: string;
}

export interface RoadmapWeek {
  week: number;
  title: string;
  tasks: RoadmapTask[];
  resources: string[];
}

export interface RoadmapTask {
  id: string;
  title: string;
  completed: boolean;
  estimated_hours: number;
}

export interface InterviewQuestion {
  id: string;
  category: "hr" | "technical" | "coding";
  question: string;
  answer: string;
  tips: string[];
  difficulty: "easy" | "medium" | "hard";
}

export interface ResumeScore {
  overall: number;
  ats_score: number;
  suggestions: string[];
  breakdown: {
    formatting: number;
    keywords: number;
    experience: number;
    education: number;
    skills: number;
  };
}

export interface AnalysisState {
  resume: ResumeData | null;
  careerMatches: CareerMatch[];
  skillGap: SkillGap | null;
  roadmap: RoadmapWeek[];
  interviewQuestions: InterviewQuestion[];
  resumeScore: ResumeScore | null;
  isAnalyzing: boolean;
  analysisStep: string;
}
