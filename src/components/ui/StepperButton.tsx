"use client";

interface StepperButtonProps {
  action: "restar" | "sumar";
  disabled?: boolean;
  onClick?: () => void;
  ariaLabel?: string;
}

export function StepperButton({
  action,
  disabled = false,
  onClick,
  ariaLabel,
}: StepperButtonProps) {
  const symbol = action === "sumar" ? "+" : "−";
  const label = ariaLabel ?? (action === "sumar" ? "Sumar unidad" : "Restar unidad");

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      className="flex size-[32px] shrink-0 items-center justify-center rounded-[var(--radius-button)] bg-[var(--color-brand-soft)] text-[16px] font-semibold leading-[22px] text-[var(--color-text-primary)] transition-colors hover:bg-[var(--color-brand-primary)]/25 active:scale-95 cursor-pointer disabled:opacity-40 disabled:pointer-events-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-primary)]"
    >
      {symbol}
    </button>
  );
}
