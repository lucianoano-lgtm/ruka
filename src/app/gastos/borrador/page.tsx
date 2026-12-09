"use client";

import { BottomBar } from "@/components/layout/BottomBar";
import { RukaHeader } from "@/components/layout/RukaHeader";
import { Button } from "@/components/ui/Button";
import { InfoCard } from "@/components/ui/InfoCard";
import { formatCLP, useRukaStore } from "@/store/useRukaStore";

export default function BorradorGuardadoPage() {
  const { householdName, expenses } = useRukaStore();
  const draft = expenses.find((e) => e.status === "borrador") ?? expenses[0];

  return (
    <div className="flex flex-1 flex-col overflow-hidden bg-[var(--color-surface-canvas)]">
      <RukaHeader leftLabel="‹ Prorrateo" leftHref="/gastos/prorrateo" rightLabel={householdName} />

      <div className="flex flex-1 flex-col gap-4 overflow-y-auto px-4 pb-4 pt-5">
        <div className="flex flex-col gap-1.5">
          <h1 className="text-h1-pantalla">Borrador guardado</h1>
          <p className="text-item-subtexto text-[var(--color-text-secondary)]">
            Puedes retomar el gasto antes de compartirlo con tu hogar.
          </p>
        </div>

        <InfoCard
          tone="destacado"
          title="✓ Guardado solo para ti"
          message="Carlos aún no ve este gasto en el resumen."
        />

        <InfoCard
          tone="neutro"
          title={draft?.title ?? "Supermercado Lider - Compra del mes"}
          message={`${formatCLP(draft?.amount ?? 45000)} · Reparto ${draft?.sofiaPct ?? 60}% / ${draft?.carlosPct ?? 40}%`}
        />

        <InfoCard
          tone="neutro"
          title="Los saldos no cambiaron"
          message="Cuando lo publiques, se sumará automáticamente al balance compartido."
        />

        <div className="mt-auto flex flex-col gap-2 pt-2">
          <Button href="/gastos/prorrateo" variant="primary">
            Seguir editando
          </Button>
          <Button href="/gastos" variant="secondary">
            Volver a gastos
          </Button>
        </div>
      </div>

      <BottomBar active="gastos" />
    </div>
  );
}
