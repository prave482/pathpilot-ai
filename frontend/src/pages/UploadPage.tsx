import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../context/ThemeContext";
import { useApp } from "../context/AppContext";
import ResumeUpload from "../components/ResumeUpload";
import {
  mockResume,
  mockCareerMatches,
  mockSkillGap,
  mockRoadmap,
  mockInterviewQuestions,
  mockResumeScore,
} from "../api/mockData";
import {
  uploadResume,
  analyzeResume,
  getSkillGap,
  getRoadmap,
  getInterviewQuestions,
} from "../api/client";
import { FileSearch, Brain, Map, MessageSquare } from "lucide-react";

const analysisSteps = [
  { icon: FileSearch, text: "Reading your resume…" },
  { icon: Brain, text: "Matching career paths…" },
  { icon: Map, text: "Building your roadmap…" },
  { icon: MessageSquare, text: "Preparing interview questions…" },
];

export default function UploadPage() {
  const { theme } = useTheme();
  const { setResume, setCareerMatches, setSkillGap, setRoadmap, setInterviewQuestions, setResumeScore, setIsAnalyzing, isAnalyzing, analysisStep, setAnalysisStep } = useApp();
  const navigate = useNavigate();
  const [isUploading, setIsUploading] = useState(false);

  const handleFileSelected = async (file: File) => {
    setIsUploading(true);
    setIsAnalyzing(true);

    try {
      setAnalysisStep(analysisSteps[0].text);
      const { resume } = await uploadResume(file);

      setAnalysisStep(analysisSteps[1].text);
      const { matches, score } = await analyzeResume(resume);
      setResume(resume);
      setCareerMatches(matches);
      setResumeScore(score);

      const targetRole = matches[0]?.role || "Software Engineer";

      setAnalysisStep(analysisSteps[2].text);
      const gap = await getSkillGap({ resume, target_role: targetRole });
      setSkillGap(gap);

      const roadmap = await getRoadmap({
        target_role: targetRole,
        gap_skills: gap.gap_skills.map((s) => s.name),
      });
      setRoadmap(roadmap.roadmap);

      setAnalysisStep(analysisSteps[3].text);
      const { questions } = await getInterviewQuestions({ target_role: targetRole });
      setInterviewQuestions(questions);
    } catch {
      setResume(mockResume);
      setCareerMatches(mockCareerMatches);
      setSkillGap(mockSkillGap);
      setRoadmap(mockRoadmap);
      setInterviewQuestions(mockInterviewQuestions);
      setResumeScore(mockResumeScore);
    }

    setIsAnalyzing(false);
    setIsUploading(false);
    navigate("/dashboard");
  };

  const isDark = theme === "dark";

  return (
    <div className={`min-h-screen pt-24 pb-16 px-4 ${isDark ? "bg-navy-950" : "bg-navy-50"}`}>
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-10"
        >
          <h1
            className={`text-3xl sm:text-4xl font-bold font-heading mb-3 ${
              isDark ? "text-navy-50" : "text-navy-900"
            }`}
          >
            Upload Your Resume
          </h1>
          <p className={`text-lg ${isDark ? "text-navy-300" : "text-navy-500"}`}>
            We'll analyze your skills and match you with the best career paths.
          </p>
        </motion.div>

        <ResumeUpload onFileSelected={handleFileSelected} isUploading={isUploading} />

        <AnimatePresence>
          {isAnalyzing && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className={`mt-8 rounded-2xl p-8 ${
                isDark ? "bg-navy-800/50 border border-white/[0.08]" : "bg-white border border-navy-100 shadow-sm"
              }`}
            >
              <div className="flex flex-col items-center">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  className="w-12 h-12 rounded-full border-2 border-emerald-brand/20 border-t-emerald-brand mb-4"
                />
                <p
                  className={`text-sm font-medium ${
                    isDark ? "text-navy-200" : "text-navy-700"
                  }`}
                >
                  {analysisStep}
                </p>
                <div className="flex gap-1 mt-4">
                  {[0, 1, 2].map((i) => (
                    <motion.div
                      key={i}
                      animate={{ opacity: [0.3, 1, 0.3] }}
                      transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
                      className="w-2 h-2 rounded-full bg-emerald-brand"
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
