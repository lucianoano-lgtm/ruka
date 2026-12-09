"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

interface RukaHeaderProps {
  leftLabel?: string;
  leftHref?: string;
  onLeftClick?: () => void;
  rightLabel?: string;
}

export function RukaHeader({
  leftLabel = "‹ Inicio",
  leftHref,
  onLeftClick,
  rightLabel = "Depto 402",
}: RukaHeaderProps) {
  const router = useRouter();

  return (
    <header className="sticky top-0 z-20 flex h-[60px] w-full shrink-0 items-center justify-between border-b border-[var(--color-border-subtle)]/60 bg-[var(--color-surface-card)]/95 px-[16px] text-label-chip text-[var(--color-text-primary)] backdrop-blur md:bg-[var(--color-surface-canvas)]/95 md:px-8">
      {leftHref ? (
        <Link
          href={leftHref}
          className="flex-1 text-left transition-opacity hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-primary)]"
        >
          {leftLabel}
        </Link>
      ) : onLeftClick ? (
        <button
          type="button"
          onClick={onLeftClick}
          className="flex-1 cursor-pointer text-left transition-opacity hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-primary)]"
        >
          {leftLabel}
        </button>
      ) : leftLabel.startsWith("‹") ? (
        <button
          type="button"
          onClick={() => router.back()}
          className="flex-1 cursor-pointer text-left transition-opacity hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-primary)]"
        >
          {leftLabel}
        </button>
      ) : (
        <span className="flex-1 text-left">{leftLabel}</span>
      )}

      <span className="flex-1 text-right text-[var(--color-text-secondary)]">
        {rightLabel}
      </span>
    </header>
  );
}
