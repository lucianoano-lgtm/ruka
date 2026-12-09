"use client";

import { CheckCircle2, Circle } from "lucide-react";

interface TaskRowProps {
  title: string;
  subtitle: string;
  completed?: boolean;
  onClick?: () => void;
}

export function TaskRow({
  title,
  subtitle,
  completed = false,
  onClick,
}: TaskRowProps) {
  const content = (
    <div className="flex w-full items-start gap-3">
      {completed ? (
        <CheckCircle2
          className="mt-0.5 size-[18px] shrink-0 text-[var(--color-status-lleno)]"
          strokeWidth={2}
        />
      ) : (
        <Circle
          className="mt-0.5 size-[18px] shrink-0 text-[var(--color-text-secondary)]"
          strokeWidth={1.75}
        />
      )}
      <div className="flex min-w-0 flex-1 flex-col gap-[4px]">
        <p
          className={`text-item-titulo w-full ${
            completed
              ? "text-[var(--color-status-lleno)]"
              : "text-[var(--color-text-primary)]"
          }`}
        >
          {title}
        </p>
        <p className="text-item-subtexto w-full text-[var(--color-text-secondary)]">
          {subtitle}
        </p>
      </div>
    </div>
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className="flex w-full cursor-pointer flex-col rounded-[var(--radius-card)] border border-[var(--color-border-subtle)] bg-[var(--color-surface-card)] p-[14px] text-left transition-colors hover:border-[var(--color-brand-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-primary)]"
      >
        {content}
      </button>
    );
  }

  return (
    <div className="flex w-full flex-col rounded-[var(--radius-card)] border border-[var(--color-border-subtle)] bg-[var(--color-surface-card)] p-[14px] text-left">
      {content}
    </div>
  );
}
