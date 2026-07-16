import { createContext, useContext, useState, type ReactNode } from "react";
import type {
  ResumeData,
  CareerMatch,
  SkillGap,
  RoadmapWeek,
  InterviewQuestion,
  ResumeScore,
} from "../types";

interface AppState {
  resume: ResumeData | null;
  careerMatches: CareerMatch[];
  skillGap: SkillGap | null;
  roadmap: RoadmapWeek[];
  interviewQuestions: InterviewQuestion[];
  resumeScore: ResumeScore | null;
  isAnalyzing: boolean;
  analysisStep: string;
  setResume: (r: ResumeData | null) => void;
  setCareerMatches: (m: CareerMatch[]) => void;
  setSkillGap: (s: SkillGap | null) => void;
  setRoadmap: (r: RoadmapWeek[]) => void;
  setInterviewQuestions: (q: InterviewQuestion[]) => void;
  setResumeScore: (s: ResumeScore | null) => void;
  setIsAnalyzing: (v: boolean) => void;
  setAnalysisStep: (s: string) => void;
  resetAll: () => void;
}

const AppContext = createContext<AppState | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [resume, setResume] = useState<ResumeData | null>(null);
  const [careerMatches, setCareerMatches] = useState<CareerMatch[]>([]);
  const [skillGap, setSkillGap] = useState<SkillGap | null>(null);
  const [roadmap, setRoadmap] = useState<RoadmapWeek[]>([]);
  const [interviewQuestions, setInterviewQuestions] = useState<InterviewQuestion[]>([]);
  const [resumeScore, setResumeScore] = useState<ResumeScore | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisStep, setAnalysisStep] = useState("");

  const resetAll = () => {
    setResume(null);
    setCareerMatches([]);
    setSkillGap(null);
    setRoadmap([]);
    setInterviewQuestions([]);
    setResumeScore(null);
    setIsAnalyzing(false);
    setAnalysisStep("");
  };

  return (
    <AppContext.Provider
      value={{
        resume,
        careerMatches,
        skillGap,
        roadmap,
        interviewQuestions,
        resumeScore,
        isAnalyzing,
        analysisStep,
        setResume,
        setCareerMatches,
        setSkillGap,
        setRoadmap,
        setInterviewQuestions,
        setResumeScore,
        setIsAnalyzing,
        setAnalysisStep,
        resetAll,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
