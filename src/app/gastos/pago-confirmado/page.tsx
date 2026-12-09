"use client";

import { BottomBar } from "@/components/layout/BottomBar";
import { RukaHeader } from "@/components/layout/RukaHeader";
import { Button } from "@/components/ui/Button";
import { InfoCard } from "@/components/ui/InfoCard";
import { useRukaStore } from "@/store/useRukaStore";

export default function PagoConfirmadoPage() {
  const { householdName } = useRukaStore();

  return (
    <div className="flex flex-1 flex-col overflow-hidden bg-[var(--color-surface-canvas)]">
      <RukaHeader leftLabel="‹ Gastos" leftHref="/gastos" rightLabel={householdName} />

      <div className="flex flex-1 flex-col gap-4 overflow-y-auto px-4 pb-4 pt-5">
        <div className="flex flex-col gap-1.5">
          <h1 className="text-h1-pantalla">Pago confirmado</h1>
          <p className="text-item-subtexto text-[var(--color-text-secondary)]">
            Sofía confirmó la recepción de la transferencia.
          </p>
        </div>

        <InfoCard
          tone="destacado"
          title="✓ Transferencia validada"
          message="El pago quedó registrado en el historial de Depto 402."
        />

        <InfoCard
          tone="neutro"
          title="Saldo de esta deuda: $0 CLP"
          message="Las cuentas entre Sofía y Carlos están al día."
        />

        <InfoCard
          tone="neutro"
          title="Ambas personas ven la confirmación"
          message="Ya pueden seguir registrando nuevos gastos cuando lo necesiten."
        />

        <div className="mt-auto pt-2">
          <Button href="/gastos" variant="primary">
            Volver al resumen
          </Button>
        </div>
      </div>

      <BottomBar active="gastos" />
    </div>
  );
}
