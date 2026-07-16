from fastapi import APIRouter
from schemas import RoadmapRequest, RoadmapResponse, InterviewRequest, InterviewResponse
from services.gemini_service import get_roadmap, get_interview_questions

router = APIRouter(tags=["tools"])


@router.post("/roadmap", response_model=RoadmapResponse)
async def roadmap(request: RoadmapRequest):
    weeks = get_roadmap(request.target_role, request.gap_skills)
    return RoadmapResponse(roadmap=weeks)


@router.post("/interview", response_model=InterviewResponse)
async def interview(request: InterviewRequest):
    questions = get_interview_questions(request.target_role)
    return InterviewResponse(questions=questions)
