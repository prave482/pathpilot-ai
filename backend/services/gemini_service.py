import json
import re
import google.generativeai as genai
from config import GEMINI_API_KEY
from schemas import (
    ResumeData,
    CareerMatch,
    SkillGap,
    SkillItem,
    RoadmapWeek,
    RoadmapTask,
    InterviewQuestion,
    ResumeScore,
    ScoreBreakdown,
)

if GEMINI_API_KEY:
    genai.configure(api_key=GEMINI_API_KEY)


def _get_model():
    if GEMINI_API_KEY:
        return genai.GenerativeModel("gemini-1.5-flash")
    return None


def _call_gemini(prompt: str) -> dict | None:
    model = _get_model()
    if not model:
        return None
    try:
        response = model.generate_content(prompt)
        text = response.text.strip()
        match = re.search(r"```(?:json)?\s*\n?(.*?)\n?\s*```", text, re.DOTALL)
        if match:
            text = match.group(1).strip()
        return json.loads(text)
    except (json.JSONDecodeError, ValueError, IndexError):
        return None


def get_career_matches(resume: ResumeData) -> list[CareerMatch]:
    prompt = f"""You are a career advisor AI. Given this resume data, return exactly 5 career role recommendations with match percentages.

Resume:
Name: {resume.name}
Skills: {', '.join(resume.skills)}
Summary: {resume.summary}
Experience: {json.dumps([e.model_dump() for e in resume.experience])}

Return JSON array of 5 objects with fields:
- role (string)
- match_percentage (int 0-100)
- why_fit (string, 1-2 sentences)
- matched_skills (array of strings)
- missing_skills (array of strings)
- avg_salary (string, range like "$X - $Y")
- growth_outlook (string)

Return ONLY valid JSON, no other text."""

    result = _call_gemini(prompt)
    if result and isinstance(result, list):
        return [CareerMatch(**m) for m in result]
    return _fallback_career_matches(resume)


def get_skill_gap(resume: ResumeData, target_role: str) -> SkillGap:
    prompt = f"""You are a skills analyst AI. Given this resume and a target role, analyze the skill gap.

Resume skills: {', '.join(resume.skills)}
Target role: {target_role}

Return JSON with fields:
- role (string)
- has_skills (array of {{name, level (0-100), category}})
- needs_skills (array of {{name, level (0-100), category}})
- gap_skills (array of {{name, level (0-100), category}})

Return ONLY valid JSON."""

    result = _call_gemini(prompt)
    if result:
        return SkillGap(**result)
    return _fallback_skill_gap(resume, target_role)


def get_roadmap(target_role: str, gap_skills: list[str]) -> list[RoadmapWeek]:
    prompt = f"""You are a learning coach AI. Create a 4-week learning roadmap.

Target role: {target_role}
Skills to learn: {', '.join(gap_skills)}

Return JSON array of 4 objects with fields:
- week (int 1-4)
- title (string)
- tasks (array of {{id, title, completed: false, estimated_hours}})
- resources (array of strings, URLs or resource names)

Return ONLY valid JSON."""

    result = _call_gemini(prompt)
    if result and isinstance(result, list):
        return [RoadmapWeek(**w) for w in result]
    return _fallback_roadmap(gap_skills)


def get_interview_questions(target_role: str) -> list[InterviewQuestion]:
    prompt = f"""You are an interview coach AI. Generate 6 interview questions for: {target_role}

Return JSON array of 6 objects with fields:
- id (string like "q1", "q2"...)
- category ("hr", "technical", or "coding")
- question (string)
- answer (string, suggested approach)
- tips (array of 3 strings)
- difficulty ("easy", "medium", or "hard")

Include 2 HR, 2 technical, 2 coding questions.
Return ONLY valid JSON."""

    result = _call_gemini(prompt)
    if result and isinstance(result, list):
        return [InterviewQuestion(**q) for q in result]
    return _fallback_interview_questions(target_role)


def get_resume_score(resume: ResumeData) -> ResumeScore:
    prompt = f"""You are a resume scoring AI. Score this resume.

Name: {resume.name}
Skills: {', '.join(resume.skills)} ({len(resume.skills)} skills)
Summary: {resume.summary}
Experience entries: {len(resume.experience)}
Education entries: {len(resume.education)}

Return JSON with fields:
- overall (int 0-100)
- ats_score (int 0-100)
- suggestions (array of 5 strings)
- breakdown: {{formatting, keywords, experience, education, skills}} each int 0-100

Return ONLY valid JSON."""

    result = _call_gemini(prompt)
    if result:
        return ResumeScore(**result)
    return _fallback_score(resume)


