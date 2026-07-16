import axios from "axios";
import type {
  ResumeData,
  CareerMatch,
  SkillGap,
  RoadmapWeek,
  InterviewQuestion,
  ResumeScore,
} from "../types";

const api = axios.create({
  baseURL: "/api",
  timeout: 60000,
});

export const uploadResume = async (file: File): Promise<{ resume: ResumeData }> => {
  const formData = new FormData();
  formData.append("file", file);
  const { data } = await api.post("/resume/upload", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return data;
};

export const analyzeResume = async (
  resumeData: ResumeData
): Promise<{ matches: CareerMatch[]; score: ResumeScore }> => {
  const { data } = await api.post("/resume/analyze", resumeData);
  return data;
};

export const getCareerRecommendations = async (
  resumeData: ResumeData
): Promise<{ matches: CareerMatch[] }> => {
  const { data } = await api.post("/career/recommend", { resume: resumeData });
  return data;
};

export const getSkillGap = async (params: {
  resume: ResumeData;
  target_role: string;
}): Promise<SkillGap> => {
  const { data } = await api.post("/career/skill-gap", params);
  return data;
};

export const getRoadmap = async (params: {
  target_role: string;
  gap_skills: string[];
}): Promise<{ roadmap: RoadmapWeek[] }> => {
  const { data } = await api.post("/roadmap", params);
  return data;
};

export const getInterviewQuestions = async (params: {
  target_role: string;
}): Promise<{ questions: InterviewQuestion[] }> => {
  const { data } = await api.post("/interview", params);
  return data;
};

export const getResumeScore = async (
  resumeData: ResumeData
): Promise<ResumeScore> => {
  const { data } = await api.post("/resume/score", resumeData);
  return data;
};

export const healthCheck = async (): Promise<{ status: string }> => {
  const { data } = await api.get("/health");
  return data;
};
