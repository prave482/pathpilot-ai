import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../context/ThemeContext";
import { useApp } from "../context/AppContext";
import {
  ChevronDown,
  CheckCircle2,
  Circle,
  Clock,
  BookOpen,
  ExternalLink,
} from "lucide-react";

export default function RoadmapPage() {
  const { theme } = useTheme();
  const { roadmap, setRoadmap } = useApp();
  const isDark = theme === "dark";
  const [expandedWeek, setExpandedWeek] = useState<number | null>(0);

  const toggleTask = (weekIdx: number, taskId: string) => {
    const updated = [...roadmap];
    const task = updated[weekIdx].tasks.find((t) => t.id === taskId);
    if (task) {
      task.completed = !task.completed;
      setRoadmap([...updated]);
    }
  };

  const getWeekProgress = (week: { tasks: { completed: boolean }[] }) => {
    const done = week.tasks.filter((t) => t.completed).length;
    return Math.round((done / week.tasks.length) * 100);
  };

  if (roadmap.length === 0) {
    return (
      <div className="text-center py-20">
        <p className={isDark ? "text-navy-400" : "text-navy-500"}>
          No roadmap data available. Upload a resume first.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className={`text-2xl font-bold font-heading ${isDark ? "text-navy-50" : "text-navy-900"}`}>
          Learning Roadmap
        </h1>
        <p className={`mt-1 ${isDark ? "text-navy-400" : "text-navy-500"}`}>
          Your week-by-week plan to close skill gaps.
        </p>
      </motion.div>

      <div className="relative">
        {/* Animated vertical line */}
        <div className="absolute left-6 top-0 bottom-0 w-0.5">
          <motion.div
            initial={{ height: 0 }}
            whileInView={{ height: "100%" }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="w-full bg-gradient-to-b from-emerald-brand via-blue-accent to-purple-500 rounded-full"
          />
        </div>

        <div className="space-y-4">
          {roadmap.map((week, weekIdx) => {
            const progress = getWeekProgress(week);
            const isExpanded = expandedWeek === weekIdx;

            return (
              <motion.div
                key={week.week}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: weekIdx * 0.1 }}
                className="relative pl-16"
              >
                {/* Week dot */}
                <div
                  className={`absolute left-3.5 top-6 w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                    progress === 100
                      ? "bg-emerald-brand border-emerald-brand"
                      : isDark
                      ? "bg-navy-900 border-emerald-brand"
                      : "bg-white border-emerald-brand"
                  }`}
                >
                  {progress === 100 && (
                    <CheckCircle2 className="w-3 h-3 text-white" />
                  )}
                </div>

                <div
                  className={`rounded-2xl overflow-hidden transition-shadow hover:shadow-lg ${
                    isDark
                      ? "bg-navy-800 border border-white/[0.08]"
                      : "bg-white border border-navy-100 shadow-sm"
                  }`}
                >
                  <button
                    onClick={() => setExpandedWeek(isExpanded ? null : weekIdx)}
                    className="w-full p-5 flex items-center justify-between text-left"
                  >
                    <div className="flex items-center gap-4">
                      <div className="flex flex-col">
                        <span className="text-xs font-medium text-emerald-brand">
                          Week {week.week}
                        </span>
                        <span
                          className={`font-heading font-semibold ${
                            isDark ? "text-navy-50" : "text-navy-900"
                          }`}
                        >
                          {week.title}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-2">
                        <div
                          className={`w-20 h-1.5 rounded-full ${
                            isDark ? "bg-navy-700" : "bg-navy-200"
                          }`}
                        >
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${progress}%` }}
                            className="h-full rounded-full bg-emerald-brand"
                          />
                        </div>
                        <span
                          className={`text-xs tabular-nums ${
                            isDark ? "text-navy-400" : "text-navy-500"
                          }`}
                        >
                          {progress}%
                        </span>
                      </div>
                      <motion.div
                        animate={{ rotate: isExpanded ? 180 : 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <ChevronDown
                          className={`w-5 h-5 ${
                            isDark ? "text-navy-400" : "text-navy-500"
                          }`}
                        />
                      </motion.div>
                    </div>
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
                          <div className="pt-4 space-y-3">
                            {week.tasks.map((task) => (
                              <div
                                key={task.id}
                                className="flex items-start gap-3"
                              >
                                <button
                                  onClick={() => toggleTask(weekIdx, task.id)}
                                  className="mt-0.5 flex-shrink-0"
                                >
                                  {task.completed ? (
                                    <CheckCircle2 className="w-5 h-5 text-emerald-brand" />
                                  ) : (
                                    <Circle
                                      className={`w-5 h-5 ${
                                        isDark
                                          ? "text-navy-500"
                                          : "text-navy-300"
                                      }`}
                                    />
                                  )}
                                </button>
                                <div className="flex-1">
                                  <p
                                    className={`text-sm ${
                                      task.completed
                                        ? isDark
                                          ? "text-navy-500 line-through"
                                          : "text-navy-400 line-through"
                                        : isDark
                                        ? "text-navy-200"
                                        : "text-navy-700"
                                    }`}
                                  >
                                    {task.title}
                                  </p>
                                  <div className="flex items-center gap-1 mt-1">
                                    <Clock className="w-3 h-3 text-navy-400" />
                                    <span className="text-xs text-navy-400">
                                      {task.estimated_hours}h
                                    </span>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>

                          <div className="mt-4 pt-4 border-t border-white/[0.06]">
                            <div className="flex items-center gap-2 mb-2">
                              <BookOpen className="w-4 h-4 text-blue-accent" />
                              <span
                                className={`text-sm font-medium ${
                                  isDark ? "text-navy-200" : "text-navy-700"
                                }`}
                              >
                                Resources
                              </span>
                            </div>
                            <div className="space-y-1.5">
                              {week.resources.map((resource, i) => {
                                const isUrl = /^https?:\/\//.test(resource);
                                if (isUrl) {
                                  return (
                                    <a
                                      key={i}
                                      href={resource}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className={`flex items-center gap-2 text-sm ${
                                        isDark
                                          ? "text-blue-accent hover:text-blue-400"
                                          : "text-blue-600 hover:text-blue-700"
                                      }`}
                                    >
                                      <ExternalLink className="w-3 h-3" />
                                      {resource}
                                    </a>
                                  );
                                }
                                return (
                                  <div
                                    key={i}
                                    className={`flex items-center gap-2 text-sm ${
                                      isDark ? "text-navy-300" : "text-navy-600"
                                    }`}
                                  >
                                    <BookOpen className="w-3 h-3" />
                                    {resource}
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
