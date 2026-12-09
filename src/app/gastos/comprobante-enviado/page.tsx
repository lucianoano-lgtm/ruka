"use client";

import { RukaHeader } from "@/components/layout/RukaHeader";
import { Button } from "@/components/ui/Button";
import { InfoCard } from "@/components/ui/InfoCard";
import { formatCLP, getCurrentUserFirstName, saldo, useRukaStore } from "@/store/useRukaStore";

export default function ComprobanteEnviadoPage() {
  const { householdName } = useRukaStore();
  const ruka = useRukaStore();
  const me = getCurrentUserFirstName(ruka.profile.name);
  const { other, amount } = saldo(ruka);

  return (
    <div className="flex flex-1 flex-col overflow-hidden bg-[var(--color-surface-canvas)]">
      <RukaHeader leftLabel="‹ Gastos" leftHref="/gastos" rightLabel={householdName} />

      <div className="flex flex-1 flex-col gap-4 overflow-y-auto px-4 pb-4 pt-5">
        <div className="flex flex-col gap-1.5">
          <h1 className="text-h1-pantalla">Comprobante enviado</h1>
          <p className="text-item-subtexto text-[var(--color-text-secondary)]">
            {other} lo va a revisar y confirmar que le llegó.
          </p>
        </div>

        <InfoCard
          tone="destacado"
          title="✓ Listo, lo mandaste"
          message={`Le avisamos a ${other}.`}
        />

        <InfoCard
          tone="neutro"
          title={`Transferencia por ${formatCLP(amount)}`}
          message={`${me} → ${other} · esperando que ${other} confirme`}
        />

        <InfoCard
          tone="neutro"
          title="Qué ocurre ahora"
          message="Cuando lo confirme, quedan a mano y el saldo vuelve a $0."
        />

        <div className="mt-auto flex flex-col gap-2 pt-2">
          <Button href="/gastos" variant="primary">
            Volver al resumen
          </Button>

        </div>
      </div>

    </div>
  );
}
