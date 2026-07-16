import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";
import { useApp } from "../context/AppContext";
import AnimatedMatchRing from "../components/AnimatedMatchRing";
import { Target, BarChart3, Map, MessageSquare, FileText, ArrowRight } from "lucide-react";

export default function DashboardPage() {
  const { theme } = useTheme();
  const { resume, careerMatches, resumeScore } = useApp();
  const isDark = theme === "dark";

  const quickLinks = [
    { to: "/dashboard/career", icon: BarChart3, label: "Career Matches", desc: `${careerMatches.length} roles matched` },
    { to: "/dashboard/skill-gap", icon: Target, label: "Skill Gap", desc: "Analyze your gaps" },
    { to: "/dashboard/roadmap", icon: Map, label: "Learning Roadmap", desc: "Week-by-week plan" },
    { to: "/dashboard/interview", icon: MessageSquare, label: "Interview Prep", desc: "Practice questions" },
    { to: "/dashboard/report", icon: FileText, label: "Full Report", desc: "Download PDF" },
  ];

  return (
    <div className="space-y-8">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className={`text-2xl font-bold font-heading ${isDark ? "text-navy-50" : "text-navy-900"}`}>
          Welcome back{resume?.name ? `, ${resume.name.split(" ")[0]}` : ""}
        </h1>
        <p className={`mt-1 ${isDark ? "text-navy-400" : "text-navy-500"}`}>
          Here's your career analysis overview.
        </p>
      </motion.div>

      {/* Score Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className={`rounded-2xl p-6 flex flex-col items-center ${
            isDark ? "bg-navy-800 border border-white/[0.08]" : "bg-white border border-navy-100 shadow-sm"
          }`}
        >
          <AnimatedMatchRing percentage={resumeScore?.overall ?? 0} label="Resume Score" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className={`rounded-2xl p-6 flex flex-col items-center ${
            isDark ? "bg-navy-800 border border-white/[0.08]" : "bg-white border border-navy-100 shadow-sm"
          }`}
        >
          <AnimatedMatchRing percentage={resumeScore?.ats_score ?? 0} label="ATS Score" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className={`rounded-2xl p-6 flex flex-col items-center ${
            isDark ? "bg-navy-800 border border-white/[0.08]" : "bg-white border border-navy-100 shadow-sm"
          }`}
        >
          <div className="text-center">
            <div className={`text-4xl font-bold font-heading tabular-nums ${isDark ? "text-navy-50" : "text-navy-900"}`}>
              {careerMatches.length}
            </div>
            <div className={`text-sm mt-1 ${isDark ? "text-navy-400" : "text-navy-500"}`}>
              Career Matches
            </div>
            <div className="mt-3 text-xs text-emerald-brand font-medium">
              Top: {careerMatches[0]?.role ?? "N/A"}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Top Matches */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className={`text-lg font-semibold font-heading ${isDark ? "text-navy-50" : "text-navy-900"}`}>
            Top Career Matches
          </h2>
          <Link
            to="/dashboard/career"
            className="text-sm text-emerald-brand font-medium flex items-center gap-1 hover:underline"
          >
            View all <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {careerMatches.slice(0, 3).map((match, i) => (
            <motion.div
              key={match.role}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + i * 0.08 }}
              whileHover={{ y: -4 }}
              className={`rounded-2xl p-5 transition-shadow hover:shadow-xl ${
                isDark
                  ? "bg-navy-800 border border-white/[0.08] hover:shadow-emerald-brand/5"
                  : "bg-white border border-navy-100 shadow-sm hover:shadow-lg"
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <span
                  className={`text-sm font-semibold ${
                    isDark ? "text-navy-200" : "text-navy-700"
                  }`}
                >
                  {match.role}
                </span>
                <span
                  className="text-sm font-bold tabular-nums"
                  style={{ color: match.match_percentage >= 80 ? "#22C55E" : match.match_percentage >= 60 ? "#10B981" : "#F59E0B" }}
                >
                  {match.match_percentage}%
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {match.matched_skills.slice(0, 3).map((skill) => (
                  <span
                    key={skill}
                    className="px-2 py-0.5 rounded-full text-xs font-medium bg-emerald-brand/10 text-emerald-brand"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Quick Links */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <h2 className={`text-lg font-semibold font-heading mb-4 ${isDark ? "text-navy-50" : "text-navy-900"}`}>
          Quick Actions
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {quickLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`rounded-2xl p-5 flex items-center gap-4 transition-all hover:shadow-lg active:scale-[0.98] ${
                isDark
                  ? "bg-navy-800 border border-white/[0.08] hover:border-emerald-brand/30"
                  : "bg-white border border-navy-100 shadow-sm hover:shadow-md"
              }`}
            >
              <div className="w-10 h-10 rounded-xl bg-emerald-brand/10 flex items-center justify-center flex-shrink-0">
                <link.icon className="w-5 h-5 text-emerald-brand" />
              </div>
              <div>
                <div className={`font-semibold text-sm ${isDark ? "text-navy-100" : "text-navy-800"}`}>
                  {link.label}
                </div>
                <div className={`text-xs ${isDark ? "text-navy-400" : "text-navy-500"}`}>
                  {link.desc}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
