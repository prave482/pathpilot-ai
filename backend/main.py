from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from database import engine, Base
from routes import resume, career, tools

Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="PathPilot AI",
    description="AI-powered career and skill navigator",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(resume.router, prefix="/api")
app.include_router(career.router, prefix="/api")
app.include_router(tools.router, prefix="/api")


@app.get("/api/health")
async def health():
    return {"status": "ok", "service": "PathPilot AI"}
