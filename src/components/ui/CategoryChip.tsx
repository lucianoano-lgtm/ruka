"use client";

interface CategoryChipProps {
  label: string;
  active?: boolean;
  count?: number;
  hasAlert?: boolean;
  onClick?: () => void;
  className?: string;
}

export function CategoryChip({
  label,
  active = false,
  count,
  hasAlert = false,
  onClick,
  className = "",
}: CategoryChipProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`inline-flex h-[36px] shrink-0 items-center justify-center gap-1.5 rounded-[var(--radius-button)] px-3.5 text-label-chip transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-primary)] ${
        active
          ? "bg-[var(--color-brand-primary)] text-[var(--color-text-primary)]"
          : "bg-[var(--color-brand-soft)] text-[var(--color-text-primary)] hover:bg-[var(--color-brand-primary)]/20"
      } ${className}`.trim()}
    >
      <span>{label}</span>
      {typeof count === "number" && (
        <span
          className={`inline-flex min-w-[18px] items-center justify-center rounded-full px-1.5 py-0.5 text-[11px] font-semibold leading-none ${
            active
              ? "bg-white/75 text-[var(--color-text-primary)]"
              : hasAlert
              ? "bg-[var(--color-status-agotado)] text-white"
              : "bg-white/80 text-[var(--color-text-secondary)]"
          }`}
        >
          {count}
        </span>
      )}
    </button>
  );
}