def _fallback_career_matches(resume: ResumeData) -> list[CareerMatch]:
    return [
        CareerMatch(
            role="Senior Frontend Engineer",
            match_percentage=92,
            why_fit=f"Strong foundation in {', '.join(resume.skills[:3])} with proven experience.",
            matched_skills=resume.skills[:5],
            missing_skills=["GraphQL", "Performance Optimization", "Design Systems"],
            avg_salary="$140,000 - $180,000",
            growth_outlook="High demand, 25% growth projected",
        ),
        CareerMatch(
            role="Full-Stack Developer",
            match_percentage=87,
            why_fit="End-to-end development experience with modern frameworks.",
            matched_skills=resume.skills[:6],
            missing_skills=["System Design", "Microservices", "Kubernetes"],
            avg_salary="$130,000 - $170,000",
            growth_outlook="Steady demand, 18% growth projected",
        ),
        CareerMatch(
            role="Sustainability Tech Lead",
            match_percentage=78,
            why_fit="Technical skills combined with purpose-driven approach.",
            matched_skills=resume.skills[:4],
            missing_skills=["Environmental Data Science", "IoT", "Team Leadership"],
            avg_salary="$150,000 - $190,000",
            growth_outlook="Emerging field, 35% growth projected",
        ),
        CareerMatch(
            role="DevOps Engineer",
            match_percentage=71,
            why_fit="Infrastructure and deployment experience provides strong foundation.",
            matched_skills=resume.skills[:3],
            missing_skills=["Terraform", "CI/CD Advanced", "Monitoring"],
            avg_salary="$135,000 - $175,000",
            growth_outlook="High demand, 22% growth projected",
        ),
        CareerMatch(
            role="Data Engineer",
            match_percentage=64,
            why_fit="Programming and database skills transfer well to data engineering.",
            matched_skills=resume.skills[:3],
            missing_skills=["Spark", "Airflow", "Data Modeling"],
            avg_salary="$125,000 - $165,000",
            growth_outlook="Growing demand, 20% growth projected",
        ),
    ]


def _fallback_skill_gap(resume: ResumeData, target_role: str) -> SkillGap:
    return SkillGap(
        role=target_role,
        has_skills=[SkillItem(name=s, level=80, category="Technical") for s in resume.skills[:7]],
        needs_skills=[
            SkillItem(name="GraphQL", level=80, category="Backend"),
            SkillItem(name="Performance Optimization", level=85, category="Frontend"),
            SkillItem(name="Design Systems", level=75, category="Frontend"),
            SkillItem(name="Testing", level=85, category="Quality"),
            SkillItem(name="CI/CD", level=70, category="Tools"),
        ],
        gap_skills=[
            SkillItem(name="GraphQL", level=20, category="Backend"),
            SkillItem(name="Performance Optimization", level=30, category="Frontend"),
            SkillItem(name="Design Systems", level=15, category="Frontend"),
            SkillItem(name="Testing", level=40, category="Quality"),
            SkillItem(name="CI/CD", level=35, category="Tools"),
        ],
    )


def _fallback_roadmap(gap_skills: list[str]) -> list[RoadmapWeek]:
    weeks = []
    for i, skill in enumerate(gap_skills[:4]):
        weeks.append(
            RoadmapWeek(
                week=i + 1,
                title=f"{skill} Fundamentals",
                tasks=[
                    RoadmapTask(id=f"{i+1}a", title=f"Study {skill} documentation and tutorials", completed=False, estimated_hours=4),
                    RoadmapTask(id=f"{i+1}b", title=f"Build a small project using {skill}", completed=False, estimated_hours=5),
                    RoadmapTask(id=f"{i+1}c", title=f"Complete advanced {skill} exercises", completed=False, estimated_hours=3),
                ],
                resources=[
                    f"https://docs.python.org/3/tutorial/index.html",
                    f"https://www.freecodecamp.org/news/{skill.lower().replace(' ', '-')}-tutorial/",
                    f"https://en.wikipedia.org/wiki/{skill.replace(' ', '_')}",
                ],
            )
        )
    return weeks


def _fallback_interview_questions(target_role: str) -> list[InterviewQuestion]:
    return [
        InterviewQuestion(id="q1", category="hr", question=f"Tell me about your experience relevant to {target_role}.", answer="Use STAR method to describe relevant projects.", tips=["Quantify results", "Show impact", "Be specific"], difficulty="easy"),
        InterviewQuestion(id="q2", category="hr", question="Why are you interested in this role?", answer="Connect your skills and passion to the role requirements.", tips=["Research the company", "Be authentic", "Show enthusiasm"], difficulty="easy"),
        InterviewQuestion(id="q3", category="technical", question="Explain a complex technical concept you've implemented.", answer="Walk through architecture decisions and trade-offs.", tips=["Draw diagrams", "Discuss trade-offs", "Show depth"], difficulty="medium"),
        InterviewQuestion(id="q4", category="technical", question=f"How would you design a system for a {target_role} use case?", answer="Discuss scalability, data flow, and key components.", tips=["Think about scale", "Mention monitoring", "Discuss caching"], difficulty="hard"),
        InterviewQuestion(id="q5", category="coding", question="Implement a function that processes data efficiently.", answer="Focus on time and space complexity.", tips=["Consider edge cases", "Write clean code", "Add tests"], difficulty="medium"),
        InterviewQuestion(id="q6", category="coding", question="Solve an algorithmic problem related to data structures.", answer="Start with brute force, then optimize.", tips=["Clarify requirements", "Think aloud", "Test edge cases"], difficulty="hard"),
    ]


def _fallback_score(resume: ResumeData) -> ResumeScore:
    skill_count = len(resume.skills)
    base = min(85, 50 + skill_count * 3)
    return ResumeScore(
        overall=base,
        ats_score=max(60, base - 10),
        suggestions=[
            "Add more quantifiable achievements with metrics",
            "Include relevant keywords for target roles",
            "Add a dedicated Projects section",
            "Strengthen your summary with specific career goals",
            "Include certifications if available",
        ],
        breakdown=ScoreBreakdown(
            formatting=88,
            keywords=72,
            experience=85,
            education=78,
            skills=80,
        ),
    )
