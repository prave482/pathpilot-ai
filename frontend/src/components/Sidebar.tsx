import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Target,
  BarChart3,
  Map,
  MessageSquare,
  FileText,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import { useSidebar } from "../context/SidebarContext";

const sidebarLinks = [
  { to: "/dashboard", icon: Target, label: "Overview" },
  { to: "/dashboard/career", icon: BarChart3, label: "Career Match" },
  { to: "/dashboard/skill-gap", icon: Target, label: "Skill Gap" },
  { to: "/dashboard/roadmap", icon: Map, label: "Roadmap" },
  { to: "/dashboard/interview", icon: MessageSquare, label: "Interview Prep" },
  { to: "/dashboard/report", icon: FileText, label: "Report" },
];

export default function Sidebar() {
  const { theme } = useTheme();
  const location = useLocation();
  const { collapsed, toggleCollapsed } = useSidebar();

  return (
    <motion.aside
      animate={{ width: collapsed ? 72 : 256 }}
      transition={{ duration: 0.2 }}
      className={`fixed left-0 top-16 bottom-0 z-40 flex flex-col ${
        theme === "dark"
          ? "bg-navy-900 border-r border-white/[0.08]"
          : "bg-white border-r border-navy-900/[0.08]"
      }`}
    >
      <div className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
        {sidebarLinks.map((link) => {
          const isActive = location.pathname === link.to;
          return (
            <Link
              key={link.to}
              to={link.to}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                isActive
                  ? "bg-emerald-brand/10 text-emerald-brand"
                  : theme === "dark"
                  ? "text-navy-300 hover:bg-white/[0.06] hover:text-navy-100"
                  : "text-navy-500 hover:bg-navy-100 hover:text-navy-900"
              }`}
            >
              <link.icon className="w-5 h-5 flex-shrink-0" />
              {!collapsed && <span>{link.label}</span>}
            </Link>
          );
        })}
      </div>

      <button
        onClick={() => toggleCollapsed()}
        className={`m-3 p-2 rounded-xl transition-colors ${
          theme === "dark"
            ? "hover:bg-white/[0.08] text-navy-400"
            : "hover:bg-navy-100 text-navy-500"
        }`}
      >
        {collapsed ? (
          <ChevronRight className="w-5 h-5" />
        ) : (
          <ChevronLeft className="w-5 h-5" />
        )}
      </button>
    </motion.aside>
  );
}
