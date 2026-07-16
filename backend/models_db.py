from sqlalchemy import Column, Integer, String, Text, DateTime, JSON
from datetime import datetime
from database import Base


class Resume(Base):
    __tablename__ = "resumes"

    id = Column(Integer, primary_key=True, index=True)
    filename = Column(String, index=True)
    raw_text = Column(Text)
    parsed_data = Column(JSON)
    created_at = Column(DateTime, default=datetime.utcnow)


class Analysis(Base):
    __tablename__ = "analyses"

    id = Column(Integer, primary_key=True, index=True)
    resume_id = Column(Integer, index=True)
    career_matches = Column(JSON)
    skill_gap = Column(JSON)
    roadmap = Column(JSON)
    interview_questions = Column(JSON)
    resume_score = Column(JSON)
    created_at = Column(DateTime, default=datetime.utcnow)
