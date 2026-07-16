import { useTheme } from "../context/ThemeContext";

export default function SkeletonCard() {
  const { theme } = useTheme();
  return (
    <div
      className={`rounded-2xl p-6 ${
        theme === "dark" ? "bg-navy-800" : "bg-navy-100"
      }`}
    >
      <div className="animate-pulse space-y-4">
        <div
          className={`h-4 rounded-full w-3/4 ${
            theme === "dark" ? "bg-navy-700" : "bg-navy-200"
          }`}
        />
        <div
          className={`h-4 rounded-full w-1/2 ${
            theme === "dark" ? "bg-navy-700" : "bg-navy-200"
          }`}
        />
        <div
          className={`h-20 rounded-xl ${
            theme === "dark" ? "bg-navy-700" : "bg-navy-200"
          }`}
        />
      </div>
    </div>
  );
}
