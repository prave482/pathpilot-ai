import { motion } from "framer-motion";
import { useTheme } from "../context/ThemeContext";
import { useApp } from "../context/AppContext";
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";
import { CheckCircle, AlertTriangle, XCircle } from "lucide-react";

export default function SkillGapPage() {
  const { theme } = useTheme();
  const { skillGap } = useApp();
  const isDark = theme === "dark";

  if (!skillGap) {
    return (
      <div className="text-center py-20">
        <p className={isDark ? "text-navy-400" : "text-navy-500"}>
          No skill gap data available. Upload a resume first.
        </p>
      </div>
    );
  }

  const radarData = skillGap.gap_skills.map((s) => ({
    skill: s.name,
    current: s.level,
    required: skillGap.needs_skills.find((n) => n.name === s.name)?.level ?? 80,
  }));

  const barData = [
    { name: "Have", count: skillGap.has_skills.length, fill: "#22C55E" },
    { name: "Need", count: skillGap.needs_skills.length, fill: "#3B82F6" },
    { name: "Gap", count: skillGap.gap_skills.length, fill: "#F59E0B" },
  ];

  return (
    <div className="space-y-8">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className={`text-2xl font-bold font-heading ${isDark ? "text-navy-50" : "text-navy-900"}`}>
          Skill Gap Analysis
        </h1>
        <p className={`mt-1 ${isDark ? "text-navy-400" : "text-navy-500"}`}>
          Target role: <span className="text-emerald-brand font-medium">{skillGap.role}</span>
        </p>
      </motion.div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className={`rounded-2xl p-6 ${
            isDark ? "bg-navy-800 border border-white/[0.08]" : "bg-white border border-navy-100 shadow-sm"
          }`}
        >
          <h3 className={`font-heading font-semibold mb-4 ${isDark ? "text-navy-100" : "text-navy-800"}`}>
            Skill Radar
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <RadarChart data={radarData}>
              <PolarGrid stroke={isDark ? "rgba(255,255,255,0.08)" : "rgba(15,23,42,0.08)"} />
              <PolarAngleAxis
                dataKey="skill"
                tick={{ fill: isDark ? "#94A3B8" : "#64748B", fontSize: 12 }}
              />
              <PolarRadiusAxis
                angle={90}
                domain={[0, 100]}
                tick={{ fill: isDark ? "#64748B" : "#94A3B8", fontSize: 10 }}
              />
              <Radar name="Current" dataKey="current" stroke="#10B981" fill="#10B981" fillOpacity={0.3} />
              <Radar name="Required" dataKey="required" stroke="#3B82F6" fill="#3B82F6" fillOpacity={0.15} />
              <Legend />
            </RadarChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className={`rounded-2xl p-6 ${
            isDark ? "bg-navy-800 border border-white/[0.08]" : "bg-white border border-navy-100 shadow-sm"
          }`}
        >
          <h3 className={`font-heading font-semibold mb-4 ${isDark ? "text-navy-100" : "text-navy-800"}`}>
            Overview
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={barData}>
              <CartesianGrid strokeDasharray="3 3" stroke={isDark ? "rgba(255,255,255,0.05)" : "rgba(15,23,42,0.05)"} />
              <XAxis dataKey="name" tick={{ fill: isDark ? "#94A3B8" : "#64748B" }} />
              <YAxis tick={{ fill: isDark ? "#94A3B8" : "#64748B" }} />
              <Tooltip
                contentStyle={{
                  background: isDark ? "#1E293B" : "#fff",
                  border: isDark ? "1px solid rgba(255,255,255,0.08)" : "1px solid #E2E8F0",
                  borderRadius: "12px",
                  color: isDark ? "#F1F5F9" : "#0F172A",
                }}
              />
              <Bar dataKey="count" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Skill Lists */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className={`rounded-2xl p-6 ${
            isDark ? "bg-navy-800 border border-white/[0.08]" : "bg-white border border-navy-100 shadow-sm"
          }`}
        >
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-green-success/10 flex items-center justify-center">
              <CheckCircle className="w-4 h-4 text-green-success" />
            </div>
            <h3 className={`font-semibold ${isDark ? "text-navy-100" : "text-navy-800"}`}>
              You Have
            </h3>
          </div>
          <div className="space-y-2">
            {skillGap.has_skills.map((skill) => (
              <div key={skill.name} className="flex items-center justify-between">
                <span className={`text-sm ${isDark ? "text-navy-300" : "text-navy-600"}`}>
                  {skill.name}
                </span>
                <div className="flex items-center gap-2">
                  <div className={`w-16 h-1.5 rounded-full ${isDark ? "bg-navy-700" : "bg-navy-200"}`}>
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8 }}
                      className="h-full rounded-full bg-green-success"
                    />
                  </div>
                  <span className={`text-xs tabular-nums ${isDark ? "text-navy-400" : "text-navy-500"}`}>
                    {skill.level}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className={`rounded-2xl p-6 ${
            isDark ? "bg-navy-800 border border-white/[0.08]" : "bg-white border border-navy-100 shadow-sm"
          }`}
        >
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-blue-accent/10 flex items-center justify-center">
              <AlertTriangle className="w-4 h-4 text-blue-accent" />
            </div>
            <h3 className={`font-semibold ${isDark ? "text-navy-100" : "text-navy-800"}`}>
              Role Needs
            </h3>
          </div>
          <div className="space-y-2">
            {skillGap.needs_skills.map((skill) => (
              <div key={skill.name} className="flex items-center justify-between">
                <span className={`text-sm ${isDark ? "text-navy-300" : "text-navy-600"}`}>
                  {skill.name}
                </span>
                <div className="flex items-center gap-2">
                  <div className={`w-16 h-1.5 rounded-full ${isDark ? "bg-navy-700" : "bg-navy-200"}`}>
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8 }}
                      className="h-full rounded-full bg-blue-accent"
                    />
                  </div>
                  <span className={`text-xs tabular-nums ${isDark ? "text-navy-400" : "text-navy-500"}`}>
                    {skill.level}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className={`rounded-2xl p-6 ${
            isDark ? "bg-navy-800 border border-white/[0.08]" : "bg-white border border-navy-100 shadow-sm"
          }`}
        >
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-amber-warn/10 flex items-center justify-center">
              <XCircle className="w-4 h-4 text-amber-warn" />
            </div>
            <h3 className={`font-semibold ${isDark ? "text-navy-100" : "text-navy-800"}`}>
              Gap
            </h3>
          </div>
          <div className="space-y-2">
            {skillGap.gap_skills.map((skill) => (
              <div key={skill.name} className="flex items-center justify-between">
                <span className={`text-sm ${isDark ? "text-navy-300" : "text-navy-600"}`}>
                  {skill.name}
                </span>
                <div className="flex items-center gap-2">
                  <div className={`w-16 h-1.5 rounded-full ${isDark ? "bg-navy-700" : "bg-navy-200"}`}>
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8 }}
                      className="h-full rounded-full bg-amber-warn"
                    />
                  </div>
                  <span className={`text-xs tabular-nums ${isDark ? "text-navy-400" : "text-navy-500"}`}>
                    {skill.level}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
