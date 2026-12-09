"use client";

import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

export type ButtonVariant = "primary" | "secondary" | "ghost";

interface BaseProps {
  variant?: ButtonVariant;
  children: ReactNode;
  className?: string;
}

type ButtonAsButton = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type ButtonAsLink = BaseProps & {
  href: string;
  disabled?: boolean;
};

export type RukaButtonProps = ButtonAsButton | ButtonAsLink;

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-[var(--color-brand-primary)] text-[var(--color-text-primary)] hover:bg-[var(--color-brand-primary-hover)] active:scale-[0.99]",
  secondary:
    "bg-[var(--color-surface-card)] border border-[var(--color-brand-primary)] text-[var(--color-text-primary)] hover:bg-[var(--color-brand-soft)] active:scale-[0.99]",
  ghost:
    "bg-transparent text-[var(--color-text-primary)] hover:bg-[var(--color-brand-soft)]/60 active:scale-[0.99]",
};

export function Button({
  variant = "primary",
  children,
  className = "",
  ...props
}: RukaButtonProps) {
  const base =
    "inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[var(--radius-button)] px-4 text-label-chip transition-colors cursor-pointer select-none disabled:opacity-40 disabled:pointer-events-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-primary)]";
  const classes = `${base} ${variantStyles[variant]} ${className}`.trim();

  if ("href" in props && props.href !== undefined) {
    const { href, disabled } = props;
    if (disabled) {
      return (
        <span aria-disabled="true" className={`${classes} opacity-40 pointer-events-none`}>
          {children}
        </span>
      );
    }
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  const { type = "button", ...buttonProps } = props as ButtonAsButton;
  return (
    <button type={type} className={classes} {...buttonProps}>
      {children}
    </button>
  );
}
