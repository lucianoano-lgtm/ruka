"use client";

import { useRouter } from "next/navigation";
import { BottomBar } from "@/components/layout/BottomBar";
import { RukaHeader } from "@/components/layout/RukaHeader";
import { Button } from "@/components/ui/Button";
import { InfoCard } from "@/components/ui/InfoCard";
import { formatCLP, useRukaStore } from "@/store/useRukaStore";

export default function ComprobanteAdjuntoPage() {
  const router = useRouter();
  const { householdName, attachedReceiptName, pendingDebtAmount, submitReceipt } = useRukaStore();

  const handleSend = () => {
    submitReceipt();
    router.push("/gastos/comprobante-enviado");
  };

  return (
    <div className="flex flex-1 flex-col overflow-hidden bg-[var(--color-surface-canvas)]">
      <RukaHeader
        leftLabel="‹ Subir"
        leftHref="/gastos/subir-comprobante"
        rightLabel={householdName}
      />

      <div className="flex flex-1 flex-col gap-4 overflow-y-auto px-4 pb-4 pt-5">
        <div className="flex flex-col gap-1.5">
          <h1 className="text-h1-pantalla">Revisa antes de enviar</h1>
          <p className="text-item-subtexto text-[var(--color-text-secondary)]">
            Comprueba que el adjunto corresponde a esta transferencia.
          </p>
        </div>

        <InfoCard
          tone="destacado"
          title={attachedReceiptName ?? "transferencia_depto402.pdf"}
          message="Archivo listo para enviar · Verificado"
        />

        <InfoCard
          tone="neutro"
          title="Resumen de la transferencia"
          message={`Carlos → Sofía · ${formatCLP(pendingDebtAmount)}`}
        />

        <InfoCard
          tone="neutro"
          title="El saldo seguirá pendiente"
          message="Se descontará cuando Sofía confirme la recepción en su banco."
        />

        <div className="mt-auto flex flex-col gap-2 pt-2">
          <Button variant="primary" onClick={handleSend}>
            Enviar comprobante
          </Button>
          <Button href="/gastos/subir-comprobante" variant="secondary">
            Cambiar archivo
          </Button>
        </div>
      </div>

      <BottomBar active="gastos" />
    </div>
  );
}
