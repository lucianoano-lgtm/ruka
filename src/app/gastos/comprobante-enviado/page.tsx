"use client";

import { BottomBar } from "@/components/layout/BottomBar";
import { RukaHeader } from "@/components/layout/RukaHeader";
import { Button } from "@/components/ui/Button";
import { InfoCard } from "@/components/ui/InfoCard";
import { formatCLP, useRukaStore } from "@/store/useRukaStore";

export default function ComprobanteEnviadoPage() {
  const { householdName, pendingDebtAmount } = useRukaStore();

  return (
    <div className="flex flex-1 flex-col overflow-hidden bg-[var(--color-surface-canvas)]">
      <RukaHeader leftLabel="‹ Gastos" leftHref="/gastos" rightLabel={householdName} />

      <div className="flex flex-1 flex-col gap-4 overflow-y-auto px-4 pb-4 pt-5">
        <div className="flex flex-col gap-1.5">
          <h1 className="text-h1-pantalla">Comprobante enviado</h1>
          <p className="text-item-subtexto text-[var(--color-text-secondary)]">
            Sofía podrá revisarlo y confirmar la recepción.
          </p>
        </div>

        <InfoCard
          tone="destacado"
          title="✓ Envío recibido"
          message="Notificamos a Sofía para que valide el abono."
        />

        <InfoCard
          tone="neutro"
          title={`Transferencia por ${formatCLP(pendingDebtAmount)}`}
          message="Carlos → Sofía · Estado: En revisión"
        />

        <InfoCard
          tone="neutro"
          title="Qué ocurre ahora"
          message="Al confirmar la recepción, el saldo pendiente pasará a $0 CLP."
        />

        <div className="mt-auto flex flex-col gap-2 pt-2">
          <Button href="/gastos" variant="primary">
            Volver al resumen
          </Button>
          <Button href="/gastos/revisar-comprobante" variant="secondary">
            Revisar como Sofía
          </Button>
        </div>
      </div>

      <BottomBar active="gastos" />
    </div>
  );
}
