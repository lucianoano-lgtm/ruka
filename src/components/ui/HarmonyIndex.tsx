"use client";

interface HarmonyIndexProps {
  /** Percentage from 0 to 100 (e.g. 85 -> 8,5 de 10) */
  progress: number;
  size?: "regular" | "compacto";
  className?: string;
}

export function HarmonyIndex({
  progress,
  size = "regular",
  className = "",
}: HarmonyIndexProps) {
  const clamped = Math.max(0, Math.min(100, progress));
  const dimension = size === "compacto" ? 80 : 120;
  const strokeWidth = size === "compacto" ? 6 : 8;
  const radius = (dimension - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (clamped / 100) * circumference;

  const score = (clamped / 10).toFixed(1).replace(".", ",");

  return (
    <div
      className={`relative flex shrink-0 flex-col items-center justify-center ${className}`.trim()}
      style={{ width: dimension, height: dimension }}
      aria-label={`Índice de Armonía ${score} de 10`}
    >
      <svg
        width={dimension}
        height={dimension}
        viewBox={`0 0 ${dimension} ${dimension}`}
        className="absolute inset-0 -rotate-90"
      >
        <circle
          cx={dimension / 2}
          cy={dimension / 2}
          r={radius}
          fill="none"
          stroke="var(--color-surface-card)"
          strokeWidth={strokeWidth}
        />
        <circle
          cx={dimension / 2}
          cy={dimension / 2}
          r={radius}
          fill="none"
          stroke="var(--color-brand-primary)"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="transition-all duration-300"
        />
      </svg>
      <span
        className={`relative z-10 font-bold text-[var(--color-text-primary)] ${
          size === "compacto" ? "text-[22px] leading-[26px]" : "text-display-armonia"
        }`}
      >
        {score}
      </span>
      <span className="relative z-10 text-caption-micro text-[var(--color-text-primary)]">
        de 10
      </span>
    </div>
  );
}
