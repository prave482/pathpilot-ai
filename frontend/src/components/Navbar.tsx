import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Moon,
  Sun,
  Menu,
  X,
  Compass,
  Zap,
} from "lucide-react";
import { useTheme } from "../context/ThemeContext";

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const isDashboard = location.pathname.startsWith("/dashboard");

  const navLinks = [
    { to: "/", label: "Home" },
    { to: "/upload", label: "Upload Resume" },
  ];

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.3 }}
      className={`fixed top-0 left-0 right-0 z-50 ${
        theme === "dark"
          ? "bg-navy-950/80 border-b border-white/[0.08]"
          : "bg-white/80 border-b border-navy-900/[0.08]"
      } backdrop-blur-xl`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-brand to-emerald-dark flex items-center justify-center">
              <Compass className="w-5 h-5 text-white" />
            </div>
            <span
              className={`font-heading font-bold text-lg ${
                theme === "dark" ? "text-navy-50" : "text-navy-900"
              }`}
            >
              PathPilot
            </span>
            <span className="text-xs px-1.5 py-0.5 rounded-full bg-emerald-brand/10 text-emerald-brand font-medium">
              AI
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-6">
            {!isDashboard &&
              navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`text-sm font-medium transition-colors ${
                    theme === "dark"
                      ? "text-navy-300 hover:text-navy-50"
                      : "text-navy-500 hover:text-navy-900"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={toggleTheme}
              className={`p-2 rounded-xl transition-colors ${
                theme === "dark"
                  ? "hover:bg-white/[0.08] text-navy-300"
                  : "hover:bg-navy-100 text-navy-500"
              }`}
              aria-label="Toggle theme"
            >
              {theme === "dark" ? (
                <Sun className="w-5 h-5" />
              ) : (
                <Moon className="w-5 h-5" />
              )}
            </button>

            {!isDashboard && (
              <Link
                to="/upload"
                className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-brand to-emerald-dark text-white text-sm font-semibold hover:shadow-lg hover:shadow-emerald-brand/25 transition-all active:scale-[0.97]"
              >
                <Zap className="w-4 h-4" />
                Get Started
              </Link>
            )}

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className={`md:hidden p-2 rounded-xl ${
                theme === "dark"
                  ? "hover:bg-white/[0.08] text-navy-300"
                  : "hover:bg-navy-100 text-navy-500"
              }`}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className={`md:hidden overflow-hidden ${
              theme === "dark" ? "bg-navy-950/95" : "bg-white/95"
            } backdrop-blur-xl`}
          >
            <div className="px-4 py-4 space-y-2">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setMobileOpen(false)}
                  className={`block px-4 py-2 rounded-xl text-sm font-medium ${
                    theme === "dark"
                      ? "text-navy-300 hover:bg-white/[0.08]"
                      : "text-navy-500 hover:bg-navy-100"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                to="/upload"
                onClick={() => setMobileOpen(false)}
                className="block px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-brand to-emerald-dark text-white text-sm font-semibold text-center"
              >
                Get Started
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
