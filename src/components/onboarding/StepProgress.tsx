import { CREATE_HOUSEHOLD_STEPS } from "@/lib/plans";

interface StepProgressProps {
  /** Paso actual, desde 1. */
  step: number;
  total?: number;
  label: string;
}

/** Barra fina «Paso X de N» bajo el header del flujo de creación de hogar. */
export function StepProgress({ step, total = CREATE_HOUSEHOLD_STEPS, label }: StepProgressProps) {
  return (
    <div className="flex flex-col gap-1.5 px-5 pt-4">
      <div className="flex items-center justify-between text-caption-micro text-[var(--color-text-secondary)]">
        <span>{label}</span>
        <span>
          Paso {step} de {total}
        </span>
      </div>
      <div
        role="progressbar"
        aria-label={`Paso ${step} de ${total}: ${label}`}
        aria-valuemin={1}
        aria-valuemax={total}
        aria-valuenow={step}
        className="flex gap-1.5"
      >
        {Array.from({ length: total }, (_, i) => (
          <span
            key={i}
            className={`h-1 flex-1 rounded-full ${
              i < step ? "bg-[var(--color-brand-primary)]" : "bg-[var(--color-border-subtle)]"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

/** Texto del header para el paso: «Paso 2 de 3». */
export function stepLabel(step: number, total = CREATE_HOUSEHOLD_STEPS) {
  return `Paso ${step} de ${total}`;
}
