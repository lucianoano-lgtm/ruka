import { ListChecks, Package, Receipt } from "lucide-react";
import { RukaLogo } from "@/components/brand/RukaLogo";

/** Ilustración: la casita al centro y las tres dimensiones de Ruka alrededor. */
export function DimensionChips({ compact = false }: { compact?: boolean }) {
  const chip =
    "absolute flex items-center gap-1.5 rounded-full border border-[var(--color-border-subtle)] bg-white px-3 py-1.5 text-label-chip text-[var(--color-text-primary)] shadow-sm";
  return (
    <div
      aria-hidden="true"
      className={`relative mx-auto w-full max-w-[320px] ${compact ? "h-[176px]" : "h-[208px]"}`}
    >
      <div className="absolute left-1/2 top-1/2 flex size-[132px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[var(--color-brand-soft)]">
        <RukaLogo size={72} title="" />
      </div>
      <span className={`${chip} ruka-fade-up left-1 top-4`}>
        <ListChecks className="size-4 text-[var(--color-brand-primary)]" /> Tareas
      </span>
      <span className={`${chip} ruka-fade-up ruka-delay-1 right-0 top-[38%]`}>
        <Receipt className="size-4 text-[var(--color-brand-primary)]" /> Gastos
      </span>
      <span className={`${chip} ruka-fade-up ruka-delay-2 bottom-3 left-5`}>
        <Package className="size-4 text-[var(--color-brand-primary)]" /> Despensa
      </span>
    </div>
  );
}
