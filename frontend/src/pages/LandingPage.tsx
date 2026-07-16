import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";
import {
  Compass,
  Target,
  BarChart3,
  Map,
  MessageSquare,
  FileText,
  ArrowRight,
  Zap,
  Briefcase,
  TrendingUp,
  Shield,
  Sparkles,
} from "lucide-react";

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.4 },
};

export default function LandingPage() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const features = [
    {
      icon: Target,
      title: "AI Career Matching",
      desc: "Get personalized role recommendations with match percentages based on your unique skill profile.",
      color: "from-emerald-brand to-emerald-dark",
    },
    {
      icon: BarChart3,
      title: "Skill Gap Analysis",
      desc: "See exactly what skills you're missing for your dream role, visualized with interactive charts.",
      color: "from-blue-accent to-blue-600",
    },
    {
      icon: Map,
      title: "Learning Roadmap",
      desc: "Week-by-week learning plans tailored to close your skill gaps with curated resources.",
      color: "from-purple-500 to-purple-700",
    },
    {
      icon: MessageSquare,
      title: "Interview Prep",
      desc: "AI-generated interview questions with answers and tips, categorized by type and difficulty.",
      color: "from-amber-warn to-orange-500",
    },
    {
      icon: FileText,
      title: "PDF Reports",
      desc: "Download branded reports with your resume score, ATS analysis, and improvement suggestions.",
      color: "from-pink-500 to-rose-600",
    },
    {
      icon: Shield,
      title: "ATS Optimization",
      desc: "Know exactly how your resume scores against applicant tracking systems used by top companies.",
      color: "from-cyan-500 to-teal-600",
    },
  ];

  const stats = [
    { value: "200+", label: "Roles Analyzed" },
    { value: "50K+", label: "Skills Mapped" },
    { value: "95%", label: "Match Accuracy" },
    { value: "4.9★", label: "User Rating" },
  ];

  return (
    <div className={`min-h-screen ${isDark ? "bg-navy-950" : "bg-navy-50"}`}>
      {/* Hero */}
      <section className="relative pt-32 pb-20 px-4 overflow-hidden">
        <div
          className={`absolute inset-0 ${
            isDark
              ? "bg-[radial-gradient(ellipse_at_top,_rgba(16,185,129,0.15),_transparent_50%)]"
              : "bg-[radial-gradient(ellipse_at_top,_rgba(16,185,129,0.08),_transparent_50%)]"
          }`}
        />

        <div className="max-w-7xl mx-auto relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-brand/10 text-emerald-brand text-sm font-medium mb-6">
              <Sparkles className="w-4 h-4" />
              AI-Powered Career Navigation
            </div>

            <h1
              className={`text-4xl sm:text-5xl lg:text-7xl font-bold font-heading leading-tight mb-6 ${
                isDark ? "text-navy-50" : "text-navy-900"
              }`}
            >
              Navigate Your Career
              <br />
              <span className="bg-gradient-to-r from-emerald-brand to-emerald-dark bg-clip-text text-transparent">
                With Confidence
              </span>
            </h1>

            <p
              className={`text-lg sm:text-xl max-w-2xl mx-auto mb-10 ${
                isDark ? "text-navy-300" : "text-navy-500"
              }`}
            >
              Upload your resume and get AI-powered career recommendations, skill gap analysis,
              personalized learning roadmaps, and interview prep — all in one place.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/upload"
                className="flex items-center gap-2 px-8 py-3.5 rounded-xl bg-gradient-to-r from-emerald-brand to-emerald-dark text-white font-semibold hover:shadow-xl hover:shadow-emerald-brand/25 transition-all active:scale-[0.97]"
              >
                <Zap className="w-5 h-5" />
                Get Started Free
                <ArrowRight className="w-5 h-5" />
              </Link>
              <a
                href="#features"
                className={`px-8 py-3.5 rounded-xl font-semibold transition-all ${
                  isDark
                    ? "bg-white/[0.06] text-navy-200 hover:bg-white/[0.1]"
                    : "bg-navy-100 text-navy-700 hover:bg-navy-200"
                }`}
              >
                See How It Works
              </a>
            </div>
          </motion.div>

          {/* Bento Grid */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-5xl mx-auto"
          >
            <div
              className={`md:col-span-2 md:row-span-2 rounded-2xl p-8 ${
                isDark
                  ? "bg-navy-800/50 border border-white/[0.08]"
                  : "bg-white border border-navy-100 shadow-sm"
              }`}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-emerald-brand/10 flex items-center justify-center">
                  <Compass className="w-5 h-5 text-emerald-brand" />
                </div>
                <h3
                  className={`font-heading font-semibold ${
                    isDark ? "text-navy-50" : "text-navy-900"
                  }`}
                >
                  Your Career Dashboard
                </h3>
              </div>
              <div className="grid grid-cols-3 gap-4 mt-6">
                {[
                  { role: "Frontend Engineer", pct: 92 },
                  { role: "Full-Stack Dev", pct: 87 },
                  { role: "Tech Lead", pct: 78 },
                ].map((item, i) => (
                  <motion.div
                    key={item.role}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.4 + i * 0.1 }}
                    className={`rounded-xl p-4 text-center ${
                      isDark ? "bg-navy-900/50" : "bg-navy-50"
                    }`}
                  >
                    <div className="text-2xl font-bold text-emerald-brand tabular-nums font-heading">
                      {item.pct}%
                    </div>
                    <div
                      className={`text-xs mt-1 ${
                        isDark ? "text-navy-400" : "text-navy-500"
                      }`}
                    >
                      {item.role}
                    </div>
                  </motion.div>
                ))}
              </div>
              <div
                className={`mt-6 rounded-xl p-4 ${
                  isDark ? "bg-navy-900/50" : "bg-navy-50"
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span
                    className={`text-sm ${
                      isDark ? "text-navy-300" : "text-navy-600"
                    }`}
                  >
                    Resume Score
                  </span>
                  <span className="text-sm font-bold text-emerald-brand">82/100</span>
                </div>
                <div
                  className={`h-2 rounded-full ${
                    isDark ? "bg-navy-700" : "bg-navy-200"
                  }`}
                >
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: "82%" }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="h-full rounded-full bg-gradient-to-r from-emerald-brand to-emerald-dark"
                  />
                </div>
              </div>
            </div>

            <div
              className={`rounded-2xl p-6 ${
                isDark
                  ? "bg-navy-800/50 border border-white/[0.08]"
                  : "bg-white border border-navy-100 shadow-sm"
              }`}
            >
              <Briefcase className="w-8 h-8 text-blue-accent mb-3" />
              <h4
                className={`font-semibold text-sm mb-1 ${
                  isDark ? "text-navy-50" : "text-navy-900"
                }`}
              >
                200+ Roles
              </h4>
              <p className={`text-xs ${isDark ? "text-navy-400" : "text-navy-500"}`}>
                Analyzed across industries
              </p>
            </div>

            <div
              className={`rounded-2xl p-6 ${
                isDark
                  ? "bg-navy-800/50 border border-white/[0.08]"
                  : "bg-white border border-navy-100 shadow-sm"
              }`}
            >
              <TrendingUp className="w-8 h-8 text-emerald-brand mb-3" />
              <h4
                className={`font-semibold text-sm mb-1 ${
                  isDark ? "text-navy-50" : "text-navy-900"
                }`}
              >
                Future-Proof
              </h4>
              <p className={`text-xs ${isDark ? "text-navy-400" : "text-navy-500"}`}>
                Sustainability-focused career paths
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <motion.div
            {...fadeUp}
            className="grid grid-cols-2 md:grid-cols-4 gap-6"
          >
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className={`text-center p-6 rounded-2xl ${
                  isDark
                    ? "bg-navy-800/50 border border-white/[0.08]"
                    : "bg-white border border-navy-100 shadow-sm"
                }`}
              >
                <div className="text-3xl font-bold font-heading bg-gradient-to-r from-emerald-brand to-emerald-dark bg-clip-text text-transparent tabular-nums">
                  {stat.value}
                </div>
                <div
                  className={`text-sm mt-1 ${
                    isDark ? "text-navy-400" : "text-navy-500"
                  }`}
                >
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div {...fadeUp} className="text-center mb-16">
            <h2
              className={`text-3xl sm:text-4xl font-bold font-heading mb-4 ${
                isDark ? "text-navy-50" : "text-navy-900"
              }`}
            >
              Everything You Need to{" "}
              <span className="bg-gradient-to-r from-emerald-brand to-emerald-dark bg-clip-text text-transparent">
                Level Up
              </span>
            </h2>
            <p
              className={`text-lg max-w-2xl mx-auto ${
                isDark ? "text-navy-300" : "text-navy-500"
              }`}
            >
              From resume analysis to interview prep, PathPilot AI guides every step of your career journey.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                whileHover={{ y: -4 }}
                className={`rounded-2xl p-6 transition-shadow hover:shadow-xl ${
                  isDark
                    ? "bg-navy-800/50 border border-white/[0.08] hover:shadow-emerald-brand/5"
                    : "bg-white border border-navy-100 shadow-sm hover:shadow-lg"
                }`}
              >
                <div
                  className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4`}
                >
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h3
                  className={`font-heading font-semibold text-lg mb-2 ${
                    isDark ? "text-navy-50" : "text-navy-900"
                  }`}
                >
                  {feature.title}
                </h3>
                <p className={`text-sm leading-relaxed ${isDark ? "text-navy-400" : "text-navy-500"}`}>
                  {feature.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4">
        <motion.div
          {...fadeUp}
          className={`max-w-3xl mx-auto text-center rounded-2xl p-12 ${
            isDark
              ? "bg-gradient-to-br from-navy-800 to-navy-900 border border-white/[0.08]"
              : "bg-gradient-to-br from-white to-navy-50 border border-navy-100 shadow-sm"
          }`}
        >
          <h2
            className={`text-3xl font-bold font-heading mb-4 ${
              isDark ? "text-navy-50" : "text-navy-900"
            }`}
          >
            Ready to Navigate Your Path?
          </h2>
          <p
            className={`text-lg mb-8 ${isDark ? "text-navy-300" : "text-navy-500"}`}
          >
            Upload your resume and get personalized career insights in minutes.
          </p>
          <Link
            to="/upload"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-gradient-to-r from-emerald-brand to-emerald-dark text-white font-semibold hover:shadow-xl hover:shadow-emerald-brand/25 transition-all active:scale-[0.97]"
          >
            <Zap className="w-5 h-5" />
            Start Your Journey
            <ArrowRight className="w-5 h-5" />
          </Link>
        </motion.div>
      </section>

      {/* Footer */}
      <footer
        className={`py-8 px-4 border-t ${
          isDark ? "border-white/[0.08]" : "border-navy-100"
        }`}
      >
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-gradient-to-br from-emerald-brand to-emerald-dark flex items-center justify-center">
              <Compass className="w-4 h-4 text-white" />
            </div>
            <span
              className={`font-heading font-semibold text-sm ${
                isDark ? "text-navy-300" : "text-navy-600"
              }`}
            >
              PathPilot AI
            </span>
          </div>
          <p className={`text-sm ${isDark ? "text-navy-500" : "text-navy-400"}`}>
            Built for a sustainable future.
          </p>
        </div>
      </footer>
    </div>
  );
}
