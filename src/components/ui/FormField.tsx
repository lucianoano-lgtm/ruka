"use client";

import type { InputHTMLAttributes } from "react";

interface FormFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "className"> {
  label: string;
  helperText?: string;
  className?: string;
}

export function FormField({
  label,
  helperText,
  className = "",
  id,
  ...inputProps
}: FormFieldProps) {
  const fieldId = id ?? label.toLowerCase().replace(/[^a-z0-9]+/g, "-");

  return (
    <div className={`flex w-full flex-col gap-[6px] ${className}`.trim()}>
      <label htmlFor={fieldId} className="text-label-chip text-[var(--color-text-primary)]">
        {label}
      </label>
      <input
        id={fieldId}
        className="w-full rounded-[var(--radius-card)] border border-[var(--color-border-subtle)] bg-[var(--color-surface-card)] p-[14px] text-item-subtexto text-[var(--color-text-primary)] placeholder:text-[var(--color-text-secondary)]/70 focus:border-[var(--color-brand-primary)] focus:outline-none"
        {...inputProps}
      />
      {helperText && (
        <p className="text-caption-micro text-[var(--color-text-secondary)]">{helperText}</p>
      )}
    </div>
  );
}
