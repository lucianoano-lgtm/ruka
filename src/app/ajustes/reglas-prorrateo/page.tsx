"use client";

import { useRouter } from "next/navigation";
import { RukaHeader } from "@/components/layout/RukaHeader";
import { Button } from "@/components/ui/Button";
import { InfoCard } from "@/components/ui/InfoCard";
import { counterpart, getCurrentUserFirstName, useRukaStore } from "@/store/useRukaStore";

export default function ReglasProrrateoPage() {
  const router = useRouter();
  const ruka = useRukaStore();
  const { householdName, defaultSplitRule, setDefaultSplitRule } = ruka;
  const me = getCurrentUserFirstName(ruka.profile.name);
  const other = getCurrentUserFirstName(counterpart(ruka).name);

  return (
    <div className="flex flex-1 flex-col overflow-hidden bg-[var(--color-surface-canvas)]">
      <RukaHeader leftLabel="‹ Ajustes" leftHref="/ajustes" rightLabel={householdName} />

      <div className="flex flex-1 flex-col gap-3.5 overflow-y-auto px-4 pb-4 pt-5">
        <div className="flex flex-col gap-1.5">
          <h1 className="text-h1-pantalla">Cómo se dividen los gastos</h1>
          <p className="text-item-subtexto text-[var(--color-text-secondary)]">
            Define el reparto predeterminado para nuevos gastos.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setDefaultSplitRule("equitativa")}
          className={`flex cursor-pointer flex-col gap-1.5 rounded-[var(--radius-card)] p-4 text-left ${
            defaultSplitRule === "equitativa"
              ? "border-2 border-[var(--color-brand-primary)] bg-[var(--color-brand-soft)]"
              : "border border-[var(--color-border-subtle)] bg-white"
          }`}
        >
          <p className="text-item-titulo">
            {defaultSplitRule === "equitativa" ? "● " : "○ "}División equitativa (50% / 50%)
          </p>
          <p className="text-item-subtexto text-[var(--color-text-secondary)]">
            Cada integrante asume la misma proporción del gasto.
          </p>
        </button>

        <button
          type="button"
          onClick={() => setDefaultSplitRule("personalizada")}
          className={`flex cursor-pointer flex-col gap-1.5 rounded-[var(--radius-card)] p-4 text-left ${
            defaultSplitRule === "personalizada"
              ? "border-2 border-[var(--color-brand-primary)] bg-[var(--color-brand-soft)]"
              : "border border-[var(--color-border-subtle)] bg-white"
          }`}
        >
          <p className="text-item-titulo">
            {defaultSplitRule === "personalizada" ? "● " : "○ "}Personalizar por gasto
          </p>
          <p className="text-item-subtexto text-[var(--color-text-secondary)]">
            Permite ajustar porcentajes según consumo o ingresos.
          </p>
        </button>

        <InfoCard
          tone="neutro"
          title="Ejemplo con $45.000 CLP"
          message={
            defaultSplitRule === "equitativa"
              ? `${me} $22.500 · ${other} $22.500`
              : `${me} 60% ($27.000) · ${other} 40% ($18.000)`
          }
        />

        <p className="text-caption-micro text-[var(--color-text-secondary)]">
          La regla no recalcula gastos ya publicados.
        </p>

        <div className="mt-auto flex flex-col gap-2 pt-2">
          <Button variant="primary" onClick={() => router.push("/ajustes/perfil-guardado")}>
            Guardar regla
          </Button>
          <Button href="/ajustes" variant="secondary">
            Cancelar
          </Button>
        </div>
      </div>

    </div>
  );
}
