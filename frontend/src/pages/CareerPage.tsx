import { motion } from "framer-motion";
import { useTheme } from "../context/ThemeContext";
import { useApp } from "../context/AppContext";
import AnimatedMatchRing from "../components/AnimatedMatchRing";
import { CheckCircle, XCircle, TrendingUp, DollarSign } from "lucide-react";

export default function CareerPage() {
  const { theme } = useTheme();
  const { careerMatches } = useApp();
  const isDark = theme === "dark";

  return (
    <div className="space-y-8">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className={`text-2xl font-bold font-heading ${isDark ? "text-navy-50" : "text-navy-900"}`}>
          Career Recommendations
        </h1>
        <p className={`mt-1 ${isDark ? "text-navy-400" : "text-navy-500"}`}>
          Roles matched to your skills and experience.
        </p>
      </motion.div>

      <div className="space-y-4">
        {careerMatches.map((match, i) => (
          <motion.div
            key={match.role}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            whileHover={{ y: -2 }}
            className={`rounded-2xl p-6 transition-shadow hover:shadow-xl ${
              isDark
                ? "bg-navy-800 border border-white/[0.08] hover:shadow-emerald-brand/5"
                : "bg-white border border-navy-100 shadow-sm hover:shadow-lg"
            }`}
          >
            <div className="flex flex-col lg:flex-row lg:items-center gap-6">
              <div className="flex-shrink-0">
                <AnimatedMatchRing percentage={match.match_percentage} size={90} strokeWidth={6} />
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-4 mb-2">
                  <h3 className={`text-lg font-semibold font-heading ${isDark ? "text-navy-50" : "text-navy-900"}`}>
                    {match.role}
                  </h3>
                </div>

                <p className={`text-sm mb-4 ${isDark ? "text-navy-300" : "text-navy-600"}`}>
                  {match.why_fit}
                </p>

                <div className="flex flex-wrap gap-4 mb-4">
                  <div className="flex items-center gap-1.5">
                    <DollarSign className="w-4 h-4 text-emerald-brand" />
                    <span className={`text-sm ${isDark ? "text-navy-300" : "text-navy-600"}`}>
                      {match.avg_salary}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <TrendingUp className="w-4 h-4 text-blue-accent" />
                    <span className={`text-sm ${isDark ? "text-navy-300" : "text-navy-600"}`}>
                      {match.growth_outlook}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-4">
                  <div>
                    <span className={`text-xs font-medium mb-1.5 block ${isDark ? "text-navy-400" : "text-navy-500"}`}>
                      Matched Skills
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {match.matched_skills.map((skill) => (
                        <span
                          key={skill}
                          className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-emerald-brand/10 text-emerald-brand"
                        >
                          <CheckCircle className="w-3 h-3" />
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <span className={`text-xs font-medium mb-1.5 block ${isDark ? "text-navy-400" : "text-navy-500"}`}>
                      Missing Skills
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {match.missing_skills.map((skill) => (
                        <span
                          key={skill}
                          className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-amber-warn/10 text-amber-warn"
                        >
                          <XCircle className="w-3 h-3" />
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
