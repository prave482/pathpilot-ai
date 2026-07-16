import { useEffect, useRef, useState } from "react";
import { useTheme } from "../context/ThemeContext";

interface Props {
  percentage: number;
  size?: number;
  strokeWidth?: number;
  label?: string;
}

export default function AnimatedMatchRing({
  percentage,
  size = 120,
  strokeWidth = 8,
  label,
}: Props) {
  const { theme } = useTheme();
  const [animatedValue, setAnimatedValue] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          timer = setTimeout(() => setAnimatedValue(percentage), 200);
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => {
      observer.disconnect();
      clearTimeout(timer);
    };
  }, [percentage]);

  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (animatedValue / 100) * circumference;

  const getColor = (pct: number) => {
    if (pct >= 80) return "#22C55E";
    if (pct >= 60) return "#10B981";
    if (pct >= 40) return "#F59E0B";
    return "#EF4444";
  };

  return (
    <div ref={ref} className="flex flex-col items-center gap-2">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="-rotate-90">
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={theme === "dark" ? "rgba(255,255,255,0.08)" : "rgba(15,23,42,0.08)"}
            strokeWidth={strokeWidth}
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={getColor(percentage)}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            style={{ transition: "stroke-dashoffset 1.2s ease-out" }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span
            className={`text-2xl font-bold tabular-nums font-heading ${
              theme === "dark" ? "text-navy-50" : "text-navy-900"
            }`}
          >
            {animatedValue}%
          </span>
        </div>
      </div>
      {label && (
        <span
          className={`text-xs font-medium ${
            theme === "dark" ? "text-navy-400" : "text-navy-500"
          }`}
        >
          {label}
        </span>
      )}
    </div>
  );
}
