"use client";

import Link from "next/link";
import type { ReactNode } from "react";

interface InfoCardProps {
  title: string;
  message: ReactNode;
  tone?: "neutro" | "destacado";
  href?: string;
  onClick?: () => void;
  className?: string;
}

export function InfoCard({
  title,
  message,
  tone = "neutro",
  href,
  onClick,
  className = "",
}: InfoCardProps) {
  const bg =
    tone === "destacado"
      ? "bg-[var(--color-brand-soft)]"
      : "bg-[var(--color-surface-card)] border border-[var(--color-border-subtle)]";

  const classes =
    `flex w-full flex-col gap-[8px] rounded-[var(--radius-card)] p-[16px] text-left transition-colors ${bg} ${
      href || onClick
        ? "cursor-pointer hover:border-[var(--color-brand-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-primary)]"
        : ""
    } ${className}`.trim();

  const content = (
    <>
      <p className="text-item-titulo text-[var(--color-text-primary)]">{title}</p>
      <div className="text-item-subtexto text-[var(--color-text-secondary)]">{message}</div>
    </>
  );

  if (href) {
    return (
      <Link href={href} className={classes}>
        {content}
      </Link>
    );
  }

  if (onClick) {
    return (
      <button type="button" onClick={onClick} className={classes}>
        {content}
      </button>
    );
  }

  return <div className={classes}>{content}</div>;
}
