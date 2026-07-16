import os
from fastapi import APIRouter, UploadFile, File, HTTPException
from schemas import ResumeData, UploadResponse
from services.resume_parser import extract_text_from_pdf, parse_resume_text
from config import UPLOAD_DIR

router = APIRouter(prefix="/resume", tags=["resume"])


@router.post("/upload", response_model=UploadResponse)
async def upload_resume(file: UploadFile = File(...)):
    if not file.filename or not file.filename.endswith(".pdf"):
        raise HTTPException(status_code=400, detail="Only PDF files are accepted.")

    content = await file.read()
    if len(content) > 10 * 1024 * 1024:
        raise HTTPException(status_code=400, detail="File too large (max 10MB).")

    os.makedirs(UPLOAD_DIR, exist_ok=True)

    try:
        text = extract_text_from_pdf(content)
        resume = parse_resume_text(text)
        return UploadResponse(resume=resume)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to parse resume: {str(e)}")


@router.post("/analyze")
async def analyze_resume(resume: ResumeData):
    from services.gemini_service import get_career_matches, get_resume_score

    matches = get_career_matches(resume)
    score = get_resume_score(resume)
    return {"matches": matches, "score": score}


@router.post("/score")
async def get_score(resume: ResumeData):
    from services.gemini_service import get_resume_score

    return get_resume_score(resume)
