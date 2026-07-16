from fastapi import APIRouter
from schemas import (
    CareerRecommendRequest,
    CareerRecommendResponse,
    SkillGapRequest,
    SkillGap,
)
from services.gemini_service import get_career_matches, get_skill_gap

router = APIRouter(prefix="/career", tags=["career"])


@router.post("/recommend", response_model=CareerRecommendResponse)
async def recommend_careers(request: CareerRecommendRequest):
    matches = get_career_matches(request.resume)
    return CareerRecommendResponse(matches=matches)


@router.post("/skill-gap", response_model=SkillGap)
async def skill_gap(request: SkillGapRequest):
    return get_skill_gap(request.resume, request.target_role)
