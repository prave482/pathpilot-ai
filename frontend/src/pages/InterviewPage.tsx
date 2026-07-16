import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../context/ThemeContext";
import { useApp } from "../context/AppContext";
import {
  MessageSquare,
  Code,
  Users,
  ChevronDown,
  Lightbulb,
  Star,
} from "lucide-react";

const categories = [
  { key: "hr", label: "HR / Behavioral", icon: Users },
  { key: "technical", label: "Technical", icon: MessageSquare },
  { key: "coding", label: "Coding", icon: Code },
] as const;

export default function InterviewPage() {
  const { theme } = useTheme();
  const { interviewQuestions } = useApp();
  const isDark = theme === "dark";
  const [activeTab, setActiveTab] = useState<string>("hr");
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filtered = interviewQuestions.filter((q) => q.category === activeTab);

  const difficultyColor = (d: string) => {
    if (d === "easy") return "bg-green-success/10 text-green-success";
    if (d === "medium") return "bg-amber-warn/10 text-amber-warn";
    return "bg-red-500/10 text-red-500";
  };

  return (
    <div className="space-y-8">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className={`text-2xl font-bold font-heading ${isDark ? "text-navy-50" : "text-navy-900"}`}>
          Interview Prep
        </h1>
        <p className={`mt-1 ${isDark ? "text-navy-400" : "text-navy-500"}`}>
          Practice AI-generated questions with answers and tips.
        </p>
      </motion.div>

      {/* Tabs */}
      <div className="flex gap-2">
        {categories.map((cat) => (
          <button
            key={cat.key}
            onClick={() => setActiveTab(cat.key)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
              activeTab === cat.key
                ? "bg-emerald-brand/10 text-emerald-brand"
                : isDark
                ? "bg-navy-800 text-navy-400 hover:text-navy-200"
                : "bg-navy-100 text-navy-500 hover:text-navy-700"
            }`}
          >
            <cat.icon className="w-4 h-4" />
            {cat.label}
          </button>
        ))}
      </div>

      {/* Questions */}
      <div className="space-y-3">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="space-y-3"
          >
            {filtered.map((q, i) => {
              const isExpanded = expandedId === q.id;
              return (
                <motion.div
                  key={q.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.06 }}
                  className={`rounded-2xl overflow-hidden ${
                    isDark
                      ? "bg-navy-800 border border-white/[0.08]"
                      : "bg-white border border-navy-100 shadow-sm"
                  }`}
                >
                  <button
                    onClick={() => setExpandedId(isExpanded ? null : q.id)}
                    className="w-full p-5 flex items-start gap-4 text-left"
                  >
                    <div className="w-8 h-8 rounded-lg bg-emerald-brand/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-sm font-bold text-emerald-brand">
                        {i + 1}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span
                          className={`px-2 py-0.5 rounded-full text-xs font-medium ${difficultyColor(
                            q.difficulty
                          )}`}
                        >
                          {q.difficulty}
                        </span>
                      </div>
                      <p
                        className={`text-sm font-medium ${
                          isDark ? "text-navy-100" : "text-navy-800"
                        }`}
                      >
                        {q.question}
                      </p>
                    </div>
                    <motion.div
                      animate={{ rotate: isExpanded ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                      className="flex-shrink-0 mt-1"
                    >
                      <ChevronDown
                        className={`w-5 h-5 ${
                          isDark ? "text-navy-400" : "text-navy-500"
                        }`}
                      />
                    </motion.div>
                  </button>

                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <div
                          className={`px-5 pb-5 border-t ${
                            isDark ? "border-white/[0.06]" : "border-navy-100"
                          }`}
                        >
                          <div className="pt-4 space-y-4">
                            <div>
                              <h4
                                className={`text-sm font-semibold mb-2 ${
                                  isDark ? "text-navy-200" : "text-navy-700"
                                }`}
                              >
                                Suggested Answer
                              </h4>
                              <p
                                className={`text-sm leading-relaxed ${
                                  isDark ? "text-navy-300" : "text-navy-600"
                                }`}
                              >
                                {q.answer}
                              </p>
                            </div>

                            <div>
                              <div className="flex items-center gap-2 mb-2">
                                <Lightbulb className="w-4 h-4 text-amber-warn" />
                                <h4
                                  className={`text-sm font-semibold ${
                                    isDark ? "text-navy-200" : "text-navy-700"
                                  }`}
                                >
                                  Tips
                                </h4>
                              </div>
                              <ul className="space-y-1.5">
                                {q.tips.map((tip, j) => (
                                  <li
                                    key={j}
                                    className={`flex items-start gap-2 text-sm ${
                                      isDark ? "text-navy-300" : "text-navy-600"
                                    }`}
                                  >
                                    <Star className="w-3 h-3 text-emerald-brand mt-1 flex-shrink-0" />
                                    {tip}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
