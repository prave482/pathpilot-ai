from pydantic import BaseModel
from typing import Optional


class ExperienceItem(BaseModel):
    title: str
    company: str
    duration: str
    description: str


class EducationItem(BaseModel):
    degree: str
    institution: str
    year: str


class ResumeData(BaseModel):
    name: str
    email: str
    phone: str
    summary: str
    skills: list[str]
    experience: list[ExperienceItem]
    education: list[EducationItem]


class SkillItem(BaseModel):
    name: str
    level: int
    category: str


class CareerMatch(BaseModel):
    role: str
    match_percentage: int
    why_fit: str
    matched_skills: list[str]
    missing_skills: list[str]
    avg_salary: str
    growth_outlook: str


class SkillGap(BaseModel):
    role: str
    has_skills: list[SkillItem]
    needs_skills: list[SkillItem]
    gap_skills: list[SkillItem]


class RoadmapTask(BaseModel):
    id: str
    title: str
    completed: bool = False
    estimated_hours: int


class RoadmapWeek(BaseModel):
    week: int
    title: str
    tasks: list[RoadmapTask]
    resources: list[str]


class InterviewQuestion(BaseModel):
    id: str
    category: str
    question: str
    answer: str
    tips: list[str]
    difficulty: str


class ScoreBreakdown(BaseModel):
    formatting: int
    keywords: int
    experience: int
    education: int
    skills: int


class ResumeScore(BaseModel):
    overall: int
    ats_score: int
    suggestions: list[str]
    breakdown: ScoreBreakdown


class CareerRecommendRequest(BaseModel):
    resume: ResumeData


class SkillGapRequest(BaseModel):
    resume: ResumeData
    target_role: str


class RoadmapRequest(BaseModel):
    target_role: str
    gap_skills: list[str]


class InterviewRequest(BaseModel):
    target_role: str


class UploadResponse(BaseModel):
    resume: ResumeData


class AnalyzeResponse(BaseModel):
    matches: list[CareerMatch]
    score: ResumeScore


class CareerRecommendResponse(BaseModel):
    matches: list[CareerMatch]


class RoadmapResponse(BaseModel):
    roadmap: list[RoadmapWeek]


class InterviewResponse(BaseModel):
    questions: list[InterviewQuestion]
