import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import { useTheme } from "../context/ThemeContext";
import { SidebarProvider, useSidebar } from "../context/SidebarContext";
import { motion } from "framer-motion";

function DashboardLayoutInner() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const { collapsed } = useSidebar();
  const sidebarWidth = collapsed ? 72 : 256;

  return (
    <div className={`min-h-screen ${isDark ? "bg-navy-950" : "bg-navy-50"}`}>
      <Sidebar />
      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="pt-20 pb-8 px-4 sm:px-6 lg:px-8 transition-all"
        style={{ marginLeft: sidebarWidth }}
      >
        <div className="max-w-5xl mx-auto">
          <Outlet />
        </div>
      </motion.main>
    </div>
  );
}

export default function DashboardLayout() {
  return (
    <SidebarProvider>
      <DashboardLayoutInner />
    </SidebarProvider>
  );
}
